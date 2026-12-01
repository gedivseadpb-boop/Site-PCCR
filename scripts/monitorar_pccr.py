#!/usr/bin/env python3
"""
Monitoramento automático de fontes oficiais de PCCR da Paraíba.
Consulta SAPL/ALPB, DOE-PB (A União), Portal do Servidor (SEAD-PB) e
Tabela Padrão Remuneratório (Transparência PB), comparando com o estado
salvo em .github/monitor-state.json.

Regras de integridade:
- Nunca grava hash de string vazia (e3b0c44298fc1c14).
- Nunca sobrescreve hash, links ou sapl_seen_ids quando há erro HTTP,
  timeout, exceção ou retorno vazio.
- Só marca initialized=true quando há coleta real bem-sucedida.
"""

from __future__ import annotations

import datetime as dt
import hashlib
import json
import os
import re
import ssl
import sys
import urllib.error
import urllib.parse
import urllib.request
from html.parser import HTMLParser
from pathlib import Path
from typing import Any

ROOT_DIR = Path(__file__).resolve().parent.parent
STATE_FILE = ROOT_DIR / ".github" / "monitor-state.json"
REPORT_FILE = Path(os.environ.get("PCCR_REPORT_FILE", "/tmp/pccr_updates.md"))

EMPTY_SHA256_PREFIX = "e3b0c44298fc1c14"

USER_AGENT = (
    "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 "
    "(KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36"
)
TIMEOUT_SECONDS = 25

KEYWORDS = [
    "pccr",
    "plano de cargos",
    "carreira e remunera",
    "carreiras e remunera",
    "tabela remunerat",
    "tabela padr",
    "vencimento",
    "subsídio",
    "subsidio",
    "reajuste",
    "servidor público",
    "servidor publico",
    "servidores públicos",
    "servidores publicos",
    "cargo",
    "carreira",
]

MONITORED_PAGES = [
    {
        "id": "transparencia_tabela",
        "name": "Tabela Padrão Remuneratório (Transparência PB)",
        "url": "https://transparencia.pb.gov.br/tabela-padrao-remuneratorio",
    },
    {
        "id": "sead_portal",
        "name": "Portal do Servidor (SEAD-PB)",
        "url": "https://sead.secadm.pb.gov.br/portaldoservidor/",
    },
    {
        "id": "doe_auniao",
        "name": "Diário Oficial do Estado (A União / DOE-PB)",
        "url": "https://auniao.pb.gov.br/servicos/doe",
    },
]

SAPL_API_URL = "https://sapl.al.pb.leg.br/api/norma/normajuridica/?o=-data&page_size=50"
SAPL_WEB_BASE = "https://sapl.al.pb.leg.br/norma/"


class LinkExtractor(HTMLParser):
    def __init__(self) -> None:
        super().__init__()
        self._in_a = False
        self._href = ""
        self._text_parts: list[str] = []
        self.links: list[tuple[str, str]] = []

    def handle_starttag(self, tag: str, attrs: list[tuple[str, str | None]]) -> None:
        if tag.lower() == "a":
            self._in_a = True
            self._href = dict(attrs).get("href") or ""
            self._text_parts = []

    def handle_data(self, data: str) -> None:
        if self._in_a:
            self._text_parts.append(data)

    def handle_endtag(self, tag: str) -> None:
        if tag.lower() == "a" and self._in_a:
            text = re.sub(r"\s+", " ", "".join(self._text_parts)).strip()
            if self._href:
                self.links.append((self._href, text))
            self._in_a = False
            self._href = ""
            self._text_parts = []


def fetch_url(url: str) -> bytes:
    req = urllib.request.Request(
        url,
        headers={
            "User-Agent": USER_AGENT,
            "Accept": "application/json, text/html,application/xhtml+xml;q=0.9,*/*;q=0.8",
            "Accept-Language": "pt-BR,pt;q=0.9,en;q=0.8",
        },
    )
    ctx = ssl.create_default_context()
    with urllib.request.urlopen(req, timeout=TIMEOUT_SECONDS, context=ctx) as resp:
        status = getattr(resp, "status", 200)
        if status >= 400:
            raise urllib.error.HTTPError(url, status, f"HTTP {status}", resp.headers, None)
        data = resp.read()
        if not data or not data.strip():
            raise ValueError("Retorno HTTP vazio")
        return data


def matches_keywords(text: str) -> bool:
    low = text.lower()
    return any(kw in low for kw in KEYWORDS)


def load_state() -> dict[str, Any]:
    if STATE_FILE.exists():
        try:
            return json.loads(STATE_FILE.read_text(encoding="utf-8"))
        except json.JSONDecodeError:
            pass
    return {
        "initialized": False,
        "last_run": None,
        "sapl_seen_ids": [],
        "pages": {},
    }


def save_state(state: dict[str, Any]) -> None:
    STATE_FILE.parent.mkdir(parents=True, exist_ok=True)
    STATE_FILE.write_text(
        json.dumps(state, ensure_ascii=False, indent=2) + "\n",
        encoding="utf-8",
    )


def check_sapl(state: dict[str, Any]) -> tuple[list[dict[str, str]], list[str], bool]:
    findings: list[dict[str, str]] = []
    warnings: list[str] = []
    seen = set(state.get("sapl_seen_ids", []))

    try:
        raw = fetch_url(SAPL_API_URL)
        payload = json.loads(raw.decode("utf-8", errors="replace"))
        results = payload.get("results", [])
        if not isinstance(results, list) or len(results) == 0:
            raise ValueError("API SAPL retornou lista vazia de normas")
    except Exception as exc:
        msg = f"SAPL/ALPB falhou ({type(exc).__name__}: {exc}) — estado anterior preservado"
        warnings.append(msg)
        print(f"[ERRO] {msg}", file=sys.stderr)
        return findings, warnings, False

    new_seen = set(seen)
    matched_count = 0
    for item in results:
        norm_id = str(item.get("id", "")).strip()
        if not norm_id:
            continue
        ementa = str(item.get("ementa") or "").strip()
        assunto = str(item.get("assunto") or "").strip()
        titulo = str(item.get("__str__") or f"Norma #{norm_id}").strip()
        data_norma = str(item.get("data") or "").strip()
        combined = f"{titulo} {ementa} {assunto}"

        new_seen.add(norm_id)
        if matches_keywords(combined):
            matched_count += 1
            if norm_id not in seen:
                findings.append(
                    {
                        "id": norm_id,
                        "titulo": titulo,
                        "data": data_norma,
                        "ementa": ementa[:300] + ("..." if len(ementa) > 300 else ""),
                        "url": f"{SAPL_WEB_BASE}{norm_id}",
                    }
                )

    state["sapl_seen_ids"] = sorted(new_seen)[-500:]
    print(f"[OK] SAPL/ALPB: {len(results)} normas lidas, {matched_count} aderentes a palavras-chave, {len(state['sapl_seen_ids'])} IDs rastreados.")
    return findings, warnings, True


def check_pages(state: dict[str, Any]) -> tuple[list[dict[str, Any]], list[str], int]:
    findings: list[dict[str, Any]] = []
    warnings: list[str] = []
    pages_state = state.setdefault("pages", {})
    ok_count = 0

    for page in MONITORED_PAGES:
        pid = page["id"]
        url = page["url"]
        try:
            raw = fetch_url(url)
            html = raw.decode("utf-8", errors="replace").strip()
            if not html:
                raise ValueError("HTML vazio")
        except Exception as exc:
            msg = f"{page['name']} falhou ({type(exc).__name__}: {exc}) — estado anterior preservado"
            warnings.append(msg)
            print(f"[ERRO] {msg}", file=sys.stderr)
            continue

        parser = LinkExtractor()
        parser.feed(html)

        relevant_links: list[str] = []
        all_links: list[str] = []
        for href, text in parser.links:
            if href.startswith("#") or href.lower().startswith("javascript:"):
                continue
            abs_url = urllib.parse.urljoin(url, href)
            label = text or abs_url
            entry = f"- [{label}]({abs_url})"
            if entry not in all_links:
                all_links.append(entry)
            if matches_keywords(f"{text} {abs_url}") or abs_url.lower().endswith(".pdf"):
                if entry not in relevant_links:
                    relevant_links.append(entry)

        # Se houver links relevantes, usa-os; caso contrário usa todos os links ou texto normalizado
        if relevant_links:
            tracked_links = relevant_links
            fingerprint_source = "\n".join(sorted(relevant_links))
        elif all_links:
            tracked_links = all_links[:50]
            fingerprint_source = "\n".join(sorted(all_links))
        else:
            tracked_links = []
            fingerprint_source = re.sub(r"\s+", " ", re.sub(r"<[^>]+>", " ", html)).strip()

        if not fingerprint_source:
            msg = f"{page['name']} sem conteúdo indexável — estado anterior preservado"
            warnings.append(msg)
            print(f"[ERRO] {msg}", file=sys.stderr)
            continue

        digest = hashlib.sha256(fingerprint_source.encode("utf-8")).hexdigest()[:16]
        if digest == EMPTY_SHA256_PREFIX:
            msg = f"{page['name']} gerou hash vazio — estado anterior preservado"
            warnings.append(msg)
            print(f"[ERRO] {msg}", file=sys.stderr)
            continue

        ok_count += 1
        prev = pages_state.get(pid, {})
        prev_links = set(prev.get("links", []))
        prev_hash = prev.get("hash")
        new_links = [lnk for lnk in tracked_links if lnk not in prev_links]

        pages_state[pid] = {
            "hash": digest,
            "links": tracked_links[:200],
            "checked_at": dt.datetime.now(dt.timezone.utc).isoformat(),
        }
        print(f"[OK] {page['name']}: hash={digest}, links={len(tracked_links)} ({len(html)} bytes).")

        if prev_hash is not None and prev_hash != EMPTY_SHA256_PREFIX and (digest != prev_hash or new_links):
            findings.append(
                {
                    "name": page["name"],
                    "url": url,
                    "new_links": new_links[:15],
                }
            )

    return findings, warnings, ok_count


def set_github_output(name: str, value: str) -> None:
    gh_out = os.environ.get("GITHUB_OUTPUT")
    if gh_out:
        with open(gh_out, "a", encoding="utf-8") as fh:
            fh.write(f"{name}={value}\n")


def main() -> int:
    state = load_state()
    was_initialized = bool(state.get("initialized"))

    sapl_findings, sapl_warnings, sapl_ok = check_sapl(state)
    page_findings, page_warnings, pages_ok = check_pages(state)

    all_warnings = sapl_warnings + page_warnings
    any_success = sapl_ok or pages_ok > 0

    if not any_success:
        print("[ERRO] Nenhuma fonte pôde ser coletada; estado não foi alterado.", file=sys.stderr)
        set_github_output("has_updates", "false")
        return 0

    state["initialized"] = True
    state["last_run"] = dt.datetime.now(dt.timezone.utc).isoformat()
    save_state(state)

    if not was_initialized:
        print("Linha de base inicial registrada com dados reais em .github/monitor-state.json.")
        set_github_output("has_updates", "false")
        return 0

    has_updates = bool(sapl_findings or page_findings)
    set_github_output("has_updates", "true" if has_updates else "false")

    if not has_updates:
        print("Nenhuma atualização relevante encontrada nas fontes monitoradas.")
        return 0

    today = dt.datetime.now(dt.timezone.utc).strftime("%Y-%m-%d")
    lines = [
        f"## Atualizações detectadas nas fontes oficiais ({today})",
        "",
        "O monitoramento automático identificou possíveis atualizações relacionadas a PCCR, carreiras ou tabelas remuneratórias da Paraíba.",
        "",
    ]

    if sapl_findings:
        lines.append("### SAPL / ALPB — Novas normas encontradas")
        lines.append("")
        for item in sapl_findings:
            lines.append(f"- **[{item['titulo']}]({item['url']})** ({item['data']})")
            if item["ementa"]:
                lines.append(f"  - {item['ementa']}")
        lines.append("")

    if page_findings:
        lines.append("### Portais oficiais — Novos links ou documentos detectados")
        lines.append("")
        for pf in page_findings:
            lines.append(f"#### [{pf['name']}]({pf['url']})")
            if pf["new_links"]:
                lines.extend(pf["new_links"])
            else:
                lines.append("- Alteração detectada na lista de documentos/links relevantes da página.")
            lines.append("")

    if all_warnings:
        lines.append("### Avisos de execução")
        lines.append("")
        for w in all_warnings:
            lines.append(f"- {w}")
        lines.append("")

    lines.extend(
        [
            "### Próximos passos para a GEDIV",
            "- [ ] Validar se a norma/documento altera algum dos planos ativos em `data.js`",
            "- [ ] Atualizar `data.js` (e validar com `node --check data.js`)",
            "- [ ] Publicar via commit/PR na branch `main` (o GitHub Pages atualiza automaticamente)",
            "",
        ]
    )

    REPORT_FILE.write_text("\n".join(lines), encoding="utf-8")
    print(f"Atualizações encontradas! Relatório salvo em {REPORT_FILE}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
