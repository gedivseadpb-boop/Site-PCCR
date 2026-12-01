/**
 * PCCR da Paraíba | SEAD · DEREH · GEDIV
 * Interface editorial governamental — Busca, Filtros, Ficha em 4 Níveis, Comparação, Direitos e Governança
 */
(function () {
  'use strict';

  const MAX_COMPARE = 4;
  const STORAGE_KEY = 'pccr_pb_compare_v2';

  const state = {
    activeView: 'catalogo',
    search: '',
    ambito: '',
    statusTabela: '',
    vigencia: '',
    adiFilter: 'all',
    sortBy: 'nome',
    selectedPlanId: null,
    activeDrawerTab: 'resumo',
    compareIds: [],
    lastFocusedEl: null
  };

  let DATA = null;

  /* ------------------------------------------------------------------------
     Utilitários seguros
     ------------------------------------------------------------------------ */

  function escapeHtml(str) {
    if (str === null || str === undefined) return '';
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function normalizeText(str) {
    return String(str || '')
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .toLowerCase();
  }

  function formatDisplaySigla(sigla) {
    return String(sigla || '').replace(/-\d+$/, '');
  }

  function formatBRL(val) {
    if (typeof val !== 'number' || Number.isNaN(val)) return '—';
    return val.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
  }

  function formatDateBR(iso) {
    if (!iso || typeof iso !== 'string') return '—';
    const parts = iso.split('-');
    if (parts.length === 3) return `${parts[2]}/${parts[1]}/${parts[0]}`;
    return iso;
  }

  function safeLoadCompare() {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      if (!Array.isArray(parsed)) return [];
      return parsed.slice(0, MAX_COMPARE);
    } catch (_err) {
      return [];
    }
  }

  function safeSaveCompare(ids) {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(ids));
    } catch (_err) {
      // Ambiente sem persistência local disponível
    }
  }

  function showToast(message) {
    const region = document.getElementById('toast-region');
    if (!region) return;
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = message;
    region.appendChild(toast);
    window.setTimeout(function () {
      if (toast.parentNode) toast.parentNode.removeChild(toast);
    }, 3600);
  }

  function copyFallback(text) {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text);
        return true;
      }
    } catch (_err) {
      // fallback abaixo
    }
    try {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      const ok = document.execCommand('copy');
      document.body.removeChild(ta);
      return ok;
    } catch (_err) {
      return false;
    }
  }

  function triggerDownload(content, filename, mimeType) {
    try {
      const blob = new Blob([content], { type: mimeType });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = filename;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      window.setTimeout(function () {
        URL.revokeObjectURL(url);
      }, 1500);
      showToast(`Arquivo ${filename} exportado com sucesso.`);
    } catch (_err) {
      const copied = copyFallback(content);
      if (copied) {
        showToast('Download indisponível neste navegador; o conteúdo foi copiado para a área de transferência.');
      } else {
        showToast('Não foi possível exportar o arquivo neste ambiente.');
      }
    }
  }

  /* ------------------------------------------------------------------------
     Classificação semântica discreta (ponto + rótulo sóbrio)
     ------------------------------------------------------------------------ */

  function getTableStatusMeta(status) {
    const s = String(status || '');
    if (s === 'Tabela 2026 publicada') {
      return {
        dotClass: 'dot-ok',
        tagClass: 'tag-ok',
        isNominal: true,
        valueType: 'Tabela nominal 2026 publicada',
        disclaimer: 'Valores nominais extraídos de tabela oficial 2026 publicada.'
      };
    }
    if (s.indexOf('Reajuste 2026 linear') !== -1) {
      return {
        dotClass: 'dot-info',
        tagClass: 'tag-info',
        isNominal: false,
        valueType: 'Reajuste linear 2026 (+10%) sem tabela nominal republicada',
        disclaimer: 'Reajuste linear pela Lei nº 14.381/2026 sobre a tabela da lei-base; não equivale a nova tabela nominal consolidada.'
      };
    }
    if (s.indexOf('Anexo em') !== -1) {
      return {
        dotClass: 'dot-warn',
        tagClass: 'tag-warn',
        isNominal: false,
        valueType: 'Anexo oficial em PDF/ODS (extração nominal pendente)',
        disclaimer: 'Valores nominais residem em anexo PDF/ODS oficial do órgão e aguardam extração estruturada.'
      };
    }
    if (s.indexOf('2027') !== -1) {
      return {
        dotClass: 'dot-warn',
        tagClass: 'tag-warn',
        isNominal: false,
        valueType: 'Em implantação (efeitos a partir de jan/2027)',
        disclaimer: 'Norma sancionada sem tabela monetária publicada em anexo; vigência financeira prevista para 2027.'
      };
    }
    if (s.indexOf('2024') !== -1) {
      return {
        dotClass: 'dot-neutral',
        tagClass: '',
        isNominal: false,
        valueType: 'Referência publicada em 2024 (regime próprio CLT)',
        disclaimer: 'Referência normativa de 2024 fora da Lei nº 14.381/2026; não localizada resolução de reajuste 2025/2026.'
      };
    }
    return {
      dotClass: 'dot-danger',
      tagClass: 'tag-danger',
      isNominal: false,
      valueType: 'Indisponível / Em levantamento',
      disclaimer: 'Dado remuneratório ainda em levantamento técnico junto à SEAD; não exibir como valor vigente validado.'
    };
  }

  function getVigenciaMeta(vigencia) {
    const v = String(vigencia || '');
    if (v === 'Vigente' || v === 'Vigente (regime próprio)') {
      return { dotClass: 'dot-ok', tagClass: 'tag-ok', label: v };
    }
    if (v.indexOf('requer consolidação') !== -1 || v.indexOf('implantação') !== -1) {
      return { dotClass: 'dot-warn', tagClass: 'tag-warn', label: v };
    }
    if (v.indexOf('suspensão') !== -1 || v.indexOf('levantamento') !== -1) {
      return { dotClass: 'dot-danger', tagClass: 'tag-danger', label: v };
    }
    return { dotClass: 'dot-neutral', tagClass: '', label: v || 'Não informado' };
  }

  function hasAdiImpact(plan) {
    const v = String(plan.impacto_adi_7218 || '');
    return v && v !== 'Não aplicável';
  }

  function getAdiTagClass(adi) {
    const v = String(adi || '');
    if (v.indexOf('Inconstitucionalidade') !== -1) return 'tag-danger';
    if (v.indexOf('Preservada') !== -1 || v.indexOf('Beneficiária') !== -1) return 'tag-info';
    return '';
  }

  function getLinkedSalaryRows(plan) {
    if (!DATA || !Array.isArray(DATA.salaryRanges2026)) return [];
    const siglaNorm = normalizeText(plan.sigla);
    const nomeNorm = normalizeText(plan.nome);
    return DATA.salaryRanges2026.filter(function (row) {
      const pNorm = normalizeText(row.plano);
      if (siglaNorm && siglaNorm.length >= 3 && pNorm.indexOf(siglaNorm) !== -1) return true;
      if (nomeNorm && pNorm.indexOf(nomeNorm.slice(0, 14)) !== -1) return true;
      return false;
    });
  }

  /* ------------------------------------------------------------------------
     Filtros e ordenação
     ------------------------------------------------------------------------ */

  function getFilteredPlans() {
    if (!DATA || !Array.isArray(DATA.plans)) return [];
    const q = normalizeText(state.search.trim());

    const list = DATA.plans.filter(function (p) {
      if (state.ambito && p.ambito !== state.ambito) return false;
      if (state.statusTabela && p.status_tabela !== state.statusTabela) return false;
      if (state.vigencia && p.situacao_vigencia !== state.vigencia) return false;
      if (state.adiFilter === 'impactados' && !hasAdiImpact(p)) return false;
      if (state.adiFilter === 'nao' && hasAdiImpact(p)) return false;

      if (q) {
        const haystack = normalizeText([
          p.nome,
          p.sigla,
          p.area,
          p.ambito,
          p.regime_juridico,
          p.norma_base,
          p.ultima_alteracao,
          p.faixa_resumo,
          p.alertas,
          p.fonte_tabela
        ].join(' '));
        if (haystack.indexOf(q) === -1) return false;
      }
      return true;
    });

    list.sort(function (a, b) {
      if (state.sortBy === 'ambito') {
        const cmp = a.ambito.localeCompare(b.ambito, 'pt-BR');
        return cmp !== 0 ? cmp : a.nome.localeCompare(b.nome, 'pt-BR');
      }
      if (state.sortBy === 'status') {
        const cmp = a.status_tabela.localeCompare(b.status_tabela, 'pt-BR');
        return cmp !== 0 ? cmp : a.nome.localeCompare(b.nome, 'pt-BR');
      }
      return a.nome.localeCompare(b.nome, 'pt-BR');
    });

    return list;
  }

  function getActiveFiltersList() {
    const chips = [];
    if (state.search.trim()) chips.push({ key: 'search', label: `Busca: "${state.search.trim()}"` });
    if (state.ambito) chips.push({ key: 'ambito', label: `Âmbito: ${state.ambito}` });
    if (state.statusTabela) chips.push({ key: 'statusTabela', label: `Tabela: ${state.statusTabela}` });
    if (state.vigencia) chips.push({ key: 'vigencia', label: `Revisão/Vigência: ${state.vigencia}` });
    if (state.adiFilter === 'impactados') chips.push({ key: 'adiFilter', label: 'STF ADI 7.218/PB: Com impacto' });
    else if (state.adiFilter === 'nao') chips.push({ key: 'adiFilter', label: 'STF ADI 7.218/PB: Sem impacto' });
    return chips;
  }

  function clearAllFilters(silent) {
    state.search = '';
    state.ambito = '';
    state.statusTabela = '';
    state.vigencia = '';
    state.adiFilter = 'all';

    document.getElementById('search-input').value = '';
    document.getElementById('search-clear-btn').hidden = true;
    document.getElementById('filter-ambito').value = '';
    document.getElementById('filter-status').value = '';
    document.getElementById('filter-vigencia').value = '';
    document.getElementById('filter-adi').value = 'all';

    renderCatalog();
    if (!silent) showToast('Todos os filtros foram limpos.');
  }

  /* ------------------------------------------------------------------------
     Renderização: Faixa de Indicadores e Diretório Estruturado
     ------------------------------------------------------------------------ */

  function renderKPIs() {
    const strip = document.getElementById('kpi-strip');
    if (!strip || !DATA) return;
    const plans = DATA.plans;
    const total = plans.length;
    const nominais = plans.filter(function (p) { return p.status_tabela === 'Tabela 2026 publicada'; }).length;
    const lineares = plans.filter(function (p) { return p.status_tabela.indexOf('linear') !== -1; }).length;
    const adiCount = plans.filter(function (p) { return String(p.impacto_adi_7218).indexOf('Inconstitucionalidade') !== -1; }).length;

    strip.innerHTML = [
      { value: String(total), label: 'Planos ativos', note: '5 leis revogadas no histórico' },
      { value: String(nominais), label: 'Tabelas nominais 2026', note: 'SEAD 09/06/2026 e DPE DOE' },
      { value: String(lineares), label: 'Reajuste linear (+10%)', note: 'Lei nº 14.381/2026' },
      { value: String(adiCount), label: 'Impactados ADI 7.218/PB', note: 'DETRAN, FUNAD, IMEQ, JUCEP, SUPLAN' }
    ].map(function (item) {
      return `
        <div class="kpi-item">
          <div class="kpi-value">${escapeHtml(item.value)}</div>
          <div class="kpi-label">${escapeHtml(item.label)}</div>
          <div class="kpi-note">${escapeHtml(item.note)}</div>
        </div>
      `;
    }).join('');
  }

  function populateFilterOptions() {
    const ambitos = Array.from(new Set(DATA.plans.map(function (p) { return p.ambito; }))).sort(function (a, b) {
      return a.localeCompare(b, 'pt-BR');
    });
    const statuses = Array.from(new Set(DATA.plans.map(function (p) { return p.status_tabela; }))).sort(function (a, b) {
      return a.localeCompare(b, 'pt-BR');
    });
    const vigencias = Array.from(new Set(DATA.plans.map(function (p) { return p.situacao_vigencia; }))).sort(function (a, b) {
      return a.localeCompare(b, 'pt-BR');
    });

    const ambitoSel = document.getElementById('filter-ambito');
    ambitos.forEach(function (val) {
      const opt = document.createElement('option');
      opt.value = val;
      opt.textContent = val;
      ambitoSel.appendChild(opt);
    });

    const statusSel = document.getElementById('filter-status');
    statuses.forEach(function (val) {
      const opt = document.createElement('option');
      opt.value = val;
      opt.textContent = val;
      statusSel.appendChild(opt);
    });

    const vigSel = document.getElementById('filter-vigencia');
    vigencias.forEach(function (val) {
      const opt = document.createElement('option');
      opt.value = val;
      opt.textContent = val;
      vigSel.appendChild(opt);
    });
  }

  function renderCatalog() {
    const filtered = getFilteredPlans();
    const total = DATA.plans.length;
    const countEl = document.getElementById('results-count');
    const chipsEl = document.getElementById('active-chips');
    const gridEl = document.getElementById('cards-grid');
    const emptyEl = document.getElementById('empty-state');
    const emptyDetailEl = document.getElementById('empty-state-detail');

    const btnCsv = document.getElementById('btn-export-csv');
    const btnJson = document.getElementById('btn-export-json');
    const reasonEl = document.getElementById('export-unavailable-reason');

    countEl.textContent = filtered.length === total
      ? `Exibindo todos os ${total} planos ativos`
      : `Exibindo ${filtered.length} de ${total} planos ativos`;

    if (filtered.length === 0) {
      btnCsv.disabled = true;
      btnJson.disabled = true;
      reasonEl.hidden = false;
      reasonEl.textContent = 'Exportação indisponível: nenhum plano corresponde aos filtros atuais.';
    } else {
      btnCsv.disabled = false;
      btnJson.disabled = false;
      reasonEl.hidden = true;
      reasonEl.textContent = '';
    }

    const activeChips = getActiveFiltersList();
    if (activeChips.length === 0) {
      chipsEl.innerHTML = '';
    } else {
      chipsEl.innerHTML = activeChips.map(function (chip) {
        return `
          <span class="filter-chip">
            <span>${escapeHtml(chip.label)}</span>
            <button type="button" data-remove-filter="${escapeHtml(chip.key)}" aria-label="Remover filtro ${escapeHtml(chip.label)}">×</button>
          </span>
        `;
      }).join('') + `<button type="button" class="btn btn-ghost btn-sm" id="btn-chips-clear-all">Limpar filtros</button>`;
    }

    if (filtered.length === 0) {
      gridEl.innerHTML = '';
      emptyEl.hidden = false;
      const activeText = activeChips.map(function (c) { return c.label; }).join(' · ');
      emptyDetailEl.textContent = activeText
        ? `Nenhum plano atende simultaneamente a: ${activeText}. Remova um critério ou limpe todos os filtros.`
        : 'Nenhuma ficha disponível no momento.';
      return;
    }

    emptyEl.hidden = true;

    const featuredSiglas = new Set([
      'ATI-1300',
      'ANS-900',
      'ACI-1800',
      'CEHAP',
      'DPS-1600',
      'FAP-1300',
      'INTERPA',
      'MAG',
      'OSPB',
      'GPC-600',
      'GAJ-1700',
      'PPGG-1100',
      'SAT-1900',
      'SFT',
      'SEI-2000',
      'SSA',
      'AST'
    ]);

    const featuredPlans = [];
    const otherPlans = [];
    filtered.forEach(function (plan) {
      if (featuredSiglas.has(plan.sigla)) {
        featuredPlans.push(plan);
      } else {
        otherPlans.push(plan);
      }
    });

    const sortedGroups = [];
    if (featuredPlans.length > 0) {
      sortedGroups.push(['Grupos Principais (17 PCCRs)', featuredPlans]);
    }
    if (otherPlans.length > 0) {
      sortedGroups.push(['Demais Planos Estaduais', otherPlans]);
    }

    function getProgressionForPlan(plan) {
      const rules = DATA.progressionRules || {};
      if (rules[plan.sigla]) return rules[plan.sigla];
      if (plan.sigla === 'UEPB' && plan.nome && plan.nome.toLowerCase().indexOf('técnico') !== -1 && rules['UEPB-TAE']) {
        return rules['UEPB-TAE'];
      }
      return null;
    }

    function inferMatrixForPlan(plan, progRule) {
      if (progRule && progRule.matriz) return progRule.matriz;
      const txt = `${plan.evolucao || ''} ${plan.faixa_resumo || ''}`;
      const romans = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X'];
      const letters = ['A', 'B', 'C', 'D', 'E', 'F', 'G'];
      const mClass = txt.match(/([A-G])\s*[–\-a]\s*([A-G])/i);
      const mNivel = txt.match(/\b(I|II|III|IV|V|VI|VII|VIII|IX|X)\s*[–\-a]\s*(I|II|III|IV|V|VI|VII|VIII|IX|X)\b/);
      if (mClass && mNivel) {
        const c1 = letters.indexOf(mClass[1].toUpperCase());
        const c2 = letters.indexOf(mClass[2].toUpperCase());
        const n1 = romans.indexOf(mNivel[1]);
        const n2 = romans.indexOf(mNivel[2]);
        if (c1 !== -1 && c2 >= c1 && n1 !== -1 && n2 >= n1) {
          return {
            classes: letters.slice(c1, c2 + 1).reverse(),
            niveis: romans.slice(n1, n2 + 1)
          };
        }
      }
      return null;
    }

    gridEl.innerHTML = sortedGroups.map(function (entry) {
      const groupName = entry[0];
      const groupPlans = entry[1];
      const rowsHtml = groupPlans.map(function (plan) {
        const tMeta = getTableStatusMeta(plan.status_tabela);
        const vMeta = getVigenciaMeta(plan.situacao_vigencia);
        const isCompared = state.compareIds.indexOf(plan.id) !== -1;
        const cleanSigla = formatDisplaySigla(plan.sigla);
        const adiHtml = hasAdiImpact(plan)
          ? `<span class="tag-inline ${getAdiTagClass(plan.impacto_adi_7218)}">STF ADI 7.218/PB</span>`
          : '';
        const linkedCargos = getLinkedSalaryRows(plan);
        const progRule = getProgressionForPlan(plan);
        const matrix = inferMatrixForPlan(plan, progRule);

        const cargosSummaryLabel = linkedCargos.length > 0
          ? `Ver ${linkedCargos.length} ${linkedCargos.length === 1 ? 'cargo vinculado' : 'cargos vinculados'} e progressão`
          : 'Ver estrutura de cargos e progressão';

        const cargosBodyHtml = linkedCargos.length > 0
          ? `<ul class="plan-cargos-list">
              ${linkedCargos.map(function (r) {
                return `
                  <li class="plan-cargo-item">
                    <span class="plan-cargo-name"><strong>${escapeHtml(r.cargo)}</strong> <span class="plan-cargo-regime">(${escapeHtml(r.regime)})</span></span>
                    <span class="plan-cargo-range">${escapeHtml(formatBRL(r.inicial))} → ${escapeHtml(formatBRL(r.final))}</span>
                  </li>
                `;
              }).join('')}
            </ul>`
          : `<p class="plan-cargos-empty">Cargos detalhados na norma-base (${escapeHtml(plan.norma_base)}). ${escapeHtml(plan.faixa_resumo)}</p>`;

        const progMiniHtml = progRule
          ? `<div class="plan-prog-mini"><strong>Progressão (${escapeHtml(progRule.status)}):</strong> ${escapeHtml(progRule.intersticio)}</div>`
          : `<div class="plan-prog-mini"><strong>Progressão:</strong> ${escapeHtml(plan.evolucao)}</div>`;

        const miniMatrixHtml = matrix
          ? `
            <div class="plan-mini-matrix">
              <div class="plan-mini-matrix-title">Diagrama de Progressão (Classe ↑ × Nível →)</div>
              <div class="prog-matrix-scroll" style="padding:4px 0 0;">
                <table class="prog-matrix-table prog-matrix-table-compact" aria-label="Matriz resumida de progressão">
                  <thead>
                    <tr>
                      <th class="prog-matrix-corner">↑/→</th>
                      ${matrix.niveis.map(function (n) { return `<th class="prog-matrix-col-head">${escapeHtml(n)}</th>`; }).join('')}
                    </tr>
                  </thead>
                  <tbody>
                    ${matrix.classes.map(function (c) {
                      return `<tr>
                        <th class="prog-matrix-row-head">${escapeHtml(c)}</th>
                        ${matrix.niveis.map(function (n) { return `<td class="prog-matrix-cell">${escapeHtml(c)}-${escapeHtml(n)}</td>`; }).join('')}
                      </tr>`;
                    }).join('')}
                  </tbody>
                </table>
              </div>
            </div>
          `
          : '';

        return `
          <article class="plan-row" data-plan-id="${escapeHtml(plan.id)}">
            <div class="plan-identity">
              <div class="plan-sigla-row">
                <span class="plan-sigla">${escapeHtml(cleanSigla)}</span>
                <span class="plan-ambito">${escapeHtml(plan.area)} · ${escapeHtml(plan.regime_juridico)}</span>
              </div>
              <h3 class="plan-title">${escapeHtml(plan.nome)}</h3>
              <div class="plan-status-cluster" aria-label="Situação documental do plano">
                <span class="status-line" title="Disponibilidade da tabela remuneratória">
                  <span class="status-dot ${tMeta.dotClass}" aria-hidden="true"></span>
                  ${escapeHtml(plan.status_tabela)}
                </span>
                <span class="status-line" title="Situação de vigência e revisão">
                  <span class="status-dot ${vMeta.dotClass}" aria-hidden="true"></span>
                  ${escapeHtml(vMeta.label)}
                </span>
                ${adiHtml}
              </div>
            </div>

            <div class="plan-remun-col">
              <div class="plan-remun-type">${escapeHtml(tMeta.valueType)}</div>
              <p class="plan-remun-value">${escapeHtml(plan.faixa_resumo)}</p>
              <div class="plan-source-mini">
                Fonte: <a href="${escapeHtml(plan.url_tabela)}" target="_blank" rel="noopener noreferrer">${escapeHtml(plan.fonte_tabela)} ↗</a>
                · Ref. ${escapeHtml(DATA.metadata.baseDateBR)}
              </div>
            </div>

            <div class="plan-actions-col">
              <button type="button" class="btn btn-primary btn-sm" data-open-plan="${escapeHtml(plan.id)}">
                Abrir ficha →
              </button>
              <button
                type="button"
                class="btn btn-secondary btn-sm"
                data-toggle-compare="${escapeHtml(plan.id)}"
                aria-pressed="${isCompared ? 'true' : 'false'}"
              >
                ${isCompared ? '✓ Comparando' : '+ Comparar'}
              </button>
            </div>

            <details class="plan-cargos-details">
              <summary class="plan-cargos-summary">${escapeHtml(cargosSummaryLabel)}</summary>
              <div class="plan-cargos-body${matrix ? ' plan-cargos-split' : ''}">
                <div class="plan-cargos-col">
                  ${cargosBodyHtml}
                  ${progMiniHtml}
                </div>
                ${miniMatrixHtml}
              </div>
            </details>
          </article>
        `;
      }).join('');

      return `
        <section class="plan-group-section" aria-label="Grupo ${escapeHtml(groupName)}">
          <header class="plan-group-header">
            <h3 class="plan-group-title">${escapeHtml(groupName)}</h3>
            <span class="plan-group-count">${groupPlans.length} ${groupPlans.length === 1 ? 'plano' : 'planos'}</span>
          </header>
          <div class="plan-group-list">
            ${rowsHtml}
          </div>
        </section>
      `;
    }).join('');
  }

  /* ------------------------------------------------------------------------
     Drawer de Ficha Completa (4 Níveis)
     ------------------------------------------------------------------------ */

  function openPlanDrawer(planId, triggerEl) {
    const plan = DATA.plans.find(function (p) { return p.id === planId; });
    if (!plan) return;
    state.selectedPlanId = planId;
    state.activeDrawerTab = 'resumo';
    state.lastFocusedEl = triggerEl || document.activeElement;

    const backdrop = document.getElementById('drawer-backdrop');
    backdrop.hidden = false;
    document.body.style.overflow = 'hidden';

    renderDrawer();

    const panel = document.getElementById('drawer-panel');
    if (panel) panel.focus();
  }

  function closePlanDrawer() {
    const backdrop = document.getElementById('drawer-backdrop');
    if (backdrop.hidden) return;
    backdrop.hidden = true;
    document.body.style.overflow = '';
    state.selectedPlanId = null;

    if (state.lastFocusedEl && typeof state.lastFocusedEl.focus === 'function') {
      state.lastFocusedEl.focus();
    }
    state.lastFocusedEl = null;
  }

  function renderDrawer() {
    const plan = DATA.plans.find(function (p) { return p.id === state.selectedPlanId; });
    if (!plan) return;

    const tMeta = getTableStatusMeta(plan.status_tabela);
    const vMeta = getVigenciaMeta(plan.situacao_vigencia);
    const isCompared = state.compareIds.indexOf(plan.id) !== -1;
    const cleanSigla = formatDisplaySigla(plan.sigla);

    document.getElementById('drawer-sigla-wrap').innerHTML =
      `<span class="plan-sigla">${escapeHtml(cleanSigla)}</span> <span style="font-size:0.8rem;color:var(--ink-3);margin-left:6px;">${escapeHtml(plan.area)}</span>`;
    document.getElementById('drawer-title').textContent = plan.nome;

    const badgesEl = document.getElementById('drawer-badges');
    badgesEl.innerHTML = `
      <span class="status-line"><span class="status-dot ${tMeta.dotClass}" aria-hidden="true"></span>Tabela: ${escapeHtml(plan.status_tabela)}</span>
      <span class="status-line"><span class="status-dot ${vMeta.dotClass}" aria-hidden="true"></span>${escapeHtml(vMeta.label)}</span>
      ${hasAdiImpact(plan) ? `<span class="tag-inline ${getAdiTagClass(plan.impacto_adi_7218)}">ADI 7.218/PB: ${escapeHtml(plan.impacto_adi_7218)}</span>` : ''}
    `;

    const cmpBtn = document.getElementById('drawer-compare-btn');
    cmpBtn.setAttribute('aria-pressed', isCompared ? 'true' : 'false');
    cmpBtn.textContent = isCompared ? '✓ Comparando' : '+ Comparar';

    document.querySelectorAll('.drawer-tab').forEach(function (tab) {
      tab.setAttribute('aria-selected', tab.dataset.tab === state.activeDrawerTab ? 'true' : 'false');
    });

    const bodyEl = document.getElementById('drawer-body');

    if (state.activeDrawerTab === 'resumo') {
      const groupNote = plan.sigla !== cleanSigla ? ` · Grupo ${escapeHtml(plan.sigla)}` : '';
      bodyEl.innerHTML = `
        <div class="detail-section">
          <h3>Quadro de transparência dos dados (Nível 1)</h3>
          <div class="transparency-grid">
            <div class="transparency-item">
              <div class="transparency-label">Disponibilidade da tabela</div>
              <div class="transparency-value">${escapeHtml(plan.status_tabela)}</div>
            </div>
            <div class="transparency-item">
              <div class="transparency-label">Situação da revisão / vigência</div>
              <div class="transparency-value">${escapeHtml(plan.situacao_vigencia)}</div>
            </div>
            <div class="transparency-item">
              <div class="transparency-label">Data de referência legislativa</div>
              <div class="transparency-value">${escapeHtml(DATA.metadata.baseDateBR)} (Auditoria: ${escapeHtml(DATA.metadata.driveAuditCutoffBR)})</div>
            </div>
            <div class="transparency-item">
              <div class="transparency-label">Âmbito e regime jurídico</div>
              <div class="transparency-value">${escapeHtml(plan.ambito)} · ${escapeHtml(plan.regime_juridico)}${groupNote}</div>
            </div>
          </div>
        </div>

        <div class="detail-section">
          <h3>Enquadramento normativo principal</h3>
          <div class="callout-box">
            <div style="margin-bottom:8px;">
              <strong>Norma instituidora vigente:</strong> ${escapeHtml(plan.norma_base)}<br>
              <a href="${escapeHtml(plan.url_norma_base)}" target="_blank" rel="noopener noreferrer">Abrir norma instituidora no SAPL/DOE ↗</a>
            </div>
            <div>
              <strong>Última alteração consolidada (2025–2026):</strong> ${escapeHtml(plan.ultima_alteracao)}<br>
              <a href="${escapeHtml(plan.url_ultima_alteracao)}" target="_blank" rel="noopener noreferrer">Abrir norma alteradora oficial ↗</a>
            </div>
          </div>
        </div>

        <div class="detail-section">
          <h3>Alertas e ressalvas prioritárias</h3>
          <div class="callout-box ${hasAdiImpact(plan) ? 'callout-danger' : 'callout-warn'}">
            <strong>Ressalva de governança:</strong> ${escapeHtml(plan.alertas)}
          </div>
        </div>
      `;
      return;
    }

    if (state.activeDrawerTab === 'remuneracao') {
      const linkedRows = getLinkedSalaryRows(plan);
      const rowsHtml = linkedRows.length > 0
        ? `
          <div class="detail-section">
            <h3>Faixas nominais estruturadas (Nível 2 — Base 2026)</h3>
            <div class="table-wrap">
              <table class="data-table">
                <thead>
                  <tr>
                    <th>Cargo / Referência</th>
                    <th>Regime / Tipo</th>
                    <th>Inicial</th>
                    <th>Final</th>
                    <th>Fonte</th>
                  </tr>
                </thead>
                <tbody>
                  ${linkedRows.map(function (r) {
                    return `
                      <tr>
                        <td><strong>${escapeHtml(r.cargo)}</strong></td>
                        <td>${escapeHtml(r.regime)}</td>
                        <td>${escapeHtml(formatBRL(r.inicial))}</td>
                        <td>${escapeHtml(formatBRL(r.final))}</td>
                        <td><a href="${escapeHtml(r.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(r.fonte)} ↗</a></td>
                      </tr>
                    `;
                  }).join('')}
                </tbody>
              </table>
            </div>
          </div>
        `
        : `
          <div class="callout-box callout-info">
            <strong>Tabela nominal estruturada por cargo não cadastrada nesta ficha:</strong> ${escapeHtml(tMeta.disclaimer)}
          </div>
        `;

      bodyEl.innerHTML = `
        <div class="detail-section">
          <h3>Tipo de valor apresentado e ressalva</h3>
          <div class="callout-box ${tMeta.isNominal ? '' : 'callout-warn'}">
            <div style="font-weight:700;margin-bottom:4px;">${escapeHtml(tMeta.valueType)}</div>
            <div style="margin-bottom:8px;">${escapeHtml(tMeta.disclaimer)}</div>
            <div><strong>Referência resumida:</strong> ${escapeHtml(plan.faixa_resumo)}</div>
            <div style="margin-top:8px;">
              <strong>Fonte oficial:</strong>
              <a href="${escapeHtml(plan.url_tabela)}" target="_blank" rel="noopener noreferrer">${escapeHtml(plan.fonte_tabela)} ↗</a>
              · Data-base: ${escapeHtml(DATA.metadata.baseDateBR)}
            </div>
          </div>
        </div>
        ${rowsHtml}
        <div class="detail-section">
          <h3>Observações sobre parcelas e limitações</h3>
          <div class="callout-box">${escapeHtml(plan.alertas)}</div>
        </div>
      `;
      return;
    }

    if (state.activeDrawerTab === 'evolucao') {
      const rules = DATA.progressionRules || {};
      let progRule = rules[plan.sigla] || null;
      if (!progRule && plan.sigla === 'UEPB' && plan.nome && plan.nome.toLowerCase().indexOf('técnico') !== -1) {
        progRule = rules['UEPB-TAE'] || null;
      }

      const tempoLabel = (progRule && (progRule.tempo || progRule.intersticio)) || 'Conforme interstício da norma-base';
      const graduacaoLabel = (progRule && progRule.graduacao) || 'Escolaridade do cargo + titulação / capacitação prevista em lei';
      const horizontalDesc = (progRule && progRule.horizontal) || plan.evolucao;
      const verticalDesc = (progRule && progRule.vertical) || 'Mudança de classe mediante qualificação, titulação ou mérito';
      const estagioDesc = (progRule && progRule.estagio_probatorio) || 'Regra geral: exige conclusão do estágio probatório (3 anos) e estabilidade para efetivação.';
      const requisitosDesc = (progRule && progRule.requisitos) || 'Avaliação de Desempenho (AED) satisfatória e requisitos da lei-base.';

      let drawerMatrix = (progRule && progRule.matriz) || null;
      if (!drawerMatrix) {
        const txt = `${plan.evolucao || ''} ${plan.faixa_resumo || ''}`;
        const romans = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X'];
        const letters = ['A', 'B', 'C', 'D', 'E', 'F', 'G'];
        const mClass = txt.match(/([A-G])\s*[–\-a]\s*([A-G])/i);
        const mNivel = txt.match(/\b(I|II|III|IV|V|VI|VII|VIII|IX|X)\s*[–\-a]\s*(I|II|III|IV|V|VI|VII|VIII|IX|X)\b/);
        if (mClass && mNivel) {
          const c1 = letters.indexOf(mClass[1].toUpperCase());
          const c2 = letters.indexOf(mClass[2].toUpperCase());
          const n1 = romans.indexOf(mNivel[1]);
          const n2 = romans.indexOf(mNivel[2]);
          if (c1 !== -1 && c2 >= c1 && n1 !== -1 && n2 >= n1) {
            drawerMatrix = {
              classes: letters.slice(c1, c2 + 1).reverse(),
              niveis: romans.slice(n1, n2 + 1)
            };
          }
        }
      }

      const matrixHtml = drawerMatrix
        ? `
          <div class="detail-section">
            <div class="prog-matrix-box">
              <div class="prog-matrix-head">
                <div class="prog-matrix-title">Matriz de Progressão na Carreira</div>
                <div class="prog-matrix-sub">Uma posição combina classe e nível de referência · ${escapeHtml((progRule && progRule.fonte_matriz) || plan.norma_base)}</div>
              </div>
              <div class="prog-matrix-axis-h">PROGRESSÃO HORIZONTAL · MUDANÇA DE NÍVEL →</div>
              <div class="prog-matrix-scroll">
                <table class="prog-matrix-table" aria-label="Matriz de progressão classe por nível">
                  <thead>
                    <tr>
                      <th class="prog-matrix-corner">Classe ↑ / Nível →</th>
                      ${drawerMatrix.niveis.map(function (n) {
                        return `<th class="prog-matrix-col-head">${escapeHtml(n)}</th>`;
                      }).join('')}
                    </tr>
                  </thead>
                  <tbody>
                    ${drawerMatrix.classes.map(function (c) {
                      return `
                        <tr>
                          <th class="prog-matrix-row-head">${escapeHtml(c)}</th>
                          ${drawerMatrix.niveis.map(function (n) {
                            return `<td class="prog-matrix-cell">${escapeHtml(c)}-${escapeHtml(n)}</td>`;
                          }).join('')}
                        </tr>
                      `;
                    }).join('')}
                  </tbody>
                </table>
              </div>
              <div class="prog-matrix-legend">
                <strong>COMO LER:</strong>
                <span><strong>Horizontal:</strong> A-I → A-II (mesma classe, outro nível · por tempo e AED)</span>
                <span><strong>Vertical:</strong> A-I → B-I (outra classe, mesmo nível · por qualificação/graduação)</span>
              </div>
            </div>
          </div>
        `
        : '';

      bodyEl.innerHTML = `
        <div class="detail-section">
          <h3>Diagrama de Evolução Funcional${progRule ? ` (${escapeHtml(progRule.status)})` : ''}</h3>

          <div class="prog-meta-pills">
            <div class="prog-meta-pill">
              <span class="prog-meta-pill-label">Tempo / Interstício</span>
              <span class="prog-meta-pill-val">${escapeHtml(tempoLabel)}</span>
            </div>
            <div class="prog-meta-pill">
              <span class="prog-meta-pill-label">Nível de Graduação / Titulação</span>
              <span class="prog-meta-pill-val">${escapeHtml(graduacaoLabel)}</span>
            </div>
          </div>

          <div class="prog-track">
            <div class="prog-track-title">PROGRESSÃO HORIZONTAL (mudança de nível →)</div>
            <div class="prog-steps">
              <div class="prog-step">
                <span class="prog-step-num">1</span>
                <div class="prog-step-text"><strong>Tempo / Interstício</strong><span>${escapeHtml(tempoLabel)}</span></div>
              </div>
              <span class="prog-step-arrow" aria-hidden="true">→</span>
              <div class="prog-step">
                <span class="prog-step-num">2</span>
                <div class="prog-step-text"><strong>Critério</strong><span>${escapeHtml(horizontalDesc)}</span></div>
              </div>
              <span class="prog-step-arrow" aria-hidden="true">→</span>
              <div class="prog-step prog-step-result">
                <span class="prog-step-num">3</span>
                <div class="prog-step-text"><strong>Resultado</strong><span>Avanço de Nível / Referência</span></div>
              </div>
            </div>
          </div>

          <div class="prog-track prog-track-vertical">
            <div class="prog-track-title">PROMOÇÃO VERTICAL (mudança de classe ↑)</div>
            <div class="prog-steps">
              <div class="prog-step">
                <span class="prog-step-num">1</span>
                <div class="prog-step-text"><strong>Graduação / Titulação</strong><span>${escapeHtml(graduacaoLabel)}</span></div>
              </div>
              <span class="prog-step-arrow" aria-hidden="true">→</span>
              <div class="prog-step">
                <span class="prog-step-num">2</span>
                <div class="prog-step-text"><strong>Requisitos</strong><span>${escapeHtml(verticalDesc)}</span></div>
              </div>
              <span class="prog-step-arrow" aria-hidden="true">→</span>
              <div class="prog-step prog-step-result">
                <span class="prog-step-num">3</span>
                <div class="prog-step-text"><strong>Resultado</strong><span>Mudança de Classe</span></div>
              </div>
            </div>
          </div>
        </div>

        ${matrixHtml}

        <div class="detail-section">
          <div class="prog-ref-grid">
            <div class="prog-ref-card">
              <div class="prog-ref-title">Estágio Probatório e Requisitos</div>
              <p>${escapeHtml(estagioDesc)}</p>
              <p class="prog-ref-sub"><strong>Requisitos:</strong> ${escapeHtml(requisitosDesc)}</p>
            </div>
            <div class="prog-ref-card">
              <div class="prog-ref-title">Base Legal Subsidiária (Nível 3 GEDIV-PB)</div>
              <p>Para servidores estatutários da Administração Direta e autarquias, aplicam-se subsidiariamente as regras da <strong>Lei Complementar nº 58/2003</strong>.</p>
              <button type="button" class="btn btn-secondary btn-sm" id="drawer-go-direitos" style="margin-top:8px;">Abrir guia de Direitos e vantagens →</button>
            </div>
          </div>
        </div>
      `;
      return;
    }

    const hist = Array.isArray(plan.historico_normativo) ? plan.historico_normativo : [];
    bodyEl.innerHTML = `
      <div class="detail-section">
        <h3>Linha do tempo normativa e judicial (Nível 4)</h3>
        ${hist.length > 0 ? `
          <ol class="timeline-list">
            ${hist.map(function (item) {
              return `
                <li class="timeline-item">
                  <div class="timeline-date">${escapeHtml(formatDateBR(item.data))}</div>
                  <div class="timeline-norma">${escapeHtml(item.norma)}</div>
                  <div class="timeline-efeito">${escapeHtml(item.efeito)}</div>
                </li>
              `;
            }).join('')}
          </ol>
        ` : '<p>Sem registros históricos adicionais cadastrados.</p>'}
      </div>

      <div class="detail-section">
        <h3>Impacto STF — ADI 7.218/PB</h3>
        <div class="callout-box ${hasAdiImpact(plan) ? 'callout-danger' : ''}">
          <strong>Status:</strong> ${escapeHtml(plan.impacto_adi_7218)}
        </div>
      </div>

      <div class="detail-section">
        <h3>Ressalvas completas da auditoria</h3>
        <div class="callout-box callout-warn">
          ${escapeHtml(plan.alertas)}
        </div>
      </div>
    `;
  }

  /* ------------------------------------------------------------------------
     Comparação de Carreiras
     ------------------------------------------------------------------------ */

  function toggleCompare(planId) {
    const idx = state.compareIds.indexOf(planId);
    const plan = DATA.plans.find(function (p) { return p.id === planId; });
    if (!plan) return;
    const cleanSigla = formatDisplaySigla(plan.sigla);

    if (idx !== -1) {
      state.compareIds.splice(idx, 1);
      showToast(`${cleanSigla} removida da comparação.`);
    } else {
      if (state.compareIds.length >= MAX_COMPARE) {
        showToast(`Limite de ${MAX_COMPARE} carreiras atingido. Remova uma para adicionar outra.`);
        return;
      }
      state.compareIds.push(planId);
      showToast(`${cleanSigla} adicionada à comparação (${state.compareIds.length}/${MAX_COMPARE}).`);
    }

    safeSaveCompare(state.compareIds);
    updateCompareIndicators();
    renderCatalog();
    if (state.selectedPlanId) renderDrawer();
    if (state.activeView === 'comparar') renderCompareView();
  }

  function updateCompareIndicators() {
    const count = state.compareIds.length;
    document.getElementById('nav-compare-count').textContent = String(count);
    document.getElementById('mobile-compare-count').textContent = String(count);

    const tray = document.getElementById('compare-tray');
    const info = document.getElementById('compare-tray-info');

    if (count > 0 && state.activeView === 'catalogo') {
      tray.hidden = false;
      const siglas = state.compareIds.map(function (id) {
        const p = DATA.plans.find(function (x) { return x.id === id; });
        return p ? formatDisplaySigla(p.sigla) : id;
      });
      info.innerHTML = `<strong>${count}/${MAX_COMPARE} selecionadas para comparar:</strong> <span>${escapeHtml(siglas.join(' · '))}</span>`;
    } else {
      tray.hidden = true;
    }
  }

  function renderCompareView() {
    const selectEl = document.getElementById('compare-add-select');
    const pillsEl = document.getElementById('compare-selected-pills');
    const contentEl = document.getElementById('compare-content');
    const exportBtn = document.getElementById('btn-export-compare-csv');

    const sortedPlans = DATA.plans.slice().sort(function (a, b) {
      return a.nome.localeCompare(b.nome, 'pt-BR');
    });
    selectEl.innerHTML = '<option value="">Escolha uma carreira para comparar (máx. 4)...</option>' +
      sortedPlans.map(function (p) {
        const disabled = state.compareIds.indexOf(p.id) !== -1 ? ' disabled' : '';
        return `<option value="${escapeHtml(p.id)}"${disabled}>${escapeHtml(formatDisplaySigla(p.sigla))} — ${escapeHtml(p.nome)}</option>`;
      }).join('');

    const selectedPlans = state.compareIds
      .map(function (id) { return DATA.plans.find(function (p) { return p.id === id; }); })
      .filter(Boolean);

    exportBtn.disabled = selectedPlans.length === 0;

    if (selectedPlans.length === 0) {
      pillsEl.innerHTML = '<span style="font-size:0.84rem;color:var(--ink-3);">Nenhuma carreira selecionada. Use o seletor acima ou clique em "+ Comparar" no catálogo.</span>';
      contentEl.innerHTML = `
        <div class="empty-state">
          <h3>Selecione carreiras para iniciar a comparação</h3>
          <p>Você pode escolher até 4 planos de carreira para analisar lado a lado disponibilidade de tabela, regime jurídico, evolução funcional e ressalvas oficiais.</p>
          <button type="button" class="btn btn-primary" id="btn-compare-sample">Carregar exemplo (GAJ × OSPB × DETRAN)</button>
        </div>
      `;
      return;
    }

    pillsEl.innerHTML = selectedPlans.map(function (p) {
      return `
        <span class="filter-chip">
          <span><strong>${escapeHtml(formatDisplaySigla(p.sigla))}</strong> · ${escapeHtml(p.nome)}</span>
          <button type="button" data-remove-compare="${escapeHtml(p.id)}" aria-label="Remover ${escapeHtml(p.nome)} da comparação">×</button>
        </span>
      `;
    }).join('');

    const rows = [
      {
        label: 'Âmbito e área',
        render: function (p) { return `${escapeHtml(p.ambito)}<br><span style="color:var(--ink-3)">${escapeHtml(p.area)}</span>`; }
      },
      {
        label: 'Regime jurídico',
        render: function (p) { return escapeHtml(p.regime_juridico); }
      },
      {
        label: 'Situação de revisão / vigência',
        render: function (p) {
          const v = getVigenciaMeta(p.situacao_vigencia);
          return `<span class="status-line"><span class="status-dot ${v.dotClass}" aria-hidden="true"></span>${escapeHtml(v.label)}</span>`;
        }
      },
      {
        label: 'Disponibilidade e tipo da tabela',
        render: function (p) {
          const t = getTableStatusMeta(p.status_tabela);
          return `<span class="status-line"><span class="status-dot ${t.dotClass}" aria-hidden="true"></span>${escapeHtml(p.status_tabela)}</span><div style="font-size:0.78rem;color:var(--ink-3);margin-top:4px;">${escapeHtml(t.valueType)}</div>`;
        }
      },
      {
        label: 'Referência remuneratória',
        render: function (p) {
          const t = getTableStatusMeta(p.status_tabela);
          const warnNote = !t.isNominal
            ? `<div style="font-size:0.76rem;color:var(--text-warn);margin-top:6px;"><strong>Atenção:</strong> ${escapeHtml(t.disclaimer)}</div>`
            : '';
          return `<div>${escapeHtml(p.faixa_resumo)}</div>${warnNote}`;
        }
      },
      {
        label: 'Evolução funcional',
        render: function (p) { return escapeHtml(p.evolucao); }
      },
      {
        label: 'Norma base e última alteração',
        render: function (p) {
          return `
            <div><a href="${escapeHtml(p.url_norma_base)}" target="_blank" rel="noopener noreferrer">${escapeHtml(p.norma_base)} ↗</a></div>
            <div style="margin-top:4px;font-size:0.8rem;color:var(--ink-3);">Última: <a href="${escapeHtml(p.url_ultima_alteracao)}" target="_blank" rel="noopener noreferrer">${escapeHtml(p.ultima_alteracao)} ↗</a></div>
          `;
        }
      },
      {
        label: 'Impacto STF ADI 7.218/PB',
        render: function (p) {
          return `<span class="tag-inline ${getAdiTagClass(p.impacto_adi_7218)}">${escapeHtml(p.impacto_adi_7218)}</span>`;
        }
      },
      {
        label: 'Fonte oficial da tabela',
        render: function (p) {
          return `<a href="${escapeHtml(p.url_tabela)}" target="_blank" rel="noopener noreferrer">${escapeHtml(p.fonte_tabela)} ↗</a><div style="font-size:0.75rem;color:var(--ink-3);margin-top:3px;">Ref. ${escapeHtml(DATA.metadata.baseDateBR)}</div>`;
        }
      },
      {
        label: 'Alertas e ressalvas',
        render: function (p) { return `<span style="font-size:0.82rem;color:var(--ink-2);">${escapeHtml(p.alertas)}</span>`; }
      }
    ];

    contentEl.innerHTML = `
      <div class="table-wrap">
        <table class="data-table compare-table">
          <thead>
            <tr>
              <th class="compare-row-label">Critério comparado</th>
              ${selectedPlans.map(function (p) {
                return `
                  <th class="compare-col-head">
                    <div class="plan-sigla" style="margin-bottom:4px;">${escapeHtml(formatDisplaySigla(p.sigla))}</div>
                    <div style="font-size:0.92rem;color:var(--ink-1);text-transform:none;letter-spacing:0;">${escapeHtml(p.nome)}</div>
                    <div style="margin-top:8px;display:flex;gap:6px;">
                      <button type="button" class="btn btn-secondary btn-sm" data-open-plan="${escapeHtml(p.id)}">Abrir ficha</button>
                      <button type="button" class="btn btn-ghost btn-sm" data-remove-compare="${escapeHtml(p.id)}">Remover</button>
                    </div>
                  </th>
                `;
              }).join('')}
            </tr>
          </thead>
          <tbody>
            ${rows.map(function (row) {
              return `
                <tr>
                  <th class="compare-row-label" scope="row">${escapeHtml(row.label)}</th>
                  ${selectedPlans.map(function (p) { return `<td>${row.render(p)}</td>`; }).join('')}
                </tr>
              `;
            }).join('')}
          </tbody>
        </table>
      </div>
    `;
  }

  /* ------------------------------------------------------------------------
     Direitos e Vantagens + Governança
     ------------------------------------------------------------------------ */

  function renderDireitosView() {
    const grid = document.getElementById('direitos-grid');
    const lawsGrid = document.getElementById('laws-grid');
    if (!grid || !lawsGrid || !DATA) return;

    const fieldLabels = [
      ['quemTemDireito', 'Quem tem direito'],
      ['requisitos', 'Requisitos'],
      ['documentos', 'Documentos exigidos'],
      ['formaCalculo', 'Forma de cálculo / duração'],
      ['baseLegal', 'Base legal'],
      ['dataInicio', 'Início da vigência'],
      ['impedimentos', 'Impedimentos'],
      ['acumulacao', 'Acumulação'],
      ['procedimento', 'Procedimento'],
      ['unidadeResponsavel', 'Unidade responsável'],
      ['prazoAnalise', 'Prazo de análise'],
      ['recurso', 'Recurso / contestação'],
      ['historicoAlteracoes', 'Histórico de alterações']
    ];

    grid.innerHTML = (DATA.direitosGerais || []).map(function (d) {
      return `
        <article class="direito-card">
          <span class="tag-inline tag-info">Ficha padronizada · 14 campos GEDIV-PB</span>
          <h3>${escapeHtml(d.nome)}</h3>
          <div class="direito-fields-grid">
            ${fieldLabels.map(function (pair) {
              return `
                <div class="direito-field">
                  <div class="direito-field-label">${escapeHtml(pair[1])}</div>
                  <div class="direito-field-value">${escapeHtml(d[pair[0]] || '—')}</div>
                </div>
              `;
            }).join('')}
          </div>
        </article>
      `;
    }).join('');

    lawsGrid.innerHTML = (DATA.transversalLaws || []).map(function (law) {
      return `
        <article class="law-card">
          <div style="font-size:0.75rem;font-weight:600;color:var(--ink-3);">${escapeHtml(formatDateBR(law.data))}</div>
          <div style="font-size:0.94rem;font-weight:700;color:var(--pb-navy-deep);">${escapeHtml(law.numero)}</div>
          <div style="font-size:0.85rem;color:var(--ink-2);">${escapeHtml(law.resumo)}</div>
          <a href="${escapeHtml(law.url)}" target="_blank" rel="noopener noreferrer">Abrir texto oficial ↗</a>
        </article>
      `;
    }).join('');
  }

  function renderGovernancaView() {
    const modelBody = document.getElementById('model-table-body');
    const auditBody = document.getElementById('audit-table-body');
    if (!modelBody || !auditBody || !DATA) return;

    modelBody.innerHTML = (DATA.fourLevelModel || []).map(function (row) {
      return `
        <tr>
          <td><strong>${escapeHtml(row.nivel)}</strong></td>
          <td>${escapeHtml(row.escopo)}</td>
          <td>${escapeHtml(row.diferencialVsPiaui)}</td>
          <td><span class="tag-inline tag-info">${escapeHtml(row.status)}</span></td>
        </tr>
      `;
    }).join('');

    auditBody.innerHTML = (DATA.auditGovernance || []).map(function (row) {
      const isOk = row.status === 'Resolvido';
      return `
        <tr>
          <td><strong>${escapeHtml(row.prioridade)}</strong></td>
          <td>${escapeHtml(row.planos)}</td>
          <td><span class="status-line"><span class="status-dot ${isOk ? 'dot-ok' : 'dot-warn'}" aria-hidden="true"></span>${escapeHtml(row.status)}</span></td>
          <td>${escapeHtml(row.situacao)}</td>
          <td>${escapeHtml(row.acao)}</td>
          <td><a href="${escapeHtml(row.url)}" target="_blank" rel="noopener noreferrer">Fonte ↗</a></td>
        </tr>
      `;
    }).join('');
  }

  /* ------------------------------------------------------------------------
     Exportação CSV / JSON
     ------------------------------------------------------------------------ */

  function plansToCSV(plans) {
    const headers = [
      'ID', 'Sigla', 'Plano', 'Âmbito', 'Regime Jurídico',
      'Situação Vigência/Revisão', 'Disponibilidade Tabela',
      'Impacto ADI 7.218/PB', 'Norma Base', 'Última Alteração',
      'Referência Remuneratória', 'Fonte Oficial', 'URL Fonte', 'Alertas'
    ];
    const esc = function (v) {
      const s = String(v === null || v === undefined ? '' : v).replace(/"/g, '""');
      return `"${s}"`;
    };
    const lines = [headers.map(esc).join(';')];
    plans.forEach(function (p) {
      lines.push([
        p.id, p.sigla, p.nome, p.ambito, p.regime_juridico,
        p.situacao_vigencia, p.status_tabela, p.impacto_adi_7218,
        p.norma_base, p.ultima_alteracao, p.faixa_resumo,
        p.fonte_tabela, p.url_tabela, p.alertas
      ].map(esc).join(';'));
    });
    return '\uFEFF' + lines.join('\r\n');
  }

  /* ------------------------------------------------------------------------
     Navegação entre views
     ------------------------------------------------------------------------ */

  function switchView(viewName) {
    const valid = ['catalogo', 'comparar', 'direitos', 'governanca'];
    if (valid.indexOf(viewName) === -1) viewName = 'catalogo';
    state.activeView = viewName;

    valid.forEach(function (v) {
      const sec = document.getElementById(`view-${v}`);
      if (sec) sec.hidden = v !== viewName;
    });

    const metricsBand = document.getElementById('metrics-band');
    if (metricsBand) metricsBand.hidden = viewName !== 'catalogo';

    document.querySelectorAll('.nav-btn[data-view]').forEach(function (btn) {
      if (btn.dataset.view === viewName) {
        btn.setAttribute('aria-current', 'page');
      } else {
        btn.removeAttribute('aria-current');
      }
    });

    const mobilePanel = document.getElementById('mobile-nav-panel');
    const mobileBtn = document.getElementById('mobile-menu-btn');
    if (mobilePanel) mobilePanel.classList.remove('is-open');
    if (mobileBtn) mobileBtn.setAttribute('aria-expanded', 'false');

    if (viewName === 'comparar') renderCompareView();
    updateCompareIndicators();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  /* ------------------------------------------------------------------------
     Inicialização e Event Listeners
     ------------------------------------------------------------------------ */

  function bindEvents() {
    document.querySelectorAll('.nav-btn[data-view]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        switchView(btn.dataset.view);
      });
    });

    document.getElementById('brand-home-link').addEventListener('click', function (e) {
      e.preventDefault();
      switchView('catalogo');
    });

    const mobileBtn = document.getElementById('mobile-menu-btn');
    const mobilePanel = document.getElementById('mobile-nav-panel');
    mobileBtn.addEventListener('click', function () {
      const open = mobilePanel.classList.toggle('is-open');
      mobileBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });

    const searchInput = document.getElementById('search-input');
    const searchClearBtn = document.getElementById('search-clear-btn');
    searchInput.addEventListener('input', function () {
      state.search = searchInput.value;
      searchClearBtn.hidden = !state.search;
      renderCatalog();
    });
    searchClearBtn.addEventListener('click', function () {
      state.search = '';
      searchInput.value = '';
      searchClearBtn.hidden = true;
      searchInput.focus();
      renderCatalog();
    });

    document.getElementById('filter-ambito').addEventListener('change', function (e) {
      state.ambito = e.target.value;
      renderCatalog();
    });
    document.getElementById('filter-status').addEventListener('change', function (e) {
      state.statusTabela = e.target.value;
      renderCatalog();
    });
    document.getElementById('filter-vigencia').addEventListener('change', function (e) {
      state.vigencia = e.target.value;
      renderCatalog();
    });
    document.getElementById('filter-adi').addEventListener('change', function (e) {
      state.adiFilter = e.target.value;
      renderCatalog();
    });
    document.getElementById('sort-select').addEventListener('change', function (e) {
      state.sortBy = e.target.value;
      renderCatalog();
    });

    document.getElementById('btn-empty-clear').addEventListener('click', function () {
      clearAllFilters(false);
    });

    document.getElementById('active-chips').addEventListener('click', function (e) {
      const clearBtn = e.target.closest('#btn-chips-clear-all');
      if (clearBtn) {
        clearAllFilters(false);
        return;
      }
      const rem = e.target.closest('[data-remove-filter]');
      if (!rem) return;
      const key = rem.dataset.removeFilter;
      if (key === 'search') {
        state.search = '';
        searchInput.value = '';
        searchClearBtn.hidden = true;
      } else if (key === 'ambito') {
        state.ambito = '';
        document.getElementById('filter-ambito').value = '';
      } else if (key === 'statusTabela') {
        state.statusTabela = '';
        document.getElementById('filter-status').value = '';
      } else if (key === 'vigencia') {
        state.vigencia = '';
        document.getElementById('filter-vigencia').value = '';
      } else if (key === 'adiFilter') {
        state.adiFilter = 'all';
        document.getElementById('filter-adi').value = 'all';
      }
      renderCatalog();
    });

    document.getElementById('btn-export-csv').addEventListener('click', function () {
      const list = getFilteredPlans();
      if (list.length === 0) return;
      triggerDownload(plansToCSV(list), 'pccr_paraiba_filtrado.csv', 'text/csv;charset=utf-8');
    });
    document.getElementById('btn-export-json').addEventListener('click', function () {
      const list = getFilteredPlans();
      if (list.length === 0) return;
      const payload = JSON.stringify({
        metadata: DATA.metadata,
        exportedCount: list.length,
        plans: list
      }, null, 2);
      triggerDownload(payload, 'pccr_paraiba_filtrado.json', 'application/json;charset=utf-8');
    });

    document.getElementById('cards-grid').addEventListener('click', function (e) {
      const openBtn = e.target.closest('[data-open-plan]');
      if (openBtn) {
        openPlanDrawer(openBtn.dataset.openPlan, openBtn);
        return;
      }
      const cmpBtn = e.target.closest('[data-toggle-compare]');
      if (cmpBtn) {
        toggleCompare(cmpBtn.dataset.toggleCompare);
      }
    });

    document.getElementById('btn-tray-clear').addEventListener('click', function () {
      state.compareIds = [];
      safeSaveCompare([]);
      updateCompareIndicators();
      renderCatalog();
      showToast('Seleção de comparação limpa.');
    });
    document.getElementById('btn-tray-open').addEventListener('click', function () {
      switchView('comparar');
    });

    document.getElementById('btn-compare-add').addEventListener('click', function () {
      const sel = document.getElementById('compare-add-select');
      if (!sel.value) {
        showToast('Selecione uma carreira na lista antes de adicionar.');
        return;
      }
      toggleCompare(sel.value);
    });

    document.getElementById('btn-back-catalog-from-compare').addEventListener('click', function () {
      switchView('catalogo');
    });

    document.getElementById('btn-clear-compare').addEventListener('click', function () {
      state.compareIds = [];
      safeSaveCompare([]);
      updateCompareIndicators();
      renderCompareView();
      renderCatalog();
      showToast('Seleção de comparação limpa.');
    });

    document.getElementById('btn-export-compare-csv').addEventListener('click', function () {
      const selectedPlans = state.compareIds
        .map(function (id) { return DATA.plans.find(function (p) { return p.id === id; }); })
        .filter(Boolean);
      if (selectedPlans.length === 0) return;
      triggerDownload(plansToCSV(selectedPlans), 'pccr_paraiba_comparacao.csv', 'text/csv;charset=utf-8');
    });

    document.getElementById('view-comparar').addEventListener('click', function (e) {
      const rem = e.target.closest('[data-remove-compare]');
      if (rem) {
        toggleCompare(rem.dataset.removeCompare);
        return;
      }
      const openBtn = e.target.closest('[data-open-plan]');
      if (openBtn) {
        openPlanDrawer(openBtn.dataset.openPlan, openBtn);
        return;
      }
      if (e.target.closest('#btn-compare-sample')) {
        state.compareIds = ['gaj', 'ospb', 'detran'].filter(function (id) {
          return DATA.plans.some(function (p) { return p.id === id; });
        });
        safeSaveCompare(state.compareIds);
        updateCompareIndicators();
        renderCompareView();
        renderCatalog();
        showToast('Exemplo comparativo carregado.');
      }
    });

    document.getElementById('drawer-back-btn').addEventListener('click', closePlanDrawer);
    document.getElementById('drawer-close-btn').addEventListener('click', closePlanDrawer);
    document.getElementById('drawer-backdrop').addEventListener('click', function (e) {
      if (e.target === e.currentTarget) closePlanDrawer();
    });
    document.getElementById('drawer-compare-btn').addEventListener('click', function () {
      if (state.selectedPlanId) toggleCompare(state.selectedPlanId);
    });

    document.querySelectorAll('.drawer-tab').forEach(function (tab) {
      tab.addEventListener('click', function () {
        state.activeDrawerTab = tab.dataset.tab;
        renderDrawer();
      });
    });

    document.getElementById('drawer-body').addEventListener('click', function (e) {
      if (e.target.closest('#drawer-go-direitos')) {
        closePlanDrawer();
        switchView('direitos');
      }
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && state.selectedPlanId) {
        closePlanDrawer();
      }
    });
  }

  function init() {
    const errEl = document.getElementById('global-error');
    if (!window.PCCR_DATA || !Array.isArray(window.PCCR_DATA.plans)) {
      errEl.hidden = false;
      errEl.textContent = 'Erro ao carregar a base consolidada (data.js). Verifique se o arquivo data.js está disponível no mesmo diretório.';
      document.getElementById('results-count').textContent = 'Base indisponível.';
      return;
    }

    DATA = window.PCCR_DATA;
    state.compareIds = safeLoadCompare().filter(function (id) {
      return DATA.plans.some(function (p) { return p.id === id; });
    });

    document.getElementById('meta-base-date').textContent = DATA.metadata.baseDateBR || '01/12/2026';
    const auditEl = document.getElementById('meta-audit-date');
    if (auditEl) auditEl.textContent = `${DATA.metadata.driveAuditCutoffBR || '21/08/2026'} · GEDIV / SEAD-PI`;
    if (DATA.metadata.portalTransparenciaUrl) {
      document.getElementById('meta-master-link').href = DATA.metadata.portalTransparenciaUrl;
    }

    renderKPIs();
    populateFilterOptions();
    renderCatalog();
    renderDireitosView();
    renderGovernancaView();
    updateCompareIndicators();
    bindEvents();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
