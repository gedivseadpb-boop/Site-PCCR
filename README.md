# PCCR da Paraíba — SEAD · DEREH · GEDIV

Portal estático de consulta pública aos **34 Planos de Cargos, Carreira e Remuneração (PCCR)** ativos do Estado da Paraíba, estruturado no modelo em 4 níveis (referência comparativa SEAD/PI → contrato de dados GEDIV-PB).

## Estrutura do projeto

- `index.html` — Estrutura semântica HTML5 (Catálogo, Comparação, Direitos e Vantagens, Governança e Drawer de Ficha Completa).
- `styles.css` — Design system responsivo e acessível, sem dependências externas de CSS.
- `data.js` — Base consolidada v2.0.0 (referência legislativa `01/12/2026`, auditoria documental Drive `21/08/2026`).
- `app.js` — Lógica de busca, filtros combinados por interseção (E), chips ativos, ficha em 4 níveis, comparação lado a lado (até 4 carreiras) e exportação CSV/JSON.

## Publicação no GitHub Pages (`gedivseadpb-boop/Site-PCCR`)

1. Envie os arquivos (`index.html`, `styles.css`, `data.js`, `app.js`, `README.md`) para a branch `main` do repositório `https://github.com/gedivseadpb-boop/Site-PCCR`.
2. Em **Settings → Pages**, selecione **Deploy from a branch** → `main` → `/ (root)` e salve.
3. O site será publicado sem etapa de build (HTML/CSS/JS estáticos puros).
