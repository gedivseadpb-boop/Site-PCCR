/**
 * Portal PCCR da Paraíba | SEAD · DEREH · GEDIV
 * Aplicação estática pura (HTML/CSS/JS) — Catálogo, Fichas em 5 Abas,
 * Comparador Seguro, Direitos, Governança e Glossário
 */
(function () {
  'use strict';

  const MAX_COMPARE = 4;
  const STORAGE_KEY = 'pccr_pb_compare_v3';

  const FEATURED_SIGLAS = new Set([
    'ATI-1300', 'ANS-900', 'ACI-1800', 'CEHAP', 'DPS-1600',
    'FAP-1300', 'INTERPA', 'MAG', 'OSPB', 'GPC-600', 'GAJ-1700',
    'PPGG-1100', 'SAT-1900', 'SFT', 'SEI-2000', 'SSA', 'AST'
  ]);

  const DATA_STATE_LEGEND = [
    {
      dotClass: 'dot-ok',
      label: 'Tabela nominal 2026 disponível',
      meaning: 'Valores oficiais de 2026 disponíveis para consulta direta por cargo, classe e nível/referência na aba "2. Minha Remuneração".'
    },
    {
      dotClass: 'dot-info',
      label: 'Reajuste linear (+10%) sem nova tabela publicada',
      meaning: 'A Lei nº 14.381/2026 prevê reajuste linear, sem nova tabela nominal consolidada publicada pela SEAD; confira na lei-base e no órgão.'
    },
    {
      dotClass: 'dot-warn',
      label: 'Anexo oficial do próprio órgão',
      meaning: 'Os valores constam em publicação oficial do respectivo órgão ou Poder e ainda não estão integrados à consulta por nível neste portal.'
    },
    {
      dotClass: 'dot-warn',
      label: 'Implantação futura (2027)',
      meaning: 'Lei sancionada com vigência financeira prevista para 2027, sem tabela monetária publicada em anexo.'
    },
    {
      dotClass: 'dot-neutral',
      label: 'Referência anterior publicada (2024)',
      meaning: 'Última tabela oficial publicada é de 2024 (regime CLT), sem ato posterior de reajuste localizado.'
    },
    {
      dotClass: 'dot-danger',
      label: 'Em consolidação oficial',
      meaning: 'Informação remuneratória ainda não consolidada em tabela oficial; consulte a legislação e o setor de pessoal do órgão.'
    }
  ];

  const state = {
    activeView: 'catalogo',
    search: '',
    recorte: 'all',
    ambito: '',
    statusTabela: '',
    vigencia: '',
    adiFilter: 'all',
    sortBy: 'nome',
    auditFilter: 'all',
    glossaryQuery: '',
    selectedPlanId: null,
    activeDrawerTab: 'resumo',
    activeProgSubgroup: {},
    remunSelection: {},
    compareIds: [],
    lastFocusedEl: null
  };

  let DATA = null;

  /* ------------------------------------------------------------------------
     Utilitários seguros (sem padrões especiais de replace com $)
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

  function formatMoneyInline(str) {
    return escapeHtml(str).replace(/R\$\s+/g, function () {
      return 'R$\u00A0';
    });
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

  function getSiglaDescription(sigla) {
    const clean = formatDisplaySigla(sigla);
    const map = (DATA && DATA.siglaDescriptions) || {};
    return map[clean] || map[sigla] || '';
  }

  function formatBRL(val) {
    if (typeof val !== 'number' || Number.isNaN(val)) return '—';
    return val.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' }).replace(/\s+/g, '\u00A0');
  }

  function formatDateBR(iso) {
    if (!iso || typeof iso !== 'string') return '—';
    const parts = iso.split('-');
    if (parts.length === 3) return `${parts[2]}/${parts[1]}/${parts[0]}`;
    return iso;
  }

  function safeLoadCompare() {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY) || window.localStorage.getItem('pccr_pb_compare_v2');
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

  let activeToastTimer = null;
  function showToast(message) {
    const region = document.getElementById('toast-region');
    if (!region) return;
    if (activeToastTimer) {
      window.clearTimeout(activeToastTimer);
      activeToastTimer = null;
    }
    region.innerHTML = '';
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = message;
    region.appendChild(toast);
    activeToastTimer = window.setTimeout(function () {
      region.innerHTML = '';
      activeToastTimer = null;
    }, 3200);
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
      window.setTimeout(function () { URL.revokeObjectURL(url); }, 1500);
      showToast(`Arquivo ${filename} exportado.`);
    } catch (_err) {
      const copied = copyFallback(content);
      showToast(copied
        ? 'Download indisponível neste navegador; conteúdo copiado para a área de transferência.'
        : 'Não foi possível exportar o arquivo neste ambiente.');
    }
  }

  /* ------------------------------------------------------------------------
     Estados Padronizados dos Dados e Análise Remuneratória Baseada em Evidência
     ------------------------------------------------------------------------ */

  function getTableStatusMeta(status) {
    const s = String(status || '');
    if (s === 'Tabela 2026 publicada') {
      return {
        code: 'nominal_2026',
        dotClass: 'dot-ok',
        tagClass: 'tag-ok',
        isNominal: true,
        shortLabel: 'Tabela 2026 disponível',
        valueType: 'Tabela nominal 2026 publicada',
        disclaimer: 'Valores conforme tabela oficial 2026 publicada. Confira abaixo a natureza (vencimento básico, subsídio ou total com parcelas).'
      };
    }
    if (s.indexOf('Reajuste 2026 linear') !== -1) {
      return {
        code: 'linear_2026',
        dotClass: 'dot-info',
        tagClass: 'tag-info',
        isNominal: false,
        shortLabel: 'Reajuste linear (+10%) sem nova tabela',
        valueType: 'Reajuste linear 2026 (+10%) sem tabela nominal republicada',
        disclaimer: 'A Lei nº 14.381/2026 prevê +10% sobre a tabela da lei-base, sem nova tabela nominal consolidada publicada pela SEAD para este plano.'
      };
    }
    if (s.indexOf('Anexo em') !== -1) {
      return {
        code: 'anexo_nao_extraido',
        dotClass: 'dot-warn',
        tagClass: 'tag-warn',
        isNominal: false,
        shortLabel: 'Anexo oficial do órgão',
        valueType: 'Anexo oficial publicado pelo próprio órgão',
        disclaimer: 'Os valores constam em publicação oficial do respectivo órgão ou Poder e ainda não estão integrados à consulta por nível neste portal.'
      };
    }
    if (s.indexOf('2027') !== -1) {
      return {
        code: 'futuro_2027',
        dotClass: 'dot-warn',
        tagClass: 'tag-warn',
        isNominal: false,
        shortLabel: 'Implantação futura (2027)',
        valueType: 'Implantação futura (efeitos financeiros a partir de jan/2027)',
        disclaimer: 'Norma sancionada sem tabela monetária publicada em anexo; vigência financeira prevista para janeiro de 2027.'
      };
    }
    if (s.indexOf('2024') !== -1) {
      return {
        code: 'referencia_2024',
        dotClass: 'dot-neutral',
        tagClass: '',
        isNominal: false,
        shortLabel: 'Referência anterior (2024 · CLT)',
        valueType: 'Referência publicada em 2024 (regime próprio CLT)',
        disclaimer: 'Última tabela publicada é de 2024 (regime próprio CLT, fora da Lei nº 14.381/2026), sem resolução posterior de reajuste localizada.'
      };
    }
    return {
      code: 'pendente',
      dotClass: 'dot-danger',
      tagClass: 'tag-danger',
      isNominal: false,
      shortLabel: 'Em consolidação oficial',
      valueType: 'Sem tabela nominal consolidada',
      disclaimer: 'Informação remuneratória ainda em consolidação; consulte a legislação vigente e o setor de pessoal do órgão.'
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

  function getAdiShortLabel(adi) {
    const v = String(adi || '');
    if (v.indexOf('Inconstitucionalidade') !== -1) return 'ADI 7.218/PB (modulação 24m)';
    if (v.indexOf('Preservada') !== -1) return 'ADI 7.218/PB (preservada)';
    if (v.indexOf('Beneficiária') !== -1) return 'ADI 7.218/PB (art. 132 CF)';
    return 'STF ADI 7.218/PB';
  }

  function getLinkedSalaryRows(plan) {
    if (!DATA || !Array.isArray(DATA.salaryRanges2026)) return [];
    const siglaNorm = normalizeText(plan.sigla).replace(/\s*\/\s*/g, '/');
    const nomeNorm = normalizeText(plan.nome);
    const siglaRe = siglaNorm && siglaNorm.length >= 3
      ? new RegExp('(^|[\\s(])' + siglaNorm.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '($|[\\s)])')
      : null;
    return DATA.salaryRanges2026.filter(function (row) {
      const pNorm = normalizeText(row.plano).replace(/\s*\/\s*/g, '/');
      if (siglaRe && siglaRe.test(pNorm)) return true;
      if (nomeNorm && pNorm.indexOf(nomeNorm) !== -1) return true;
      return false;
    });
  }

  function getProgressionForPlan(plan) {
    const rules = (DATA && DATA.progressionRules) || {};
    if (rules[plan.sigla]) return rules[plan.sigla];
    if (plan.sigla === 'UEPB' && plan.nome && plan.nome.toLowerCase().indexOf('técnico') !== -1 && rules['UEPB-TAE']) {
      return rules['UEPB-TAE'];
    }
    return null;
  }

  function classifyRowNature(regimeOrRow) {
    const explicitKey = (regimeOrRow && typeof regimeOrRow === 'object') ? regimeOrRow.natureKey : null;
    if (explicitKey === 'vencimento_base') return { key: 'vencimento_base', label: 'Vencimento básico', tagClass: 'tag-ok' };
    if (explicitKey === 'subsidio') return { key: 'subsidio', label: 'Subsídio', tagClass: 'tag-info' };
    if (explicitKey === 'unificado') return { key: 'unificado', label: 'Vencimento unificado', tagClass: 'tag-ok' };
    if (explicitKey === 'total_parcelas') return { key: 'total_parcelas', label: 'Total com parcelas', tagClass: 'tag-warn' };

    const regimeText = (regimeOrRow && typeof regimeOrRow === 'object') ? regimeOrRow.regime : regimeOrRow;
    const low = normalizeText(regimeText);
    if (low.indexOf('subsidio') !== -1) {
      return { key: 'subsidio', label: 'Subsídio', tagClass: 'tag-info' };
    }
    if (low.indexOf('vencimento basico') !== -1 || low.indexOf('venc. base') !== -1) {
      return { key: 'vencimento_base', label: 'Vencimento básico', tagClass: 'tag-ok' };
    }
    if (low.indexOf('total') !== -1 || low.indexOf('parcela') !== -1 || low.indexOf('soldo') !== -1) {
      return { key: 'total_parcelas', label: 'Total com parcelas', tagClass: 'tag-warn' };
    }
    if (low.indexOf('unificado') !== -1) {
      return { key: 'unificado', label: 'Vencimento unificado', tagClass: 'tag-ok' };
    }
    return { key: 'vencimento_base', label: 'Vencimento básico', tagClass: 'tag-ok' };
  }

  function getSalaryTableData(planId) {
    return (DATA && DATA.salaryTables2026 && DATA.salaryTables2026[planId]) || null;
  }

  function analyzePlanRemuneration(plan) {
    const tMeta = getTableStatusMeta(plan.status_tabela);
    const rows = getLinkedSalaryRows(plan);
    const stData = getSalaryTableData(plan.id);
    const hasStructuredTables = Boolean(stData && Array.isArray(stData.tables) && stData.tables.length > 0);
    const hasJudicialTable = hasStructuredTables && stData.tables.some(function (tb) { return Boolean(tb.isJudicial); });

    const combinedText = [
      plan.jornada_confirmada || '',
      plan.faixa_resumo || '',
      plan.evolucao || '',
      rows.map(function (r) { return `${r.cargo} ${r.regime}`; }).join(' ')
    ].join(' ');

    // Extrai apenas menções explícitas de jornada na base; nunca supõe
    const jornadaMatches = Array.from(new Set(
      (combinedText.match(/\b(?:20|24|30|36|40|44)\s*h(?:oras)?\b/gi) || [])
        .map(function (m) { return m.replace(/\s+/g, '').replace(/oras/i, '').toLowerCase(); })
    ));
    let jornadaLabel = 'Não informada nesta síntese (conferir na lei-base)';
    if (plan.jornada_confirmada) {
      jornadaLabel = plan.jornada_confirmada;
    } else if (hasStructuredTables) {
      const confirmedTableJornadas = Array.from(new Set(
        stData.tables
          .map(function (tb) { return tb.jornada || ''; })
          .filter(function (j) { return j && j.indexOf('Não informada') !== 0; })
      ));
      if (confirmedTableJornadas.length > 0) {
        jornadaLabel = confirmedTableJornadas.join(' · ');
      } else if (jornadaMatches.length > 0) {
        jornadaLabel = jornadaMatches.join(' / ');
      }
    } else if (jornadaMatches.length > 0) {
      jornadaLabel = jornadaMatches.join(' / ');
    }

    let natureKey = tMeta.code;
    let natureLabel = tMeta.shortLabel;
    let natureTagClass = tMeta.tagClass;

    if (hasStructuredTables) {
      const tNatures = Array.from(new Set(stData.tables.map(function (tb) { return tb.natureKey; })));
      if (tNatures.length > 1) {
        natureKey = 'mista';
        natureLabel = 'Composição mista (varia conforme cargo ou opção)';
        natureTagClass = 'tag-warn';
      } else if (tNatures[0] === 'subsidio') {
        natureKey = 'subsidio';
        natureLabel = 'Subsídio (parcela única)';
        natureTagClass = 'tag-info';
      } else if (tNatures[0] === 'total_parcelas') {
        natureKey = 'total_parcelas';
        natureLabel = 'Total informado com parcelas';
        natureTagClass = 'tag-warn';
      } else if (tNatures[0] === 'unificado') {
        natureKey = 'unificado';
        natureLabel = 'Vencimento unificado';
        natureTagClass = 'tag-ok';
      } else {
        natureKey = 'vencimento_base';
        natureLabel = hasJudicialTable ? 'Vencimento básico (padrão e decisão judicial)' : 'Vencimento básico (valor-base)';
        natureTagClass = 'tag-ok';
      }
    } else if (tMeta.isNominal) {
      const low = normalizeText(combinedText);
      const rowNatures = new Set(rows.map(function (r) { return classifyRowNature(r).key; }));
      if (rowNatures.size > 1) {
        natureKey = 'mista';
        natureLabel = 'Composição mista (subsídio / vencimento / parcelas)';
        natureTagClass = 'tag-warn';
      } else if (rowNatures.has('subsidio') || (rows.length === 0 && low.indexOf('subsidio') !== -1)) {
        natureKey = 'subsidio';
        natureLabel = 'Subsídio (parcela única)';
        natureTagClass = 'tag-info';
      } else if (rowNatures.has('total_parcelas')) {
        natureKey = 'total_parcelas';
        natureLabel = 'Total informado com parcelas';
        natureTagClass = 'tag-warn';
      } else if (rowNatures.has('unificado')) {
        natureKey = 'unificado';
        natureLabel = 'Vencimento unificado';
        natureTagClass = 'tag-ok';
      } else {
        natureKey = 'vencimento_base';
        natureLabel = 'Vencimento básico (valor-base)';
        natureTagClass = 'tag-ok';
      }
    }

    return {
      tMeta: tMeta,
      rows: rows,
      stData: stData,
      hasStructuredTables: hasStructuredTables,
      hasJudicialTable: hasJudicialTable,
      natureKey: natureKey,
      natureLabel: natureLabel,
      natureTagClass: natureTagClass,
      jornadas: jornadaMatches,
      jornadaLabel: jornadaLabel
    };
  }

  function analyzeComparisonCompatibility(selectedPlans) {
    if (selectedPlans.length < 2) {
      return { comparable: true, reasons: [], needMore: true };
    }
    const analyses = selectedPlans.map(analyzePlanRemuneration);
    const reasons = [];

    const nonNominal = selectedPlans.filter(function (p, i) { return !analyses[i].tMeta.isNominal; });
    if (nonNominal.length > 0) {
      reasons.push(
        `Disponibilidade/vigência desigual: ${nonNominal.map(function (p) { return formatDisplaySigla(p.sigla); }).join(', ')} não possui tabela nominal consolidada de 2026 neste portal.`
      );
    }

    const judicialPlans = selectedPlans.filter(function (p, i) { return analyses[i].hasJudicialTable; });
    if (judicialPlans.length > 0) {
      reasons.push(
        `Condição judicial específica (${judicialPlans.map(function (p) { return formatDisplaySigla(p.sigla); }).join(', ')}): há tabela aplicável exclusivamente a beneficiários de decisão ou acordo judicial — não generalize nem compare diretamente tabelas judiciais com tabelas administrativas padrão.`
      );
    }

    const natures = Array.from(new Set(analyses.map(function (a) { return a.natureKey; })));
    if (natures.length > 1) {
      const desc = analyses.map(function (a, i) {
        return `${formatDisplaySigla(selectedPlans[i].sigla)}: ${a.natureLabel}`;
      }).join(' · ');
      reasons.push(`Composição remuneratória diferente entre as carreiras selecionadas (${desc}).`);
    }

    const jornadaKeys = Array.from(new Set(analyses.map(function (a) {
      return a.jornadas.length > 0 ? a.jornadas.join('/') : 'nao_informada';
    })));
    if (jornadaKeys.length > 1) {
      reasons.push('Jornadas de trabalho diferentes ou não especificadas uniformemente nas fontes oficiais.');
    } else if (jornadaKeys[0] === 'nao_informada') {
      reasons.push('Jornada de trabalho não detalhada na síntese destas carreiras — confira a carga horária na lei-base antes de comparar valores.');
    }

    const regimes = Array.from(new Set(selectedPlans.map(function (p) {
      const r = normalizeText(p.regime_juridico);
      if (r.indexOf('clt') !== -1) return 'CLT';
      if (r.indexOf('militar') !== -1) return 'Militar';
      return 'Estatutário';
    })));
    if (regimes.length > 1) {
      reasons.push(`Regimes jurídicos distintos na seleção (${regimes.join(' × ')}).`);
    }

    return {
      comparable: reasons.length === 0,
      reasons: reasons,
      needMore: false
    };
  }

  /* ------------------------------------------------------------------------
     Filtros e Ordenação do Catálogo
     ------------------------------------------------------------------------ */

  function getFilteredPlans() {
    if (!DATA || !Array.isArray(DATA.plans)) return [];
    const q = normalizeText(state.search.trim());

    const list = DATA.plans.filter(function (p) {
      if (state.recorte === 'principais' && !FEATURED_SIGLAS.has(p.sigla)) return false;
      if (state.recorte === 'demais' && FEATURED_SIGLAS.has(p.sigla)) return false;
      if (state.ambito && p.ambito !== state.ambito) return false;
      if (state.statusTabela && p.status_tabela !== state.statusTabela) return false;
      if (state.vigencia && p.situacao_vigencia !== state.vigencia) return false;
      if (state.adiFilter === 'impactados' && !hasAdiImpact(p)) return false;
      if (state.adiFilter === 'nao' && hasAdiImpact(p)) return false;

      if (q) {
        const linkedCargos = getLinkedSalaryRows(p).map(function (r) { return `${r.cargo} ${r.regime}`; }).join(' ');
        const stData = getSalaryTableData(p.id);
        const stCargos = stData && Array.isArray(stData.tables)
          ? stData.tables.map(function (tb) { return `${tb.label} ${tb.cargos || ''}`; }).join(' ')
          : '';
        const haystack = normalizeText([
          p.nome,
          p.nome_consulta || '',
          p.denominacao_normativa || '',
          p.tipo_registro || '',
          p.cargos_resumo || '',
          p.sigla,
          formatDisplaySigla(p.sigla),
          getSiglaDescription(p.sigla),
          p.area,
          p.ambito,
          p.regime_juridico,
          p.norma_base,
          p.ultima_alteracao,
          p.faixa_resumo,
          p.evolucao,
          p.alertas,
          p.fonte_tabela,
          linkedCargos,
          stCargos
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
    if (state.recorte === 'principais') chips.push({ key: 'recorte', label: 'Recorte: Grupos Principais' });
    else if (state.recorte === 'demais') chips.push({ key: 'recorte', label: 'Recorte: Demais Planos' });
    if (state.ambito) chips.push({ key: 'ambito', label: `Âmbito: ${state.ambito}` });
    if (state.statusTabela) chips.push({ key: 'statusTabela', label: `Estado: ${state.statusTabela}` });
    if (state.vigencia) chips.push({ key: 'vigencia', label: `Vigência: ${state.vigencia}` });
    if (state.adiFilter === 'impactados') chips.push({ key: 'adiFilter', label: 'STF ADI 7.218/PB: Com menção' });
    else if (state.adiFilter === 'nao') chips.push({ key: 'adiFilter', label: 'STF ADI 7.218/PB: Sem impacto' });
    return chips;
  }

  function clearAllFilters(silent) {
    state.search = '';
    state.recorte = 'all';
    state.ambito = '';
    state.statusTabela = '';
    state.vigencia = '';
    state.adiFilter = 'all';

    document.getElementById('search-input').value = '';
    document.getElementById('search-clear-btn').hidden = true;
    document.getElementById('filter-recorte').value = 'all';
    document.getElementById('filter-ambito').value = '';
    document.getElementById('filter-status').value = '';
    document.getElementById('filter-vigencia').value = '';
    document.getElementById('filter-adi').value = 'all';

    renderCatalog();
    if (!silent) showToast('Todos os filtros foram limpos.');
  }

  /* ------------------------------------------------------------------------
     Renderização: Indicadores, Legenda de Estados e Catálogo
     ------------------------------------------------------------------------ */

  function renderKPIsAndLegend() {
    const strip = document.getElementById('kpi-strip');
    const legend = document.getElementById('states-legend-grid');
    if (strip && DATA) {
      const plans = DATA.plans;
      const total = plans.length;
      const civis = plans.filter(function (p) { return !p.tipo_registro || p.tipo_registro === 'PCCR civil'; }).length;
      const especiais = plans.filter(function (p) { return p.tipo_registro && p.tipo_registro !== 'PCCR civil'; }).length;
      const transcritas = plans.filter(function (p) { return Boolean(getSalaryTableData(p.id)); }).length;
      const subtabelasCount = Object.values(DATA.salaryTables2026 || {}).reduce(function (acc, item) {
        return acc + (Array.isArray(item.tables) ? item.tables.length : 0);
      }, 0);
      const lineares = plans.filter(function (p) { return p.status_tabela.indexOf('linear') !== -1; }).length;
      const adiCount = plans.filter(function (p) { return String(p.impacto_adi_7218).indexOf('Inconstitucionalidade') !== -1; }).length;

      strip.innerHTML = [
        {
          value: String(total),
          label: 'Carreiras e normas no portal',
          note: `${civis} PCCRs civis · ${especiais} regimes/quadros distintos (especial, militar e LC 58/2003)`
        },
        {
          value: String(transcritas),
          label: 'Tabelas 2026 para consulta',
          note: `Consulta direta por cargo, classe e nível (${subtabelasCount} tabelas oficiais SEAD e DPE)`
        },
        {
          value: String(lineares),
          label: 'Reajuste linear (+10%)',
          note: 'Lei nº 14.381/2026 sem nova tabela nominal republicada'
        },
        {
          value: String(adiCount),
          label: 'Com modulação STF (ADI 7.218)',
          note: 'Cargos jurídicos: DETRAN, FUNAD, IMEQ, JUCEP e SUPLAN'
        }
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

    if (legend) {
      legend.innerHTML = DATA_STATE_LEGEND.map(function (item) {
        return `
          <div class="state-legend-item">
            <span class="status-line"><span class="status-dot ${item.dotClass}" aria-hidden="true"></span><strong>${escapeHtml(item.label)}</strong></span>
            <span>${escapeHtml(item.meaning)}</span>
          </div>
        `;
      }).join('');
    }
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

    const fill = function (id, items, defaultText) {
      const sel = document.getElementById(id);
      if (!sel) return;
      sel.innerHTML = `<option value="">${escapeHtml(defaultText)}</option>` +
        items.map(function (v) { return `<option value="${escapeHtml(v)}">${escapeHtml(v)}</option>`; }).join('');
    };

    fill('filter-ambito', ambitos, 'Todos os âmbitos');
    fill('filter-status', statuses, 'Todos os estados');
    fill('filter-vigencia', vigencias, 'Todas as situações');
  }

  function renderCatalog() {
    const filtered = getFilteredPlans();
    const total = DATA.plans.length;
    const activeChips = getActiveFiltersList();

    const countEl = document.getElementById('results-count');
    const chipsEl = document.getElementById('active-chips');
    const gridEl = document.getElementById('cards-grid');
    const emptyEl = document.getElementById('empty-state');
    const emptyDetailEl = document.getElementById('empty-state-detail');
    const csvBtn = document.getElementById('btn-export-csv');
    const jsonBtn = document.getElementById('btn-export-json');
    const reasonEl = document.getElementById('export-unavailable-reason');

    if (filtered.length === total && activeChips.length === 0) {
      countEl.textContent = `Exibindo todos os ${total} planos e normas`;
    } else if (filtered.length === 1) {
      countEl.textContent = `1 plano encontrado (de ${total})`;
    } else {
      countEl.textContent = `${filtered.length} planos encontrados (de ${total})`;
    }

    if (activeChips.length > 0) {
      chipsEl.innerHTML = activeChips.map(function (chip) {
        return `
          <span class="filter-chip">
            <span>${escapeHtml(chip.label)}</span>
            <button type="button" data-remove-filter="${escapeHtml(chip.key)}" aria-label="Remover filtro ${escapeHtml(chip.label)}">×</button>
          </span>
        `;
      }).join('') + '<button type="button" class="btn btn-ghost btn-sm" id="btn-chips-clear-all">Limpar filtros</button>';
    } else {
      chipsEl.innerHTML = '';
    }

    const canExport = filtered.length > 0;
    csvBtn.disabled = !canExport;
    jsonBtn.disabled = !canExport;
    if (!canExport) {
      reasonEl.hidden = false;
      reasonEl.textContent = 'Exportação indisponível: nenhum plano corresponde aos filtros.';
    } else {
      reasonEl.hidden = true;
      reasonEl.textContent = '';
    }

    if (filtered.length === 0) {
      gridEl.innerHTML = '';
      emptyEl.hidden = false;
      const activeText = activeChips.map(function (c) { return c.label; }).join(' · ');
      emptyDetailEl.textContent = activeText
        ? `Nenhuma carreira atende simultaneamente a: ${activeText}. Remova um critério ou limpe os filtros.`
        : 'Nenhuma ficha disponível no momento.';
      return;
    }

    emptyEl.hidden = true;

    const featuredPlans = [];
    const otherPlans = [];
    filtered.forEach(function (plan) {
      if (FEATURED_SIGLAS.has(plan.sigla)) featuredPlans.push(plan);
      else otherPlans.push(plan);
    });

    const sortedGroups = [];
    if (featuredPlans.length > 0) {
      sortedGroups.push({
        title: 'Grupos Principais',
        sub: 'Grupos ocupacionais centrais da Administração Direta, CEHAP e INTERPA',
        plans: featuredPlans
      });
    }
    if (otherPlans.length > 0) {
      sortedGroups.push({
        title: 'Demais Planos Estaduais',
        sub: 'Outros Poderes, autarquias, fundações, UEPB, PGE-PB, militares e regime geral',
        plans: otherPlans
      });
    }

    gridEl.innerHTML = sortedGroups.map(function (grp) {
      const rowsHtml = grp.plans.map(function (plan) {
        const analysis = analyzePlanRemuneration(plan);
        const tMeta = analysis.tMeta;
        const vMeta = getVigenciaMeta(plan.situacao_vigencia);
        const isCompared = state.compareIds.indexOf(plan.id) !== -1;
        const cleanSigla = formatDisplaySigla(plan.sigla);
        const siglaMeaning = getSiglaDescription(plan.sigla);
        const showMeaning = siglaMeaning && normalizeText(siglaMeaning) !== normalizeText(plan.nome);
        const adiHtml = hasAdiImpact(plan)
          ? `<span class="tag-inline ${getAdiTagClass(plan.impacto_adi_7218)}">${escapeHtml(getAdiShortLabel(plan.impacto_adi_7218))}</span>`
          : '';
        const progRule = getProgressionForPlan(plan);
        const progStruct = (DATA.progressionStructures && DATA.progressionStructures[plan.id]) || null;

        const cargosSummaryLabel = analysis.rows.length > 0
          ? `Ver ${analysis.rows.length} ${analysis.rows.length === 1 ? 'cargo documentado' : 'cargos documentados'} e progressão`
          : 'Ver síntese de estrutura e progressão';

        const cargosBodyHtml = analysis.rows.length > 0
          ? `<ul class="plan-cargos-list">
              ${analysis.rows.map(function (r) {
                return `
                  <li class="plan-cargo-item">
                    <span><strong>${escapeHtml(r.cargo)}</strong> <span class="plan-cargo-regime">(${escapeHtml(r.regime)})</span></span>
                    <span class="plan-cargo-range">${escapeHtml(formatBRL(r.inicial))} → ${escapeHtml(formatBRL(r.final))}</span>
                  </li>
                `;
              }).join('')}
            </ul>`
          : `<p class="plan-cargos-empty">Detalhamento nominal por cargo não cadastrado nesta síntese. Consulte a norma-base (${escapeHtml(plan.norma_base)}) para a relação completa de cargos.</p>`;

        let progMiniHtml = '';
        if (progStruct && (progStruct.status === 'confirmada' || progStruct.status === 'parcial')) {
          const badgeText = progStruct.status === 'parcial'
            ? `Estrutura parcial (${progStruct.conferidoEm})`
            : `Estrutura conferida (${progStruct.conferidoEm})`;
          progMiniHtml = `<div class="plan-prog-mini"><strong>${escapeHtml(badgeText)}:</strong> ${escapeHtml(progStruct.estruturaResumo)}</div>`;
        } else if (progStruct && progStruct.status === 'pendente') {
          progMiniHtml = `<div class="plan-prog-mini"><strong>Estrutura visual pendente (${escapeHtml(progStruct.conferidoEm)}):</strong> ${escapeHtml(progStruct.motivo)}</div>`;
        } else if (progStruct && progStruct.status === 'nao_aplicavel') {
          progMiniHtml = `<div class="plan-prog-mini"><strong>Norma geral (${escapeHtml(progStruct.conferidoEm)}):</strong> ${escapeHtml(progStruct.motivo)}</div>`;
        } else if (progRule) {
          progMiniHtml = `<div class="plan-prog-mini"><strong>Evolução (${escapeHtml(progRule.status)}):</strong> ${escapeHtml(progRule.intersticio)}</div>`;
        } else {
          progMiniHtml = `<div class="plan-prog-mini"><strong>Evolução (síntese normativa):</strong> ${escapeHtml(plan.evolucao)}</div>`;
        }

        let miniVisualHtml = '';
        if (progStruct && progStruct.type === 'matrix' && progStruct.niveis.length <= 7) {
          const joiner = progStruct.cellJoin || '-';
          miniVisualHtml = `
            <div class="plan-mini-matrix">
              <div class="plan-mini-matrix-title">Tabela visual conferida (${escapeHtml(progStruct.cornerVLabel || 'Classe ↑')} × ${escapeHtml(progStruct.cornerHLabel || 'Nível →')})</div>
              <div class="prog-matrix-scroll" style="padding:4px 0 0;">
                <table class="prog-matrix-table prog-matrix-table-compact" aria-label="Matriz resumida de progressão">
                  <thead>
                    <tr>
                      <th class="prog-matrix-corner" scope="col">↑/→</th>
                      ${progStruct.niveis.map(function (n) { return `<th class="prog-matrix-col-head" scope="col">${escapeHtml(n)}</th>`; }).join('')}
                    </tr>
                  </thead>
                  <tbody>
                    ${progStruct.classes.map(function (c) {
                      return `<tr>
                        <th class="prog-matrix-row-head" scope="row">${escapeHtml(c.code)}</th>
                        ${progStruct.niveis.map(function (n) { return `<td class="prog-matrix-cell">${escapeHtml(c.code)}${escapeHtml(joiner)}${escapeHtml(n)}</td>`; }).join('')}
                      </tr>`;
                    }).join('')}
                  </tbody>
                </table>
              </div>
            </div>
          `;
        } else if (progStruct && progStruct.type === 'linear') {
          miniVisualHtml = `
            <div class="plan-mini-matrix">
              <div class="plan-mini-matrix-title">Estrutura linear conferida (${escapeHtml(progStruct.modalidadeUnica.titulo)})</div>
              <div class="prog-linear-mini">
                ${progStruct.steps.map(function (st, idx) {
                  return `${idx > 0 ? '<span class="prog-linear-arrow" aria-hidden="true">→</span>' : ''}<span class="prog-linear-pill">${escapeHtml(st.code)}</span>`;
                }).join('')}
              </div>
            </div>
          `;
        } else if (progStruct && progStruct.type === 'steps') {
          miniVisualHtml = `
            <div class="plan-mini-matrix">
              <div class="plan-mini-matrix-title">Escala sequencial conferida (abra a ficha para interagir)</div>
              <div class="prog-linear-mini">
                ${progStruct.groups.map(function (g, idx) {
                  const first = g.items[0].code;
                  const last = g.items[g.items.length - 1].code;
                  const spanLabel = first === last ? `${g.label} (${first})` : `${g.label} (${first}–${last})`;
                  return `${idx > 0 ? '<span class="prog-linear-arrow" aria-hidden="true">→</span>' : ''}<span class="prog-linear-pill">${escapeHtml(spanLabel)}</span>`;
                }).join('')}
              </div>
            </div>
          `;
        } else if (progStruct && progStruct.type === 'subgroups') {
          const subCount = progStruct.subgroups.length;
          const partialNote = progStruct.status === 'parcial' ? ' · com pendência explícita' : '';
          miniVisualHtml = `
            <div class="plan-mini-matrix">
              <div class="plan-mini-matrix-title">${subCount} subgrupos/estruturas com seletor interativo na ficha${escapeHtml(partialNote)}</div>
              <div class="prog-linear-mini">
                ${progStruct.subgroups.map(function (sg) {
                  return `<span class="prog-linear-pill">${escapeHtml(sg.shortLabel || sg.label)}</span>`;
                }).join('')}
              </div>
            </div>
          `;
        }

        const isNonCivil = plan.tipo_registro && plan.tipo_registro !== 'PCCR civil';
        const tipoTagHtml = isNonCivil
          ? `<span class="tag-inline tag-info">${escapeHtml(plan.tipo_registro)}</span>`
          : '';
        const consultHint = plan.nome_consulta && normalizeText(plan.nome_consulta) !== normalizeText(plan.nome)
          ? plan.nome_consulta
          : (showMeaning ? siglaMeaning : '');

        return `
          <article class="plan-row" data-plan-id="${escapeHtml(plan.id)}">
            <div class="plan-identity">
              <div class="plan-sigla-row">
                <span class="plan-sigla" title="${escapeHtml(siglaMeaning || plan.nome)}">${escapeHtml(cleanSigla)}</span>
                <span class="plan-ambito">${escapeHtml(plan.area)} · ${escapeHtml(plan.regime_juridico)}</span>
                ${tipoTagHtml}
              </div>
              <h3 class="plan-title">${escapeHtml(plan.nome)}</h3>
              ${consultHint ? `<p class="plan-sigla-meaning">${escapeHtml(consultHint)}</p>` : ''}
              <div class="plan-status-cluster" aria-label="Estado documental da carreira">
                <span class="status-line">
                  <span class="status-dot ${tMeta.dotClass}" aria-hidden="true"></span>
                  ${escapeHtml(analysis.hasStructuredTables ? 'Tabela 2026 disponível (consulta por nível)' : tMeta.shortLabel)}
                </span>
                <span class="status-line">
                  <span class="status-dot ${vMeta.dotClass}" aria-hidden="true"></span>
                  ${escapeHtml(vMeta.label)}
                </span>
                ${adiHtml}
              </div>
            </div>

            <div class="plan-remun-col">
              <div class="plan-remun-type">${escapeHtml(analysis.natureLabel)}</div>
              <p class="plan-remun-value">${formatMoneyInline(plan.faixa_resumo)}</p>
              <div class="plan-source-mini">
                Fonte: <a href="${escapeHtml(plan.url_tabela)}" target="_blank" rel="noopener noreferrer">${escapeHtml(plan.fonte_tabela)} ↗</a>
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
              <div class="plan-cargos-body${miniVisualHtml ? ' plan-cargos-split' : ''}">
                <div class="plan-cargos-col">
                  ${cargosBodyHtml}
                  ${progMiniHtml}
                </div>
                ${miniVisualHtml}
              </div>
            </details>
          </article>
        `;
      }).join('');

      return `
        <section class="plan-group-section" aria-label="${escapeHtml(grp.title)}">
          <header class="plan-group-header">
            <div>
              <h3 class="plan-group-title">${escapeHtml(grp.title)}<span class="plan-group-sub">${escapeHtml(grp.sub)}</span></h3>
            </div>
            <span class="plan-group-count">${grp.plans.length} ${grp.plans.length === 1 ? 'plano' : 'planos'}</span>
          </header>
          <div class="plan-group-list">
            ${rowsHtml}
          </div>
        </section>
      `;
    }).join('');
  }

  /* ------------------------------------------------------------------------
     Drawer de Ficha Completa (5 Abas + Focus Trap + Teclado)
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

  function getFocusableIn(container) {
    return Array.from(container.querySelectorAll(
      'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"]), summary'
    )).filter(function (el) {
      return !el.hidden && el.offsetParent !== null;
    });
  }

  function ensureRemunSelection(planId, stData) {
    if (!stData || !Array.isArray(stData.tables) || stData.tables.length === 0) return null;
    let cur = state.remunSelection[planId];
    let activeTable = cur && stData.tables.find(function (t) { return t.id === cur.tableId; });
    if (!activeTable) {
      activeTable = stData.tables[0];
      cur = { tableId: activeTable.id };
    }
    if (activeTable.layout === 'matrix' || activeTable.layout === 'breakdown_matrix') {
      const validCls = activeTable.classes.some(function (c) { return c.code === cur.cls; });
      if (!validCls) cur.cls = activeTable.classes[0].code;
      const validLvl = activeTable.levels.indexOf(cur.level) !== -1;
      if (!validLvl) cur.level = activeTable.levels[0];
    } else {
      const rIdx = Number(cur.rowIdx);
      if (Number.isNaN(rIdx) || rIdx < 0 || rIdx >= activeTable.rows.length) cur.rowIdx = 0;
    }
    state.remunSelection[planId] = cur;
    return { sel: cur, table: activeTable };
  }

  function getRemunNatureTagClass(natureKey) {
    if (natureKey === 'subsidio') return 'tag-info';
    if (natureKey === 'total_parcelas') return 'tag-warn';
    return 'tag-ok';
  }

  function renderInteractiveRemunerationHtml(plan, stData) {
    const resolved = ensureRemunSelection(plan.id, stData);
    if (!resolved) return '';
    const sel = resolved.sel;
    const tb = resolved.table;
    const tagCls = getRemunNatureTagClass(tb.natureKey);

    // 1. Controls (Cargo/Tabela + Classe/Nível ou Posição)
    let tableControlHtml = '';
    if (stData.tables.length > 1) {
      tableControlHtml = `
        <div class="remun-control-group remun-control-wide">
          <label class="remun-control-label" for="remun-select-table">Cargo ou tabela oficial (${stData.tables.length} opções)</label>
          <select id="remun-select-table" class="filter-select" data-remun-control="table">
            ${stData.tables.map(function (t) {
              const selectedAttr = t.id === tb.id ? ' selected' : '';
              return `<option value="${escapeHtml(t.id)}"${selectedAttr}>${escapeHtml(t.label)}</option>`;
            }).join('')}
          </select>
        </div>
      `;
    } else {
      tableControlHtml = `
        <div class="remun-control-group remun-control-wide">
          <span class="remun-control-label">Tabela oficial selecionada</span>
          <div class="remun-static-field">${escapeHtml(tb.label)}</div>
        </div>
      `;
    }

    let posControlsHtml = '';
    let posBadge = '';
    let primaryValue = null;
    let primaryCaption = tb.natureLabel;
    let breakdownItemsHtml = '';

    if (tb.layout === 'matrix' || tb.layout === 'breakdown_matrix') {
      const clsObj = tb.classes.find(function (c) { return c.code === sel.cls; }) || tb.classes[0];
      posControlsHtml = `
        <div class="remun-control-group">
          <label class="remun-control-label" for="remun-select-class">${escapeHtml(tb.classLabel || 'Classe')}</label>
          <select id="remun-select-class" class="filter-select" data-remun-control="cls">
            ${tb.classes.map(function (c) {
              const selectedAttr = c.code === sel.cls ? ' selected' : '';
              return `<option value="${escapeHtml(c.code)}"${selectedAttr}>${escapeHtml(c.label || c.code)}</option>`;
            }).join('')}
          </select>
        </div>
        <div class="remun-control-group">
          <label class="remun-control-label" for="remun-select-level">${escapeHtml(tb.levelLabel || 'Nível / Referência')}</label>
          <select id="remun-select-level" class="filter-select" data-remun-control="level">
            ${tb.levels.map(function (lv) {
              const selectedAttr = lv === sel.level ? ' selected' : '';
              return `<option value="${escapeHtml(lv)}"${selectedAttr}>Nível ${escapeHtml(lv)}</option>`;
            }).join('')}
          </select>
        </div>
      `;
      posBadge = `${clsObj.label || clsObj.code} · Nível ${sel.level}`;

      const cellData = tb.values[sel.cls] && tb.values[sel.cls][sel.level];
      if (tb.layout === 'matrix') {
        primaryValue = cellData;
      } else if (cellData && typeof cellData === 'object') {
        const totalCol = tb.parcelColumns.find(function (pc) { return pc.isTotal; }) || tb.parcelColumns[tb.parcelColumns.length - 1];
        primaryValue = cellData[totalCol.key];
        primaryCaption = totalCol.label;
        breakdownItemsHtml = `
          <div class="remun-breakdown" aria-label="Composição das parcelas na tabela oficial">
            <div class="remun-breakdown-title">Composição discriminada na fonte oficial</div>
            <ul class="remun-breakdown-list">
              ${tb.parcelColumns.map(function (pc) {
                const v = cellData[pc.key];
                return `
                  <li class="remun-breakdown-item${pc.isTotal ? ' is-total' : ''}">
                    <div class="remun-breakdown-left">
                      <span class="remun-breakdown-name">${escapeHtml(pc.label)}</span>
                      ${pc.note ? `<span class="remun-breakdown-note">${escapeHtml(pc.note)}</span>` : ''}
                    </div>
                    <span class="remun-breakdown-val">${v === null || v === undefined ? '—' : escapeHtml(formatBRL(v))}</span>
                  </li>
                `;
              }).join('')}
            </ul>
          </div>
        `;
      }
    } else {
      // layout === 'rows'
      const rowObj = tb.rows[sel.rowIdx] || tb.rows[0];
      posControlsHtml = `
        <div class="remun-control-group remun-control-wide">
          <label class="remun-control-label" for="remun-select-row">${escapeHtml(tb.rowLabel || 'Referência / Cargo')}</label>
          <select id="remun-select-row" class="filter-select" data-remun-control="rowIdx">
            ${tb.rows.map(function (r, idx) {
              const selectedAttr = idx === Number(sel.rowIdx) ? ' selected' : '';
              return `<option value="${idx}"${selectedAttr}>${escapeHtml(r.label || r.code)}</option>`;
            }).join('')}
          </select>
        </div>
      `;
      posBadge = rowObj.label || rowObj.code;
      const totalCol = tb.parcelColumns.find(function (pc) { return pc.isTotal; }) || tb.parcelColumns[tb.parcelColumns.length - 1];
      primaryValue = rowObj[totalCol.key];
      primaryCaption = totalCol.label;
      if (tb.parcelColumns.length > 1) {
        breakdownItemsHtml = `
          <div class="remun-breakdown" aria-label="Composição das parcelas na tabela oficial">
            <div class="remun-breakdown-title">Composição discriminada na fonte oficial</div>
            <ul class="remun-breakdown-list">
              ${tb.parcelColumns.map(function (pc) {
                const v = rowObj[pc.key];
                return `
                  <li class="remun-breakdown-item${pc.isTotal ? ' is-total' : ''}">
                    <div class="remun-breakdown-left">
                      <span class="remun-breakdown-name">${escapeHtml(pc.label)}</span>
                      ${pc.note ? `<span class="remun-breakdown-note">${escapeHtml(pc.note)}</span>` : ''}
                    </div>
                    <span class="remun-breakdown-val">${v === null || v === undefined ? '—' : escapeHtml(formatBRL(v))}</span>
                  </li>
                `;
              }).join('')}
            </ul>
          </div>
        `;
      }
    }

    const judicialBannerHtml = tb.isJudicial
      ? `
        <div class="info-panel info-panel-danger remun-judicial-alert" role="alert">
          <strong>Tabela condicionada a decisão ou acordo judicial específico:</strong> os valores abaixo aplicam-se <strong>exclusivamente aos servidores abrangidos pela decisão ou acordo</strong>, não se estendendo automaticamente a toda a categoria nem equivalendo a direito geral.
        </div>
      `
      : '';

    const separateParcelsHtml = Array.isArray(tb.separateParcels) && tb.separateParcels.length > 0
      ? `
        <div class="remun-separate-box" role="note">
          <div class="remun-separate-title">Parcela(s) registrada(s) separadamente na fonte oficial (não somada(s) automaticamente)</div>
          <ul class="remun-separate-list">
            ${tb.separateParcels.map(function (sp) {
              return `
                <li class="remun-separate-item">
                  <div class="remun-separate-head">
                    <strong>${escapeHtml(sp.name)}</strong>
                    <span class="remun-separate-val">${escapeHtml(formatBRL(sp.value))}</span>
                  </div>
                  <p class="remun-separate-note">${escapeHtml(sp.note)}</p>
                </li>
              `;
            }).join('')}
          </ul>
        </div>
      `
      : '';

    // 2. Full Official Transcribed Table (synchronized with selector above)
    let fullTableHtml = '';
    if (tb.layout === 'matrix') {
      fullTableHtml = `
        <p class="table-scroll-hint">Deslize a tabela lateralmente para visualizar todos os níveis · clique em qualquer valor para consultar →</p>
        <div class="table-wrap" tabindex="0" aria-label="Tabela oficial completa de ${escapeHtml(tb.label)}">
          <table class="data-table remun-nominal-table">
            <thead>
              <tr>
                <th scope="col">${escapeHtml(tb.classLabel || 'Classe')}</th>
                ${tb.levels.map(function (lv) {
                  return `<th scope="col" class="col-money">${escapeHtml(lv)}</th>`;
                }).join('')}
              </tr>
            </thead>
            <tbody>
              ${tb.classes.map(function (c) {
                return `
                  <tr>
                    <th scope="row" class="remun-row-head">${escapeHtml(c.label || c.code)}</th>
                    ${tb.levels.map(function (lv) {
                      const v = tb.values[c.code] && tb.values[c.code][lv];
                      const isSel = c.code === sel.cls && lv === sel.level;
                      return `
                        <td class="remun-cell-td">
                          <button
                            type="button"
                            class="remun-cell-btn${isSel ? ' is-selected' : ''}"
                            data-remun-pick-cls="${escapeHtml(c.code)}"
                            data-remun-pick-lvl="${escapeHtml(lv)}"
                            aria-current="${isSel ? 'true' : 'false'}"
                            aria-label="${escapeHtml(c.label || c.code)}, Nível ${escapeHtml(lv)}: ${escapeHtml(formatBRL(v))}"
                          >${escapeHtml(formatBRL(v))}</button>
                        </td>
                      `;
                    }).join('')}
                  </tr>
                `;
              }).join('')}
            </tbody>
          </table>
        </div>
      `;
    } else if (tb.layout === 'breakdown_matrix') {
      const flatRows = [];
      tb.classes.forEach(function (c) {
        tb.levels.forEach(function (lv) {
          const cellObj = tb.values[c.code] && tb.values[c.code][lv];
          if (cellObj) flatRows.push({ cls: c, lvl: lv, data: cellObj });
        });
      });
      fullTableHtml = `
        <p class="table-scroll-hint">Deslize a tabela lateralmente para ver todas as parcelas · clique em qualquer linha para selecionar →</p>
        <div class="table-wrap" tabindex="0" aria-label="Tabela completa discriminada por parcelas de ${escapeHtml(tb.label)}">
          <table class="data-table remun-nominal-table remun-breakdown-table">
            <thead>
              <tr>
                <th scope="col">Posição</th>
                ${tb.parcelColumns.map(function (pc) {
                  return `<th scope="col" class="col-money">${escapeHtml(pc.label)}</th>`;
                }).join('')}
              </tr>
            </thead>
            <tbody>
              ${flatRows.map(function (fr) {
                const isSel = fr.cls.code === sel.cls && fr.lvl === sel.level;
                const posTxt = `${fr.cls.code}-${fr.lvl}`;
                return `
                  <tr class="remun-pick-row${isSel ? ' is-selected' : ''}" data-remun-pick-cls="${escapeHtml(fr.cls.code)}" data-remun-pick-lvl="${escapeHtml(fr.lvl)}">
                    <th scope="row">
                      <button
                        type="button"
                        class="remun-row-btn"
                        data-remun-pick-cls="${escapeHtml(fr.cls.code)}"
                        data-remun-pick-lvl="${escapeHtml(fr.lvl)}"
                        aria-current="${isSel ? 'true' : 'false'}"
                      >${escapeHtml(posTxt)}</button>
                    </th>
                    ${tb.parcelColumns.map(function (pc) {
                      const v = fr.data[pc.key];
                      return `<td class="col-money${pc.isTotal ? ' is-total-col' : ''}">${v === null || v === undefined ? '—' : escapeHtml(formatBRL(v))}</td>`;
                    }).join('')}
                  </tr>
                `;
              }).join('')}
            </tbody>
          </table>
        </div>
      `;
    } else {
      fullTableHtml = `
        <p class="table-scroll-hint">Deslize a tabela lateralmente para ver todas as colunas · clique em qualquer linha para selecionar →</p>
        <div class="table-wrap" tabindex="0" aria-label="Tabela nominal completa de ${escapeHtml(tb.label)}">
          <table class="data-table remun-nominal-table remun-breakdown-table">
            <thead>
              <tr>
                <th scope="col">${escapeHtml(tb.rowLabel || 'Posição')}</th>
                ${tb.parcelColumns.map(function (pc) {
                  return `<th scope="col" class="col-money">${escapeHtml(pc.label)}</th>`;
                }).join('')}
              </tr>
            </thead>
            <tbody>
              ${tb.rows.map(function (r, idx) {
                const isSel = idx === Number(sel.rowIdx);
                return `
                  <tr class="remun-pick-row${isSel ? ' is-selected' : ''}" data-remun-pick-row="${idx}">
                    <th scope="row">
                      <button
                        type="button"
                        class="remun-row-btn"
                        data-remun-pick-row="${idx}"
                        aria-current="${isSel ? 'true' : 'false'}"
                      >${escapeHtml(r.label || r.code)}</button>
                    </th>
                    ${tb.parcelColumns.map(function (pc) {
                      const v = r[pc.key];
                      return `<td class="col-money${pc.isTotal ? ' is-total-col' : ''}">${v === null || v === undefined ? '—' : escapeHtml(formatBRL(v))}</td>`;
                    }).join('')}
                  </tr>
                `;
              }).join('')}
            </tbody>
          </table>
        </div>
      `;
    }

    return `
      <div class="detail-section">
        <div class="remun-lookup-box" data-remun-plan="${escapeHtml(plan.id)}">
          <div class="remun-lookup-head">
            <div>
              <div class="remun-lookup-kicker">MINHA REMUNERAÇÃO · TABELA OFICIAL 2026</div>
              <h3 class="remun-lookup-title">Consulte o valor oficial por cargo, classe e nível</h3>
            </div>
            <span class="tag-inline tag-ok">✓ Tabela ${escapeHtml(stData.referenceDate)}</span>
          </div>

          <div class="remun-controls-grid">
            ${tableControlHtml}
            ${posControlsHtml}
          </div>

          ${judicialBannerHtml}

          <div class="remun-result-card" role="status" aria-live="polite" aria-atomic="true">
            <div class="remun-result-top">
              <div>
                <div class="remun-result-pos">${escapeHtml(posBadge)}</div>
                <div class="remun-result-tags">
                  <span class="tag-inline ${tagCls}">${escapeHtml(tb.natureLabel)}</span>
                  ${tb.isJudicial ? '<span class="tag-inline tag-danger">Decisão / Acordo Judicial</span>' : ''}
                </div>
              </div>
              <div class="remun-result-amount-wrap">
                <div class="remun-result-caption">${escapeHtml(primaryCaption)}</div>
                <div class="remun-result-amount">${escapeHtml(formatBRL(primaryValue))}</div>
              </div>
            </div>

            ${breakdownItemsHtml}
            ${separateParcelsHtml}

            <div class="remun-result-meta">
              <div><strong>Cargos abrangidos:</strong> ${escapeHtml(tb.cargos || plan.cargos_resumo || plan.area)}</div>
              <div><strong>Jornada:</strong> ${escapeHtml(tb.jornada || 'Não informada nesta tabela (conferir na lei-base)')}</div>
              <div>
                <strong>Fonte oficial:</strong>
                <a href="${escapeHtml(stData.sourceUrl)}" target="_blank" rel="noopener noreferrer">${escapeHtml(stData.sourceTitle)} ↗</a>
                · Efeitos financeiros: ${escapeHtml(stData.vigenciaEfeitos || '01/01/2026')}
              </div>
            </div>

            <div class="remun-result-caveat">
              <strong>Ressalva importante:</strong> ${formatMoneyInline(tb.caveat || '')}
              Valor tabelado oficial — <strong>não equivale a contracheque individual</strong>, pois não considera descontos obrigatórios, vantagens pessoais ou enquadramento funcional específico.
            </div>
          </div>
        </div>
      </div>

      <div class="detail-section">
        <details class="remun-full-details" open>
          <summary class="remun-full-summary">
            <span>Tabela oficial completa (${escapeHtml(tb.label)})</span>
            <span class="summary-chevron" aria-hidden="true">▾</span>
          </summary>
          <div class="remun-full-body">
            ${fullTableHtml}
          </div>
        </details>
      </div>
    `;
  }

  function renderDrawer() {
    const plan = DATA.plans.find(function (p) { return p.id === state.selectedPlanId; });
    if (!plan) return;

    const analysis = analyzePlanRemuneration(plan);
    const tMeta = analysis.tMeta;
    const vMeta = getVigenciaMeta(plan.situacao_vigencia);
    const isCompared = state.compareIds.indexOf(plan.id) !== -1;
    const cleanSigla = formatDisplaySigla(plan.sigla);
    const siglaMeaning = getSiglaDescription(plan.sigla);
    const isNonCivil = plan.tipo_registro && plan.tipo_registro !== 'PCCR civil';

    document.getElementById('drawer-sigla-wrap').innerHTML = `
      <span class="plan-sigla" title="${escapeHtml(siglaMeaning || plan.nome)}">${escapeHtml(cleanSigla)}</span>
      <span style="font-size:0.82rem;color:var(--ink-3);">${escapeHtml(plan.area)} · ${escapeHtml(plan.ambito)}</span>
      ${isNonCivil ? `<span class="tag-inline tag-info">${escapeHtml(plan.tipo_registro)}</span>` : ''}
    `;
    document.getElementById('drawer-title').textContent = plan.nome;

    document.getElementById('drawer-badges').innerHTML = `
      <span class="status-line"><span class="status-dot ${tMeta.dotClass}" aria-hidden="true"></span>${escapeHtml(analysis.hasStructuredTables ? 'Tabela 2026 disponível' : tMeta.shortLabel)}</span>
      <span class="status-line"><span class="status-dot ${vMeta.dotClass}" aria-hidden="true"></span>${escapeHtml(vMeta.label)}</span>
      ${hasAdiImpact(plan) ? `<span class="tag-inline ${getAdiTagClass(plan.impacto_adi_7218)}">${escapeHtml(getAdiShortLabel(plan.impacto_adi_7218))}</span>` : ''}
    `;

    const cmpBtn = document.getElementById('drawer-compare-btn');
    cmpBtn.setAttribute('aria-pressed', isCompared ? 'true' : 'false');
    cmpBtn.textContent = isCompared ? '✓ Comparando' : '+ Comparar';

    document.querySelectorAll('.drawer-tab').forEach(function (tab) {
      const selected = tab.dataset.tab === state.activeDrawerTab;
      tab.setAttribute('aria-selected', selected ? 'true' : 'false');
      tab.setAttribute('tabindex', selected ? '0' : '-1');
    });

    const bodyEl = document.getElementById('drawer-body');
    bodyEl.setAttribute('aria-labelledby', `tab-${state.activeDrawerTab}`);
    bodyEl.scrollTop = 0;

    // ABA 1: IDENTIFICAÇÃO
    if (state.activeDrawerTab === 'resumo') {
      const groupNote = plan.sigla !== cleanSigla ? ` · Grupo ${plan.sigla}` : '';
      const cargosTxt = plan.cargos_resumo
        || (analysis.hasStructuredTables && analysis.stData.tables[0].cargos)
        || (analysis.rows.length > 0 ? analysis.rows.map(function (r) { return r.cargo; }).join('; ') : 'Consulte a relação completa de cargos na norma instituidora.');

      const availableItems = [
        'Norma instituidora, última alteração registrada e links diretos para as fontes oficiais',
        analysis.hasStructuredTables
          ? `Consulta por cargo, classe e nível na aba "2. Minha Remuneração" (${analysis.stData.tables.length} ${analysis.stData.tables.length === 1 ? 'tabela oficial 2026 disponível' : 'tabelas oficiais 2026 disponíveis'})`
          : `Situação remuneratória: ${tMeta.shortLabel} (sem tabela nominal 2026 disponível para consulta por nível)`,
        'Regras e estrutura de evolução funcional disponíveis na aba "3. Evolução funcional"'
      ];
      const pendingNote = !tMeta.isNominal
        ? tMeta.disclaimer
        : (plan.situacao_vigencia.indexOf('requer consolidação') !== -1
          ? 'Norma vigente com alterações sucessivas; recomenda-se conferir o texto consolidado e a situação individual junto ao setor de pessoal.'
          : 'Enquadramento individual, descontos e vantagens pessoais dependem de verificação administrativa no órgão de lotação.');

      bodyEl.innerHTML = `
        <div class="detail-section">
          <div class="drawer-quick-jumps">
            <button type="button" class="btn btn-primary btn-sm" data-drawer-jump-tab="remuneracao">
              ${analysis.hasStructuredTables ? 'Consultar Minha Remuneração →' : 'Ver situação remuneratória →'}
            </button>
            <button type="button" class="btn btn-secondary btn-sm" data-drawer-jump-tab="evolucao">
              Ver Evolução funcional →
            </button>
          </div>
        </div>

        <div class="detail-section">
          <h3>Identificação da carreira ou registro</h3>
          <div class="transparency-grid">
            <div class="transparency-item">
              <div class="transparency-label">Nome de consulta</div>
              <div class="transparency-value">${escapeHtml(plan.nome_consulta || plan.nome)}</div>
            </div>
            <div class="transparency-item">
              <div class="transparency-label">Denominação normativa e sigla</div>
              <div class="transparency-value">${escapeHtml(plan.denominacao_normativa || plan.nome)} <strong>(${escapeHtml(plan.sigla)})</strong></div>
            </div>
            <div class="transparency-item">
              <div class="transparency-label">Tipo de registro e regime jurídico</div>
              <div class="transparency-value">${escapeHtml(plan.tipo_registro || 'PCCR civil')} · ${escapeHtml(plan.regime_juridico)}</div>
            </div>
            <div class="transparency-item">
              <div class="transparency-label">Órgão / Âmbito e área</div>
              <div class="transparency-value">${escapeHtml(plan.ambito)} · ${escapeHtml(plan.area)}${escapeHtml(groupNote)}</div>
            </div>
            <div class="transparency-item">
              <div class="transparency-label">Cargos abrangidos (síntese)</div>
              <div class="transparency-value">${escapeHtml(cargosTxt)}</div>
            </div>
            <div class="transparency-item">
              <div class="transparency-label">Jornada de trabalho</div>
              <div class="transparency-value">${escapeHtml(analysis.jornadaLabel)}</div>
            </div>
            <div class="transparency-item">
              <div class="transparency-label">Situação normativa e conferência</div>
              <div class="transparency-value">${escapeHtml(plan.situacao_vigencia)} · Conferido em ${escapeHtml(plan.conferido_em || DATA.metadata.baseDateBR)}</div>
            </div>
            <div class="transparency-item">
              <div class="transparency-label">Natureza remuneratória na base</div>
              <div class="transparency-value"><span class="tag-inline ${analysis.natureTagClass}">${escapeHtml(analysis.natureLabel)}</span></div>
            </div>
          </div>
        </div>

        <div class="detail-section">
          <h3>O que está disponível nesta ficha e o que requer confirmação</h3>
          <div class="info-panel">
            <ul style="margin:0 0 10px;padding-left:18px;">
              ${availableItems.map(function (it) { return `<li>${escapeHtml(it)}</li>`; }).join('')}
            </ul>
            <div><strong>Ponto de atenção:</strong> ${escapeHtml(pendingNote)}</div>
          </div>
        </div>

        <div class="detail-section">
          <h3>Legislação principal</h3>
          <div class="info-panel">
            <div style="margin-bottom:10px;">
              <strong>Norma instituidora:</strong> ${escapeHtml(plan.norma_base)}<br>
              <a href="${escapeHtml(plan.url_norma_base)}" target="_blank" rel="noopener noreferrer">Consultar norma instituidora oficial ↗</a>
            </div>
            <div>
              <strong>Última alteração registrada:</strong> ${escapeHtml(plan.ultima_alteracao)}<br>
              <a href="${escapeHtml(plan.url_ultima_alteracao)}" target="_blank" rel="noopener noreferrer">Consultar norma alteradora oficial ↗</a>
            </div>
          </div>
        </div>

        <div class="detail-section">
          <h3>Ressalvas registradas para esta ficha</h3>
          <div class="info-panel ${hasAdiImpact(plan) ? 'info-panel-danger' : 'info-panel-warn'}">
            ${formatMoneyInline(plan.alertas)}
          </div>
        </div>
      `;
      return;
    }

    // ABA 2: MINHA REMUNERAÇÃO
    if (state.activeDrawerTab === 'remuneracao') {
      if (analysis.hasStructuredTables) {
        const interactiveHtml = renderInteractiveRemunerationHtml(plan, analysis.stData);
        const rangesSummaryHtml = analysis.rows.length > 0
          ? `
            <div class="detail-section">
              <h3>Síntese das faixas mínimas e máximas (referência geral — não equivale a salário individual)</h3>
              <p class="table-scroll-hint">Deslize a tabela lateralmente para ver todas as colunas →</p>
              <div class="table-wrap" tabindex="0" aria-label="Resumo das faixas nominais por cargo">
                <table class="data-table salary-table">
                  <thead>
                    <tr>
                      <th>Cargo / Tabela</th>
                      <th class="col-regime">Natureza</th>
                      <th class="col-money">Inicial</th>
                      <th class="col-money">Final</th>
                      <th class="col-source">Fonte / Página</th>
                    </tr>
                  </thead>
                  <tbody>
                    ${analysis.rows.map(function (r) {
                      const rn = classifyRowNature(r);
                      return `
                        <tr>
                          <td><strong>${escapeHtml(r.cargo)}</strong></td>
                          <td class="col-regime">
                            <span class="tag-inline ${rn.tagClass}">${escapeHtml(rn.label)}</span>
                            <div style="font-size:0.78rem;color:var(--ink-3);margin-top:3px;">${escapeHtml(r.regime)}</div>
                          </td>
                          <td class="col-money">${escapeHtml(formatBRL(r.inicial))}</td>
                          <td class="col-money">${escapeHtml(formatBRL(r.final))}</td>
                          <td class="col-source"><a href="${escapeHtml(r.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(r.fonte)} ↗</a></td>
                        </tr>
                      `;
                    }).join('')}
                  </tbody>
                </table>
              </div>
            </div>
          `
          : '';

        bodyEl.innerHTML = `
          ${interactiveHtml}
          ${rangesSummaryHtml}
          <div class="detail-section">
            <h3>Observações gerais sobre a remuneração desta carreira</h3>
            <div class="info-panel">${formatMoneyInline(plan.alertas)}</div>
          </div>
        `;
        return;
      }

      // Caso sem tabela nominal 2026 transcrita (15 registros): transparência total sem estimativas
      bodyEl.innerHTML = `
        <div class="detail-section">
          <h3>Situação remuneratória e limites atuais</h3>
          <div class="info-panel info-panel-warn">
            <div class="remun-summary-list">
              <div class="remun-summary-row">
                <span class="remun-summary-key">Estado dos dados</span>
                <span class="remun-summary-val"><span class="tag-inline ${analysis.natureTagClass}">${escapeHtml(analysis.natureLabel)}</span></span>
              </div>
              <div class="remun-summary-row">
                <span class="remun-summary-key">Síntese disponível</span>
                <span class="remun-summary-val">${formatMoneyInline(plan.faixa_resumo)}</span>
              </div>
              <div class="remun-summary-row">
                <span class="remun-summary-key">Jornada informada</span>
                <span class="remun-summary-val">${escapeHtml(analysis.jornadaLabel)}</span>
              </div>
              <div class="remun-summary-row">
                <span class="remun-summary-key">Motivo da ausência de consulta por nível</span>
                <span class="remun-summary-val">${escapeHtml(tMeta.disclaimer)} Para preservar a segurança da informação, este portal não estima nem recalcula valores quando não há tabela nominal oficial publicada.</span>
              </div>
              <div class="remun-summary-row">
                <span class="remun-summary-key">Fonte oficial para consulta</span>
                <span class="remun-summary-val">
                  <a href="${escapeHtml(plan.url_tabela)}" target="_blank" rel="noopener noreferrer">${escapeHtml(plan.fonte_tabela)} ↗</a>
                </span>
              </div>
              <div class="remun-summary-row">
                <span class="remun-summary-key">Norma instituidora</span>
                <span class="remun-summary-val">
                  <a href="${escapeHtml(plan.url_norma_base)}" target="_blank" rel="noopener noreferrer">${escapeHtml(plan.norma_base)} ↗</a>
                </span>
              </div>
            </div>
          </div>
        </div>

        <div class="detail-section">
          <h3>Observações e pendências registradas</h3>
          <div class="info-panel">${formatMoneyInline(plan.alertas)}</div>
        </div>
      `;
      return;
    }

    // ABA 3: EVOLUÇÃO NA CARREIRA (componente visual reutilizável baseado em fonte primária)
    if (state.activeDrawerTab === 'evolucao') {
      const root = (DATA.progressionStructures && DATA.progressionStructures[plan.id]) || null;

      function renderSourcesFooterHtml(rootObj, activeObj) {
        const mainTitle = (activeObj && activeObj.fonteTitulo) || (rootObj && rootObj.fonteTitulo) || plan.norma_base;
        const mainUrl = (activeObj && activeObj.fonteUrl) || (rootObj && rootObj.fonteUrl) || plan.url_norma_base;
        const extras = (activeObj && activeObj.fontesAdicionais) || (rootObj && rootObj.fontesAdicionais) || [];
        const extrasHtml = extras.length > 0
          ? `<div class="prog-source-extras"><strong>Normas complementares conferidas:</strong> ${extras.map(function (f) {
              return `<a href="${escapeHtml(f.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(f.titulo)} ↗</a>`;
            }).join(' · ')}</div>`
          : '';
        return `
          <div class="prog-source-line">
            <strong>Fonte oficial:</strong>
            <a href="${escapeHtml(mainUrl)}" target="_blank" rel="noopener noreferrer">${escapeHtml(mainTitle)} ↗</a>
            · Conferido em ${escapeHtml((rootObj && rootObj.conferidoEm) || '01/12/2026')}
          </div>
          ${extrasHtml}
        `;
      }

      if (root && root.type === 'pending') {
        const fontesList = (root.fontesConsultadas || []).map(function (item) {
          return `<li>${escapeHtml(item)}</li>`;
        }).join('');
        bodyEl.innerHTML = `
          <div class="detail-section">
            <div class="prog-board prog-board-pending" data-prog-plan="${escapeHtml(plan.id)}">
              <div class="prog-board-header prog-board-header-pending">
                <div>
                  <div class="prog-board-kicker">EVOLUÇÃO NA CARREIRA · ${escapeHtml(plan.sigla)}</div>
                  <h3 class="prog-board-title">Visualização de progressão pendente</h3>
                  <div class="prog-board-sub">${escapeHtml(root.motivo)}</div>
                </div>
                <span class="prog-status-badge prog-status-pending">Pendente · ${escapeHtml(root.conferidoEm)}</span>
              </div>

              <div class="prog-pending-body">
                <div class="prog-pending-block">
                  <h4>O que falta confirmar em fonte oficial</h4>
                  <p>${escapeHtml(root.oQueFalta)}</p>
                </div>
                <div class="prog-pending-block">
                  <h4>Fontes oficiais consultadas (${escapeHtml(root.conferidoEm)})</h4>
                  <ul class="prog-pending-list">${fontesList}</ul>
                </div>
                <div class="prog-pending-block">
                  <h4>Próxima ação recomendada</h4>
                  <p>${escapeHtml(root.proximoPasso)}</p>
                </div>
                <div class="prog-pending-block prog-pending-synth">
                  <h4>Síntese cadastrada no catálogo</h4>
                  <p>${escapeHtml(plan.evolucao)}</p>
                </div>
              </div>

              <div class="prog-board-footer">
                <p class="prog-disclaimer">
                  Para evitar suposições indevidas sobre classes, níveis ou interstícios, o portal exibe visualizações apenas quando há base normativa pública verificada.
                </p>
                ${renderSourcesFooterHtml(root, null)}
              </div>
            </div>
          </div>
        `;
        return;
      }

      if (root && root.type === 'not_applicable') {
        bodyEl.innerHTML = `
          <div class="detail-section">
            <div class="prog-board prog-board-na" data-prog-plan="${escapeHtml(plan.id)}">
              <div class="prog-board-header">
                <div>
                  <div class="prog-board-kicker">REGIME JURÍDICO GERAL · ${escapeHtml(plan.sigla)}</div>
                  <h3 class="prog-board-title">Norma estatutária transversal (sem grade própria de carreira)</h3>
                  <div class="prog-board-sub">Conferido em ${escapeHtml(root.conferidoEm)}</div>
                </div>
                <span class="prog-status-badge prog-status-na">Não aplicável</span>
              </div>
              <div class="prog-pending-body">
                <div class="prog-pending-block">
                  <h4>Por que não há tabela de progressão nesta ficha</h4>
                  <p>${escapeHtml(root.motivo)}</p>
                </div>
                <div class="prog-pending-block">
                  <h4>Onde consultar sua progressão</h4>
                  <p>${escapeHtml(root.orientacao)}</p>
                  <div style="margin-top:10px;">
                    <button type="button" class="btn btn-primary btn-sm" id="drawer-close-to-catalog">Voltar ao Catálogo e escolher carreira →</button>
                  </div>
                </div>
              </div>
              <div class="prog-board-footer">
                ${renderSourcesFooterHtml(root, null)}
              </div>
            </div>
          </div>
        `;
        return;
      }

      if (root && (root.type === 'matrix' || root.type === 'linear' || root.type === 'steps' || root.type === 'subgroups')) {
        const isSubgroups = root.type === 'subgroups';
        const subgroups = isSubgroups ? root.subgroups : [];
        let selectedSubId = state.activeProgSubgroup[plan.id];
        if (isSubgroups && (!selectedSubId || !subgroups.some(function (sg) { return sg.id === selectedSubId; }))) {
          selectedSubId = subgroups[0].id;
          state.activeProgSubgroup[plan.id] = selectedSubId;
        }
        const active = isSubgroups
          ? subgroups.find(function (sg) { return sg.id === selectedSubId; }) || subgroups[0]
          : root;

        const isParcial = root.status === 'parcial' || active.status === 'parcial';
        const statusBadgeHtml = isParcial
          ? `<span class="prog-status-badge prog-status-partial" title="Estrutura oficial conferida com pendências complementares registradas abaixo">⚠ Parcial · Conferido em ${escapeHtml(root.conferidoEm)}</span>`
          : `<span class="prog-verified-badge" title="Estrutura conferida diretamente na legislação oficial">✓ Conferido em ${escapeHtml(root.conferidoEm)}</span>`;

        const boardHeadline = active.type === 'matrix'
          ? 'Uma posição combina classe/nível nos dois eixos da carreira'
          : (active.type === 'steps'
            ? 'Evolução sequencial por padrões ou níveis contínuos'
            : 'Evolução linear em etapas sucessivas');

        const subgroupSelectorHtml = isSubgroups
          ? `
            <div class="prog-subgroup-bar">
              <div class="prog-subgroup-head">
                <span class="prog-subgroup-label" id="prog-subgroup-heading">${escapeHtml(root.selectorLabel || 'Selecione seu cargo ou subgrupo')}</span>
                <span class="prog-subgroup-count">${subgroups.length} opções</span>
              </div>
              <div class="prog-subgroup-pills" role="group" aria-labelledby="prog-subgroup-heading">
                ${subgroups.map(function (sg) {
                  const isSel = sg.id === active.id;
                  return `
                    <button
                      type="button"
                      class="prog-subgroup-btn${isSel ? ' is-active' : ''}"
                      data-prog-subgroup="${escapeHtml(sg.id)}"
                      aria-pressed="${isSel ? 'true' : 'false'}"
                      title="${escapeHtml(sg.label || sg.shortLabel)}"
                    >${escapeHtml(sg.shortLabel || sg.label)}</button>
                  `;
                }).join('')}
              </div>
            </div>
          `
          : '';

        const pendenciaText = active.pendencias || root.pendencias || '';
        const pendenciaHtml = pendenciaText
          ? `<div class="prog-pendencia-box" role="note"><strong>Pendência / Ressalva normativa:</strong> ${escapeHtml(pendenciaText)}</div>`
          : '';

        const notaEscopoParts = [];
        if (root.notaEscopo) notaEscopoParts.push(root.notaEscopo);
        if (isSubgroups && active.notaEscopo && active.notaEscopo !== root.notaEscopo) notaEscopoParts.push(active.notaEscopo);
        const notaEscopoHtml = notaEscopoParts.length > 0
          ? `<div class="prog-board-note">${notaEscopoParts.map(escapeHtml).join(' ')}</div>`
          : '';

        let canvasHtml = '';
        let modalitiesHtml = '';
        let howToReadHtml = '';

        if (active.type === 'matrix') {
          const joiner = active.cellJoin || '-';
          const vTag = active.cornerVLabel || '↑ Classe';
          const hTag = active.cornerHLabel || 'Nível →';
          const exampleCell = `${active.classes[active.classes.length - 1].code}${joiner}${active.niveis[0]}`;
          const wideClass = active.niveis.length > 7 ? ' prog-matrix-wide' : '';

          canvasHtml = `
            <div class="prog-board-canvas">
              <div class="prog-axes-bar" aria-label="Eixos de evolução na carreira">
                <div class="prog-axis-pill prog-axis-v">
                  <span class="prog-axis-icon" aria-hidden="true">↑</span>
                  <div class="prog-axis-copy">
                    <strong>${escapeHtml(active.vertical.titulo)}</strong>
                    <span>${escapeHtml(active.vertical.eixo)}</span>
                  </div>
                </div>
                <div class="prog-axis-pill prog-axis-h">
                  <span class="prog-axis-icon" aria-hidden="true">→</span>
                  <div class="prog-axis-copy">
                    <strong>${escapeHtml(active.horizontal.titulo)}</strong>
                    <span>${escapeHtml(active.horizontal.eixo)}</span>
                  </div>
                </div>
              </div>

              <p class="table-scroll-hint">Deslize a tabela lateralmente para visualizar todos os níveis (${active.niveis.length} colunas) →</p>

              <div class="prog-matrix-scroll" tabindex="0" aria-label="Tabela visual interativa de progressão na carreira">
                <table class="prog-matrix-table prog-matrix-interactive${wideClass}">
                  <caption class="sr-only">
                    Tabela de progressão na carreira ${escapeHtml(plan.nome)}: ${escapeHtml(active.estruturaResumo)}
                  </caption>
                  <thead>
                    <tr>
                      <th class="prog-matrix-corner prog-sticky-col" scope="col">
                        <span class="prog-axis-v-tag">${escapeHtml(vTag)}</span>
                        <span class="prog-axis-h-tag">${escapeHtml(hTag)}</span>
                      </th>
                      ${active.niveis.map(function (n) {
                        return `<th class="prog-matrix-col-head" scope="col">${escapeHtml(n)}</th>`;
                      }).join('')}
                    </tr>
                  </thead>
                  <tbody>
                    ${active.classes.map(function (cls, cIdx) {
                      return `
                        <tr>
                          <th class="prog-matrix-row-head prog-sticky-col" scope="row" title="${escapeHtml(cls.hint)}">
                            <span class="prog-class-code">${escapeHtml(cls.code)}</span>
                            <span class="prog-class-hint">${escapeHtml(cls.hint)}</span>
                          </th>
                          ${active.niveis.map(function (niv, nIdx) {
                            const posLabel = `${cls.code}${joiner}${niv}`;
                            return `
                              <td class="prog-matrix-cell-td">
                                <button
                                  type="button"
                                  class="prog-cell-btn"
                                  data-prog-cell="${escapeHtml(posLabel)}"
                                  data-class-idx="${cIdx}"
                                  data-level-idx="${nIdx}"
                                  aria-pressed="false"
                                  aria-label="Posição ${escapeHtml(posLabel)}: ${escapeHtml(cls.code)} — ${escapeHtml(cls.hint)}, coluna ${escapeHtml(niv)}"
                                >${escapeHtml(posLabel)}</button>
                              </td>
                            `;
                          }).join('')}
                        </tr>
                      `;
                    }).join('')}
                  </tbody>
                </table>
              </div>

              <div class="prog-selection-live" id="prog-selection-live" role="status" aria-live="polite">
                Selecione qualquer posição da tabela (ex.: <strong>${escapeHtml(exampleCell)}</strong>) por clique ou teclado para destacar a <strong>${escapeHtml(active.horizontal.titulo)} (→)</strong> e a <strong>${escapeHtml(active.vertical.titulo)} (↑)</strong>.
              </div>
            </div>
          `;

          modalitiesHtml = `
            <div class="prog-modalities-grid">
              <div class="prog-mod-card prog-mod-horizontal">
                <div class="prog-mod-head">
                  <span class="prog-mod-symbol" aria-hidden="true">→</span>
                  <strong>${escapeHtml(active.horizontal.titulo)}</strong>
                </div>
                <p class="prog-mod-rule">${escapeHtml(active.horizontal.regra)}</p>
                <div class="prog-mod-ref">${escapeHtml(active.horizontal.artigos)}</div>
              </div>

              <div class="prog-mod-card prog-mod-vertical">
                <div class="prog-mod-head">
                  <span class="prog-mod-symbol" aria-hidden="true">↑</span>
                  <strong>${escapeHtml(active.vertical.titulo)}</strong>
                </div>
                <p class="prog-mod-rule">${escapeHtml(active.vertical.regra)}</p>
                <div class="prog-mod-ref">${escapeHtml(active.vertical.artigos)}</div>
              </div>
            </div>
          `;

          howToReadHtml = `
            <div><strong>→ Eixo horizontal:</strong> ${escapeHtml(active.comoLer.horizontal)}</div>
            <div><strong>↑ Eixo vertical:</strong> ${escapeHtml(active.comoLer.vertical)}</div>
          `;
        } else if (active.type === 'linear') {
          const denseClass = active.steps.length > 4 ? ' prog-linear-track-many' : '';
          canvasHtml = `
            <div class="prog-board-canvas">
              <div class="prog-axis-h-banner">
                <span class="prog-axis-icon" aria-hidden="true">→</span>
                <span><strong>${escapeHtml(active.modalidadeUnica.titulo.toUpperCase())}</strong></span>
              </div>

              <ol class="prog-linear-track${denseClass}" aria-label="Ordem linear das etapas da carreira">
                ${active.steps.map(function (st, idx) {
                  return `
                    <li class="prog-linear-step-li">
                      <button
                        type="button"
                        class="prog-linear-step prog-step-trigger"
                        data-prog-linear-idx="${idx}"
                        aria-pressed="false"
                        aria-label="Etapa ${idx + 1} de ${active.steps.length}: ${escapeHtml(st.code)} — ${escapeHtml(st.sub)}"
                      >
                        <span class="prog-linear-num" aria-hidden="true">${idx + 1}</span>
                        <div class="prog-linear-code">${escapeHtml(st.code)}</div>
                        <div class="prog-linear-sub">${escapeHtml(st.sub)}</div>
                      </button>
                    </li>
                  `;
                }).join('')}
              </ol>

              <div class="prog-selection-live" id="prog-selection-live" role="status" aria-live="polite">
                Selecione qualquer etapa (ex.: <strong>${escapeHtml(active.steps[0].code)}</strong>) por clique ou setas do teclado para visualizar a próxima etapa prevista.
              </div>
            </div>
          `;

          modalitiesHtml = `
            <div class="prog-modalities-grid prog-modalities-single">
              <div class="prog-mod-card prog-mod-horizontal">
                <div class="prog-mod-head">
                  <span class="prog-mod-symbol" aria-hidden="true">→</span>
                  <strong>${escapeHtml(active.modalidadeUnica.titulo)}</strong>
                </div>
                <p class="prog-mod-rule">${escapeHtml(active.modalidadeUnica.regra)}</p>
                <div class="prog-mod-ref">${escapeHtml(active.modalidadeUnica.artigos)}</div>
              </div>
            </div>
          `;

          howToReadHtml = `<div><strong>→ Evolução linear:</strong> ${escapeHtml(active.comoLer.linear)}</div>`;
        } else if (active.type === 'steps') {
          let globalStepIdx = 0;
          const hasNextGroupRule = Boolean(active.stepRuleNextGroup);
          const groupsHtml = active.groups.map(function (grp, gIdx) {
            const btnsHtml = grp.items.map(function (item, iIdx) {
              const sIdx = globalStepIdx;
              globalStepIdx += 1;
              return `
                <button
                  type="button"
                  class="prog-step-chip prog-step-trigger"
                  data-prog-step-idx="${sIdx}"
                  data-group-idx="${gIdx}"
                  data-item-idx="${iIdx}"
                  aria-pressed="false"
                  aria-label="${escapeHtml(grp.label)}, ${escapeHtml(item.label || item.code)} (${escapeHtml(item.code)})"
                >${escapeHtml(item.code)}</button>
              `;
            }).join('');

            return `
              <div class="prog-step-group">
                <div class="prog-step-group-head">
                  <strong>${escapeHtml(grp.label)}</strong>
                  <span>${escapeHtml(grp.hint || '')}</span>
                </div>
                <div class="prog-step-chips">${btnsHtml}</div>
              </div>
            `;
          }).join('');

          const firstCode = active.groups[0].items[0].code;
          canvasHtml = `
            <div class="prog-board-canvas">
              <div class="prog-axis-h-banner">
                <span class="prog-axis-icon" aria-hidden="true">→</span>
                <span><strong>ESCALA SEQUENCIAL (${globalStepIdx} POSIÇÕES)</strong> · Avanço contínuo ao longo da carreira</span>
              </div>

              <div class="prog-steps-groups" role="region" aria-label="Escala sequencial de progressão">
                ${groupsHtml}
              </div>

              <div class="prog-selection-live" id="prog-selection-live" role="status" aria-live="polite">
                Selecione qualquer posição da escala (ex.: <strong>${escapeHtml(firstCode)}</strong>) para destacar o próximo degrau previsto${hasNextGroupRule && !active.stepsUniform ? ' (distinguindo Progressão na mesma classe e Promoção para a classe seguinte)' : ''}.
              </div>
            </div>
          `;

          modalitiesHtml = `
            <div class="prog-modalities-grid${hasNextGroupRule ? '' : ' prog-modalities-single'}">
              <div class="prog-mod-card prog-mod-horizontal">
                <div class="prog-mod-head">
                  <span class="prog-mod-symbol" aria-hidden="true">→</span>
                  <strong>${escapeHtml(active.stepRuleSameGroup.titulo)}</strong>
                </div>
                <p class="prog-mod-rule">${escapeHtml(active.stepRuleSameGroup.regra)}</p>
                <div class="prog-mod-ref">${escapeHtml(active.stepRuleSameGroup.artigos)}</div>
              </div>
              ${hasNextGroupRule ? `
                <div class="prog-mod-card prog-mod-vertical">
                  <div class="prog-mod-head">
                    <span class="prog-mod-symbol" aria-hidden="true">↑</span>
                    <strong>${escapeHtml(active.stepRuleNextGroup.titulo)}</strong>
                  </div>
                  <p class="prog-mod-rule">${escapeHtml(active.stepRuleNextGroup.regra)}</p>
                  <div class="prog-mod-ref">${escapeHtml(active.stepRuleNextGroup.artigos)}</div>
                </div>
              ` : ''}
            </div>
          `;

          howToReadHtml = `<div><strong>→ Escala sequencial:</strong> ${escapeHtml(active.comoLer.steps)}</div>`;
        }

        bodyEl.innerHTML = `
          <div class="detail-section">
            <div class="prog-board" data-prog-plan="${escapeHtml(plan.id)}" data-prog-active-sub="${escapeHtml(isSubgroups ? active.id : '')}">
              <div class="prog-board-header">
                <div>
                  <div class="prog-board-kicker">PROGRESSÃO NA CARREIRA · ${escapeHtml(plan.sigla)}</div>
                  <h3 class="prog-board-title">${escapeHtml(boardHeadline)}</h3>
                  <div class="prog-board-sub">${escapeHtml(active.estruturaResumo)}</div>
                </div>
                ${statusBadgeHtml}
              </div>

              ${subgroupSelectorHtml}

              <div class="prog-board-scope">
                <strong>Cargos abrangidos:</strong> ${escapeHtml(active.cargosAbrangidos)}
              </div>
              ${pendenciaHtml}
              ${notaEscopoHtml}
              ${canvasHtml}
              ${modalitiesHtml}

              <div class="prog-board-footer">
                <div class="prog-how-to-read">
                  <div class="prog-how-title">COMO LER</div>
                  ${howToReadHtml}
                </div>
                <p class="prog-disclaimer">
                  As posições exibidas ilustram a estrutura prevista na legislação e <strong>não representam direito automático</strong>: a concessão depende do cumprimento dos requisitos legais, disponibilidade/vagas quando aplicável e análise administrativa de cada caso.
                </p>
                ${renderSourcesFooterHtml(root, active)}
              </div>
            </div>
          </div>
        `;
        return;
      }

      // Fallback genérico caso algum plano não possua registro
      bodyEl.innerHTML = `
        <div class="detail-section">
          <h3>Evolução na carreira — síntese disponível</h3>
          <div class="info-panel">${escapeHtml(plan.evolucao)}</div>
        </div>
      `;
      return;
    }

    // ABA 4: DIREITOS E VANTAGENS
    if (state.activeDrawerTab === 'direitos') {
      const regLow = normalizeText(plan.regime_juridico);
      const isCLT = regLow.indexOf('clt') !== -1;
      const isMilitar = regLow.indexOf('militar') !== -1;
      const isOutroPoder = plan.ambito === 'Outros Poderes e órgãos autônomos';

      if (isCLT) {
        bodyEl.innerHTML = `
          <div class="detail-section">
            <h3>Regime aplicável a direitos e vantagens</h3>
            <div class="info-panel info-panel-warn">
              <strong>Regime de Emprego Público (CLT):</strong> os direitos, licenças e vantagens deste quadro seguem a Consolidação das Leis do Trabalho (CLT), acordos/convenções e normas internas da entidade — <strong>não se aplica automaticamente o Regime Jurídico Único (LC nº 58/2003)</strong>.
            </div>
          </div>
          <div class="detail-section">
            <h3>Cobertura atual</h3>
            <div class="info-panel">
              Fichas específicas de direitos trabalhistas desta entidade ainda não foram mapeadas neste portal. Consulte a norma de referência: <a href="${escapeHtml(plan.url_norma_base)}" target="_blank" rel="noopener noreferrer">${escapeHtml(plan.norma_base)} ↗</a>.
            </div>
          </div>
        `;
        return;
      }

      if (isMilitar) {
        bodyEl.innerHTML = `
          <div class="detail-section">
            <h3>Regime jurídico militar próprio</h3>
            <div class="info-panel info-panel-warn">
              <strong>Regime Estatutário Militar:</strong> direitos, licenças, promoções e vantagens seguem o Estatuto dos Policiais Militares e a legislação militar estadual própria — <strong>não se aplicam as regras civis da LC nº 58/2003</strong>.
            </div>
          </div>
          <div class="detail-section">
            <h3>Fonte de referência</h3>
            <div class="info-panel">
              Consulte a legislação militar estadual: <a href="${escapeHtml(plan.url_norma_base)}" target="_blank" rel="noopener noreferrer">${escapeHtml(plan.norma_base)} ↗</a>.
            </div>
          </div>
        `;
        return;
      }

      const direitoCardsHtml = (DATA.direitosGerais || []).map(function (d) {
        return `
          <article class="drawer-direito-item">
            <h4>${escapeHtml(d.nome)}</h4>
            <dl class="drawer-direito-dl">
              <div><dt>Quem tem direito</dt><dd>${escapeHtml(d.quemTemDireito)}</dd></div>
              <div><dt>Duração / cálculo</dt><dd>${escapeHtml(d.formaCalculo)}</dd></div>
              <div><dt>Requisitos e documentos</dt><dd>${escapeHtml(d.requisitos)} ${escapeHtml(d.documentos)}</dd></div>
              <div><dt>Procedimento</dt><dd>${escapeHtml(d.procedimento)} (${escapeHtml(d.unidadeResponsavel)})</dd></div>
              <div>
                <dt>Base legal</dt>
                <dd>
                  ${escapeHtml(d.baseLegal)}
                  ${d.urlBaseLegal ? ` · <a href="${escapeHtml(d.urlBaseLegal)}" target="_blank" rel="noopener noreferrer">Consultar norma oficial ↗</a>` : ''}
                </dd>
              </div>
            </dl>
          </article>
        `;
      }).join('');

      bodyEl.innerHTML = `
        <div class="detail-section">
          <h3>Regras gerais × regras específicas desta carreira</h3>
          <div class="info-panel info-panel-info">
            <strong>Alcance da norma:</strong> ${isOutroPoder
              ? 'órgãos autônomos e outros Poderes possuem estatutos e regulamentos próprios, aplicando-se a Lei Complementar nº 58/2003 apenas de forma subsidiária quando prevista em lei.'
              : 'para servidores civis estatutários, as licenças e direitos gerais abaixo derivam da Lei Complementar nº 58/2003 (com redação vigente da LC nº 190/2024), enquanto vantagens e gratificações próprias constam na lei específica da carreira.'}
          </div>
        </div>

        <div class="detail-section">
          <h3>Direitos estatutários gerais disponíveis (LC nº 58/2003)</h3>
          <div class="drawer-direitos-stack">${direitoCardsHtml}</div>
          <div style="margin-top:12px;">
            <button type="button" class="btn btn-secondary btn-sm" id="drawer-go-direitos">Ver guia completo na seção Direitos e vantagens →</button>
          </div>
        </div>

        <div class="detail-section">
          <h3>Vantagens e regras específicas desta carreira</h3>
          <div class="info-panel">
            Adicionais, gratificações e auxílios específicos desta carreira constam na norma instituidora (<a href="${escapeHtml(plan.url_norma_base)}" target="_blank" rel="noopener noreferrer">${escapeHtml(plan.norma_base)} ↗</a>) e na última alteração registrada (<a href="${escapeHtml(plan.url_ultima_alteracao)}" target="_blank" rel="noopener noreferrer">${escapeHtml(plan.ultima_alteracao)} ↗</a>). As fichas individuais de vantagens específicas serão incluídas progressivamente.
          </div>
        </div>
      `;
      return;
    }

    // ABA 5: LEGISLAÇÃO E HISTÓRICO
    const hist = Array.isArray(plan.historico_normativo) ? plan.historico_normativo : [];
    bodyEl.innerHTML = `
      <div class="detail-section">
        <h3>Normas oficiais e datas de referência</h3>
        <div class="transparency-grid">
          <div class="transparency-item">
            <div class="transparency-label">Norma instituidora</div>
            <div class="transparency-value"><a href="${escapeHtml(plan.url_norma_base)}" target="_blank" rel="noopener noreferrer">${escapeHtml(plan.norma_base)} ↗</a></div>
          </div>
          <div class="transparency-item">
            <div class="transparency-label">Última alteração registrada</div>
            <div class="transparency-value"><a href="${escapeHtml(plan.url_ultima_alteracao)}" target="_blank" rel="noopener noreferrer">${escapeHtml(plan.ultima_alteracao)} ↗</a></div>
          </div>
          <div class="transparency-item">
            <div class="transparency-label">Fonte remuneratória oficial</div>
            <div class="transparency-value"><a href="${escapeHtml(plan.url_tabela)}" target="_blank" rel="noopener noreferrer">${escapeHtml(plan.fonte_tabela)} ↗</a></div>
          </div>
          <div class="transparency-item">
            <div class="transparency-label">Datas de referência</div>
            <div class="transparency-value">
              Atualização da ficha: <strong>${escapeHtml(plan.conferido_em || DATA.metadata.baseDateBR)}</strong> ·
              Tabela SEAD: ${escapeHtml(DATA.metadata.seadTableDateBR || '09/06/2026')} ·
              Acervo base: ${escapeHtml(DATA.metadata.documentAuditDateBR || DATA.metadata.driveAuditCutoffBR)}
            </div>
          </div>
        </div>
      </div>

      <div class="detail-section">
        <h3>Linha do tempo normativa e regulamentos</h3>
        ${hist.length > 0 ? `
          <ol class="timeline-list">
            ${hist.map(function (item) {
              const linkHtml = item.url
                ? ` · <a href="${escapeHtml(item.url)}" target="_blank" rel="noopener noreferrer">Consultar norma ↗</a>`
                : '';
              return `
                <li class="timeline-item">
                  <div class="timeline-date">Publicação / marco: ${escapeHtml(formatDateBR(item.data))}</div>
                  <div class="timeline-norma">${escapeHtml(item.norma)}${linkHtml}</div>
                  <div class="timeline-efeito">${escapeHtml(item.efeito)}</div>
                </li>
              `;
            }).join('')}
          </ol>
        ` : '<p>Sem registros históricos adicionais cadastrados.</p>'}
      </div>

      <div class="detail-section">
        <h3>Decisões judiciais registradas (STF · ADI 7.218/PB e correlatas)</h3>
        <div class="info-panel ${hasAdiImpact(plan) ? 'info-panel-danger' : ''}">
          <strong>Impacto ADI 7.218/PB:</strong> ${escapeHtml(plan.impacto_adi_7218)}
          ${hasAdiImpact(plan) ? '<div style="margin-top:6px;"><a href="https://www.stf.jus.br/arquivo/informativo/documento/informativo1127.htm" target="_blank" rel="noopener noreferrer">Consultar Informativo STF nº 1127 (ADI 7.218/PB) ↗</a></div>' : ''}
        </div>
      </div>

      <div class="detail-section">
        <h3>Ressalvas, limitações e pontos pendentes</h3>
        <div class="info-panel info-panel-warn">
          ${formatMoneyInline(plan.alertas)}
        </div>
      </div>
    `;
  }

  /* ------------------------------------------------------------------------
     Comparador Seguro de Carreiras (Desktop + Mobile)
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
        showToast(`Limite de ${MAX_COMPARE} carreiras atingido. Remova uma para incluir outra.`);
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
    const badgeText = `${count}/${MAX_COMPARE}`;
    document.getElementById('nav-compare-count').textContent = badgeText;
    document.getElementById('mobile-compare-count').textContent = badgeText;

    const tray = document.getElementById('compare-tray');
    const info = document.getElementById('compare-tray-info');

    if (count > 0 && state.activeView === 'catalogo') {
      tray.hidden = false;
      const siglas = state.compareIds.map(function (id) {
        const p = DATA.plans.find(function (x) { return x.id === id; });
        return p ? formatDisplaySigla(p.sigla) : id;
      });
      info.innerHTML = `<strong>${count}/${MAX_COMPARE} carreiras selecionadas:</strong> <span>${escapeHtml(siglas.join(' · '))}</span>`;
    } else {
      tray.hidden = true;
    }
  }

  function renderCompareView() {
    const selectEl = document.getElementById('compare-add-select');
    const pillsEl = document.getElementById('compare-selected-pills');
    const bannerEl = document.getElementById('compare-compatibility-banner');
    const contentEl = document.getElementById('compare-content');
    const exportBtn = document.getElementById('btn-export-compare-csv');

    const sortedPlans = DATA.plans.slice().sort(function (a, b) {
      return a.nome.localeCompare(b.nome, 'pt-BR');
    });
    selectEl.innerHTML = '<option value="">Escolha uma carreira (máx. 4)...</option>' +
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
      bannerEl.innerHTML = '';
      contentEl.innerHTML = `
        <div class="empty-state">
          <h3>Selecione de 2 a 4 carreiras para comparar</h3>
          <p>O comparador destaca automaticamente diferenças de composição remuneratória (vencimento básico × subsídio × total com parcelas), jornada e vigência das tabelas.</p>
          <button type="button" class="btn btn-primary" id="btn-compare-sample">Carregar exemplo (SAT × GAJ × DETRAN)</button>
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

    const compat = analyzeComparisonCompatibility(selectedPlans);
    if (compat.needMore) {
      bannerEl.innerHTML = `
        <div class="info-panel info-panel-info" style="margin-bottom:18px;">
          Adicione pelo menos mais 1 carreira (máximo ${MAX_COMPARE}) para comparar lado a lado e verificar a compatibilidade remuneratória.
        </div>
      `;
    } else if (!compat.comparable) {
      bannerEl.innerHTML = `
        <div class="compat-banner" role="alert">
          <div class="compat-banner-head">
            <span class="compat-badge">NÃO COMPARÁVEL DIRETAMENTE</span>
            <strong>Atenção ao comparar valores entre estas carreiras</strong>
          </div>
          <div style="font-size:0.86rem;">Os valores exibidos abaixo não representam bases equivalentes pelos seguintes motivos observados nos dados:</div>
          <ul class="compat-reasons">
            ${compat.reasons.map(function (r) { return `<li>${escapeHtml(r)}</li>`; }).join('')}
          </ul>
        </div>
      `;
    } else {
      bannerEl.innerHTML = `
        <div class="compat-banner compat-banner-ok" role="status">
          <div class="compat-banner-head">
            <span class="compat-badge">BASE COMPATÍVEL NA SÍNTESE</span>
            <strong>As carreiras selecionadas possuem natureza remuneratória e disponibilidade 2026 compatíveis na síntese.</strong>
          </div>
          <div style="font-size:0.84rem;">Ainda assim, confirme sempre parcelas adicionais, gratificações eventuais e regras de progressão nas leis oficiais.</div>
        </div>
      `;
    }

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
        label: 'Estado dos dados remuneratórios',
        render: function (p) {
          const t = getTableStatusMeta(p.status_tabela);
          return `<span class="status-line"><span class="status-dot ${t.dotClass}" aria-hidden="true"></span>${escapeHtml(t.shortLabel)}</span>`;
        }
      },
      {
        label: 'Natureza e composição',
        render: function (p) {
          const a = analyzePlanRemuneration(p);
          return `<span class="tag-inline ${a.natureTagClass}">${escapeHtml(a.natureLabel)}</span>`;
        }
      },
      {
        label: 'Jornada informada na fonte',
        render: function (p) {
          const a = analyzePlanRemuneration(p);
          return escapeHtml(a.jornadaLabel);
        }
      },
      {
        label: 'Referência remuneratória',
        render: function (p) {
          const t = getTableStatusMeta(p.status_tabela);
          const warn = !t.isNominal
            ? `<div style="font-size:0.78rem;color:var(--warn-ink);margin-top:6px;"><strong>Ressalva:</strong> ${escapeHtml(t.disclaimer)}</div>`
            : '';
          return `<div>${formatMoneyInline(p.faixa_resumo)}</div>${warn}`;
        }
      },
      {
        label: 'Situação de vigência',
        render: function (p) {
          const v = getVigenciaMeta(p.situacao_vigencia);
          return `<span class="status-line"><span class="status-dot ${v.dotClass}" aria-hidden="true"></span>${escapeHtml(v.label)}</span>`;
        }
      },
      {
        label: 'Evolução na carreira',
        render: function (p) { return escapeHtml(p.evolucao); }
      },
      {
        label: 'Decisão STF (ADI 7.218/PB)',
        render: function (p) { return `<span class="tag-inline ${getAdiTagClass(p.impacto_adi_7218)}">${escapeHtml(p.impacto_adi_7218)}</span>`; }
      },
      {
        label: 'Legislação e fonte oficial',
        render: function (p) {
          return `
            <div><a href="${escapeHtml(p.url_norma_base)}" target="_blank" rel="noopener noreferrer">${escapeHtml(p.norma_base)} ↗</a></div>
            <div style="margin-top:4px;font-size:0.8rem;"><a href="${escapeHtml(p.url_tabela)}" target="_blank" rel="noopener noreferrer">${escapeHtml(p.fonte_tabela)} ↗</a></div>
          `;
        }
      },
      {
        label: 'Alertas e ressalvas',
        render: function (p) { return `<span style="font-size:0.82rem;color:var(--ink-2);">${formatMoneyInline(p.alertas)}</span>`; }
      }
    ];

    const desktopHtml = `
      <div class="compare-desktop-table">
        <div class="table-wrap" tabindex="0" aria-label="Tabela comparativa de carreiras">
          <table class="data-table compare-table">
            <thead>
              <tr>
                <th class="compare-row-label">Critério comparado</th>
                ${selectedPlans.map(function (p) {
                  return `
                    <th class="compare-col-head">
                      <div class="compare-col-head-inner">
                        <div>
                          <span class="plan-sigla">${escapeHtml(formatDisplaySigla(p.sigla))}</span>
                          <div class="compare-col-title">${escapeHtml(p.nome)}</div>
                        </div>
                        <div class="compare-col-actions">
                          <button type="button" class="btn btn-secondary btn-sm" data-open-plan="${escapeHtml(p.id)}">Abrir ficha</button>
                          <button type="button" class="btn btn-ghost btn-sm" data-remove-compare="${escapeHtml(p.id)}">Remover</button>
                        </div>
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
      </div>
    `;

    const mobileHtml = `
      <div class="compare-mobile-cards" aria-label="Comparação adaptada para tela pequena">
        ${selectedPlans.map(function (p) {
          return `
            <article class="compare-mobile-card">
              <div class="compare-mobile-card-head">
                <div>
                  <span class="plan-sigla">${escapeHtml(formatDisplaySigla(p.sigla))}</span>
                  <div class="compare-col-title">${escapeHtml(p.nome)}</div>
                </div>
                <div class="compare-col-actions">
                  <button type="button" class="btn btn-secondary btn-sm" data-open-plan="${escapeHtml(p.id)}">Ficha</button>
                  <button type="button" class="btn btn-ghost btn-sm" data-remove-compare="${escapeHtml(p.id)}" aria-label="Remover ${escapeHtml(p.nome)}">✕</button>
                </div>
              </div>
              <div class="compare-mobile-rows">
                ${rows.map(function (row) {
                  return `
                    <div>
                      <div class="compare-mobile-row-label">${escapeHtml(row.label)}</div>
                      <div class="compare-mobile-row-val">${row.render(p)}</div>
                    </div>
                  `;
                }).join('')}
              </div>
            </article>
          `;
        }).join('')}
      </div>
    `;

    contentEl.innerHTML = desktopHtml + mobileHtml;
  }

  /* ------------------------------------------------------------------------
     Direitos, Governança e Glossário
     ------------------------------------------------------------------------ */

  function renderDireitosView() {
    const grid = document.getElementById('direitos-grid');
    const lawsGrid = document.getElementById('laws-grid');
    if (!grid || !lawsGrid || !DATA) return;

    grid.innerHTML = (DATA.direitosGerais || []).map(function (d) {
      const hasLc190 = String(d.baseLegal || '').indexOf('190/2024') !== -1;
      const badgeText = hasLc190 ? 'LC nº 58/2003 · Redação LC nº 190/2024' : 'LC nº 58/2003 · Estatuto Geral';
      const fieldLabels = [
        ['quemTemDireito', 'Quem pode requerer'],
        ['requisitos', 'Requisitos'],
        ['documentos', 'Documentos exigidos'],
        ['formaCalculo', 'Duração / forma de cálculo'],
        ['baseLegal', 'Base legal'],
        ['dataInicio', hasLc190 ? 'Início da vigência e férias' : 'Início da vigência'],
        ['impedimentos', hasLc190 ? 'Impedimentos e dever de comunicação' : 'Impedimentos'],
        ['acumulacao', hasLc190 ? 'Adoção conjunta / acumulação' : 'Acumulação e incompatibilidades'],
        ['procedimento', 'Procedimento'],
        ['unidadeResponsavel', 'Unidade responsável'],
        ['prazoAnalise', 'Prazo de análise'],
        ['recurso', 'Recurso / revisão'],
        ['historicoAlteracoes', 'Histórico normativo']
      ];
      const linkHtml = d.urlBaseLegal
        ? `<div class="direito-card-source"><a href="${escapeHtml(d.urlBaseLegal)}" target="_blank" rel="noopener noreferrer">Consultar base legal oficial no SAPL/ALPB ↗</a></div>`
        : '';
      return `
        <article class="direito-card">
          <span class="tag-inline tag-info">${escapeHtml(badgeText)}</span>
          <h3>${escapeHtml(d.nome)}</h3>
          <div class="direito-fields-grid">
            ${fieldLabels.map(function (pair) {
              return `
                <div>
                  <div class="direito-field-label">${escapeHtml(pair[1])}</div>
                  <div class="direito-field-value">${escapeHtml(d[pair[0]] || 'Não especificado')}</div>
                </div>
              `;
            }).join('')}
          </div>
          ${linkHtml}
        </article>
      `;
    }).join('');

    lawsGrid.innerHTML = (DATA.transversalLaws || []).map(function (law) {
      return `
        <article class="law-card">
          <div style="font-size:0.76rem;font-weight:600;color:var(--ink-3);">Publicação: ${escapeHtml(formatDateBR(law.data))}</div>
          <div style="font-size:0.96rem;font-weight:700;color:var(--pb-navy-deep);">${escapeHtml(law.numero)}</div>
          <div style="font-size:0.86rem;color:var(--ink-2);line-height:1.5;">${formatMoneyInline(law.resumo)}</div>
          ${law.fonteNota ? `<div style="font-size:0.76rem;color:var(--ink-3);">${escapeHtml(law.fonteNota)}</div>` : ''}
          <a href="${escapeHtml(law.url)}" target="_blank" rel="noopener noreferrer">Consultar norma oficial ↗</a>
        </article>
      `;
    }).join('');
  }

  function renderGovernancaView() {
    const modelBody = document.getElementById('model-table-body');
    const auditBody = document.getElementById('audit-table-body');
    if (!modelBody || !auditBody || !DATA) return;

    const auditItems = (DATA.auditGovernance || []).filter(function (row) {
      if (state.auditFilter === 'all') return true;
      return row.status === state.auditFilter;
    });

    auditBody.innerHTML = auditItems.map(function (row) {
      const isOk = row.status === 'Atualizado' || row.status === 'Resolvido';
      return `
        <tr>
          <td><strong>${escapeHtml(row.categoria || row.prioridade)}</strong></td>
          <td>${escapeHtml(row.planos)}</td>
          <td><span class="status-line"><span class="status-dot ${isOk ? 'dot-ok' : 'dot-warn'}" aria-hidden="true"></span>${escapeHtml(row.status)}</span></td>
          <td>${formatMoneyInline(row.situacao)}</td>
          <td>${formatMoneyInline(row.acao)}</td>
          <td><a href="${escapeHtml(row.url)}" target="_blank" rel="noopener noreferrer" style="white-space:nowrap;">Fonte ↗</a></td>
        </tr>
      `;
    }).join('');

    modelBody.innerHTML = (DATA.fourLevelModel || []).map(function (row) {
      return `
        <tr>
          <td><strong>${escapeHtml(row.nivel)}</strong></td>
          <td>${escapeHtml(row.escopo)}</td>
          <td>${escapeHtml(row.criterioEditorial || '')}</td>
          <td><span class="tag-inline tag-info">${escapeHtml(row.status)}</span></td>
        </tr>
      `;
    }).join('');
  }

  function renderGlossaryView() {
    const grid = document.getElementById('glossary-grid');
    const siglasGrid = document.getElementById('siglas-grid');
    if (!grid || !siglasGrid || !DATA) return;

    const q = normalizeText(state.glossaryQuery.trim());
    const terms = (DATA.glossary || []).filter(function (item) {
      if (!q) return true;
      return normalizeText(`${item.termo} ${item.categoria} ${item.definicao}`).indexOf(q) !== -1;
    });

    grid.innerHTML = terms.length > 0
      ? terms.map(function (item) {
          return `
            <article class="glossary-card">
              <div class="glossary-cat">${escapeHtml(item.categoria)}</div>
              <h3 class="glossary-term">${escapeHtml(item.termo)}</h3>
              <p class="glossary-def">${formatMoneyInline(item.definicao)}</p>
            </article>
          `;
        }).join('')
      : '<div class="info-panel">Nenhum termo encontrado para essa busca no glossário.</div>';

    const entries = Object.entries(DATA.siglaDescriptions || {}).filter(function (pair) {
      if (!q) return true;
      return normalizeText(`${pair[0]} ${pair[1]}`).indexOf(q) !== -1;
    }).sort(function (a, b) { return a[0].localeCompare(b[0], 'pt-BR'); });

    siglasGrid.innerHTML = entries.map(function (pair) {
      return `
        <div class="sigla-item">
          <strong>${escapeHtml(pair[0])}</strong>
          <span>${escapeHtml(pair[1])}</span>
        </div>
      `;
    }).join('');
  }

  /* ------------------------------------------------------------------------
     Exportação CSV / JSON
     ------------------------------------------------------------------------ */

  function plansToCSV(plans) {
    const headers = [
      'ID', 'Sigla', 'Tipo de Registro', 'Plano / Registro', 'Nome de Consulta',
      'Âmbito', 'Área', 'Regime Jurídico', 'Situação Vigência/Revisão',
      'Estado Tabela', 'Natureza Remuneratória', 'Jornada Informada',
      'Impacto ADI 7.218/PB', 'Norma Base', 'Última Alteração',
      'Referência Remuneratória', 'Fonte Oficial', 'URL Fonte', 'Alertas'
    ];
    const esc = function (v) {
      return `"${String(v === null || v === undefined ? '' : v).replace(/"/g, '""')}"`;
    };
    const lines = [headers.map(esc).join(';')];
    plans.forEach(function (p) {
      const a = analyzePlanRemuneration(p);
      lines.push([
        p.id, p.sigla, p.tipo_registro || 'PCCR civil', p.nome, p.nome_consulta || p.nome,
        p.ambito, p.area, p.regime_juridico, p.situacao_vigencia,
        p.status_tabela, a.natureLabel, a.jornadaLabel,
        p.impacto_adi_7218, p.norma_base, p.ultima_alteracao,
        p.faixa_resumo, p.fonte_tabela, p.url_tabela, p.alertas
      ].map(esc).join(';'));
    });
    return '\uFEFF' + lines.join('\r\n');
  }

  /* ------------------------------------------------------------------------
     Navegação entre Views
     ------------------------------------------------------------------------ */

  function switchView(viewName) {
    const valid = ['catalogo', 'comparar', 'direitos', 'governanca', 'glossario'];
    if (valid.indexOf(viewName) === -1) viewName = 'catalogo';
    state.activeView = viewName;

    valid.forEach(function (v) {
      const sec = document.getElementById(`view-${v}`);
      if (sec) sec.hidden = v !== viewName;
    });

    const metricsBand = document.getElementById('metrics-band');
    if (metricsBand) metricsBand.hidden = viewName !== 'catalogo';

    document.querySelectorAll('.nav-btn[data-view]').forEach(function (btn) {
      if (btn.dataset.view === viewName) btn.setAttribute('aria-current', 'page');
      else btn.removeAttribute('aria-current');
    });

    const mobilePanel = document.getElementById('mobile-nav-panel');
    const mobileBtn = document.getElementById('mobile-menu-btn');
    if (mobilePanel) mobilePanel.hidden = true;
    if (mobileBtn) mobileBtn.setAttribute('aria-expanded', 'false');

    if (viewName === 'comparar') renderCompareView();
    if (viewName === 'glossario') renderGlossaryView();
    updateCompareIndicators();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  /* ------------------------------------------------------------------------
     Event Listeners e Acessibilidade por Teclado
     ------------------------------------------------------------------------ */

  function bindEvents() {
    document.querySelectorAll('.nav-btn[data-view]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        switchView(btn.dataset.view);
      });
    });

    document.querySelectorAll('[data-jump-view]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        switchView(btn.dataset.jumpView);
      });
    });

    document.getElementById('brand-home-link').addEventListener('click', function (e) {
      e.preventDefault();
      switchView('catalogo');
    });

    document.getElementById('btn-hero-focus-search').addEventListener('click', function () {
      const input = document.getElementById('search-input');
      if (input) {
        input.scrollIntoView({ behavior: 'smooth', block: 'center' });
        input.focus();
      }
    });

    const mobileBtn = document.getElementById('mobile-menu-btn');
    const mobilePanel = document.getElementById('mobile-nav-panel');
    mobileBtn.addEventListener('click', function () {
      const willOpen = mobilePanel.hidden;
      mobilePanel.hidden = !willOpen;
      mobileBtn.setAttribute('aria-expanded', willOpen ? 'true' : 'false');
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

    document.getElementById('filter-recorte').addEventListener('change', function (e) {
      state.recorte = e.target.value;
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
      if (e.target.closest('#btn-chips-clear-all')) {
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
      } else if (key === 'recorte') {
        state.recorte = 'all';
        document.getElementById('filter-recorte').value = 'all';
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
      if (cmpBtn) toggleCompare(cmpBtn.dataset.toggleCompare);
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
        state.compareIds = ['sat', 'gaj', 'detran'].filter(function (id) {
          return DATA.plans.some(function (p) { return p.id === id; });
        });
        safeSaveCompare(state.compareIds);
        updateCompareIndicators();
        renderCompareView();
        renderCatalog();
        showToast('Exemplo comparativo carregado.');
      }
    });

    document.querySelectorAll('[data-audit-filter]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        state.auditFilter = btn.dataset.auditFilter;
        document.querySelectorAll('[data-audit-filter]').forEach(function (b) {
          b.setAttribute('aria-pressed', b === btn ? 'true' : 'false');
        });
        renderGovernancaView();
      });
    });

    const glossarySearch = document.getElementById('glossary-search-input');
    if (glossarySearch) {
      glossarySearch.addEventListener('input', function () {
        state.glossaryQuery = glossarySearch.value;
        renderGlossaryView();
      });
    }

    // Drawer events + teclado nas abas + focus trap
    document.getElementById('drawer-back-btn').addEventListener('click', closePlanDrawer);
    document.getElementById('drawer-close-btn').addEventListener('click', closePlanDrawer);
    document.getElementById('drawer-backdrop').addEventListener('click', function (e) {
      if (e.target === e.currentTarget) closePlanDrawer();
    });
    document.getElementById('drawer-compare-btn').addEventListener('click', function () {
      if (state.selectedPlanId) toggleCompare(state.selectedPlanId);
    });

    const drawerTabs = Array.from(document.querySelectorAll('.drawer-tab'));
    drawerTabs.forEach(function (tab, idx) {
      tab.addEventListener('click', function () {
        state.activeDrawerTab = tab.dataset.tab;
        renderDrawer();
      });
      tab.addEventListener('keydown', function (e) {
        let nextIdx = -1;
        if (e.key === 'ArrowRight') nextIdx = (idx + 1) % drawerTabs.length;
        else if (e.key === 'ArrowLeft') nextIdx = (idx - 1 + drawerTabs.length) % drawerTabs.length;
        else if (e.key === 'Home') nextIdx = 0;
        else if (e.key === 'End') nextIdx = drawerTabs.length - 1;
        if (nextIdx !== -1) {
          e.preventDefault();
          state.activeDrawerTab = drawerTabs[nextIdx].dataset.tab;
          renderDrawer();
          drawerTabs[nextIdx].focus();
        }
      });
    });

    function resolveActiveProgression(board) {
      if (!board || !DATA || !DATA.progressionStructures) return null;
      const planId = board.dataset.progPlan;
      const root = DATA.progressionStructures[planId];
      if (!root) return null;
      if (root.type === 'subgroups') {
        const subId = board.dataset.progActiveSub || state.activeProgSubgroup[planId];
        return root.subgroups.find(function (sg) { return sg.id === subId; }) || root.subgroups[0];
      }
      return root;
    }

    function handleProgressionCellSelect(cellBtn) {
      const board = cellBtn.closest('.prog-board');
      const struct = resolveActiveProgression(board);
      if (!struct || struct.type !== 'matrix') return;

      const joiner = struct.cellJoin || '-';
      const exampleCell = `${struct.classes[struct.classes.length - 1].code}${joiner}${struct.niveis[0]}`;
      const wasSelected = cellBtn.getAttribute('aria-pressed') === 'true';
      const allBtns = board.querySelectorAll('.prog-cell-btn[data-prog-cell]');
      allBtns.forEach(function (btn) {
        btn.setAttribute('aria-pressed', 'false');
        btn.classList.remove('is-selected', 'is-next-h', 'is-next-v');
      });

      const liveEl = board.querySelector('#prog-selection-live');
      if (wasSelected) {
        if (liveEl) {
          liveEl.innerHTML = `Selecione qualquer posição da tabela (ex.: <strong>${escapeHtml(exampleCell)}</strong>) por clique ou teclado para destacar a <strong>${escapeHtml(struct.horizontal.titulo)} (→)</strong> e a <strong>${escapeHtml(struct.vertical.titulo)} (↑)</strong>.`;
        }
        return;
      }

      cellBtn.setAttribute('aria-pressed', 'true');
      cellBtn.classList.add('is-selected');

      const cIdx = Number(cellBtn.dataset.classIdx);
      const nIdx = Number(cellBtn.dataset.levelIdx);
      const cls = struct.classes[cIdx];
      const niv = struct.niveis[nIdx];
      if (!cls || !niv) return;

      const pos = `${cls.code}${joiner}${niv}`;
      let hSummary = '';
      if (nIdx + 1 < struct.niveis.length) {
        const nextNiv = struct.niveis[nIdx + 1];
        const nextHPos = `${cls.code}${joiner}${nextNiv}`;
        const nextHBtn = board.querySelector(`.prog-cell-btn[data-class-idx="${cIdx}"][data-level-idx="${nIdx + 1}"]`);
        if (nextHBtn) nextHBtn.classList.add('is-next-h');
        hSummary = `<strong>${escapeHtml(pos)} → ${escapeHtml(nextHPos)}</strong> (mesma linha ${escapeHtml(cls.code)}, próximo degrau ${escapeHtml(nextNiv)})`;
      } else {
        hSummary = `Último degrau horizontal previsto nesta linha (${escapeHtml(niv)})`;
      }

      let vSummary = '';
      if (cIdx - 1 >= 0) {
        const nextCls = struct.classes[cIdx - 1];
        if (struct.verticalRule === 'gpc-from-3-to-1') {
          if (nIdx >= 2) {
            const targetNiv = struct.niveis[0];
            const nextVPos = `${nextCls.code}${joiner}${targetNiv}`;
            const nextVBtn = board.querySelector(`.prog-cell-btn[data-class-idx="${cIdx - 1}"][data-level-idx="0"]`);
            if (nextVBtn) nextVBtn.classList.add('is-next-v');
            vSummary = `<strong>${escapeHtml(pos)} → ${escapeHtml(nextVPos)}</strong> (promoção por merecimento a partir do Nível III ascende ao Nível I da classe superior — art. 20; por antiguidade: 7 anos na 4ª Classe / 5 anos nas demais — art. 30)`;
          } else {
            vSummary = `Na Polícia Civil, a promoção por merecimento exige alcançar ao menos o <strong>Nível III</strong> para ascender ao Nível I de <strong>${escapeHtml(nextCls.code)}</strong> (art. 20); por antiguidade, exige 7 anos na 4ª Classe ou 5 anos nas demais classes (art. 30).`;
          }
        } else if (struct.verticalRule === 'uepb-docentes') {
          const isDoutorToAssociado = cIdx === 1;
          if (isDoutorToAssociado && nIdx < struct.niveis.length - 1) {
            vSummary = `Para promoção à classe <strong>${escapeHtml(nextCls.code)}</strong>, a lei exige alcançar o <strong>Nível D</strong> de Doutor (+ 2 anos e avaliação por banca examinadora — art. 10), ingressando no Nível A de Associado.`;
          } else {
            const targetNiv = struct.niveis[0];
            const nextVPos = `${nextCls.code}${joiner}${targetNiv}`;
            const nextVBtn = board.querySelector(`.prog-cell-btn[data-class-idx="${cIdx - 1}"][data-level-idx="0"]`);
            if (nextVBtn) nextVBtn.classList.add('is-next-v');
            vSummary = isDoutorToAssociado
              ? `<strong>${escapeHtml(pos)} → ${escapeHtml(nextVPos)}</strong> (após 2 anos no Nível D de Doutor + banca examinadora, posiciona-se no Nível A de Associado — art. 10)`
              : `<strong>${escapeHtml(pos)} → ${escapeHtml(nextVPos)}</strong> (mudança de classe por titulação posiciona sempre no Nível A da nova classe — art. 9º, par. único)`;
          }
        } else {
          const nextVPos = `${nextCls.code}${joiner}${niv}`;
          const nextVBtn = board.querySelector(`.prog-cell-btn[data-class-idx="${cIdx - 1}"][data-level-idx="${nIdx}"]`);
          if (nextVBtn) nextVBtn.classList.add('is-next-v');
          vSummary = `<strong>${escapeHtml(pos)} → ${escapeHtml(nextVPos)}</strong> (${escapeHtml(nextCls.code)} — ${escapeHtml(nextCls.hint)}, mantendo ${escapeHtml(niv)})`;
        }
      } else {
        vSummary = `Classe/faixa máxima prevista nesta matriz (${escapeHtml(cls.code)})`;
      }

      if (liveEl) {
        liveEl.innerHTML = `
          <div class="prog-live-head">
            <span class="prog-live-pos">${escapeHtml(pos)}</span>
            <span><strong>${escapeHtml(cls.code)}</strong> — ${escapeHtml(cls.hint)} · <strong>${escapeHtml(niv)}</strong></span>
          </div>
          <div class="prog-live-paths">
            <div class="prog-live-path prog-live-h"><span class="prog-live-tag">→ ${escapeHtml(struct.horizontal.titulo)}:</span> ${hSummary}</div>
            <div class="prog-live-path prog-live-v"><span class="prog-live-tag">↑ ${escapeHtml(struct.vertical.titulo)}:</span> ${vSummary}</div>
          </div>
          <div class="prog-live-note">Leitura ilustrativa; o avanço efetivo depende dos requisitos legais e da análise administrativa de cada caso.</div>
        `;
      }
    }

    function handleProgressionLinearSelect(stepBtn) {
      const board = stepBtn.closest('.prog-board');
      const struct = resolveActiveProgression(board);
      if (!struct || struct.type !== 'linear') return;

      const wasSelected = stepBtn.getAttribute('aria-pressed') === 'true';
      const allBtns = board.querySelectorAll('.prog-linear-step[data-prog-linear-idx]');
      allBtns.forEach(function (b) {
        b.setAttribute('aria-pressed', 'false');
        b.classList.remove('is-selected', 'is-next-h');
      });

      const liveEl = board.querySelector('#prog-selection-live');
      if (wasSelected) {
        if (liveEl) {
          liveEl.innerHTML = `Selecione qualquer etapa (ex.: <strong>${escapeHtml(struct.steps[0].code)}</strong>) por clique ou setas do teclado para visualizar a próxima etapa prevista.`;
        }
        return;
      }

      const idx = Number(stepBtn.dataset.progLinearIdx);
      const cur = struct.steps[idx];
      if (!cur) return;

      stepBtn.setAttribute('aria-pressed', 'true');
      stepBtn.classList.add('is-selected');

      let nextSummary = '';
      if (idx + 1 < struct.steps.length) {
        const nxt = struct.steps[idx + 1];
        const nxtBtn = board.querySelector(`.prog-linear-step[data-prog-linear-idx="${idx + 1}"]`);
        if (nxtBtn) nxtBtn.classList.add('is-next-h');
        nextSummary = `<strong>${escapeHtml(cur.code)} → ${escapeHtml(nxt.code)}</strong> (${escapeHtml(nxt.sub)})`;
      } else {
        nextSummary = `Etapa máxima prevista nesta trilha (${escapeHtml(cur.code)}).`;
      }

      if (liveEl) {
        liveEl.innerHTML = `
          <div class="prog-live-head">
            <span class="prog-live-pos">${escapeHtml(cur.code)}</span>
            <span>Etapa ${idx + 1} de ${struct.steps.length} — ${escapeHtml(cur.sub)}</span>
          </div>
          <div class="prog-live-paths">
            <div class="prog-live-path prog-live-h"><span class="prog-live-tag">→ Próxima etapa:</span> ${nextSummary}</div>
          </div>
          <div class="prog-live-note">Leitura ilustrativa; o avanço efetivo depende dos requisitos legais, vagas quando aplicável e análise administrativa.</div>
        `;
      }
    }

    function handleProgressionStepChipSelect(stepBtn) {
      const board = stepBtn.closest('.prog-board');
      const struct = resolveActiveProgression(board);
      if (!struct || struct.type !== 'steps') return;

      const wasSelected = stepBtn.getAttribute('aria-pressed') === 'true';
      const allBtns = Array.from(board.querySelectorAll('.prog-step-chip[data-prog-step-idx]'));
      allBtns.forEach(function (b) {
        b.setAttribute('aria-pressed', 'false');
        b.classList.remove('is-selected', 'is-next-h', 'is-next-v');
      });

      const liveEl = board.querySelector('#prog-selection-live');
      const firstCode = struct.groups[0].items[0].code;
      if (wasSelected) {
        if (liveEl) {
          liveEl.innerHTML = `Selecione qualquer posição da escala (ex.: <strong>${escapeHtml(firstCode)}</strong>) para destacar o próximo degrau previsto.`;
        }
        return;
      }

      const sIdx = Number(stepBtn.dataset.progStepIdx);
      const gIdx = Number(stepBtn.dataset.groupIdx);
      const iIdx = Number(stepBtn.dataset.itemIdx);
      const curGroup = struct.groups[gIdx];
      const curItem = curGroup && curGroup.items[iIdx];
      if (!curGroup || !curItem) return;

      stepBtn.setAttribute('aria-pressed', 'true');
      stepBtn.classList.add('is-selected');

      const nextBtn = allBtns[sIdx + 1] || null;
      let pathHtml = '';
      if (nextBtn) {
        const ngIdx = Number(nextBtn.dataset.groupIdx);
        const niIdx = Number(nextBtn.dataset.itemIdx);
        const nextGroup = struct.groups[ngIdx];
        const nextItem = nextGroup && nextGroup.items[niIdx];
        const crossesClass = ngIdx !== gIdx && !struct.stepsUniform && Boolean(struct.stepRuleNextGroup);

        if (crossesClass) {
          nextBtn.classList.add('is-next-v');
          pathHtml = `<div class="prog-live-path prog-live-v"><span class="prog-live-tag">↑ ${escapeHtml(struct.stepRuleNextGroup.titulo)}:</span> <strong>${escapeHtml(curItem.code)} → ${escapeHtml(nextItem.code)}</strong> (passagem do último padrão de ${escapeHtml(curGroup.label)} para o padrão inicial de ${escapeHtml(nextGroup.label)})</div>`;
        } else {
          nextBtn.classList.add('is-next-h');
          pathHtml = `<div class="prog-live-path prog-live-h"><span class="prog-live-tag">→ ${escapeHtml(struct.stepRuleSameGroup.titulo)}:</span> <strong>${escapeHtml(curItem.code)} → ${escapeHtml(nextItem.code)}</strong> (${escapeHtml(nextGroup.label)} · ${escapeHtml(nextItem.label || nextItem.code)})</div>`;
        }
        if (struct.stepsUniform && struct.stepRuleNextGroup) {
          pathHtml += `<div class="prog-live-path prog-live-v"><span class="prog-live-tag">↑ ${escapeHtml(struct.stepRuleNextGroup.titulo)}:</span> permite avanços adicionais de +4 a +7 níveis na mesma escala (respeitado o teto N-30).</div>`;
        }
      } else {
        pathHtml = `<div class="prog-live-path prog-live-h"><span class="prog-live-tag">✓ Topo da escala:</span> Posição final prevista (${escapeHtml(curItem.code)}).</div>`;
      }

      if (liveEl) {
        liveEl.innerHTML = `
          <div class="prog-live-head">
            <span class="prog-live-pos">${escapeHtml(curItem.code)}</span>
            <span><strong>${escapeHtml(curGroup.label)}</strong> · ${escapeHtml(curItem.label || curItem.code)} (posição ${sIdx + 1} de ${allBtns.length})</span>
          </div>
          <div class="prog-live-paths">${pathHtml}</div>
          <div class="prog-live-note">Leitura ilustrativa; o avanço efetivo depende dos requisitos legais e da análise administrativa de cada caso.</div>
        `;
      }
    }

    const drawerBodyEl = document.getElementById('drawer-body');
    drawerBodyEl.addEventListener('change', function (e) {
      const selEl = e.target.closest('select[data-remun-control]');
      if (!selEl || !state.selectedPlanId) return;
      const planId = state.selectedPlanId;
      const stData = getSalaryTableData(planId);
      if (!stData) return;
      const resolved = ensureRemunSelection(planId, stData);
      if (!resolved) return;

      const kind = selEl.dataset.remunControl;
      const controlId = selEl.id;
      const prevScroll = drawerBodyEl.scrollTop;

      if (kind === 'table') {
        state.remunSelection[planId] = { tableId: selEl.value };
        ensureRemunSelection(planId, stData);
      } else if (kind === 'cls') {
        resolved.sel.cls = selEl.value;
      } else if (kind === 'level') {
        resolved.sel.level = selEl.value;
      } else if (kind === 'rowIdx') {
        resolved.sel.rowIdx = Number(selEl.value);
      }

      renderDrawer();
      drawerBodyEl.scrollTop = prevScroll;
      const nextCtrl = controlId && document.getElementById(controlId);
      if (nextCtrl) nextCtrl.focus();
    });

    drawerBodyEl.addEventListener('click', function (e) {
      const jumpBtn = e.target.closest('[data-drawer-jump-tab]');
      if (jumpBtn) {
        const targetTab = jumpBtn.dataset.drawerJumpTab;
        if (targetTab) {
          state.activeDrawerTab = targetTab;
          renderDrawer();
          const tabEl = document.getElementById(`tab-${targetTab}`);
          if (tabEl) tabEl.focus();
        }
        return;
      }

      const pickCellOrRow = e.target.closest('[data-remun-pick-cls][data-remun-pick-lvl], [data-remun-pick-row]');
      if (pickCellOrRow && state.selectedPlanId && state.activeDrawerTab === 'remuneracao') {
        const planId = state.selectedPlanId;
        const stData = getSalaryTableData(planId);
        const resolved = ensureRemunSelection(planId, stData);
        if (resolved) {
          const prevScroll = drawerBodyEl.scrollTop;
          if (pickCellOrRow.dataset.remunPickRow !== undefined) {
            resolved.sel.rowIdx = Number(pickCellOrRow.dataset.remunPickRow);
          } else {
            resolved.sel.cls = pickCellOrRow.dataset.remunPickCls;
            resolved.sel.level = pickCellOrRow.dataset.remunPickLvl;
          }
          renderDrawer();
          drawerBodyEl.scrollTop = prevScroll;
        }
        return;
      }

      const subBtn = e.target.closest('.prog-subgroup-btn[data-prog-subgroup]');
      if (subBtn) {
        const board = subBtn.closest('.prog-board');
        const planId = board && board.dataset.progPlan;
        const subId = subBtn.dataset.progSubgroup;
        if (planId && subId) {
          state.activeProgSubgroup[planId] = subId;
          renderDrawer();
          const newSubBtn = drawerBodyEl.querySelector(`.prog-subgroup-btn[data-prog-subgroup="${CSS.escape(subId)}"]`);
          if (newSubBtn) newSubBtn.focus();
        }
        return;
      }

      const cellBtn = e.target.closest('.prog-cell-btn[data-prog-cell]');
      if (cellBtn) {
        handleProgressionCellSelect(cellBtn);
        return;
      }

      const linearBtn = e.target.closest('.prog-linear-step[data-prog-linear-idx]');
      if (linearBtn) {
        handleProgressionLinearSelect(linearBtn);
        return;
      }

      const stepBtn = e.target.closest('.prog-step-chip[data-prog-step-idx]');
      if (stepBtn) {
        handleProgressionStepChipSelect(stepBtn);
        return;
      }

      if (e.target.closest('#drawer-close-to-catalog')) {
        closePlanDrawer();
        switchView('catalogo');
      } else if (e.target.closest('#drawer-go-direitos')) {
        closePlanDrawer();
        switchView('direitos');
      } else if (e.target.closest('#drawer-go-glossario')) {
        closePlanDrawer();
        switchView('glossario');
      }
    });

    drawerBodyEl.addEventListener('keydown', function (e) {
      const cellBtn = e.target.closest('.prog-cell-btn[data-prog-cell]');
      if (cellBtn) {
        const board = cellBtn.closest('.prog-board');
        if (!board) return;
        const cIdx = Number(cellBtn.dataset.classIdx);
        const nIdx = Number(cellBtn.dataset.levelIdx);
        let nextC = cIdx;
        let nextN = nIdx;

        if (e.key === 'ArrowRight') nextN += 1;
        else if (e.key === 'ArrowLeft') nextN -= 1;
        else if (e.key === 'ArrowUp') nextC -= 1;
        else if (e.key === 'ArrowDown') nextC += 1;
        else return;

        const targetBtn = board.querySelector(`.prog-cell-btn[data-class-idx="${nextC}"][data-level-idx="${nextN}"]`);
        if (targetBtn) {
          e.preventDefault();
          targetBtn.focus();
        }
        return;
      }

      const stepTrigger = e.target.closest('.prog-step-trigger');
      if (stepTrigger) {
        const board = stepTrigger.closest('.prog-board');
        if (!board) return;
        const allTriggers = Array.from(board.querySelectorAll('.prog-step-trigger'));
        const curIdx = allTriggers.indexOf(stepTrigger);
        if (curIdx === -1) return;
        let targetIdx = curIdx;
        if (e.key === 'ArrowRight' || e.key === 'ArrowDown') targetIdx = curIdx + 1;
        else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') targetIdx = curIdx - 1;
        else return;
        if (allTriggers[targetIdx]) {
          e.preventDefault();
          allTriggers[targetIdx].focus();
        }
      }
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        if (state.selectedPlanId) {
          closePlanDrawer();
          return;
        }
        if (!mobilePanel.hidden) {
          mobilePanel.hidden = true;
          mobileBtn.setAttribute('aria-expanded', 'false');
          mobileBtn.focus();
        }
      }

      // Focus trap dentro do drawer modal
      if (e.key === 'Tab' && state.selectedPlanId) {
        const panel = document.getElementById('drawer-panel');
        const focusable = getFocusableIn(panel);
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (e.shiftKey && (document.activeElement === first || document.activeElement === panel)) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    });
  }

  function init() {
    const errEl = document.getElementById('global-error');
    if (!window.PCCR_DATA || !Array.isArray(window.PCCR_DATA.plans)) {
      errEl.hidden = false;
      errEl.textContent = 'Erro ao carregar a base de dados do portal. Verifique se o arquivo data.js está disponível.';
      document.getElementById('results-count').textContent = 'Base indisponível.';
      return;
    }

    DATA = window.PCCR_DATA;
    state.compareIds = safeLoadCompare().filter(function (id) {
      return DATA.plans.some(function (p) { return p.id === id; });
    });

    document.getElementById('meta-base-date').textContent = DATA.metadata.baseDateBR || '01/12/2026';
    const govCat = document.getElementById('gov-date-catalog');
    if (govCat) govCat.textContent = DATA.metadata.baseDateBR || '01/12/2026';
    const govAud = document.getElementById('gov-date-audit');
    if (govAud) govAud.textContent = DATA.metadata.driveAuditCutoffBR || '21/08/2026';
    const auditEl = document.getElementById('meta-audit-date');
    if (auditEl) auditEl.textContent = `${DATA.metadata.driveAuditCutoffBR || '21/08/2026'} · GEDIV / SEAD-PB`;
    if (DATA.metadata.portalTransparenciaUrl) {
      document.getElementById('meta-master-link').href = DATA.metadata.portalTransparenciaUrl;
    }

    renderKPIsAndLegend();
    populateFilterOptions();
    renderCatalog();
    renderDireitosView();
    renderGovernancaView();
    renderGlossaryView();
    updateCompareIndicators();
    bindEvents();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
