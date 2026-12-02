/**
 * Base consolidada definitiva dos 34 PCCRs do Estado da Paraíba (v2.0.0)
 * Data de referência legislativa: 01/12/2026 | Auditoria Drive GEDIV/PI: 21/08/2026
 * Fontes: SAPL/ALPB, DOE-PB, SEAD/Portal da Transparência PB e Dossiê GEDIV-PB
 */
(function (global) {
  'use strict';

  const PCCR_DATA = {
  "metadata": {
    "title": "PCCR da Paraíba | SEAD · GEDIV",
    "version": "2.0.0-consolidada",
    "baseDate": "2026-12-01",
    "baseDateBR": "01/12/2026",
    "driveAuditCutoffBR": "21/08/2026",
    "totalPlans": 34,
    "governanceNote": "Modelo em 4 níveis inspirado na análise da SEAD/PI e adaptado ao contrato de dados da GEDIV-PB (Decreto nº 41.415/2021, art. 56; Lei nº 13.099/2024).",
    "masterSourceTitle": "Tabela com o Padrão Remuneratório das Categorias Funcionais do Estado da Paraíba | 2026 (SEAD-PB, 09/06/2026)",
    "masterSourceUrl": "https://transparencia.pb.gov.br/upload/SADDES202637630A_95491254.pdf",
    "portalTransparenciaUrl": "https://transparencia.pb.gov.br/tabela-padrao-remuneratorio"
  },
  "transversalLaws": [
    {
      "numero": "Lei Complementar nº 58/2003",
      "data": "2003-12-30",
      "resumo": "Regime Jurídico dos Servidores Públicos Civis do Estado da Paraíba.",
      "url": "https://sapl.al.pb.leg.br/norma/10035"
    },
    {
      "numero": "Decreto nº 41.415/2021 (art. 56)",
      "data": "2021-07-12",
      "resumo": "Regimento Interno da SEAD — fixa o núcleo de competência da GEDIV na Administração Direta.",
      "url": "https://transparencia.pb.gov.br/tabela-padrao-remuneratorio"
    },
    {
      "numero": "Lei nº 13.099/2024",
      "data": "2024-03-14",
      "resumo": "Organização da SEAD — confirma a GEDIV na Diretoria Executiva de Recursos Humanos (DEREH).",
      "url": "https://transparencia.pb.gov.br/tabela-padrao-remuneratorio"
    },
    {
      "numero": "Lei nº 13.644/2025",
      "data": "2025-04-24",
      "resumo": "Reajuste geral linear de 5% a partir de 01/01/2025 e piso do magistério (+6,27%).",
      "url": "https://sapl.al.pb.leg.br/norma/17624"
    },
    {
      "numero": "Lei nº 14.381/2026",
      "data": "2026-04-23",
      "resumo": "Reajuste geral linear de 10% a partir de 01/01/2026 (Adm. Direta e Indireta) e menor vencimento de R$ 1.621,00.",
      "url": "https://sapl.al.pb.leg.br/norma/19111"
    },
    {
      "numero": "Lei nº 14.406/2026",
      "data": "2026-05-07",
      "resumo": "Institui PPI e PPR (R$ 380,00) em substituição à Bolsa Desempenho; extinção em 01/01/2026 (Segurança/Fisco) e 01/06/2026 (Educação).",
      "url": "https://sapl.al.pb.leg.br/norma/18789"
    }
  ],
  "fourLevelModel": [
    {
      "nivel": "Nível 1 · Ficha Resumida da Carreira",
      "escopo": "Identificação, órgão, cargos, requisito de ingresso, jornada, evolução, faixa inicial/final, lei principal, última alteração, data de referência e situação",
      "diferencialVsPiaui": "Substitui o modelo 'tabela vazia' do Piauí (44,8% sem dados) por transparência explícita de vigência e regime.",
      "status": "Implementado no catálogo principal"
    },
    {
      "nivel": "Nível 2 · Tabela Remuneratória Estruturada",
      "escopo": "Cargo, classe, nível/padrão, vencimento básico, subsídio, gratificações, representação, indenizações, data de referência e norma/anexo",
      "diferencialVsPiaui": "Nunca usar 'salário' como campo único; distinguir valor legislado de valor pago (contrato de dados GEDIV).",
      "status": "Implementado para 19 tabelas nominais 2026 + 9 lineares"
    },
    {
      "nivel": "Nível 3 · Guia de Direitos e Vantagens (14 campos)",
      "escopo": "Nome, quem tem direito, requisitos, documentos, cálculo, base legal, início, impedimentos, acumulação, procedimento, unidade responsável, prazo, recurso e histórico",
      "diferencialVsPiaui": "Núcleo operacional da GEDIV (art. 56 do Decreto nº 41.415/2021 e Lei nº 13.099/2024), ausente no portal do Piauí.",
      "status": "Modelo estruturado na seção Direitos e vantagens"
    },
    {
      "nivel": "Nível 4 · Linha do Tempo Normativa e Judicial",
      "escopo": "Lei original, alterações, MPs convertidas, decretos, leis históricas revogadas e decisões judiciais (ADI 7.218/PB, ADI 825.584, ADI 5559)",
      "diferencialVsPiaui": "Evita duplicar leis revogadas como fichas separadas (35 → 34 fichas ativas) e garante segurança na conferência retroativa.",
      "status": "Integrado à linha do tempo de cada ficha"
    }
  ],
  "direitosVantagensSchema": [
    "nome",
    "quemTemDireito",
    "requisitos",
    "documentos",
    "formaCalculo",
    "baseLegal",
    "dataInicio",
    "impedimentos",
    "acumulacao",
    "procedimento",
    "unidadeResponsavel",
    "prazoAnalise",
    "recurso",
    "historicoAlteracoes"
  ],
  "direitosGerais": [
    {
      "nome": "Licença para tratamento de saúde",
      "quemTemDireito": "Servidores públicos civis estatutários do Estado da Paraíba (LC nº 58/2003).",
      "requisitos": "Incapacidade temporária para o exercício do cargo comprovada por perícia médica oficial.",
      "documentos": "Requerimento (ou ato de ofício), atestado médico e homologação pela junta médica oficial.",
      "formaCalculo": "Sem prejuízo da remuneração devida.",
      "baseLegal": "Lei Complementar nº 58/2003, arts. 177 e 178.",
      "dataInicio": "A partir da data fixada no laudo pericial.",
      "impedimentos": "Falta de homologação pela junta médica oficial quando exigida.",
      "acumulacao": "Incompatível com exercício remunerado de atividade no período.",
      "procedimento": "A pedido do servidor ou de ofício.",
      "unidadeResponsavel": "Órgão de lotação / Perícia Médica Oficial / SEAD-GEDIV (Administração Direta).",
      "prazoAnalise": "Conforme agenda da perícia oficial e fluxo administrativo.",
      "recurso": "Pedido de reconsideração ou recurso administrativo (LC nº 58/2003).",
      "historicoAlteracoes": "Texto consolidado até a LC nº 190/2024."
    },
    {
      "nome": "Licença-maternidade e adoção",
      "quemTemDireito": "Servidora gestante e servidora que adotar ou obtiver guarda judicial para fins de adoção.",
      "requisitos": "Nascimento de filho ou termo judicial de adoção/guarda para fins de adoção.",
      "documentos": "Certidão oficial de nascimento ou termo judicial de adoção/guarda.",
      "formaCalculo": "180 dias de licença remunerada integral.",
      "baseLegal": "Lei Complementar nº 58/2003, arts. 181 e 183 a 183-C.",
      "dataInicio": "Conforme atestado/nascimento ou data do termo judicial.",
      "impedimentos": "Revogação da guarda judicial deve ser comunicada imediatamente.",
      "acumulacao": "Regras específicas para adoção por casal.",
      "procedimento": "Requerimento instruído no órgão de lotação / SEAD.",
      "unidadeResponsavel": "SEAD · DEREH · GEDIV (Administração Direta).",
      "prazoAnalise": "Tramitação prioritária conforme fluxo da SEAD.",
      "recurso": "Requerimento de revisão ou recurso hierárquico.",
      "historicoAlteracoes": "Atualizada até a LC nº 190/2024."
    },
    {
      "nome": "Licença-paternidade e adoção",
      "quemTemDireito": "Servidor por nascimento, adoção conjunta ou adoção uniparental.",
      "requisitos": "Nascimento de filho ou termo judicial de adoção/guarda.",
      "documentos": "Documento oficial de nascimento ou termo judicial de adoção/guarda.",
      "formaCalculo": "20 dias remunerados (nascimento ou adoção conjunta) ou 180 dias (adoção uniparental / único responsável).",
      "baseLegal": "Lei Complementar nº 58/2003, arts. 183-E a 183-I.",
      "dataInicio": "Data do nascimento ou do termo judicial.",
      "impedimentos": "Obrigação de comunicar eventual revogação da guarda.",
      "acumulacao": "Sujeita às regras de adoção conjunta.",
      "procedimento": "Requerimento administrativo instruído com comprovante.",
      "unidadeResponsavel": "SEAD · DEREH · GEDIV (Administração Direta).",
      "prazoAnalise": "Conforme fluxo administrativo da SEAD.",
      "recurso": "Pedido de reconsideração ou recurso administrativo.",
      "historicoAlteracoes": "Atualizada até a LC nº 190/2024."
    }
  ],
  "plans": [
    {
      "id": "gaj",
      "nome": "Apoio Judiciário da Administração Penitenciária",
      "sigla": "GAJ-1700",
      "area": "Segurança pública / Polícia Penal",
      "ambito": "Executivo estadual",
      "regime_juridico": "Estatutário",
      "situacao_vigencia": "Vigente (requer consolidação)",
      "impacto_adi_7218": "Não aplicável",
      "norma_base": "Lei nº 11.359/2019 (18/06/2019)",
      "url_norma_base": "https://sapl.al.pb.leg.br/norma/13275",
      "ultima_alteracao": "Lei nº 14.381/2026 (23/04/2026) e Lei nº 14.188/2025",
      "url_ultima_alteracao": "https://sapl.al.pb.leg.br/norma/19111",
      "status_tabela": "Tabela 2026 publicada",
      "faixa_resumo": "Total R$ 6.308,96 (A-I) a R$ 12.515,69 (E-VII) — Venc. + Risco 50% + Repr. R$ 1.090,30 + Alim. R$ 600,00",
      "evolucao": "5 classes (A–E) × 7 níveis (I–VII). Progressão vertical condicionada a vagas por classe; horizontal conforme Lei nº 11.359/2019.",
      "alertas": "A PPI prevista na Lei nº 14.406/2026 foi extinta em 01/01/2026. Interpretações administrativas adicionais sobre o art. 8º, § 2º da Lei nº 14.381/2026 aguardam parecer formal da PGE.",
      "fonte_tabela": "SEAD/PB — Padrão Remuneratório 2026 (págs. 9–10)",
      "url_tabela": "https://transparencia.pb.gov.br/upload/SADDES202637630A_95491254.pdf",
      "historico_normativo": [
        {
          "data": "2019-06-18",
          "norma": "Lei nº 11.359/2019",
          "efeito": "Institui o PCCR do Grupo GAJ-1700"
        },
        {
          "data": "2025-12-18",
          "norma": "Lei nº 14.188/2025",
          "efeito": "Reajustes escalonados set/dez 2025"
        },
        {
          "data": "2026-04-23",
          "norma": "Lei nº 14.381/2026",
          "efeito": "Atualização remuneratória 2026 (+10% / tabela SEAD)"
        },
        {
          "data": "2026-05-07",
          "norma": "Lei nº 14.406/2026",
          "efeito": "PPI transitória (Anexo IV) extinta em 01/01/2026"
        }
      ]
    },
    {
      "id": "alpb",
      "nome": "Assembleia Legislativa da Paraíba",
      "sigla": "ALPB",
      "area": "Poder Legislativo",
      "ambito": "Outros Poderes e órgãos autônomos",
      "regime_juridico": "Estatutário (Poder Legislativo)",
      "situacao_vigencia": "Vigente",
      "impacto_adi_7218": "Não aplicável",
      "norma_base": "Lei nº 10.259/2014 (09/01/2014)",
      "url_norma_base": "https://sapl.al.pb.leg.br/norma/11433",
      "ultima_alteracao": "Lei nº 12.730/2023 (2023–2026) e Lei nº 14.738/2026 (08/10/2026)",
      "url_ultima_alteracao": "https://sapl.al.pb.leg.br/norma/19227?display",
      "status_tabela": "Anexo em PDF (2023–2026)",
      "faixa_resumo": "Escalonamento 2023–2026 nos Anexos I–IV da Lei nº 12.730/2023 (+24% em 4 parcelas / faixa de 32%)",
      "evolucao": "Promoção funcional após estágio probatório, restrita exclusivamente a efetivos pela Lei nº 14.738/2026. Procurador/Auditor: interstício de 5 anos.",
      "alertas": "Portal da Transparência exibe apenas folha individual; valores nominais exigem extração do PDF da Lei nº 12.730/2023.",
      "fonte_tabela": "Anexos I–IV da Lei nº 12.730/2023 (DOE 05/07/2023)",
      "url_tabela": "https://sapl.al.pb.leg.br/norma/16231",
      "historico_normativo": [
        {
          "data": "2006-09-21",
          "norma": "Lei nº 8.072/2006",
          "efeito": "PCCR anterior (histórico, reestruturado em 2014)"
        },
        {
          "data": "2014-01-09",
          "norma": "Lei nº 10.259/2014",
          "efeito": "Reestruturação vigente do PCCR da ALPB"
        },
        {
          "data": "2023-07-04",
          "norma": "Lei nº 12.730/2023",
          "efeito": "Ciclo plurianual de reajustes 2023–2026"
        },
        {
          "data": "2026-10-08",
          "norma": "Lei nº 14.738/2026",
          "efeito": "Restringe promoção funcional (§ 1º art. 11) a efetivos"
        }
      ]
    },
    {
      "id": "sat",
      "nome": "Atividades de Nível Superior da Área Tecnológica",
      "sigla": "SAT-1900",
      "area": "Engenharia, Arquitetura e Tecnologia",
      "ambito": "Executivo estadual",
      "regime_juridico": "Estatutário",
      "situacao_vigencia": "Vigente (requer consolidação)",
      "impacto_adi_7218": "Não aplicável",
      "norma_base": "Lei nº 8.428/2007 (10/12/2007)",
      "url_norma_base": "https://sapl.al.pb.leg.br/norma/8817",
      "ultima_alteracao": "Lei nº 14.381/2026 (23/04/2026, +10%)",
      "url_ultima_alteracao": "https://sapl.al.pb.leg.br/norma/19111",
      "status_tabela": "Tabela 2026 publicada",
      "faixa_resumo": "Padrão: R$ 3.747,10 a R$ 8.782,60; Decisão judicial: R$ 11.910,34 a R$ 27.915,90 (+ R$ 400,00 Gratif. Isonômica)",
      "evolucao": "5 classes (A–E) × 7 níveis (I–VII). Vertical por titulação (240h/360h/Mestrado/Doutorado); horizontal a cada 5 anos.",
      "alertas": "Coexistência de tabela padrão e tabela por decisão judicial publicada pela SEAD em 09/06/2026.",
      "fonte_tabela": "SEAD/PB — Padrão Remuneratório 2026 (pág. 18)",
      "url_tabela": "https://transparencia.pb.gov.br/upload/SADDES202637630A_95491254.pdf",
      "historico_normativo": [
        {
          "data": "2007-12-10",
          "norma": "Lei nº 8.428/2007",
          "efeito": "Institui o PCCR do Grupo SAT-1900"
        },
        {
          "data": "2026-04-23",
          "norma": "Lei nº 14.381/2026",
          "efeito": "Reajuste linear de 10% (efeitos 01/01/2026)"
        }
      ]
    },
    {
      "id": "aci",
      "nome": "Auditoria e Controle Interno",
      "sigla": "ACI-1800",
      "area": "Controle Interno / CGE",
      "ambito": "Executivo estadual",
      "regime_juridico": "Estatutário (Subsídio)",
      "situacao_vigencia": "Vigente (requer consolidação)",
      "impacto_adi_7218": "Não aplicável",
      "norma_base": "Lei nº 8.698/2008 (27/11/2008)",
      "url_norma_base": "https://sapl.al.pb.leg.br/norma/9120",
      "ultima_alteracao": "Lei nº 11.784/2020 e Lei nº 14.381/2026 (23/04/2026)",
      "url_ultima_alteracao": "https://sapl.al.pb.leg.br/norma/19111",
      "status_tabela": "Tabela 2026 publicada",
      "faixa_resumo": "Subsídio: R$ 18.680,36 (Classe A, Nível I) a R$ 33.064,24 (Classe G, Nível VII)",
      "evolucao": "7 classes (A–G) × 7 níveis (I–VII) com progressão vertical e horizontal (pareceres CPAD/CGE); 75 cargos efetivos no texto-base.",
      "alertas": "Achado P1 (Drive): separar rigorosamente os 75 cargos efetivos de Auditor de Contas Públicas das gerências executivas/operacionais comissionadas.",
      "fonte_tabela": "SEAD/PB — Padrão Remuneratório 2026 (págs. 10–11)",
      "url_tabela": "https://transparencia.pb.gov.br/upload/SADDES202637630A_95491254.pdf",
      "historico_normativo": [
        {
          "data": "2008-11-27",
          "norma": "Lei nº 8.698/2008",
          "efeito": "Institui o PCCR do Grupo ACI-1800 (lotação CGE)"
        },
        {
          "data": "2020-01-01",
          "norma": "Lei nº 11.784/2020",
          "efeito": "Alteração estrutural da Lei nº 8.698/2008"
        },
        {
          "data": "2026-04-23",
          "norma": "Lei nº 14.381/2026",
          "efeito": "Atualiza tabela de subsídios 2026 (+10%)"
        }
      ]
    },
    {
      "id": "cehap",
      "nome": "Companhia Estadual de Habitação Popular",
      "sigla": "CEHAP",
      "area": "Habitação",
      "ambito": "Executivo · entidades vinculadas",
      "regime_juridico": "Emprego Público (CLT)",
      "situacao_vigencia": "Vigente (requer consolidação)",
      "impacto_adi_7218": "Não aplicável",
      "norma_base": "Lei nº 8.447/2008 (02/01/2008)",
      "url_norma_base": "https://sapl.al.pb.leg.br/norma/8863",
      "ultima_alteracao": "Leis nº 8.550/2008, 8.675/2008 e Lei nº 14.381/2026 (+10% linear)",
      "url_ultima_alteracao": "https://sapl.al.pb.leg.br/norma/19111",
      "status_tabela": "Reajuste 2026 linear (+10%)",
      "faixa_resumo": "Base nos anexos da Lei nº 8.447/2008 atualizada pelos reajustes lineares (+5% em 2025; +10% em 2026)",
      "evolucao": "Regime CLT (40h); Classes A–C × Níveis I–VII. Horizontal a cada 5 anos + avaliação; vertical por titulação.",
      "alertas": "Achado P1 (Drive) saneado: separada a lei-base (8.447/2008) da alteração (8.675/2008). Sem tabela nominal 2026 na SEAD.",
      "fonte_tabela": "Lei nº 8.447/2008 + Art. 4º da Lei nº 14.381/2026",
      "url_tabela": "https://cehap.pb.gov.br/anexos/RH-ControleInterno/LEI%20N%C2%BA%208.447-2008%20%20-%20PCCR%20CEHAP.pdf",
      "historico_normativo": [
        {
          "data": "2008-01-02",
          "norma": "Lei nº 8.447/2008",
          "efeito": "Institui o PCCR dos empregados efetivos da CEHAP"
        },
        {
          "data": "2008-10-01",
          "norma": "Leis nº 8.550/2008 e 8.675/2008",
          "efeito": "Alterações pontuais no quadro/plano"
        },
        {
          "data": "2026-04-23",
          "norma": "Lei nº 14.381/2026 (Art. 4º)",
          "efeito": "Reajuste linear de 10% a partir de 01/01/2026"
        }
      ]
    },
    {
      "id": "dpe",
      "nome": "Defensoria Pública do Estado",
      "sigla": "DPE-PB",
      "area": "Defensoria Pública",
      "ambito": "Outros Poderes e órgãos autônomos",
      "regime_juridico": "Estatutário (Órgão Autônomo)",
      "situacao_vigencia": "Vigente",
      "impacto_adi_7218": "Não aplicável",
      "norma_base": "Lei Complementar nº 205/2024 (06/11/2024)",
      "url_norma_base": "https://sapl.al.pb.leg.br/norma/17177",
      "ultima_alteracao": "Lei nº 14.259/2026 (12/02/2026, +10%) e LC nº 224/2026",
      "url_ultima_alteracao": "https://sapl.al.pb.leg.br/norma/18530",
      "status_tabela": "Tabela 2026 publicada",
      "faixa_resumo": "Analista (DP-AN): R$ 5.197,50 a R$ 7.420,88; Técnico (DP-TC): R$ 4.042,50 a R$ 5.948,25 (vigência 01/01/2026)",
      "evolucao": "Progressão: 12–24 meses + avaliação > 70%. Promoção: 12–24 meses + avaliação > 80% + capacitação.",
      "alertas": "Aba 'Plano de Cargos' da Transparência DPE-PB ainda exibe valores defasados de 2024; prevalece o DOE 13/02/2026.",
      "fonte_tabela": "Anexo I da Lei nº 14.259/2026 (DOE 13/02/2026)",
      "url_tabela": "https://auniao.pb.gov.br/servicos/doe/2026/fevereiro/diario-oficial-13-02-2026-portal.pdf/@@download/file/Di%C3%A1rio%20Oficial%2013-02-2026%20Portal.pdf",
      "historico_normativo": [
        {
          "data": "2024-11-06",
          "norma": "LC nº 205/2024",
          "efeito": "Novo PCCRDP (revoga integralmente a LC nº 175/2022)"
        },
        {
          "data": "2025-05-15",
          "norma": "Lei nº 13.664/2025",
          "efeito": "Reajuste remuneratório 2025"
        },
        {
          "data": "2026-02-12",
          "norma": "Lei nº 14.259/2026",
          "efeito": "Reajuste de 10% e novas tabelas 2026 (DOE 13/02/2026)"
        }
      ]
    },
    {
      "id": "detran",
      "nome": "Departamento Estadual de Trânsito",
      "sigla": "DETRAN-PB",
      "area": "Trânsito",
      "ambito": "Executivo · entidades vinculadas",
      "regime_juridico": "Estatutário (Autarquia)",
      "situacao_vigencia": "Vigente (requer consolidação)",
      "impacto_adi_7218": "Inconstitucionalidade parcial — modulação 24 meses (STF)",
      "norma_base": "Lei nº 8.660/2008 (15/09/2008)",
      "url_norma_base": "https://sapl.al.pb.leg.br/norma/9072",
      "ultima_alteracao": "Lei nº 14.381/2026 (23/04/2026, +10% linear)",
      "url_ultima_alteracao": "https://sapl.al.pb.leg.br/norma/19111",
      "status_tabela": "Reajuste 2026 linear (+10%)",
      "faixa_resumo": "Base nos anexos da Lei nº 8.660/2008 atualizada pelos reajustes lineares (+5% em 2025; +10% em 2026)",
      "evolucao": "Progressão vertical e horizontal com capacitação e avaliação de desempenho (atos confirmados no DOE 2025).",
      "alertas": "STF ADI 7.218/PB invalidou art. 39 (representação judicial) e restringiu cargo de Advogado (SJT-501) à consultoria histórica (art. 69 ADCT). Números da NT 10/2025 (R$ 38,78 mi/ano; 644 servidores) aguardam anexação do documento primário.",
      "fonte_tabela": "Lei nº 8.660/2008 + Art. 4º da Lei nº 14.381/2026",
      "url_tabela": "https://sapl.al.pb.leg.br/norma/9072",
      "historico_normativo": [
        {
          "data": "2008-09-15",
          "norma": "Lei nº 8.660/2008",
          "efeito": "Institui o PCCR dos servidores efetivos do DETRAN/PB"
        },
        {
          "data": "2024-03-11",
          "norma": "STF — ADI 7.218/PB",
          "efeito": "Inconstitucionalidade parcial (art. 39) com modulação de 24 meses"
        },
        {
          "data": "2026-04-23",
          "norma": "Lei nº 14.381/2026 (Art. 4º)",
          "efeito": "Reajuste linear de 10% a partir de 01/01/2026"
        }
      ]
    },
    {
      "id": "dps",
      "nome": "Divulgação e Promoção",
      "sigla": "DPS-1600",
      "area": "Comunicação Institucional",
      "ambito": "Executivo estadual",
      "regime_juridico": "Estatutário",
      "situacao_vigencia": "Vigente",
      "impacto_adi_7218": "Não aplicável",
      "norma_base": "Lei nº 7.956/2006 (05/04/2006)",
      "url_norma_base": "https://sapl.al.pb.leg.br/norma/8105",
      "ultima_alteracao": "Lei nº 14.377/2026 (Anexo II) e Lei nº 14.381/2026 (+10%)",
      "url_ultima_alteracao": "https://sapl.al.pb.leg.br/norma/19111",
      "status_tabela": "Tabela 2026 publicada",
      "faixa_resumo": "Tabela nominal publicada na pág. 13 da consolidação oficial SEAD 2026 (extração célula a célula pendente)",
      "evolucao": "Progressão funcional com capacitação, desempenho e promoção conforme Lei nº 7.956/2006 e LC nº 58/2003.",
      "alertas": "Consolidado do Drive: Lei nº 14.377/2026 alterou o Anexo II; conferir valores exatos na pág. 13 do PDF SEAD 2026.",
      "fonte_tabela": "SEAD/PB — Padrão Remuneratório 2026 (pág. 13)",
      "url_tabela": "https://transparencia.pb.gov.br/upload/SADDES202637630A_95491254.pdf",
      "historico_normativo": [
        {
          "data": "2006-04-05",
          "norma": "Lei nº 7.956/2006",
          "efeito": "Institui o PCCR do Grupo DPS-1600"
        },
        {
          "data": "2026-04-23",
          "norma": "Lei nº 14.377/2026 e Lei nº 14.381/2026",
          "efeito": "Altera Anexo II e aplica reajuste geral 2026"
        }
      ]
    },
    {
      "id": "fap",
      "nome": "Fiscalização Agropecuária",
      "sigla": "FAP-1300",
      "area": "Defesa Agropecuária",
      "ambito": "Executivo estadual",
      "regime_juridico": "Estatutário",
      "situacao_vigencia": "Vigente",
      "impacto_adi_7218": "Não aplicável",
      "norma_base": "Lei nº 8.641/2008 (28/08/2008)",
      "url_norma_base": "https://sapl.al.pb.leg.br/norma/9050",
      "ultima_alteracao": "Lei nº 9.080/2010 e Lei nº 14.381/2026 (23/04/2026, +10%)",
      "url_ultima_alteracao": "https://sapl.al.pb.leg.br/norma/19111",
      "status_tabela": "Tabela 2026 publicada",
      "faixa_resumo": "Fiscal Agropecuário: R$ 3.530,76 a R$ 8.027,93; Téc. Defesa Agrop.: R$ 2.142,90 a R$ 2.688,98 (Venc. + Gratif.)",
      "evolucao": "Vertical por titulação após probatório; horizontal a cada 5 anos + avaliação + cursos.",
      "alertas": "Níveis iniciais de Técnico em Defesa Agropecuária têm vencimento-base comprimido em R$ 1.669,80.",
      "fonte_tabela": "SEAD/PB — Padrão Remuneratório 2026 (págs. 14–15)",
      "url_tabela": "https://transparencia.pb.gov.br/upload/SADDES202637630A_95491254.pdf",
      "historico_normativo": [
        {
          "data": "2008-08-28",
          "norma": "Lei nº 8.641/2008",
          "efeito": "Institui o PCCR do Grupo FAP-1300"
        },
        {
          "data": "2010-05-01",
          "norma": "Lei nº 9.080/2010",
          "efeito": "Alteração estrutural"
        },
        {
          "data": "2026-04-23",
          "norma": "Lei nº 14.381/2026",
          "efeito": "Reajuste de 10% (tabela SEAD 2026)"
        }
      ]
    },
    {
      "id": "funad",
      "nome": "Fundação Centro Integrado de Apoio ao Portador de Deficiência",
      "sigla": "FUNAD",
      "area": "Assistência e Inclusão",
      "ambito": "Executivo · entidades vinculadas",
      "regime_juridico": "Estatutário (Fundação)",
      "situacao_vigencia": "Vigente (requer consolidação)",
      "impacto_adi_7218": "Inconstitucionalidade parcial — modulação 24 meses (STF)",
      "norma_base": "Lei nº 8.699/2008 (27/11/2008)",
      "url_norma_base": "https://sapl.al.pb.leg.br/norma/9121",
      "ultima_alteracao": "Lei nº 14.381/2026 (23/04/2026, +10% linear)",
      "url_ultima_alteracao": "https://sapl.al.pb.leg.br/norma/19111",
      "status_tabela": "Reajuste 2026 linear (+10%)",
      "faixa_resumo": "Base nos anexos da Lei nº 8.699/2008 atualizada pelos reajustes lineares (+5% em 2025; +10% em 2026)",
      "evolucao": "Progressão vertical e horizontal mediante interstício, avaliação e cursos (primeira progressão com interstício mais longo).",
      "alertas": "STF ADI 7.218/PB atinge o cargo de Advogado (ATA-102, art. 4º, I, 'b' e art. 21). Sem tabela nominal 2026 publicada pela SEAD.",
      "fonte_tabela": "Lei nº 8.699/2008 + Art. 4º da Lei nº 14.381/2026",
      "url_tabela": "https://sapl.al.pb.leg.br/media/sapl/public/normajuridica/2008/9121/9121_texto_integral.pdf",
      "historico_normativo": [
        {
          "data": "2008-11-27",
          "norma": "Lei nº 8.699/2008",
          "efeito": "Institui o PCCR da FUNAD"
        },
        {
          "data": "2024-03-11",
          "norma": "STF — ADI 7.218/PB",
          "efeito": "Inconstitucionalidade parcial sobre cargo de Advogado (ATA-102)"
        },
        {
          "data": "2026-04-23",
          "norma": "Lei nº 14.381/2026 (Art. 4º)",
          "efeito": "Reajuste linear de 10% a partir de 01/01/2026"
        }
      ]
    },
    {
      "id": "fundac",
      "nome": "Fundação Desenvolvimento da Criança e do Adolescente",
      "sigla": "FUNDAC",
      "area": "Socioeducação",
      "ambito": "Executivo · entidades vinculadas",
      "regime_juridico": "Estatutário (Fundação)",
      "situacao_vigencia": "Vigente (requer consolidação)",
      "impacto_adi_7218": "Não aplicável",
      "norma_base": "Lei nº 8.322/2007 (10/09/2007)",
      "url_norma_base": "https://sapl.al.pb.leg.br/norma/8705",
      "ultima_alteracao": "Lei nº 14.381/2026 (+10%) e Lei nº 14.654/2026 (22/07/2026 — GASE)",
      "url_ultima_alteracao": "https://sapl.al.pb.leg.br/norma/19112",
      "status_tabela": "Reajuste 2026 linear (+10%)",
      "faixa_resumo": "Base da Lei nº 8.322/2007 + reajustes lineares + nova Gratificação de Atividade Socioeducativa (GASE, Lei nº 14.654/2026)",
      "evolucao": "Progressão vertical e horizontal vinculada à avaliação de desempenho (art. 15 da Lei nº 8.322/2007).",
      "alertas": "Proposta de novo PCCR citada na ALPB em mar/2026 ainda sem aprovação legislativa até dez/2026.",
      "fonte_tabela": "Lei nº 8.322/2007 + Lei nº 14.654/2026 (GASE)",
      "url_tabela": "https://sapl.al.pb.leg.br/media/sapl/public/normajuridica/2026/19112/lei_14654.pdf",
      "historico_normativo": [
        {
          "data": "2007-09-10",
          "norma": "Lei nº 8.322/2007",
          "efeito": "Institui o PCCR da FUNDAC"
        },
        {
          "data": "2026-04-23",
          "norma": "Lei nº 14.381/2026 (Art. 4º)",
          "efeito": "Reajuste linear de 10%"
        },
        {
          "data": "2026-07-22",
          "norma": "Lei nº 14.654/2026",
          "efeito": "Institui a Gratificação de Atividade Socioeducativa (GASE)"
        }
      ]
    },
    {
      "id": "pbsaude",
      "nome": "Fundação Paraibana de Gestão em Saúde",
      "sigla": "PB Saúde",
      "area": "Saúde (Direito Privado)",
      "ambito": "Executivo · entidades vinculadas",
      "regime_juridico": "Emprego Público (CLT — Direito Privado)",
      "situacao_vigencia": "Vigente (regime próprio)",
      "impacto_adi_7218": "Não aplicável",
      "norma_base": "LC nº 157/2020 e Resolução Normativa nº 001/2021",
      "url_norma_base": "https://pbsaude.pb.gov.br/arquivos/resolucao-001-2021.pdf",
      "ultima_alteracao": "Resolução Normativa CONSAD nº 002/2024 (31/05/2024)",
      "url_ultima_alteracao": "https://pbsaude.pb.gov.br/resolucoes-normativas-1/ResoluoNormativaCONSADn0022024.pdf",
      "status_tabela": "Tabela 2024 publicada",
      "faixa_resumo": "Exemplos 2024 (CLT): Básico 44h R$ 1.698,00; Médio/Téc. 40h R$ 3.325,00; Médico 20h R$ 4.512,00",
      "evolucao": "Empregos públicos CLT; estrutura e reajustes definidos por resoluções do CONSAD (não é PCCR estatutário da SEAD).",
      "alertas": "Fora do alcance da Lei nº 14.381/2026; não localizada resolução de reajuste de 2025/2026.",
      "fonte_tabela": "Resolução Normativa CONSAD nº 002/2024",
      "url_tabela": "https://pbsaude.pb.gov.br/resolucoes-normativas-1/ResoluoNormativaCONSADn0022024.pdf",
      "historico_normativo": [
        {
          "data": "2020-02-17",
          "norma": "LC nº 157/2020",
          "efeito": "Cria a PB Saúde (Fundação Pública de Direito Privado)"
        },
        {
          "data": "2021-01-01",
          "norma": "Resolução Normativa nº 001/2021",
          "efeito": "Institui plano de empregos e salários"
        },
        {
          "data": "2024-05-31",
          "norma": "Resolução CONSAD nº 002/2024",
          "efeito": "Atualiza tabela salarial (vigência 01/06/2024)"
        }
      ]
    },
    {
      "id": "imeq",
      "nome": "Instituto de Metrologia e Qualidade Industrial",
      "sigla": "IMEQ-PB",
      "area": "Metrologia e Qualidade",
      "ambito": "Executivo · entidades vinculadas",
      "regime_juridico": "Estatutário (Autarquia)",
      "situacao_vigencia": "Vigente (requer consolidação)",
      "impacto_adi_7218": "Inconstitucionalidade parcial — modulação 24 meses (STF)",
      "norma_base": "Lei nº 8.437/2007 (17/12/2007)",
      "url_norma_base": "https://sapl.al.pb.leg.br/norma/8826",
      "ultima_alteracao": "Lei nº 14.381/2026 (23/04/2026, +10% linear)",
      "url_ultima_alteracao": "https://sapl.al.pb.leg.br/norma/19111",
      "status_tabela": "Reajuste 2026 linear (+10%)",
      "faixa_resumo": "Base no Anexo II da Lei nº 8.437/2007 atualizada pelos reajustes lineares (+5% em 2025; +10% em 2026)",
      "evolucao": "Progressão vertical e horizontal; primeira progressão com interstício de 5 anos e alternância de 2 anos em classificação subsequente.",
      "alertas": "STF ADI 7.218/PB: inconstitucionalidade parcial sobre cargos de Advogado I, II e III.",
      "fonte_tabela": "Lei nº 8.437/2007 + Art. 4º da Lei nº 14.381/2026",
      "url_tabela": "https://sapl.al.pb.leg.br/norma/8826",
      "historico_normativo": [
        {
          "data": "2007-12-17",
          "norma": "Lei nº 8.437/2007",
          "efeito": "Institui o PCCR do IMEQ-PB"
        },
        {
          "data": "2024-03-11",
          "norma": "STF — ADI 7.218/PB",
          "efeito": "Inconstitucionalidade parcial sobre cargos de Advogado I, II e III"
        },
        {
          "data": "2026-04-23",
          "norma": "Lei nº 14.381/2026 (Art. 4º)",
          "efeito": "Reajuste linear de 10%"
        }
      ]
    },
    {
      "id": "interpa",
      "nome": "Instituto de Terras e Planejamento Agrícola (Quadro Especial)",
      "sigla": "INTERPA",
      "area": "Desenvolvimento Agrário",
      "ambito": "Executivo · entidades vinculadas",
      "regime_juridico": "Estatutário (Quadro Especial)",
      "situacao_vigencia": "Quadro especial / Autarquia extinta",
      "impacto_adi_7218": "Não aplicável",
      "norma_base": "Lei nº 8.591/2008 (26/06/2008) e Lei nº 11.316/2019 (extinção)",
      "url_norma_base": "https://sapl.al.pb.leg.br/norma/9006",
      "ultima_alteracao": "Lei nº 14.381/2026 (23/04/2026, +10%)",
      "url_ultima_alteracao": "https://sapl.al.pb.leg.br/norma/19111",
      "status_tabela": "Tabela 2026 publicada",
      "faixa_resumo": "Analista: R$ 2.330,64–R$ 5.308,06; Técnico: R$ 1.669,80–R$ 3.682,35; Auxiliar: R$ 1.669,80–R$ 3.347,60",
      "evolucao": "Classes A–E × Níveis I–VII com progressão horizontal (avaliação) e vertical (capacitação/experiência).",
      "alertas": "Autarquia extinta pela Lei nº 11.316/2019 (sucessão EMPAER); servidores estatutários mantidos em Quadro Especial com tabela 2026 publicada pela SEAD (p. 16).",
      "fonte_tabela": "SEAD/PB — Padrão Remuneratório 2026 (págs. 15–16)",
      "url_tabela": "https://transparencia.pb.gov.br/upload/SADDES202637630A_95491254.pdf",
      "historico_normativo": [
        {
          "data": "2008-06-26",
          "norma": "Lei nº 8.591/2008",
          "efeito": "Institui o PCCR do INTERPA"
        },
        {
          "data": "2019-04-17",
          "norma": "Lei nº 11.316/2019",
          "efeito": "Extingue o INTERPA (sucessão EMPAER) e absorve estatutários em Quadro Especial"
        },
        {
          "data": "2026-04-23",
          "norma": "Lei nº 14.381/2026",
          "efeito": "Reajuste de 10% (tabela nominal SEAD 2026)"
        }
      ]
    },
    {
      "id": "jucep",
      "nome": "Junta Comercial do Estado da Paraíba",
      "sigla": "JUCEP",
      "area": "Registro Mercantil",
      "ambito": "Executivo · entidades vinculadas",
      "regime_juridico": "Estatutário (Autarquia)",
      "situacao_vigencia": "Vigente (requer consolidação)",
      "impacto_adi_7218": "Inconstitucionalidade parcial — modulação 24 meses (STF)",
      "norma_base": "Lei nº 8.642/2008 (28/08/2008)",
      "url_norma_base": "https://sapl.al.pb.leg.br/norma/9051",
      "ultima_alteracao": "Lei nº 14.381/2026 (23/04/2026, +10% linear)",
      "url_ultima_alteracao": "https://sapl.al.pb.leg.br/norma/19111",
      "status_tabela": "Reajuste 2026 linear (+10%)",
      "faixa_resumo": "Base nos anexos da Lei nº 8.642/2008 atualizada pelos reajustes lineares (+5% em 2025; +10% em 2026)",
      "evolucao": "Progressão vertical e horizontal entre níveis (art. 20 da Lei nº 8.642/2008) e licença para capacitação.",
      "alertas": "STF ADI 7.218/PB atinge o cargo de Advogado (GANS-JUCEP-101, art. 4º, I, 'a' e art. 24, I).",
      "fonte_tabela": "Lei nº 8.642/2008 + Art. 4º da Lei nº 14.381/2026",
      "url_tabela": "https://sapl.al.pb.leg.br/media/sapl/public/normajuridica/2008/9051/9051_texto_integral.pdf",
      "historico_normativo": [
        {
          "data": "2008-08-28",
          "norma": "Lei nº 8.642/2008",
          "efeito": "Institui o PCCR da JUCEP"
        },
        {
          "data": "2024-03-11",
          "norma": "STF — ADI 7.218/PB",
          "efeito": "Inconstitucionalidade parcial sobre cargo de Advogado"
        },
        {
          "data": "2026-04-23",
          "norma": "Lei nº 14.381/2026 (Art. 4º)",
          "efeito": "Reajuste linear de 10%"
        }
      ]
    },
    {
      "id": "mppb",
      "nome": "Ministério Público da Paraíba",
      "sigla": "MPPB",
      "area": "Ministério Público",
      "ambito": "Outros Poderes e órgãos autônomos",
      "regime_juridico": "Estatutário (Órgão Autônomo)",
      "situacao_vigencia": "Vigente",
      "impacto_adi_7218": "Não aplicável",
      "norma_base": "Lei nº 10.432/2015 (20/01/2015)",
      "url_norma_base": "https://sapl.al.pb.leg.br/norma/11628",
      "ultima_alteracao": "Lei nº 14.263/2026 (+6%), Lei nº 14.327/2026 e Lei nº 14.658/2026",
      "url_ultima_alteracao": "https://sapl.al.pb.leg.br/norma/18644",
      "status_tabela": "Anexo em ODS/PDF (2026)",
      "faixa_resumo": "Data-base 2026 (+6% em 2 parcelas: jan e out/2026); última parcela de comissionados entra em vigor em 01/12/2026",
      "evolucao": "6 classes (A–F) × 3 padrões; progressão a cada 2 anos após probatório e promoção entre classes.",
      "alertas": "STF ADI 5559 declarou inconstitucional art. 5º, § 1º. Tabelas nominais em .ods na pasta '09 - Plano de Carreira' da Transparência MPPB.",
      "fonte_tabela": "Transparência MPPB — Gestão de Pessoas (pasta 09) / Lei nº 14.263/2026",
      "url_tabela": "https://www.mppb.mp.br/index.php/pt/transparencia/portal-da-transparencia/gestao-de-pessoas",
      "historico_normativo": [
        {
          "data": "2015-01-20",
          "norma": "Lei nº 10.432/2015",
          "efeito": "Institui o PCCR dos Serviços Auxiliares do MPPB"
        },
        {
          "data": "2021-10-01",
          "norma": "STF — ADI 5559",
          "efeito": "Inconstitucionalidade do art. 5º, § 1º"
        },
        {
          "data": "2026-02-26",
          "norma": "Lei nº 14.263/2026",
          "efeito": "Data-base 2026 (+6% em duas parcelas)"
        },
        {
          "data": "2026-03-25",
          "norma": "Lei nº 14.327/2026",
          "efeito": "Reajuste escalonado de comissionados (jun/out/dez 2026)"
        }
      ]
    },
    {
      "id": "gerais",
      "nome": "Normas gerais do serviço público",
      "sigla": "LC 58/2003",
      "area": "Regime Jurídico Geral",
      "ambito": "Legislação transversal",
      "regime_juridico": "Estatutário (Transversal)",
      "situacao_vigencia": "Vigente",
      "impacto_adi_7218": "Não aplicável",
      "norma_base": "Lei Complementar nº 58/2003 (30/12/2003)",
      "url_norma_base": "https://sapl.al.pb.leg.br/norma/10035",
      "ultima_alteracao": "Lei nº 14.381/2026 (+10%) e Lei nº 14.406/2026 (PPI/PPR)",
      "url_ultima_alteracao": "https://sapl.al.pb.leg.br/norma/19111",
      "status_tabela": "Tabela 2026 publicada",
      "faixa_resumo": "Comissionados: R$ 502,32 (CSE-5) a R$ 26.273,92 (CDS-1); FG: R$ 264,37 a R$ 462,66; menor vencimento: R$ 1.621,00",
      "evolucao": "Disciplina direitos gerais, estágio probatório e licenças; competência da GEDIV definida no art. 56 do Decreto nº 41.415/2021 e na Lei nº 13.099/2024.",
      "alertas": "PPR (R$ 380,00) e PPI da Lei nº 14.406/2026 tiveram extinção legal em 01/01/2026 (Segurança/Fisco) e 01/06/2026 (Educação).",
      "fonte_tabela": "SEAD/PB — Padrão Remuneratório 2026 (págs. 19–23)",
      "url_tabela": "https://transparencia.pb.gov.br/upload/SADDES202637630A_95491254.pdf",
      "historico_normativo": [
        {
          "data": "2003-12-30",
          "norma": "LC nº 58/2003",
          "efeito": "Regime Jurídico dos Servidores Públicos Civis da Paraíba"
        },
        {
          "data": "2021-07-12",
          "norma": "Decreto nº 41.415/2021 (art. 56)",
          "efeito": "Regimento Interno SEAD — fixa competência da GEDIV"
        },
        {
          "data": "2024-03-14",
          "norma": "Lei nº 13.099/2024",
          "efeito": "Estrutura organizacional da SEAD (GEDIV na DEREH)"
        },
        {
          "data": "2026-04-23",
          "norma": "Lei nº 14.381/2026",
          "efeito": "Reajuste linear de 10% e menor vencimento R$ 1.621,00"
        }
      ]
    },
    {
      "id": "ospb",
      "nome": "Orquestra Sinfônica da Paraíba",
      "sigla": "OSPB",
      "area": "Cultura",
      "ambito": "Executivo estadual",
      "regime_juridico": "Estatutário",
      "situacao_vigencia": "Vigente",
      "impacto_adi_7218": "Não aplicável",
      "norma_base": "Lei nº 14.407/2026 (07/05/2026)",
      "url_norma_base": "https://sapl.al.pb.leg.br/norma/18790",
      "ultima_alteracao": "Lei nº 14.407/2026 + reajuste +10% da Lei nº 14.381/2026",
      "url_ultima_alteracao": "https://sapl.al.pb.leg.br/norma/19111",
      "status_tabela": "Tabela 2026 publicada",
      "faixa_resumo": "Ativ. Artística: R$ 6.938,92–R$ 12.854,72 (+ Repr. R$ 1.714,39 + Manut. R$ 480,25); Apoio: R$ 4.886,30–R$ 9.052,13",
      "evolucao": "5 classes (A–E) × 7 níveis (I–VII). Horizontal a cada 5 anos; vertical por titulação sem interstício após probatório de 3 anos.",
      "alertas": "Achado P0 (Drive) saneado + atualização +10%: separada Lei histórica 7.861/2005 (SAPL 8009) da vigente 14.407/2026 e aplicados valores +10% da tabela SEAD (09/06/2026).",
      "fonte_tabela": "SEAD/PB — Padrão Remuneratório 2026 (págs. 18–19)",
      "url_tabela": "https://transparencia.pb.gov.br/upload/SADDES202637630A_95491254.pdf",
      "historico_normativo": [
        {
          "data": "2005-11-16",
          "norma": "Lei nº 7.861/2005",
          "efeito": "Norma histórica de organização dos quadros da OSPB"
        },
        {
          "data": "2026-04-23",
          "norma": "Lei nº 14.381/2026",
          "efeito": "Reajuste geral de 10% refletido na tabela SEAD 2026"
        },
        {
          "data": "2026-05-07",
          "norma": "Lei nº 14.407/2026",
          "efeito": "Institui o novo PCCR da OSPB (conversão MP nº 350/2025)"
        }
      ]
    },
    {
      "id": "ati",
      "nome": "Outras Atividades Auxiliares",
      "sigla": "ATI-1300",
      "area": "Administração geral",
      "ambito": "Executivo estadual",
      "regime_juridico": "Estatutário (Referência histórica)",
      "situacao_vigencia": "Em levantamento",
      "impacto_adi_7218": "Não aplicável",
      "norma_base": "Decreto nº 13.515/1990 (referência histórica)",
      "url_norma_base": "https://sapl.al.pb.leg.br/norma/19111",
      "ultima_alteracao": "Lei nº 14.381/2026 (+10% geral; piso R$ 1.621,00)",
      "url_ultima_alteracao": "https://sapl.al.pb.leg.br/norma/19111",
      "status_tabela": "Pendente / Em levantamento",
      "faixa_resumo": "Sem tabela autônoma no consolidado SEAD 2026; sujeito ao piso estadual de R$ 1.621,00 e reajuste geral",
      "evolucao": "Sem PCCR próprio localizado no SAPL; aplica-se subsidiariamente a LC nº 58/2003.",
      "alertas": "Confirmar junto à SEAD-PB se os cargos permanecem em quadro residual ou foram absorvidos pelo AST (Lei nº 14.386/2026).",
      "fonte_tabela": "Não listado como categoria autônoma no PDF SEAD 2026",
      "url_tabela": "https://transparencia.pb.gov.br/tabela-padrao-remuneratorio",
      "historico_normativo": [
        {
          "data": "1990-02-07",
          "norma": "Decreto nº 13.515/1990",
          "efeito": "Disciplina histórica de ascensão funcional do ATI-1300"
        },
        {
          "data": "2026-04-23",
          "norma": "Lei nº 14.381/2026",
          "efeito": "Reajuste geral +10% e menor vencimento R$ 1.621,00"
        }
      ]
    },
    {
      "id": "ans",
      "nome": "Outras Atividades de Nível Superior",
      "sigla": "ANS-900",
      "area": "Administração geral",
      "ambito": "Executivo estadual",
      "regime_juridico": "Estatutário",
      "situacao_vigencia": "Vigente",
      "impacto_adi_7218": "Não aplicável",
      "norma_base": "Lei nº 8.634/2008 (07/08/2008)",
      "url_norma_base": "https://auniao.pb.gov.br/servicos/doe/2008/agosto/diario-oficial-08-08-2008.pdf",
      "ultima_alteracao": "Lei nº 14.380/2026 (23/04/2026) + reajuste +10% (SEAD 2026)",
      "url_ultima_alteracao": "https://sapl.al.pb.leg.br/norma/18739",
      "status_tabela": "Tabela 2026 publicada",
      "faixa_resumo": "Classes A–E × Níveis I–VII: R$ 3.566,20 (A-I) a R$ 8.358,59 (E-VII)",
      "evolucao": "Vertical por titulação após probatório (promoção A→B após 5 anos no texto-base); horizontal a cada 5 anos + avaliação + 80h de cursos.",
      "alertas": "CORRIGIR NO SITE: HTML atual exibe R$ 3.242,00–R$ 7.598,72 (pré-+10%); tabela SEAD 09/06/2026 já confirma R$ 3.566,20–R$ 8.358,59.",
      "fonte_tabela": "SEAD/PB — Padrão Remuneratório 2026 (pág. 17)",
      "url_tabela": "https://transparencia.pb.gov.br/upload/SADDES202637630A_95491254.pdf",
      "historico_normativo": [
        {
          "data": "2008-08-07",
          "norma": "Lei nº 8.634/2008",
          "efeito": "Institui o PCCR do Grupo ANS-900"
        },
        {
          "data": "2026-04-23",
          "norma": "Lei nº 14.380/2026",
          "efeito": "Altera o Anexo II do ANS-900"
        },
        {
          "data": "2026-06-09",
          "norma": "Tabela SEAD/PB 2026",
          "efeito": "Consolida valores com reajuste geral +10%"
        }
      ]
    },
    {
      "id": "gpc",
      "nome": "Polícia Civil",
      "sigla": "GPC-600",
      "area": "Segurança pública",
      "ambito": "Executivo estadual",
      "regime_juridico": "Estatutário (Policial)",
      "situacao_vigencia": "Vigente",
      "impacto_adi_7218": "Não aplicável",
      "norma_base": "Lei nº 12.455/2022 (23/11/2022)",
      "url_norma_base": "https://sapl.al.pb.leg.br/norma/15824",
      "ultima_alteracao": "Lei nº 14.381/2026 (23/04/2026, Anexo VIII) e Lei nº 14.188/2025",
      "url_ultima_alteracao": "https://sapl.al.pb.leg.br/norma/19111",
      "status_tabela": "Tabela 2026 publicada",
      "faixa_resumo": "Delegado (subsídio): R$ 18.826,32–R$ 28.972,53; Peritos: R$ 13.596,84–R$ 20.562,09; Agentes/Investigadores: R$ 6.596,44–R$ 9.743,28",
      "evolucao": "Progressão anual (365 dias) após estabilidade + ACADEPOL (50%) + avaliação (30 pts); promoções em abril e agosto.",
      "alertas": "Convivência entre tabela de subsídio (acordo judicial) e composição por parcelas para Delegados. PPI extinta em 01/01/2026.",
      "fonte_tabela": "SEAD/PB — Padrão Remuneratório 2026 (págs. 6–9)",
      "url_tabela": "https://transparencia.pb.gov.br/upload/SADDES202637630A_95491254.pdf",
      "historico_normativo": [
        {
          "data": "2022-11-23",
          "norma": "Lei nº 12.455/2022",
          "efeito": "Institui o PCCR do Grupo GPC-600"
        },
        {
          "data": "2025-12-18",
          "norma": "Lei nº 14.188/2025",
          "efeito": "Reajustes set/dez 2025"
        },
        {
          "data": "2026-04-23",
          "norma": "Lei nº 14.381/2026",
          "efeito": "Atualiza tabelas 2026 (Anexos V e VIII)"
        }
      ]
    },
    {
      "id": "militares",
      "nome": "Polícia Militar e Corpo de Bombeiros Militar",
      "sigla": "PMPB / CBMPB",
      "area": "Segurança militar",
      "ambito": "Executivo estadual",
      "regime_juridico": "Estatutário Militar",
      "situacao_vigencia": "Sem PCCR civil (regime militar próprio)",
      "impacto_adi_7218": "Não aplicável",
      "norma_base": "Regime militar próprio (Lei nº 4.816/1986; sem PCCR civil)",
      "url_norma_base": "https://www.al.pb.leg.br/48408/alpb-debate-implementacao-do-pccr-da-policia-e-do-corpo-de-bombeiros.html",
      "ultima_alteracao": "Lei nº 14.381/2026 (Anexo VII) e Lei nº 14.188/2025",
      "url_ultima_alteracao": "https://sapl.al.pb.leg.br/norma/19111",
      "status_tabela": "Tabela 2026 publicada",
      "faixa_resumo": "Soldado: R$ 6.152,99; Subtenente: R$ 9.586,36; 2º Tenente: R$ 11.284,87; Coronel: R$ 24.611,97 (Soldo + Anuênio + Habilitação + Alim.)",
      "evolucao": "Promoções hierárquicas militares (praças e oficiais), sem matriz civil de classes/níveis.",
      "alertas": "Não há lei de PCCR militar sancionada até 01/12/2026. PPI da Lei nº 14.406/2026 extinta em 01/01/2026.",
      "fonte_tabela": "SEAD/PB — Padrão Remuneratório 2026 (pág. 5)",
      "url_tabela": "https://transparencia.pb.gov.br/upload/SADDES202637630A_95491254.pdf",
      "historico_normativo": [
        {
          "data": "1986-06-03",
          "norma": "Lei nº 4.816/1986",
          "efeito": "Regula promoções militares estaduais"
        },
        {
          "data": "2025-12-18",
          "norma": "Lei nº 14.188/2025",
          "efeito": "Reajustes set/dez 2025"
        },
        {
          "data": "2026-04-23",
          "norma": "Lei nº 14.381/2026 (Anexo VII)",
          "efeito": "Tabela remuneratória militar 2026"
        }
      ]
    },
    {
      "id": "ppgg",
      "nome": "Políticas Públicas e Gestão Governamental",
      "sigla": "PPGG-1100",
      "area": "Planejamento e gestão",
      "ambito": "Executivo estadual",
      "regime_juridico": "Estatutário",
      "situacao_vigencia": "Vigente",
      "impacto_adi_7218": "Não aplicável",
      "norma_base": "Lei nº 8.435/2007 (17/12/2007)",
      "url_norma_base": "https://sapl.al.pb.leg.br/norma/8824",
      "ultima_alteracao": "Lei nº 14.467/2026 (19/05/2026) + reajuste +10% (SEAD 2026)",
      "url_ultima_alteracao": "https://sapl.al.pb.leg.br/norma/18862?display",
      "status_tabela": "Tabela 2026 publicada",
      "faixa_resumo": "Classes A–E × Níveis I–VII: R$ 2.692,11 (A-I) a R$ 6.309,85 (E-VII)",
      "evolucao": "5 classes (A–E) × 7 níveis (I–VII); desenvolvimento funcional conforme plano e capacitação/avaliação.",
      "alertas": "CORRIGIR NO SITE: HTML atual exibe R$ 2.447,37–R$ 5.736,23 (pré-+10%); tabela SEAD 09/06/2026 já confirma R$ 2.692,11–R$ 6.309,85.",
      "fonte_tabela": "SEAD/PB — Padrão Remuneratório 2026 (pág. 13)",
      "url_tabela": "https://transparencia.pb.gov.br/upload/SADDES202637630A_95491254.pdf",
      "historico_normativo": [
        {
          "data": "2007-12-17",
          "norma": "Lei nº 8.435/2007",
          "efeito": "Renomeia CIPES-1100 para PPGG-1100 e institui o PCCR"
        },
        {
          "data": "2026-05-19",
          "norma": "Lei nº 14.467/2026",
          "efeito": "Altera Anexo Único (efeitos desde 01/01/2026)"
        },
        {
          "data": "2026-06-09",
          "norma": "Tabela SEAD/PB 2026",
          "efeito": "Consolida valores com reajuste geral +10%"
        }
      ]
    },
    {
      "id": "pge",
      "nome": "Procuradoria-Geral do Estado",
      "sigla": "PGE-PB",
      "area": "Advocacia pública",
      "ambito": "Executivo estadual",
      "regime_juridico": "Estatutário (Subsídio)",
      "situacao_vigencia": "Vigente",
      "impacto_adi_7218": "Beneficiária institucional (exclusividade art. 132 CF)",
      "norma_base": "Lei Complementar nº 86/2008 (01/12/2008)",
      "url_norma_base": "https://sapl.al.pb.leg.br/norma/9387",
      "ultima_alteracao": "Lei nº 14.381/2026 (Anexo IV) e LCs nº 206 e 217/2025",
      "url_ultima_alteracao": "https://sapl.al.pb.leg.br/norma/19111",
      "status_tabela": "Tabela 2026 publicada",
      "faixa_resumo": "Subsídio: 2ª Classe R$ 29.279,53; 1ª Classe R$ 32.207,49; Classe Especial R$ 35.428,22",
      "evolucao": "Promoção por antiguidade e merecimento (2/3 merecimento), interstício de 2 anos na classe após probatório de 3 anos.",
      "alertas": "ADIs parciais no TJPB não afetam a tabela de subsídios da carreira. ADI 7.218/PB reforçou competência exclusiva da PGE.",
      "fonte_tabela": "SEAD/PB — Padrão Remuneratório 2026 (pág. 10)",
      "url_tabela": "https://transparencia.pb.gov.br/upload/SADDES202637630A_95491254.pdf",
      "historico_normativo": [
        {
          "data": "2008-12-01",
          "norma": "LC nº 86/2008",
          "efeito": "Lei Orgânica e Estatuto dos Procuradores do Estado"
        },
        {
          "data": "2025-12-22",
          "norma": "LCs nº 206 e 217/2025",
          "efeito": "Alterações estruturais e licença compensatória"
        },
        {
          "data": "2026-04-23",
          "norma": "Lei nº 14.381/2026 (Anexo IV)",
          "efeito": "Atualiza subsídios 2026"
        }
      ]
    },
    {
      "id": "educacao",
      "nome": "Profissionais da Educação",
      "sigla": "MAG",
      "area": "Educação",
      "ambito": "Executivo estadual",
      "regime_juridico": "Estatutário (Magistério)",
      "situacao_vigencia": "Vigente",
      "impacto_adi_7218": "Não aplicável",
      "norma_base": "Lei nº 13.258/2024 (16/05/2024)",
      "url_norma_base": "https://sapl.al.pb.leg.br/norma/16918",
      "ultima_alteracao": "Lei nº 14.381/2026 (23/04/2026) e Lei nº 14.406/2026",
      "url_ultima_alteracao": "https://sapl.al.pb.leg.br/norma/19111",
      "status_tabela": "Tabela 2026 publicada",
      "faixa_resumo": "30h: venc. R$ 4.199,80–R$ 10.498,86 (total R$ 5.252,98–R$ 12.219,09); 40h: venc. R$ 6.754,71–R$ 16.885,71 (total R$ 6.904,71–R$ 17.035,71)",
      "evolucao": "5 classes (A–E) × 9 níveis (I–IX). Horizontal a cada 3 anos (+3% entre níveis em 2026); vertical +10%/+15%/+20%/+30%.",
      "alertas": "PPI e PPR (R$ 380,00) da Lei nº 14.406/2026 tiveram extinção legal em 01/06/2026. Lei nº 7.419/2003 mantida apenas como histórico.",
      "fonte_tabela": "SEAD/PB — Padrão Remuneratório 2026 (págs. 2–3)",
      "url_tabela": "https://transparencia.pb.gov.br/upload/SADDES202637630A_95491254.pdf",
      "historico_normativo": [
        {
          "data": "2003-10-15",
          "norma": "Lei nº 7.419/2003",
          "efeito": "PCCR anterior do Magistério (parcialmente revogado em 2024)"
        },
        {
          "data": "2024-05-16",
          "norma": "Lei nº 13.258/2024",
          "efeito": "Institui o novo PCCR dos Profissionais da Educação"
        },
        {
          "data": "2025-04-24",
          "norma": "Lei nº 13.644/2025",
          "efeito": "Piso +6,27% e incorporação de 20% da Bolsa Desempenho"
        },
        {
          "data": "2026-04-23",
          "norma": "Lei nº 14.381/2026 e Lei nº 14.406/2026",
          "efeito": "Tabela 2026 e extinção de PPI/PPR em 01/06/2026"
        }
      ]
    },
    {
      "id": "sei",
      "nome": "Serviços de Informática",
      "sigla": "SEI-2000",
      "area": "Tecnologia da Informação",
      "ambito": "Executivo estadual",
      "regime_juridico": "Estatutário",
      "situacao_vigencia": "Vigente (requer consolidação)",
      "impacto_adi_7218": "Não aplicável",
      "norma_base": "Lei nº 8.436/2007 (17/12/2007)",
      "url_norma_base": "https://sapl.al.pb.leg.br/media/sapl/public/normajuridica/2007/8825/8825_texto_integral.pdf",
      "ultima_alteracao": "Lei nº 14.381/2026 (23/04/2026, +10%)",
      "url_ultima_alteracao": "https://sapl.al.pb.leg.br/norma/19111",
      "status_tabela": "Tabela 2026 publicada",
      "faixa_resumo": "Consultores: R$ 1.794,74–R$ 3.085,63; Analistas: R$ 1.669,80–R$ 2.683,14; Técnico/Básico: R$ 1.669,80 (valor único)",
      "evolucao": "3 classes (A–C) × 7 níveis (I–VII). Horizontal: interstício de 5 anos + cursos de 40h (achado P1 do Drive harmonizado); vertical após probatório (Consultor: 5 anos + Mestrado/Doutorado).",
      "alertas": "Níveis técnico e básico comprimidos no valor uniforme de R$ 1.669,80 em 2026.",
      "fonte_tabela": "SEAD/PB — Padrão Remuneratório 2026 (págs. 16–17)",
      "url_tabela": "https://transparencia.pb.gov.br/upload/SADDES202637630A_95491254.pdf",
      "historico_normativo": [
        {
          "data": "2007-12-17",
          "norma": "Lei nº 8.436/2007",
          "efeito": "Institui o PCCR do Grupo SEI-2000"
        },
        {
          "data": "2026-04-23",
          "norma": "Lei nº 14.381/2026",
          "efeito": "Reajuste linear de 10% (tabela SEAD 2026)"
        }
      ]
    },
    {
      "id": "ssa",
      "nome": "Serviços de Saúde",
      "sigla": "SSA",
      "area": "Saúde",
      "ambito": "Executivo estadual",
      "regime_juridico": "Estatutário",
      "situacao_vigencia": "Vigente (requer consolidação)",
      "impacto_adi_7218": "Não aplicável",
      "norma_base": "Lei nº 7.376/2003 (11/08/2003) e Lei nº 8.705/2008",
      "url_norma_base": "https://sapl.al.pb.leg.br/norma/9947",
      "ultima_alteracao": "Cadeia 2007–2023 (12.699/2023) + Lei nº 14.381/2026 (+10%)",
      "url_ultima_alteracao": "https://sapl.al.pb.leg.br/norma/19111",
      "status_tabela": "Tabela 2026 publicada",
      "faixa_resumo": "Médico: R$ 3.684,67–R$ 8.288,16; Enfermeiro: R$ 5.760,57–R$ 7.078,82; Téc. Enf.: R$ 4.032,39–R$ 4.280,45; Aux. Enf.: R$ 2.880,28–R$ 3.057,47",
      "evolucao": "Vertical por titulação sem interstício após estágio probatório (art. 13 da Lei nº 7.376/2003); horizontal em 7 níveis (I–VII).",
      "alertas": "Achado P0 (Drive) saneado: link corrigido para SAPL/norma/9947 (removido link errado do AST 18744) e registrada cadeia histórica (Leis 8.357/07, 8.359/07, 8.551/08, 8.556/08, 8.701/08 e 12.699/23).",
      "fonte_tabela": "SEAD/PB — Padrão Remuneratório 2026 (págs. 3–5)",
      "url_tabela": "https://transparencia.pb.gov.br/upload/SADDES202637630A_95491254.pdf",
      "historico_normativo": [
        {
          "data": "2003-08-11",
          "norma": "Lei nº 7.376/2003",
          "efeito": "Institui o PCCR do Grupo SSA"
        },
        {
          "data": "2008-11-27",
          "norma": "Leis nº 8.357/07, 8.359/07, 8.551/08, 8.556/08, 8.701/08 e 8.705/08",
          "efeito": "Alterações e Adicional de Representação SSA-1200"
        },
        {
          "data": "2023-06-01",
          "norma": "Lei nº 12.699/2023",
          "efeito": "Alteração superveniente registrada na auditoria GEDIV"
        },
        {
          "data": "2026-04-23",
          "norma": "Lei nº 14.381/2026",
          "efeito": "Reajuste +10% e alteração da Lei nº 8.705/2008"
        }
      ]
    },
    {
      "id": "sft",
      "nome": "Servidores Fiscais Tributários",
      "sigla": "SFT",
      "area": "Fazenda / Tributação",
      "ambito": "Executivo estadual",
      "regime_juridico": "Estatutário (Carreira Típica de Estado)",
      "situacao_vigencia": "Vigente",
      "impacto_adi_7218": "Não aplicável",
      "norma_base": "Lei nº 8.427/2007 (10/12/2007)",
      "url_norma_base": "https://sapl.al.pb.leg.br/norma/8816",
      "ultima_alteracao": "Lei nº 14.379/2026 (progressão), Lei nº 14.381/2026 (+10%) e Lei nº 14.406/2026",
      "url_ultima_alteracao": "https://sapl.al.pb.leg.br/norma/18738",
      "status_tabela": "Tabela 2026 publicada",
      "faixa_resumo": "AFTE total: R$ 31.359,01–R$ 44.141,25; AFMT total: R$ 25.466,51–R$ 35.588,96 (Fixo + Variável + Ind. Transp. R$ 3.040,75)",
      "evolucao": "Horizontal a cada 3 anos (níveis II–VII aos 3, 6, 9, 12, 15 e 18 anos); vertical a cada 5 anos (Lei nº 14.379/2026).",
      "alertas": "Carreira plenamente atualizada em 2026 tanto na tabela quanto nas regras de interstício.",
      "fonte_tabela": "SEAD/PB — Padrão Remuneratório 2026 (págs. 11–12)",
      "url_tabela": "https://transparencia.pb.gov.br/upload/SADDES202637630A_95491254.pdf",
      "historico_normativo": [
        {
          "data": "2007-12-10",
          "norma": "Lei nº 8.427/2007",
          "efeito": "Institui o PCCR do Grupo SFT"
        },
        {
          "data": "2026-04-23",
          "norma": "Lei nº 14.379/2026 e Lei nº 14.381/2026",
          "efeito": "Interstício horizontal trienal e reajuste +10%"
        },
        {
          "data": "2026-05-07",
          "norma": "Lei nº 14.406/2026",
          "efeito": "Substituição/incorporação da antiga Bolsa Desempenho"
        }
      ]
    },
    {
      "id": "suplan",
      "nome": "Superintendência de Obras do Plano de Desenvolvimento do Estado",
      "sigla": "SUPLAN",
      "area": "Obras Públicas",
      "ambito": "Executivo · entidades vinculadas",
      "regime_juridico": "Estatutário (Autarquia)",
      "situacao_vigencia": "Vigente (requer consolidação)",
      "impacto_adi_7218": "Inconstitucionalidade parcial — modulação 24 meses (STF)",
      "norma_base": "Lei nº 5.265/1990 (Quadro Permanente Estatutário)",
      "url_norma_base": "https://www.stf.jus.br/arquivo/informativo/documento/informativo1127.htm",
      "ultima_alteracao": "Lei nº 14.381/2026 (23/04/2026, +10% linear)",
      "url_ultima_alteracao": "https://sapl.al.pb.leg.br/norma/19111",
      "status_tabela": "Reajuste 2026 linear (+10%)",
      "faixa_resumo": "Sem tabela nominal 2026 nem PDF digitalizado da Lei nº 5.265/1990 no SAPL; aplica-se +10% linear em 2026 (39 cargos no acervo interno)",
      "evolucao": "Critérios não digitalizados no SAPL; exige consulta ao PDF local 'SUPLAN QUADRO.pdf' (4869_texto_integral.pdf).",
      "alertas": "Achado P0 (Drive) saneado: SUPLAN incluída como grupo próprio. STF ADI 7.218/PB atinge Advogado (Anexo II) e Procurador (Anexo V); ADPF 243 tratou do plano anterior.",
      "fonte_tabela": "Art. 4º da Lei nº 14.381/2026 (reajuste linear)",
      "url_tabela": "https://sapl.al.pb.leg.br/norma/19111",
      "historico_normativo": [
        {
          "data": "1990-01-01",
          "norma": "Lei nº 5.265/1990",
          "efeito": "Define Quadro Permanente Estatutário da SUPLAN"
        },
        {
          "data": "2024-03-11",
          "norma": "STF — ADI 7.218/PB",
          "efeito": "Inconstitucionalidade parcial (Advogado/Procurador)"
        },
        {
          "data": "2026-04-23",
          "norma": "Lei nº 14.381/2026 (Art. 4º)",
          "efeito": "Reajuste linear de 10%"
        }
      ]
    },
    {
      "id": "ast",
      "nome": "Técnicos Administrativos",
      "sigla": "AST",
      "area": "Administração geral",
      "ambito": "Executivo estadual",
      "regime_juridico": "Estatutário",
      "situacao_vigencia": "Vigente",
      "impacto_adi_7218": "Não aplicável",
      "norma_base": "Lei nº 14.386/2026 (29/04/2026)",
      "url_norma_base": "https://sapl.al.pb.leg.br/norma/18744",
      "ultima_alteracao": "Lei nº 14.386/2026 (norma instituidora de 2026)",
      "url_ultima_alteracao": "https://sapl.al.pb.leg.br/media/sapl/public/normajuridica/2026/18744/lei_14.386.pdf",
      "status_tabela": "Tabela 2026 publicada",
      "faixa_resumo": "Classes A–F × Níveis I–VII: R$ 1.912,78 (A-I) a R$ 5.155,73 (F-VII)",
      "evolucao": "Vertical por capacitação/titulação sem interstício; horizontal a cada 5 anos com avaliação dos últimos 5 anos e capacitação mínima de 40h. Nota (arts. 19 e 23–25): o estágio probatório conta para o interstício de 5 anos, mas a concessão só ocorre após 3 anos, AED e estabilidade.",
      "alertas": "Achado P1 (Drive) saneado com nota interpretativa. Há PL de 05/05/2026 para reduzir interstício horizontal de 5 para 3 anos (sem conversão em lei até dez/2026).",
      "fonte_tabela": "Anexo II da Lei nº 14.386/2026 e SEAD 2026 (págs. 17–18)",
      "url_tabela": "https://transparencia.pb.gov.br/upload/SADDES202637630A_95491254.pdf",
      "historico_normativo": [
        {
          "data": "2026-04-29",
          "norma": "Lei nº 14.386/2026",
          "efeito": "Cria o Grupo Ocupacional e institui o PCCR AST (MP nº 357/2026)"
        },
        {
          "data": "2026-05-05",
          "norma": "PL (em tramitação)",
          "efeito": "Propõe redução do interstício horizontal para 3 anos (não sancionado)"
        }
      ]
    },
    {
      "id": "tce",
      "nome": "Tribunal de Contas do Estado",
      "sigla": "TCE-PB",
      "area": "Controle Externo",
      "ambito": "Outros Poderes e órgãos autônomos",
      "regime_juridico": "Estatutário (Órgão Autônomo)",
      "situacao_vigencia": "Vigente",
      "impacto_adi_7218": "Não aplicável",
      "norma_base": "Lei nº 13.236/2024 (13/05/2024)",
      "url_norma_base": "https://sapl.al.pb.leg.br/norma/16894",
      "ultima_alteracao": "Lei nº 14.389/2026 (29/04/2026 — revisão geral)",
      "url_ultima_alteracao": "https://sapl.al.pb.leg.br/norma/18747",
      "status_tabela": "Anexo em PDF (2024/2026)",
      "faixa_resumo": "Vencimento Básico (Anexo IV, 30 níveis) + Adic. Representação + GCEX; revisão 2026 no PDF da Lei nº 14.389/2026",
      "evolucao": "30 níveis; progressão de 1 nível/ano + avaliação + 20–40h/ano; por titulação: +4 níveis (esp.) até +7 (doutorado).",
      "alertas": "Transparência TCE-PB ainda linka tabela estática defasada de abr/2023; conferir Anexo IV e Lei nº 14.389/2026.",
      "fonte_tabela": "Anexo IV da Lei nº 13.236/2024 + Lei nº 14.389/2026",
      "url_tabela": "https://tce.pb.gov.br/wp-content/uploads/2026/07/NOVOPLANODECARGOSLein13.236_20241.pdf",
      "historico_normativo": [
        {
          "data": "1992-01-01",
          "norma": "Lei nº 5.607/1992",
          "efeito": "Plano histórico anterior"
        },
        {
          "data": "2007-07-01",
          "norma": "Lei nº 8.290/2007",
          "efeito": "PCCR anterior (revogado integralmente em 2024)"
        },
        {
          "data": "2024-05-13",
          "norma": "Lei nº 13.236/2024",
          "efeito": "Institui o novo PCCR do TCE-PB (30 níveis)"
        },
        {
          "data": "2026-04-29",
          "norma": "Lei nº 14.389/2026",
          "efeito": "Revisão geral das remunerações 2026"
        }
      ]
    },
    {
      "id": "tjpb",
      "nome": "Tribunal de Justiça da Paraíba",
      "sigla": "TJPB",
      "area": "Poder Judiciário",
      "ambito": "Outros Poderes e órgãos autônomos",
      "regime_juridico": "Estatutário (Poder Judiciário)",
      "situacao_vigencia": "Em implantação (jan/2027)",
      "impacto_adi_7218": "Não aplicável",
      "norma_base": "Lei nº 14.572/2026 (26/06/2026; repub. 18/07/2026)",
      "url_norma_base": "https://sapl.al.pb.leg.br/norma/19017",
      "ultima_alteracao": "Lei nº 14.572/2026 (substitui Lei nº 9.586/2011 a partir de 2027)",
      "url_ultima_alteracao": "https://sapl.al.pb.leg.br/media/sapl/public/normajuridica/2026/19017/lei_14572.pdf",
      "status_tabela": "Em implantação (2027)",
      "faixa_resumo": "Sem valores em reais na lei: pág. 31 atribui à DIFIN/TJPB publicar tabela conforme cronograma do art. 101 (transição da Lei nº 9.586/2011)",
      "evolucao": "Interstício reduzido de 24 para 18 meses (art. 100) e criação da Classe DII (art. 99).",
      "alertas": "Atualização pós-Drive: Lei nº 14.572/2026 supera a Lei nº 9.586/2011 (mantida na transição); efeitos financeiros em jan/2027 e reajustes mar/dez 2027–2029.",
      "fonte_tabela": "Lei nº 14.572/2026 (pág. 31 — pendente tabela DIFIN)",
      "url_tabela": "https://sapl.al.pb.leg.br/media/sapl/public/normajuridica/2026/19017/lei_14572.pdf",
      "historico_normativo": [
        {
          "data": "2007-11-01",
          "norma": "Lei nº 8.385/2007",
          "efeito": "PCCR histórico (revogado pela Lei nº 9.586/2011)"
        },
        {
          "data": "2011-12-14",
          "norma": "Lei nº 9.586/2011",
          "efeito": "PCCR anterior (referência transitória até tabela DIFIN)"
        },
        {
          "data": "2026-06-26",
          "norma": "Lei nº 14.572/2026",
          "efeito": "Novo PCCR do Judiciário (efeitos financeiros a partir de jan/2027)"
        }
      ]
    },
    {
      "id": "uepb-docentes",
      "nome": "Universidade Estadual da Paraíba · Docentes",
      "sigla": "UEPB",
      "area": "Ensino Superior",
      "ambito": "Universidade estadual",
      "regime_juridico": "Estatutário (Autarquia Universitária)",
      "situacao_vigencia": "Vigente (com suspensão parcial judicial)",
      "impacto_adi_7218": "Preservada em condição distinta (STF)",
      "norma_base": "Lei nº 8.441/2007 (28/12/2007)",
      "url_norma_base": "https://sapl.al.pb.leg.br/norma/8857",
      "ultima_alteracao": "Lei nº 10.279/2014 e Lei nº 14.381/2026 (23/04/2026, +10% linear)",
      "url_ultima_alteracao": "https://sapl.al.pb.leg.br/norma/19111",
      "status_tabela": "Reajuste 2026 linear (+10%)",
      "faixa_resumo": "Última tabela nominal em lei no Anexo I da Lei nº 10.279/2014 + reajustes lineares (+5% em 2025; +10% em 2026)",
      "evolucao": "Progressão entre classes, progressão por titulação, avaliação e produção acadêmica (Lei nº 8.441/2007 e alterações).",
      "alertas": "Incorporado do Drive: suspensão parcial registrada na ADI 825.584. Portal da Transparência UEPB sem PDF nominal consolidado de 2025/2026.",
      "fonte_tabela": "Transparência UEPB — PCCRs + Art. 4º da Lei nº 14.381/2026",
      "url_tabela": "https://transparencia.uepb.edu.br/pessoal/pccrs/",
      "historico_normativo": [
        {
          "data": "2007-12-28",
          "norma": "Lei nº 8.441/2007",
          "efeito": "Institui o PCCR dos Docentes da UEPB"
        },
        {
          "data": "2014-04-10",
          "norma": "Lei nº 10.279/2014",
          "efeito": "Última tabela nominal localizada em lei estadual"
        },
        {
          "data": "2026-04-23",
          "norma": "Lei nº 14.381/2026 (Art. 4º)",
          "efeito": "Reajuste linear de 10%"
        }
      ]
    },
    {
      "id": "uepb-tecnicos",
      "nome": "Universidade Estadual da Paraíba · Técnicos administrativos",
      "sigla": "UEPB",
      "area": "Ensino Superior",
      "ambito": "Universidade estadual",
      "regime_juridico": "Estatutário (Autarquia Universitária)",
      "situacao_vigencia": "Vigente (requer consolidação)",
      "impacto_adi_7218": "Preservada em condição distinta (STF)",
      "norma_base": "Lei nº 8.442/2007 (28/12/2007)",
      "url_norma_base": "https://uepb.edu.br/progep/download/lei-estadual-no-8-442-2007-institui-o-pccr-do-pessoal-tecnico-administrativo-da-uepb/",
      "ultima_alteracao": "Lei nº 9.240/2010 e Lei nº 14.381/2026 (23/04/2026, +10% linear)",
      "url_ultima_alteracao": "https://sapl.al.pb.leg.br/norma/19111",
      "status_tabela": "Reajuste 2026 linear (+10%)",
      "faixa_resumo": "Base na Lei nº 8.442/2007 (alt. Leis 8.700/2008 e 9.240/2010) + reajustes lineares (+5% em 2025; +10% em 2026)",
      "evolucao": "Progressão por capacitação a cada 5 anos (30h Classe A, 60h B, 90h C) + PAD anual nos 3 últimos anos do quadriênio.",
      "alertas": "Achado P1 (Drive): separar regra histórica e revogação parcial pela Lei nº 9.240/2010. Proposta aprovada no Consuni (set/2023) sem lei estadual sancionada.",
      "fonte_tabela": "CPPTA/UEPB + Art. 4º da Lei nº 14.381/2026",
      "url_tabela": "https://comissoes.uepb.edu.br/cppta/legislacao/",
      "historico_normativo": [
        {
          "data": "2007-12-28",
          "norma": "Lei nº 8.442/2007",
          "efeito": "Institui o PCCR dos Técnico-Administrativos da UEPB"
        },
        {
          "data": "2010-09-22",
          "norma": "Lei nº 9.240/2010",
          "efeito": "Altera/revoga parcialmente dispositivos das Leis 8.441 e 8.442/2007"
        },
        {
          "data": "2026-04-23",
          "norma": "Lei nº 14.381/2026 (Art. 4º)",
          "efeito": "Reajuste linear de 10%"
        }
      ]
    }
  ],
  "salaryRanges2026": [
    {
      "plano": "Procuradoria-Geral do Estado (PGE-PB)",
      "cargo": "Procurador do Estado",
      "regime": "Subsídio (2026)",
      "inicial": 29279.53,
      "final": 35428.22,
      "fonte": "SEAD/PB 2026 (p. 10) · Lei 14.381/2026",
      "url": "https://transparencia.pb.gov.br/upload/SADDES202637630A_95491254.pdf"
    },
    {
      "plano": "Servidores Fiscais Tributários (SFT)",
      "cargo": "Auditor Fiscal Tributário Estadual (AFTE)",
      "regime": "Total (Fixo+Var.+Transp.)",
      "inicial": 31359.01,
      "final": 44141.25,
      "fonte": "SEAD/PB 2026 (p. 11–12)",
      "url": "https://transparencia.pb.gov.br/upload/SADDES202637630A_95491254.pdf"
    },
    {
      "plano": "Servidores Fiscais Tributários (SFT)",
      "cargo": "Auditor Fiscal de Mercadorias em Trânsito (AFMT)",
      "regime": "Total (Fixo+Var.+Transp.)",
      "inicial": 25466.51,
      "final": 35588.96,
      "fonte": "SEAD/PB 2026 (p. 11–12)",
      "url": "https://transparencia.pb.gov.br/upload/SADDES202637630A_95491254.pdf"
    },
    {
      "plano": "Auditoria e Controle Interno (ACI-1800)",
      "cargo": "Auditor de Controle Interno",
      "regime": "Subsídio (2026)",
      "inicial": 18680.36,
      "final": 33064.24,
      "fonte": "SEAD/PB 2026 (p. 10–11)",
      "url": "https://transparencia.pb.gov.br/upload/SADDES202637630A_95491254.pdf"
    },
    {
      "plano": "Polícia Civil (GPC-600)",
      "cargo": "Delegado de Polícia Civil (Acordo Judicial)",
      "regime": "Subsídio (2026)",
      "inicial": 18826.32,
      "final": 28972.53,
      "fonte": "SEAD/PB 2026 (p. 6–9)",
      "url": "https://transparencia.pb.gov.br/upload/SADDES202637630A_95491254.pdf"
    },
    {
      "plano": "Polícia Civil (GPC-600)",
      "cargo": "Delegado de Polícia Civil (Composição)",
      "regime": "Total c/ parcelas",
      "inicial": 17449.87,
      "final": 26515.18,
      "fonte": "SEAD/PB 2026 (p. 6–9)",
      "url": "https://transparencia.pb.gov.br/upload/SADDES202637630A_95491254.pdf"
    },
    {
      "plano": "Polícia Civil (GPC-600)",
      "cargo": "Peritos Oficiais",
      "regime": "Total c/ parcelas",
      "inicial": 13596.84,
      "final": 20562.09,
      "fonte": "SEAD/PB 2026 (p. 6–9)",
      "url": "https://transparencia.pb.gov.br/upload/SADDES202637630A_95491254.pdf"
    },
    {
      "plano": "Polícia Civil (GPC-600)",
      "cargo": "Investigador, Escrivão, Papiloscopista e Agentes",
      "regime": "Total c/ parcelas",
      "inicial": 6596.44,
      "final": 9743.28,
      "fonte": "SEAD/PB 2026 (p. 6–9)",
      "url": "https://transparencia.pb.gov.br/upload/SADDES202637630A_95491254.pdf"
    },
    {
      "plano": "PM e Bombeiros Militar (PMPB/CBMPB)",
      "cargo": "Soldado a Coronel (Praças e Oficiais)",
      "regime": "Total (Soldo+Hab.+An.+Alim.)",
      "inicial": 6152.99,
      "final": 24611.97,
      "fonte": "SEAD/PB 2026 (p. 5)",
      "url": "https://transparencia.pb.gov.br/upload/SADDES202637630A_95491254.pdf"
    },
    {
      "plano": "Administração Penitenciária (GAJ-1700)",
      "cargo": "Policial Penal / Agente Penitenciário",
      "regime": "Total c/ parcelas",
      "inicial": 6308.96,
      "final": 12515.69,
      "fonte": "SEAD/PB 2026 (p. 9–10)",
      "url": "https://transparencia.pb.gov.br/upload/SADDES202637630A_95491254.pdf"
    },
    {
      "plano": "Profissionais da Educação (MAG)",
      "cargo": "Professor — Jornada 40h (Tempo Integral)",
      "regime": "Total (Venc.+PMEGA)",
      "inicial": 6904.71,
      "final": 17035.71,
      "fonte": "SEAD/PB 2026 (p. 2–3)",
      "url": "https://transparencia.pb.gov.br/upload/SADDES202637630A_95491254.pdf"
    },
    {
      "plano": "Profissionais da Educação (MAG)",
      "cargo": "Professor — Jornada 30h",
      "regime": "Total c/ parcelas",
      "inicial": 5252.98,
      "final": 12219.09,
      "fonte": "SEAD/PB 2026 (p. 2–3)",
      "url": "https://transparencia.pb.gov.br/upload/SADDES202637630A_95491254.pdf"
    },
    {
      "plano": "Área Tecnológica (SAT-1900)",
      "cargo": "Engenheiro / Arquiteto / Área Tec. (Decisão Judicial)",
      "regime": "Venc. base (+R$ 400 Ison.)",
      "inicial": 11910.34,
      "final": 27915.9,
      "fonte": "SEAD/PB 2026 (p. 18)",
      "url": "https://transparencia.pb.gov.br/upload/SADDES202637630A_95491254.pdf"
    },
    {
      "plano": "Área Tecnológica (SAT-1900)",
      "cargo": "Engenheiro / Arquiteto / Área Tec. (Tabela Padrão)",
      "regime": "Venc. base (+R$ 400 Ison.)",
      "inicial": 3747.1,
      "final": 8782.6,
      "fonte": "SEAD/PB 2026 (p. 18)",
      "url": "https://transparencia.pb.gov.br/upload/SADDES202637630A_95491254.pdf"
    },
    {
      "plano": "Orquestra Sinfônica (OSPB)",
      "cargo": "Atividade Artística (ARS-3000)",
      "regime": "Venc. base (+Repr.+Manut.)",
      "inicial": 6938.92,
      "final": 12854.72,
      "fonte": "SEAD/PB 2026 (p. 18–19)",
      "url": "https://transparencia.pb.gov.br/upload/SADDES202637630A_95491254.pdf"
    },
    {
      "plano": "Orquestra Sinfônica (OSPB)",
      "cargo": "Apoio Artístico (AA-3001)",
      "regime": "Venc. base (+Repr.+Manut.)",
      "inicial": 4886.3,
      "final": 9052.13,
      "fonte": "SEAD/PB 2026 (p. 18–19)",
      "url": "https://transparencia.pb.gov.br/upload/SADDES202637630A_95491254.pdf"
    },
    {
      "plano": "Serviços de Saúde (SSA)",
      "cargo": "Médico (Nível Superior)",
      "regime": "Total (Venc.+Repr.)",
      "inicial": 3684.67,
      "final": 8288.16,
      "fonte": "SEAD/PB 2026 (p. 3–5)",
      "url": "https://transparencia.pb.gov.br/upload/SADDES202637630A_95491254.pdf"
    },
    {
      "plano": "Serviços de Saúde (SSA)",
      "cargo": "Enfermeiro (Nível Superior)",
      "regime": "Vencimento unificado",
      "inicial": 5760.57,
      "final": 7078.82,
      "fonte": "SEAD/PB 2026 (p. 3–5)",
      "url": "https://transparencia.pb.gov.br/upload/SADDES202637630A_95491254.pdf"
    },
    {
      "plano": "Serviços de Saúde (SSA)",
      "cargo": "Técnico de Enfermagem (Classe Única)",
      "regime": "Vencimento unificado",
      "inicial": 4032.39,
      "final": 4280.45,
      "fonte": "SEAD/PB 2026 (p. 3–5)",
      "url": "https://transparencia.pb.gov.br/upload/SADDES202637630A_95491254.pdf"
    },
    {
      "plano": "Serviços de Saúde (SSA)",
      "cargo": "Auxiliar de Enfermagem (Classe Única)",
      "regime": "Vencimento unificado",
      "inicial": 2880.28,
      "final": 3057.47,
      "fonte": "SEAD/PB 2026 (p. 3–5)",
      "url": "https://transparencia.pb.gov.br/upload/SADDES202637630A_95491254.pdf"
    },
    {
      "plano": "Outras Atividades Nível Superior (ANS-900)",
      "cargo": "Nível Superior Adm. Direta",
      "regime": "Vencimento básico",
      "inicial": 3566.2,
      "final": 8358.59,
      "fonte": "SEAD/PB 2026 (p. 17)",
      "url": "https://transparencia.pb.gov.br/upload/SADDES202637630A_95491254.pdf"
    },
    {
      "plano": "Fiscalização Agropecuária (FAP-1300)",
      "cargo": "Fiscal Estadual Agropecuário",
      "regime": "Total (Venc.+Gratif.)",
      "inicial": 3530.76,
      "final": 8027.93,
      "fonte": "SEAD/PB 2026 (p. 14–15)",
      "url": "https://transparencia.pb.gov.br/upload/SADDES202637630A_95491254.pdf"
    },
    {
      "plano": "Fiscalização Agropecuária (FAP-1300)",
      "cargo": "Técnico em Defesa Agropecuária",
      "regime": "Total (Venc.+Gratif.)",
      "inicial": 2142.9,
      "final": 2688.98,
      "fonte": "SEAD/PB 2026 (p. 14–15)",
      "url": "https://transparencia.pb.gov.br/upload/SADDES202637630A_95491254.pdf"
    },
    {
      "plano": "Defensoria Pública (DPE-PB)",
      "cargo": "Analista da Defensoria (DP-AN)",
      "regime": "Vencimento básico (2026)",
      "inicial": 5197.5,
      "final": 7420.88,
      "fonte": "Lei 14.259/2026 (DOE 13/02/2026)",
      "url": "https://auniao.pb.gov.br/servicos/doe/2026/fevereiro/diario-oficial-13-02-2026-portal.pdf/@@download/file/Di%C3%A1rio%20Oficial%2013-02-2026%20Portal.pdf"
    },
    {
      "plano": "Defensoria Pública (DPE-PB)",
      "cargo": "Técnico da Defensoria (DP-TC)",
      "regime": "Vencimento básico (2026)",
      "inicial": 4042.5,
      "final": 5948.25,
      "fonte": "Lei 14.259/2026 (DOE 13/02/2026)",
      "url": "https://auniao.pb.gov.br/servicos/doe/2026/fevereiro/diario-oficial-13-02-2026-portal.pdf/@@download/file/Di%C3%A1rio%20Oficial%2013-02-2026%20Portal.pdf"
    },
    {
      "plano": "Políticas Públicas e Gestão (PPGG-1100)",
      "cargo": "Técnico em PPGG",
      "regime": "Vencimento básico",
      "inicial": 2692.11,
      "final": 6309.85,
      "fonte": "SEAD/PB 2026 (p. 13)",
      "url": "https://transparencia.pb.gov.br/upload/SADDES202637630A_95491254.pdf"
    },
    {
      "plano": "Técnicos Administrativos (AST)",
      "cargo": "Técnico Administrativo",
      "regime": "Vencimento básico",
      "inicial": 1912.78,
      "final": 5155.73,
      "fonte": "SEAD/PB 2026 (p. 17–18)",
      "url": "https://transparencia.pb.gov.br/upload/SADDES202637630A_95491254.pdf"
    },
    {
      "plano": "INTERPA (Quadro Especial)",
      "cargo": "Analista de Planej. e Desenv. Rural",
      "regime": "Vencimento básico",
      "inicial": 2330.64,
      "final": 5308.06,
      "fonte": "SEAD/PB 2026 (p. 15–16)",
      "url": "https://transparencia.pb.gov.br/upload/SADDES202637630A_95491254.pdf"
    },
    {
      "plano": "INTERPA (Quadro Especial)",
      "cargo": "Técnico de Planej. e Desenv. Rural",
      "regime": "Vencimento básico",
      "inicial": 1669.8,
      "final": 3682.35,
      "fonte": "SEAD/PB 2026 (p. 15–16)",
      "url": "https://transparencia.pb.gov.br/upload/SADDES202637630A_95491254.pdf"
    },
    {
      "plano": "Serviços de Informática (SEI-2000)",
      "cargo": "Consultor de Sistema / Organizacional",
      "regime": "Vencimento básico",
      "inicial": 1794.74,
      "final": 3085.63,
      "fonte": "SEAD/PB 2026 (p. 16–17)",
      "url": "https://transparencia.pb.gov.br/upload/SADDES202637630A_95491254.pdf"
    },
    {
      "plano": "Serviços de Informática (SEI-2000)",
      "cargo": "Analista de Sistema / Programador",
      "regime": "Vencimento básico",
      "inicial": 1669.8,
      "final": 2683.14,
      "fonte": "SEAD/PB 2026 (p. 16–17)",
      "url": "https://transparencia.pb.gov.br/upload/SADDES202637630A_95491254.pdf"
    },
    {
      "plano": "Normas Gerais (Comissionados)",
      "cargo": "Cargos Comissionados (CSE-5 a CDS-1)",
      "regime": "Vencimento/Subsídio",
      "inicial": 502.32,
      "final": 26273.92,
      "fonte": "SEAD/PB 2026 (p. 19–23)",
      "url": "https://transparencia.pb.gov.br/upload/SADDES202637630A_95491254.pdf"
    }
  ],
  "auditGovernance": [
    {
      "prioridade": "P0 · Saneado",
      "planos": "SSA-Saúde",
      "status": "Resolvido",
      "situacao": "Levantamento anterior apontava link incorreto (AST) no lugar da norma de Saúde (9947)",
      "acao": "Corrigido para SAPL/norma/9947 + cadeia 2007–2023 + tabela SEAD 2026",
      "url": "https://sapl.al.pb.leg.br/norma/9947"
    },
    {
      "prioridade": "P0 · Saneado",
      "planos": "OSPB, ANS-900, PPGG-1100",
      "status": "Resolvido",
      "situacao": "Versão anterior exibia valores pré-+10%; OSPB misturava Lei 7.861/2005 e 14.407/2026",
      "acao": "Aplicados valores +10% da tabela SEAD (09/06/2026) e separação histórica da OSPB",
      "url": "https://transparencia.pb.gov.br/upload/SADDES202637630A_95491254.pdf"
    },
    {
      "prioridade": "P0 · Saneado",
      "planos": "SUPLAN e INTERPA",
      "status": "Resolvido",
      "situacao": "SUPLAN fora da matriz; INTERPA com status institucional em aberto",
      "acao": "SUPLAN incluída; INTERPA classificado como Quadro Especial (extinto Lei 11.316/2019) com tabela SEAD 2026",
      "url": "https://transparencia.pb.gov.br/upload/SADDES202637630A_95491254.pdf"
    },
    {
      "prioridade": "P0 · Saneado",
      "planos": "DETRAN, FUNAD, IMEQ, JUCEP, SUPLAN",
      "status": "Resolvido",
      "situacao": "Impacto da ADI 7.218/PB ausente na matriz geral",
      "acao": "Adicionada coluna 'Impacto ADI 7.218/PB' nas 34 fichas (preservando UEPB em regime distinto)",
      "url": "https://www.stf.jus.br/arquivo/informativo/documento/informativo1127.htm"
    },
    {
      "prioridade": "P1 · Saneado",
      "planos": "AST, ACI, CEHAP, SEI, UEPB",
      "status": "Resolvido",
      "situacao": "Contradição AST, mistura de gerências no ACI, versão CEHAP, 40h SEI, ADI 825.584 UEPB",
      "acao": "Todos os refinamentos P1 da auditoria incorporados ao catálogo",
      "url": "https://sapl.al.pb.leg.br/norma/19111"
    },
    {
      "prioridade": "P1 · Bloqueio Público",
      "planos": "DETRAN (NT 10/2025) e GAJ",
      "status": "Pendente",
      "situacao": "NT 10/2025 (R$ 38,78 mi/ano) e tese de nulidade do relatório GAJ sem fonte primária/parecer PGE",
      "acao": "Aguardar anexação da NT original e parecer formal da PGE antes de incorporação",
      "url": "https://sapl.al.pb.leg.br/norma/19111"
    },
    {
      "prioridade": "P1 · Extração PDF/ODS",
      "planos": "DPS-1600, ALPB, MPPB, TCE-PB",
      "status": "Pendente",
      "situacao": "Valores nominais em anexos PDF/ODS não indexados em texto aberto",
      "acao": "Extrair pág. 13 SEAD (DPS), Anexos I–IV Lei 12.730/23 (ALPB), pasta 09/.ods (MPPB) e Anexo IV + Lei 14.389/26 (TCE)",
      "url": "https://sapl.al.pb.leg.br/norma/18747"
    },
    {
      "prioridade": "P1 · Implantação 2027",
      "planos": "TJPB",
      "status": "Pendente",
      "situacao": "Lei nº 14.572/2026 sem tabela monetária em anexo (art. 101)",
      "acao": "Aguardar publicação da tabela monetária pela DIFIN/TJPB (efeitos a partir de jan/2027)",
      "url": "https://sapl.al.pb.leg.br/norma/19017"
    },
    {
      "prioridade": "P2 · Cobertura Indireta",
      "planos": "Adm. Indireta (8 entidades) + ATI-1300",
      "status": "Pendente",
      "situacao": "Reajuste linear +10% (Lei 14.381/2026) sem republicação de tabela nominal",
      "acao": "Solicitar tabelas nominais 2026 aos RHs das entidades e confirmar enquadramento residual do ATI-1300 na SEAD",
      "url": "https://sapl.al.pb.leg.br/norma/19111"
    },
    {
      "prioridade": "P2 · Modelo Piauí → PB",
      "planos": "Seção Direitos e Vantagens",
      "status": "Pendente",
      "situacao": "Catálogo atual traz 3 licenças gerais da LC 58/2003",
      "acao": "Expandir Nível 3 com fichas padronizadas de 14 campos por vantagem (competência GEDIV — Dec. 41.415/2021, art. 56)",
      "url": "https://sapl.al.pb.leg.br/norma/10035"
    }
  ],
  "progressionRules": {
    "AST": {
      "status": "Saneado (P1)",
      "horizontal": "Por antiguidade e mérito (Avaliação Especial/Periódica de Desempenho)",
      "vertical": "Promoção por titulação/capacitação conforme classes da carreira",
      "intersticio": "3 anos (contagem inicia no ingresso; aquisição efetiva após estabilidade)",
      "estagio_probatorio": "Nota saneada: o tempo de estágio probatório conta para o interstício, mas a concessão efetiva exige estabilidade e aprovação na AED (3 anos).",
      "requisitos": "Estabilidade, AED satisfatória e capacitação prevista em lei-base"
    },
    "SEI-2000": {
      "status": "Saneado (P1)",
      "horizontal": "Por tempo de serviço e avaliação de desempenho",
      "vertical": "Por qualificação/titulação e capacitação técnica",
      "intersticio": "5 anos (corrigido conforme ficha detalhada e lei-base)",
      "estagio_probatorio": "Exige estabilidade para efetivação da progressão",
      "requisitos": "Cursos de capacitação de 40h + avaliação de desempenho satisfatória"
    },
    "UEPB-TAE": {
      "status": "Saneado (P1)",
      "horizontal": "Progressão funcional por tempo e avaliação (Lei nº 8.442/2007)",
      "vertical": "Promoção por titulação acadêmica",
      "intersticio": "Conforme Lei nº 8.442/2007 com alterações da Lei nº 9.240/2010",
      "estagio_probatorio": "Regra histórica separada da revogação parcial pela Lei nº 9.240/2010; eficácia atual condicionada à estabilidade.",
      "requisitos": "Estabilidade, AED e comprovação de titulação/cursos"
    },
    "ACI-1800": {
      "status": "Saneado (P1)",
      "horizontal": "Progressão nas referências do quadro efetivo de Auditor de Controle Interno",
      "vertical": "Promoção entre classes da carreira efetiva",
      "intersticio": "Conforme lei-base do grupo ACI-1800",
      "estagio_probatorio": "Aplicável exclusivamente ao quadro efetivo (separado de gerências/cargos em comissão).",
      "requisitos": "Avaliação de desempenho e requisitos específicos da CGE/PB"
    },
    "CEHAP": {
      "status": "Saneado (P1)",
      "horizontal": "Progressão funcional prevista na Lei instituidora nº 8.447/2008",
      "vertical": "Alterações de enquadramento pela Lei nº 8.675/2008 (versionamento separado)",
      "intersticio": "Conforme norma instituidora e regulamento interno",
      "estagio_probatorio": "Conforme regime jurídico aplicável",
      "requisitos": "Avaliação de desempenho e disponibilidade orçamentária"
    },
    "OSPB": {
      "status": "Saneado (P0)",
      "horizontal": "Regime vigente reestruturado pela Lei nº 14.407/2026 (ARS-3000 e AA-3001)",
      "vertical": "Promoção conforme nova estrutura da Lei nº 14.407/2026",
      "intersticio": "Conforme Lei nº 14.407/2026 (Lei nº 8.009/2005 mantida apenas como histórico)",
      "estagio_probatorio": "Exige estabilidade",
      "requisitos": "Avaliação artística/funcional e titulação"
    },
    "SUPLAN": {
      "status": "Saneado (P0 · ADI 7.218)",
      "horizontal": "Progressão funcional do quadro efetivo (39 cargos mapeados)",
      "vertical": "Promoção sujeita à modulação de efeitos da ADI 7.218/PB (STF)",
      "intersticio": "Conforme lei-base da autarquia",
      "estagio_probatorio": "Exige estabilidade; observar ressalva da ADI 7.218/PB",
      "requisitos": "Avaliação de desempenho e conformidade constitucional"
    },
    "SSA": {
      "status": "Saneado (P0)",
      "horizontal": "Progressão funcional pela Lei nº 7.376/2003 (SAPL/norma/9947) e alterações",
      "vertical": "Promoção por titulação na área de saúde",
      "intersticio": "Conforme cadeia normativa 2003–2023",
      "estagio_probatorio": "Exige estabilidade",
      "requisitos": "AED e comprovação de qualificação/titulação"
    },
    "SFT": {
      "status": "Auditado",
      "horizontal": "Progressão por mérito e tempo de serviço na carreira fiscal",
      "vertical": "Promoção entre classes (AFTE / AFMT)",
      "intersticio": "Conforme estatuto do Fisco Estadual",
      "estagio_probatorio": "Exige estabilidade",
      "requisitos": "Avaliação de desempenho fiscal e capacitação"
    },
    "GPC-600": {
      "status": "Auditado",
      "horizontal": "Progressão funcional por classe/nível na Polícia Civil",
      "vertical": "Promoção técnico-policial por antiguidade e merecimento",
      "intersticio": "Conforme Lei Orgânica da Polícia Civil e PCCR GPC-600",
      "estagio_probatorio": "Exige conclusão do estágio probatório",
      "requisitos": "Avaliação de desempenho, cursos de formação/aperfeiçoamento e ausência de sanções"
    },
    "GAJ-1700": {
      "status": "Auditado (Ressalva PGE)",
      "horizontal": "Progressão nas referências da Polícia Penal / Administração Penitenciária",
      "vertical": "Promoção entre classes conforme lei-base",
      "intersticio": "Conforme PCCR GAJ-1700",
      "estagio_probatorio": "Exige estabilidade",
      "requisitos": "Avaliação de desempenho e capacitação penitenciária (teses sem parecer PGE mantidas fora da vitrine)"
    },
    "MAG": {
      "status": "Auditado",
      "tempo": "Conforme Estatuto do Magistério e PCCR MAG",
      "graduacao": "Licenciatura / Graduação, Especialização, Mestrado e Doutorado (MEC)",
      "horizontal": "Progressão por tempo de serviço e avaliação (30h e 40h)",
      "vertical": "Promoção por titulação acadêmica (graduação, especialização, mestrado, doutorado)",
      "intersticio": "Conforme Estatuto do Magistério e PCCR MAG",
      "estagio_probatorio": "Exige estabilidade",
      "requisitos": "Titulação reconhecida pelo MEC e avaliação de desempenho"
    },
    "SAT-1900": {
      "status": "Auditado · Lei nº 8.428/2007",
      "tempo": "Interstício legal entre níveis (I a VII) conforme art. 10–11 da Lei nº 8.428/2007",
      "graduacao": "Nível Superior (Engenharia, Arquitetura e Área Tecnológica) + Pós-Graduação / Especialização / Mestrado / Doutorado para mudança de classe (A a E)",
      "horizontal": "Mudança de nível (I → VII) na mesma classe, por tempo de serviço e avaliação de desempenho",
      "vertical": "Mudança de classe (A → E) no mesmo nível, baseada em qualificação profissional e titulação",
      "intersticio": "Conforme Lei Estadual nº 8.428/2007, arts. 5º, 10, 11 e 13",
      "estagio_probatorio": "Exige estabilidade e cumprimento dos requisitos legais",
      "requisitos": "Avaliação de desempenho + qualificação profissional / titulação reconhecida",
      "fonte_matriz": "Diário Oficial da Paraíba, Lei nº 8.428/2007, arts. 5º, 10, 11 e 13",
      "matriz": {
        "classes": [
          "E",
          "D",
          "C",
          "B",
          "A"
        ],
        "niveis": [
          "I",
          "II",
          "III",
          "IV",
          "V",
          "VI",
          "VII"
        ]
      }
    }
  },
  "progressionStructures": {
    "gaj": {
      "status": "confirmada",
      "type": "matrix",
      "conferidoEm": "01/12/2026",
      "cargosAbrangidos": "Agente de Segurança Penitenciária / Policial Penal — Grupo Ocupacional GAJ-1700 (códigos 1701 a 1705).",
      "estruturaResumo": "5 classes (A a E) × 7 níveis de referência (I a VII) = 35 posições.",
      "notaEscopo": "A Lei nº 11.359/2019 denomina a mudança de classe como 'Progressão Funcional Vertical' (arts. 19–20, condicionada a vagas por classe) e a mudança de nível como 'Promoção Funcional Horizontal' (arts. 21–22). Atualização 2026: a Lei nº 14.381/2026 (art. 8º, § 2º) alterou o art. 39 da Lei nº 11.359/2019, estendendo a aplicação e o requerimento direto da progressão vertical (art. 19) aos servidores à disposição de outros órgãos.",
      "classes": [
        {
          "code": "E",
          "hint": "Pós-Graduação"
        },
        {
          "code": "D",
          "hint": "Graduação"
        },
        {
          "code": "C",
          "hint": "Superior / Tecnólogo"
        },
        {
          "code": "B",
          "hint": "Médio + qualificação"
        },
        {
          "code": "A",
          "hint": "Nível Médio (ingresso)"
        }
      ],
      "niveis": [
        "I",
        "II",
        "III",
        "IV",
        "V",
        "VI",
        "VII"
      ],
      "horizontal": {
        "titulo": "Promoção Funcional Horizontal",
        "eixo": "Mudança de nível de referência (I → VII) na mesma classe",
        "regra": "Interstício de 5 anos de efetivo exercício em cada nível + avaliação de desempenho satisfatória + cursos de capacitação (mínimo 40h), observadas as ressalvas dos §§ 1º e 2º do art. 22.",
        "artigos": "Arts. 21 e 22 da Lei nº 11.359/2019"
      },
      "vertical": {
        "titulo": "Progressão Funcional Vertical",
        "eixo": "Mudança de classe (A → E) mantendo o mesmo nível",
        "regra": "Baseada em titulação (art. 5º), após estágio probatório e condicionada à quantidade de vagas ofertadas por classe: 5 anos da Classe A para B (incluído probatório) e mínimo de 2 anos para classes subsequentes. Servidores à disposição de outros órgãos podem requerer diretamente (art. 39, redação da Lei nº 14.381/2026).",
        "artigos": "Arts. 5º, 18–20 e 39 da Lei nº 11.359/2019 c/c Lei nº 14.381/2026 (art. 8º, § 2º)"
      },
      "comoLer": {
        "horizontal": "A-I → A-II | mesma classe, próximo nível de referência.",
        "vertical": "A-I → B-I | próxima classe (respeitadas vagas e requisitos), mantendo o nível."
      },
      "fonteTitulo": "Lei nº 11.359/2019 (arts. 4º–5º, 18–22 e 39), Lei nº 14.381/2026 (art. 8º, § 2º) e Tabela SEAD/PB 2026 (págs. 9–10)",
      "fonteUrl": "https://sapl.al.pb.leg.br/norma/13275",
      "fontesAdicionais": [
        {
          "titulo": "Lei nº 14.381/2026 (alteração do art. 39 — progressão vertical)",
          "url": "https://sapl.al.pb.leg.br/norma/19111"
        }
      ]
    },
    "alpb": {
      "status": "confirmada",
      "type": "subgroups",
      "conferidoEm": "01/12/2026",
      "selectorLabel": "Selecione sua carreira na Assembleia Legislativa (ALPB)",
      "estruturaResumo": "5 trilhas lineares de classes (sem níveis horizontais): Procurador (3), Auditor (3), Consultor/Analista (7), Assessor Técnico (7) e Assistente Legislativo (7).",
      "notaEscopo": "A Lei nº 14.738, de 08/10/2026, deu nova redação ao art. 11, § 1º, da Lei nº 10.259/2014, reiterando que a promoção funcional aplica-se exclusivamente aos servidores ocupantes de cargos de provimento efetivo.",
      "fonteTitulo": "Lei nº 10.259/2014 (arts. 4º e 11–25, Anexos III–IV), Lei nº 12.730/2023 e Lei nº 14.738/2026",
      "fonteUrl": "https://sapl.al.pb.leg.br/norma/11433",
      "fontesAdicionais": [
        {
          "titulo": "Lei nº 12.730/2023 (tabelas remuneratórias 2023–2026)",
          "url": "https://sapl.al.pb.leg.br/norma/16231"
        },
        {
          "titulo": "Lei nº 14.738/2026 (nova redação do art. 11, § 1º)",
          "url": "https://sapl.al.pb.leg.br/norma/19227"
        }
      ],
      "subgroups": [
        {
          "id": "alpb-procurador",
          "shortLabel": "Procurador (3 classes)",
          "label": "Procurador da ALPB · Grupo AL-SEJ-300 (3 classes lineares)",
          "type": "linear",
          "cargosAbrangidos": "Procurador da Assembleia Legislativa (AL-SEJ-303, 302 e 301 — subsídio).",
          "estruturaResumo": "3 classes lineares sucessivas (2ª Classe → 1ª Classe → Classe Especial).",
          "steps": [
            {
              "code": "2ª Classe",
              "sub": "AL-SEJ-303 · Ingresso"
            },
            {
              "code": "1ª Classe",
              "sub": "AL-SEJ-302 · Promoção"
            },
            {
              "code": "Classe Especial",
              "sub": "AL-SEJ-301 · Topo"
            }
          ],
          "modalidadeUnica": {
            "titulo": "Promoção por Antiguidade e Merecimento (alternada)",
            "regra": "Acesso alternado por antiguidade e merecimento, exigindo interstício mínimo de 5 anos na classe (ou antiguidade aos 10 e 20 anos de serviço na ALPB), processado pela Comissão específica (arts. 16–18 e 23, parágrafo único).",
            "artigos": "Arts. 16–18 e Anexo IV da Lei nº 10.259/2014"
          },
          "comoLer": {
            "linear": "2ª Classe → 1ª Classe → Classe Especial | evolução linear sem níveis horizontais."
          }
        },
        {
          "id": "alpb-auditor",
          "shortLabel": "Auditor Controle Interno (3 classes)",
          "label": "Auditor de Controle Interno · Grupo AL-ACI-400 (3 classes lineares)",
          "type": "linear",
          "cargosAbrangidos": "Auditor de Controle Interno da ALPB (AL-ACI-403, 402 e 401 — subsídio).",
          "estruturaResumo": "3 classes lineares sucessivas (Classe A → Classe B → Classe C).",
          "steps": [
            {
              "code": "Classe A",
              "sub": "AL-ACI-403 · Ingresso"
            },
            {
              "code": "Classe B",
              "sub": "AL-ACI-402 · Promoção"
            },
            {
              "code": "Classe C",
              "sub": "AL-ACI-401 · Topo"
            }
          ],
          "modalidadeUnica": {
            "titulo": "Promoção por Antiguidade e Merecimento (alternada)",
            "regra": "Acesso alternado por antiguidade e merecimento, com interstício mínimo de 5 anos na classe (ou antiguidade aos 10 e 20 anos), na forma dos arts. 16–18 e 23, parágrafo único.",
            "artigos": "Arts. 16–18 e Anexo IV da Lei nº 10.259/2014"
          },
          "comoLer": {
            "linear": "Classe A → Classe B → Classe C | evolução linear sem níveis horizontais."
          }
        },
        {
          "id": "alpb-consultor-analista",
          "shortLabel": "Consultor e Analista (A–G)",
          "label": "Consultor Legislativo (AL-CL-200) e Analista Legislativo (AL-AL-201) — Nível Superior (A–G)",
          "type": "linear",
          "cargosAbrangidos": "Consultor Legislativo (AL-CL-200) e Analista Legislativo (AL-AL-201) — Nível Superior.",
          "estruturaResumo": "7 classes lineares sucessivas (A a G), com acréscimo de 15% entre classes sobre o vencimento básico (art. 27, par. único).",
          "steps": [
            {
              "code": "Classe A",
              "sub": "Graduação (ingresso)"
            },
            {
              "code": "Classe B",
              "sub": "5 anos + 80h + aval. regular"
            },
            {
              "code": "Classe C",
              "sub": "2 anos + 120h (ou comiss./10a)"
            },
            {
              "code": "Classe D",
              "sub": "2 anos + 180h (ou comiss./15a)"
            },
            {
              "code": "Classe E",
              "sub": "2 anos + Esp. 360h (ou 20a)"
            },
            {
              "code": "Classe F",
              "sub": "2 anos + Mestrado (ou 25a)"
            },
            {
              "code": "Classe G",
              "sub": "2 anos + Doutorado (ou 30a)"
            }
          ],
          "modalidadeUnica": {
            "titulo": "Promoção Funcional Linear (Classes A → G)",
            "regra": "5 anos na Classe A (incluído probatório) + curso ≥ 80h e avaliação mínima regular para B; nas classes C a G, interstício de 2 anos + qualificação progressiva (120h, 180h, Esp. 360h, Mestrado, Doutorado) OU alternativas por cargo em comissão ou tempo na ALPB (10, 15, 20, 25 e 30 anos e 1 dia) + avaliação mínima boa (art. 19).",
            "artigos": "Arts. 11, 19, 22–23 e Anexo III da Lei nº 10.259/2014"
          },
          "comoLer": {
            "linear": "Classe A → Classe G | avanço sequencial entre 7 classes por capacitação/titulação, comissão ou tempo de serviço + avaliação."
          }
        },
        {
          "id": "alpb-assessor",
          "shortLabel": "Assessor Técnico (A–G)",
          "label": "Assessor Técnico Legislativo (AL-ATL-500) — Nível Médio (A–G)",
          "type": "linear",
          "cargosAbrangidos": "Assessor Técnico Legislativo (AL-ATL-500) — provimento em Nível Médio.",
          "estruturaResumo": "7 classes lineares sucessivas (A a G).",
          "steps": [
            {
              "code": "Classe A",
              "sub": "Ensino Médio (ingresso)"
            },
            {
              "code": "Classe B",
              "sub": "5 anos + 80h + aval. regular"
            },
            {
              "code": "Classe C",
              "sub": "2 anos + 120h (ou comiss./10a)"
            },
            {
              "code": "Classe D",
              "sub": "2 anos + 180h (ou comiss./15a)"
            },
            {
              "code": "Classe E",
              "sub": "2 anos + Superior (ou 20a)"
            },
            {
              "code": "Classe F",
              "sub": "2 anos + Esp. 360h (ou 25a)"
            },
            {
              "code": "Classe G",
              "sub": "2 anos + Mestrado (ou 30a)"
            }
          ],
          "modalidadeUnica": {
            "titulo": "Promoção Funcional Linear (Classes A → G)",
            "regra": "5 anos em A + curso ≥ 80h (Classe B); nas demais, interstício de 2 anos + cursos/titulação (120h, 180h, Curso Superior, Esp. 360h, Mestrado) OU alternativas por exercício de cargo em comissão ou tempo na ALPB (10 a 30 anos e 1 dia) + avaliação mínima boa (art. 20).",
            "artigos": "Arts. 11, 20, 22–23 e Anexo III da Lei nº 10.259/2014"
          },
          "comoLer": {
            "linear": "Classe A → Classe G | evolução sequencial nas 7 classes do Nível Médio (art. 20)."
          }
        },
        {
          "id": "alpb-assistente",
          "shortLabel": "Assistente Legislativo (A–G)",
          "label": "Assistente Legislativo (AL-AL-600) — Nível Fundamental (A–G)",
          "type": "linear",
          "cargosAbrangidos": "Assistente Legislativo (AL-AL-600) — provimento em Nível Fundamental.",
          "estruturaResumo": "7 classes lineares sucessivas (A a G).",
          "steps": [
            {
              "code": "Classe A",
              "sub": "Fundamental (ingresso)"
            },
            {
              "code": "Classe B",
              "sub": "5 anos + 40h + aval. regular"
            },
            {
              "code": "Classe C",
              "sub": "2 anos + 80h (ou comiss./10a)"
            },
            {
              "code": "Classe D",
              "sub": "2 anos + 120h (ou comiss./15a)"
            },
            {
              "code": "Classe E",
              "sub": "2 anos + Superior (ou 20a)"
            },
            {
              "code": "Classe F",
              "sub": "2 anos + Esp. 360h (ou 25a)"
            },
            {
              "code": "Classe G",
              "sub": "2 anos + Mestrado (ou 30a)"
            }
          ],
          "modalidadeUnica": {
            "titulo": "Promoção Funcional Linear (Classes A → G)",
            "regra": "5 anos em A + curso ≥ 40h (Classe B); nas demais, interstício de 2 anos + cursos/titulação (80h, 120h, Curso Superior, Esp. 360h, Mestrado) OU alternativas por cargo em comissão ou tempo na ALPB (10 a 30 anos e 1 dia) + avaliação mínima boa (art. 21).",
            "artigos": "Arts. 11, 21, 22–23 e Anexo III da Lei nº 10.259/2014"
          },
          "comoLer": {
            "linear": "Classe A → Classe G | evolução sequencial nas 7 classes do Nível Fundamental (art. 21)."
          }
        }
      ]
    },
    "sat": {
      "status": "confirmada",
      "type": "matrix",
      "conferidoEm": "01/12/2026",
      "cargosAbrangidos": "Engenheiro, Engenheiro Agrônomo, Químico, Arquiteto, Tecnólogo em Cooperativismo, Zootecnista, Geólogo e Geógrafo (Administração Direta — mesma estrutura).",
      "estruturaResumo": "5 classes (A a E) × 7 níveis de referência (I a VII) = 35 posições.",
      "classes": [
        {
          "code": "E",
          "hint": "Doutorado"
        },
        {
          "code": "D",
          "hint": "Mestrado"
        },
        {
          "code": "C",
          "hint": "Especialização (≥ 360h)"
        },
        {
          "code": "B",
          "hint": "Graduação + Aperfeiçoamento"
        },
        {
          "code": "A",
          "hint": "Graduação (ingresso)"
        }
      ],
      "niveis": [
        "I",
        "II",
        "III",
        "IV",
        "V",
        "VI",
        "VII"
      ],
      "horizontal": {
        "titulo": "Progressão Funcional Horizontal",
        "eixo": "Mudança de nível de referência (I → VII) na mesma classe",
        "regra": "Interstício de 5 anos de efetivo exercício em cada nível + atestado de efetivo exercício e avaliação de desempenho satisfatória + cursos de capacitação (mínimo 80h-aula não cumulativas).",
        "artigos": "Arts. 13 e 14 da Lei nº 8.428/2007"
      },
      "vertical": {
        "titulo": "Progressão Funcional Vertical",
        "eixo": "Mudança de classe (A → E) mantendo o mesmo nível",
        "regra": "Baseada em titulação profissional, após cumprimento do estágio probatório: 5 anos da Classe A para B (incluído probatório) e 2 anos para classes subsequentes.",
        "artigos": "Arts. 5º, 6º (§ 2º), 11 e 12 da Lei nº 8.428/2007"
      },
      "comoLer": {
        "horizontal": "A-I → A-II | mesma classe, próximo nível de referência.",
        "vertical": "A-I → B-I | próxima classe, mantendo o mesmo nível."
      },
      "fonteTitulo": "Lei Estadual nº 8.428/2007 (arts. 4º, 5º, 6º e 10–14) e Tabela Padrão SEAD/PB 2026 (p. 18)",
      "fonteUrl": "https://sapl.al.pb.leg.br/norma/8817"
    },
    "aci": {
      "status": "confirmada",
      "type": "matrix",
      "conferidoEm": "01/12/2026",
      "cargosAbrangidos": "Auditor de Contas Públicas / Auditor de Controle Interno (quadro efetivo ACI-1800, excluídas funções/gerências em comissão).",
      "estruturaResumo": "7 classes (A a G) × 7 níveis de referência (I a VII) = 49 posições.",
      "notaEscopo": "A Lei nº 8.698/2008 denomina ambas as modalidades como 'Promoção Funcional' (Horizontal e Vertical). A estrutura A–G × I–VII foi preservada pela Lei nº 11.784/2020 e confirmada na Tabela de Subsídio SEAD/PB 2026 (págs. 10–11).",
      "classes": [
        {
          "code": "G",
          "hint": "Classe G (topo)"
        },
        {
          "code": "F",
          "hint": "Classe F"
        },
        {
          "code": "E",
          "hint": "Classe E"
        },
        {
          "code": "D",
          "hint": "Classe D"
        },
        {
          "code": "C",
          "hint": "Classe C"
        },
        {
          "code": "B",
          "hint": "Após estágio probatório"
        },
        {
          "code": "A",
          "hint": "Nível Superior (ingresso)"
        }
      ],
      "niveis": [
        "I",
        "II",
        "III",
        "IV",
        "V",
        "VI",
        "VII"
      ],
      "horizontal": {
        "titulo": "Promoção Funcional Horizontal",
        "eixo": "Mudança de nível de referência (I → VII) na mesma classe",
        "regra": "Interstício de 5 anos de efetivo exercício em cada nível de referência + resultado satisfatório na Avaliação de Desempenho.",
        "artigos": "Arts. 8º e 9º da Lei nº 8.698/2008"
      },
      "vertical": {
        "titulo": "Promoção Funcional Vertical",
        "eixo": "Mudança de classe (A → G) mantendo o mesmo nível",
        "regra": "A→B após aprovação no estágio probatório + avaliação satisfatória nos últimos 12 meses; avanços de +1 a +4 classes conforme nova graduação, especialização (≥ 360h), mestrado ou doutorado (art. 10, II–V).",
        "artigos": "Arts. 5º, 8º e 10 da Lei nº 8.698/2008 (c/c Lei nº 11.784/2020)"
      },
      "comoLer": {
        "horizontal": "A-I → A-II | mesma classe, próximo nível de referência.",
        "vertical": "A-I → B-I (ou salto previsto no art. 10) | mudança de classe mantendo o mesmo nível."
      },
      "fonteTitulo": "Lei nº 8.698/2008 (arts. 5º e 8º–10), Lei nº 11.784/2020 e Tabela SEAD/PB 2026 (págs. 10–11)",
      "fonteUrl": "https://sapl.al.pb.leg.br/norma/9120"
    },
    "cehap": {
      "status": "confirmada",
      "type": "matrix",
      "conferidoEm": "01/12/2026",
      "cargosAbrangidos": "Empregados efetivos do Quadro Permanente CLT da CEHAP (Grupos de Engenharia/Arquitetura, Adm./Finanças, Jurídico, Apoio Técnico e Apoio Administrativo — art. 4º).",
      "estruturaResumo": "3 classes (A a C) × 7 níveis de referência (I a VII) = 21 posições.",
      "notaEscopo": "Todos os cargos do Quadro Permanente CLT compartilham a grade A–C × I–VII (art. 13, parágrafo único), variando a qualificação exigida por escolaridade (Superior: Esp. 360h / Mestrado; Médio: cursos ≥ 120h). Estrutura preservada pelas Leis nº 8.550/2008 e 8.675/2008.",
      "classes": [
        {
          "code": "C",
          "hint": "Classe C (Mestrado / qualificação)"
        },
        {
          "code": "B",
          "hint": "Classe B (Esp. 360h / cursos 120h)"
        },
        {
          "code": "A",
          "hint": "Classe A (ingresso)"
        }
      ],
      "niveis": [
        "I",
        "II",
        "III",
        "IV",
        "V",
        "VI",
        "VII"
      ],
      "horizontal": {
        "titulo": "Progressão Funcional Horizontal",
        "eixo": "Movimentação de uma referência para a seguinte (I → VII) na mesma classe",
        "regra": "Interstício de 5 anos de efetivo exercício em cada nível de referência + resultado satisfatório na Avaliação de Desempenho anual.",
        "artigos": "Arts. 16 e 17 da Lei nº 8.447/2008"
      },
      "vertical": {
        "titulo": "Progressão Funcional Vertical",
        "eixo": "Movimentação de classe (A → C) mantendo o mesmo nível",
        "regra": "Baseada em titulação/qualificação (arts. 19–20): 1ª progressão vertical após 5 anos de efetivo exercício e subsequentes após 2 anos.",
        "artigos": "Arts. 13 (p. único) e 18–20 da Lei nº 8.447/2008"
      },
      "comoLer": {
        "horizontal": "A-I → A-II | mesma classe, próximo nível de referência.",
        "vertical": "A-I → B-I | próxima classe por titulação/capacitação, mantendo o nível."
      },
      "fonteTitulo": "Lei nº 8.447/2008 (arts. 4º, 12–13 e 15–20 — DOE-PB 03/01/2008), c/c Leis nº 8.550/2008 e 8.675/2008",
      "fonteUrl": "https://cehap.pb.gov.br/anexos/RH-ControleInterno/LEI%20N%C2%BA%208.447-2008%20%20-%20PCCR%20CEHAP.pdf"
    },
    "dpe": {
      "status": "confirmada",
      "type": "steps",
      "conferidoEm": "01/12/2026",
      "cargosAbrangidos": "Analista da Defensoria Pública (DP-AN, Nível Superior) e Técnico da Defensoria Pública (DP-TC, Nível Médio) — ambos compartilham a mesma estrutura de 3 classes e 10 padrões (art. 3º, § 1º, e Anexo III da LC nº 205/2024).",
      "estruturaResumo": "Escala sequencial em 3 classes e 10 padrões contínuos: Classe A (1–3), Classe B (4–8) e Classe C (9–10).",
      "notaEscopo": "A carga horária mínima de capacitação exigida para a Promoção é fixada em ato do Defensor Público-Geral (art. 18, § 1º, II, 'c'). Cargos redistribuídos do Executivo (art. 3º, III / Anexo IV da Lei nº 14.259/2026) e do Quadro Extraordinário (art. 131 / Anexo III) possuem tabelas remuneratórias apartadas (enquadramento ou transformação/extinção ao vagar). A LC nº 224/2026 não alterou a grade de progressão.",
      "groups": [
        {
          "label": "Classe A",
          "hint": "Ingresso na carreira · Padrões 1 a 3",
          "items": [
            {
              "code": "A-1",
              "label": "Padrão 1"
            },
            {
              "code": "A-2",
              "label": "Padrão 2"
            },
            {
              "code": "A-3",
              "label": "Padrão 3"
            }
          ]
        },
        {
          "label": "Classe B",
          "hint": "Classe intermediária · Padrões 4 a 8",
          "items": [
            {
              "code": "B-4",
              "label": "Padrão 4"
            },
            {
              "code": "B-5",
              "label": "Padrão 5"
            },
            {
              "code": "B-6",
              "label": "Padrão 6"
            },
            {
              "code": "B-7",
              "label": "Padrão 7"
            },
            {
              "code": "B-8",
              "label": "Padrão 8"
            }
          ]
        },
        {
          "label": "Classe C",
          "hint": "Topo da carreira · Padrões 9 e 10",
          "items": [
            {
              "code": "C-9",
              "label": "Padrão 9"
            },
            {
              "code": "C-10",
              "label": "Padrão 10"
            }
          ]
        }
      ],
      "stepRuleSameGroup": {
        "titulo": "Progressão Funcional (na mesma classe)",
        "regra": "Passagem de um padrão para o imediatamente superior dentro da mesma classe (A-1→A-3, B-4→B-8, C-9→C-10): interstício mínimo de 12 meses e máximo de 24 meses + média superior a 70% nas avaliações de desempenho individual.",
        "artigos": "Art. 18, § 1º, I, da Lei Complementar nº 205/2024"
      },
      "stepRuleNextGroup": {
        "titulo": "Promoção (mudança de classe)",
        "regra": "Passagem do último padrão de uma classe para o padrão inicial da classe seguinte (A-3 → B-4 e B-8 → C-9): interstício de 12 a 24 meses + média superior a 80% nas avaliações de desempenho + participação em eventos de capacitação definidos em ato do DPG.",
        "artigos": "Art. 18, § 1º, II, e §§ 2º–4º da Lei Complementar nº 205/2024"
      },
      "comoLer": {
        "steps": "A-1 → A-3 (Progressão) → B-4 (Promoção) → B-8 → C-9 (Promoção) → C-10 | clique em qualquer padrão para ver o próximo passo."
      },
      "fonteTitulo": "LC nº 205/2024 (arts. 3º, 18–21 e Anexo III), Lei nº 14.259/2026 (Anexo I) e LC nº 224/2026",
      "fonteUrl": "https://sapl.al.pb.leg.br/norma/17177",
      "fontesAdicionais": [
        {
          "titulo": "Lei nº 14.259/2026 (tabela nominal 2026 dos padrões 1–10)",
          "url": "https://sapl.al.pb.leg.br/norma/18530"
        }
      ]
    },
    "detran": {
      "status": "confirmada",
      "type": "subgroups",
      "conferidoEm": "01/12/2026",
      "selectorLabel": "Selecione seu grupo ocupacional no DETRAN-PB",
      "estruturaResumo": "3 subgrupos de escolaridade, todos em matriz 4×7 (Classes A–D × Níveis I–VII = 28 posições).",
      "notaEscopo": "Ressalva STF (ADI 7.218/PB): o cargo de Advogado (SJT-501) do DETRAN-PB foi atingido pela declaração de inconstitucionalidade de carreiras jurídicas paralelas à PGE-PB. Além disso, o interstício vertical após a Classe B no DETRAN-PB é de 3 anos (art. 12, § 1º), distinto dos planos que adotam 2 anos.",
      "fonteTitulo": "Lei Estadual nº 8.660/2008 (arts. 4º–5º e 11–18 — PCCR DETRAN-PB)",
      "fonteUrl": "https://sapl.al.pb.leg.br/norma/9072",
      "subgroups": [
        {
          "id": "detran-superior",
          "shortLabel": "Nível Superior (AET, ATT, SJT · 4×7)",
          "label": "Nível Superior · Grupos AET-100, ATT-200 e SJT-500 (4×7)",
          "type": "matrix",
          "cargosAbrangidos": "Grupos Ocupacionais AET-100 (Atividades Especializadas de Trânsito), ATT-200 (Atividades Técnico-Administrativas de Nível Superior) e SJT-500 (Serviços Jurídicos — ressalvada a ADI 7.218/PB quanto ao cargo de Advogado SJT-501).",
          "estruturaResumo": "4 classes (A a D) × 7 níveis de referência (I a VII) = 28 posições.",
          "classes": [
            {
              "code": "D",
              "hint": "Mestrado ou 2 Especializações ≥ 360h"
            },
            {
              "code": "C",
              "hint": "Especialização ≥ 360h"
            },
            {
              "code": "B",
              "hint": "Aperfeiçoamento ≥ 280h"
            },
            {
              "code": "A",
              "hint": "Graduação (ingresso)"
            }
          ],
          "niveis": [
            "I",
            "II",
            "III",
            "IV",
            "V",
            "VI",
            "VII"
          ],
          "horizontal": {
            "titulo": "Progressão Funcional Horizontal",
            "eixo": "Mudança de nível de referência (I → VII) na mesma classe",
            "regra": "Interstício de 5 anos em cada nível + Avaliação de Desempenho + capacitação mínima de 80h + aferição periódica.",
            "artigos": "Art. 18 da Lei nº 8.660/2008"
          },
          "vertical": {
            "titulo": "Progressão Funcional Vertical",
            "eixo": "Mudança de classe (A → D) mantendo o mesmo nível",
            "regra": "Interstício de 5 anos da Classe A para B (incluído estágio probatório) e de 3 anos para B→C e C→D (art. 12, § 1º), mantendo o mesmo nível.",
            "artigos": "Arts. 5º e 11–14 da Lei nº 8.660/2008"
          },
          "comoLer": {
            "horizontal": "A-I → A-II | mesma classe, próximo nível após 5 anos.",
            "vertical": "A-I → B-I (5 anos) → C-I (3 anos) → D-I (3 anos) | mantendo o mesmo nível."
          }
        },
        {
          "id": "detran-medio",
          "shortLabel": "Médio/Técnico (AST-300 · 4×7)",
          "label": "Nível Médio e Técnico · Grupo AST-300 (4×7)",
          "type": "matrix",
          "cargosAbrangidos": "Agente de Trânsito, Vistoriador, Assistente de Trânsito e demais cargos de Nível Médio/Técnico do Grupo AST-300.",
          "estruturaResumo": "4 classes (A a D) × 7 níveis de referência (I a VII) = 28 posições.",
          "classes": [
            {
              "code": "D",
              "hint": "Graduação ou 2 cursos ≥ 160h"
            },
            {
              "code": "C",
              "hint": "Capacitação ≥ 160h"
            },
            {
              "code": "B",
              "hint": "Capacitação ≥ 80h"
            },
            {
              "code": "A",
              "hint": "Ensino Médio / Técnico (ingresso)"
            }
          ],
          "niveis": [
            "I",
            "II",
            "III",
            "IV",
            "V",
            "VI",
            "VII"
          ],
          "horizontal": {
            "titulo": "Progressão Funcional Horizontal",
            "eixo": "Mudança de nível de referência (I → VII) na mesma classe",
            "regra": "Interstício de 5 anos em cada nível + Avaliação de Desempenho + 80h de capacitação + aferição periódica.",
            "artigos": "Art. 18 da Lei nº 8.660/2008"
          },
          "vertical": {
            "titulo": "Progressão Funcional Vertical",
            "eixo": "Mudança de classe (A → D) mantendo o mesmo nível",
            "regra": "5 anos de A para B e 3 anos para B→C e C→D (art. 12, § 1º), mantendo o mesmo nível.",
            "artigos": "Arts. 5º e 11–14 da Lei nº 8.660/2008"
          },
          "comoLer": {
            "horizontal": "A-I → A-II | mesma classe, próximo nível após 5 anos.",
            "vertical": "A-I → B-I (5 anos) → C-I (3 anos) → D-I (3 anos) | mantendo o mesmo nível."
          }
        },
        {
          "id": "detran-fundamental",
          "shortLabel": "Fundamental (AXT-400 · 4×7)",
          "label": "Nível Fundamental · Grupo AXT-400 (4×7)",
          "type": "matrix",
          "cargosAbrangidos": "Cargos de Apoio Operacional / Nível Fundamental do Grupo AXT-400.",
          "estruturaResumo": "4 classes (A a D) × 7 níveis de referência (I a VII) = 28 posições.",
          "classes": [
            {
              "code": "D",
              "hint": "2 cursos ≥ 80h"
            },
            {
              "code": "C",
              "hint": "Capacitação ≥ 80h"
            },
            {
              "code": "B",
              "hint": "Capacitação ≥ 40h"
            },
            {
              "code": "A",
              "hint": "Ensino Fundamental (ingresso)"
            }
          ],
          "niveis": [
            "I",
            "II",
            "III",
            "IV",
            "V",
            "VI",
            "VII"
          ],
          "horizontal": {
            "titulo": "Progressão Funcional Horizontal",
            "eixo": "Mudança de nível de referência (I → VII) na mesma classe",
            "regra": "Interstício de 5 anos em cada nível + Avaliação de Desempenho + 80h de capacitação + aferição periódica.",
            "artigos": "Art. 18 da Lei nº 8.660/2008"
          },
          "vertical": {
            "titulo": "Progressão Funcional Vertical",
            "eixo": "Mudança de classe (A → D) mantendo o mesmo nível",
            "regra": "5 anos de A para B e 3 anos para B→C e C→D (art. 12, § 1º), mantendo o mesmo nível.",
            "artigos": "Arts. 5º e 11–14 da Lei nº 8.660/2008"
          },
          "comoLer": {
            "horizontal": "A-I → A-II | mesma classe, próximo nível após 5 anos.",
            "vertical": "A-I → B-I (5 anos) → C-I (3 anos) → D-I (3 anos) | mantendo o mesmo nível."
          }
        }
      ]
    },
    "dps": {
      "status": "confirmada",
      "type": "matrix",
      "conferidoEm": "01/12/2026",
      "cargosAbrangidos": "Áreas de Jornalismo, Publicidade e Propaganda (nível superior) e Serviços Técnicos (nível médio) — todos os 12 cargos compartilham a grade A–C × I–VII (art. 5º).",
      "estruturaResumo": "3 classes (A a C) × 7 níveis de referência (I a VII) = 21 posições.",
      "notaEscopo": "As áreas de Nível Superior e de Serviços Técnicos possuem tabelas de vencimentos separadas na SEAD (pág. 13), mas compartilham a mesma estrutura A–C × I–VII, mantida pela Lei nº 14.377/2026.",
      "classes": [
        {
          "code": "C",
          "hint": "Classe C (topo)"
        },
        {
          "code": "B",
          "hint": "Classe B"
        },
        {
          "code": "A",
          "hint": "Classe A (ingresso)"
        }
      ],
      "niveis": [
        "I",
        "II",
        "III",
        "IV",
        "V",
        "VI",
        "VII"
      ],
      "horizontal": {
        "titulo": "Progressão Funcional Horizontal",
        "eixo": "Mudança de nível de referência (I → VII) na mesma classe",
        "regra": "Interstício de 5 anos em cada nível + avaliação de desempenho satisfatória + cursos de capacitação (mínimo 40h-aula não cumulativas; exigência perde eficácia sem oferta pública).",
        "artigos": "Art. 15 da Lei nº 7.956/2006"
      },
      "vertical": {
        "titulo": "Progressão Funcional Vertical",
        "eixo": "Mudança de classe (A → C) mantendo o mesmo nível",
        "regra": "Baseada em titulação/qualificação profissional e condicionada à existência de vagas (arts. 10–12).",
        "artigos": "Arts. 5º e 10–12 da Lei nº 7.956/2006"
      },
      "comoLer": {
        "horizontal": "A-I → A-II | mesma classe, próximo nível de referência.",
        "vertical": "A-I → B-I | próxima classe (conforme requisitos e vagas), mantendo o nível."
      },
      "fonteTitulo": "Lei nº 7.956/2006 (arts. 4º–5º, 8º e 10–15), Lei nº 14.377/2026 e Tabela SEAD/PB 2026 (p. 13)",
      "fonteUrl": "https://sapl.al.pb.leg.br/norma/8105"
    },
    "fap": {
      "status": "confirmada",
      "type": "subgroups",
      "conferidoEm": "01/12/2026",
      "selectorLabel": "Selecione seu cargo no Grupo FAP-1300",
      "estruturaResumo": "2 cargos com matrizes distintas: Fiscal Estadual Agropecuário (5×7, A–E) e Técnico em Defesa Agropecuária (3×7, A–C).",
      "fonteTitulo": "Lei nº 8.641/2008 (arts. 4º–5º e 11–15), Lei nº 9.080/2010 e Tabela SEAD/PB 2026 (págs. 14–15)",
      "fonteUrl": "https://sapl.al.pb.leg.br/norma/9050",
      "fontesAdicionais": [
        {
          "titulo": "Lei nº 9.080/2010 (alteração do Anexo II)",
          "url": "https://sapl.al.pb.leg.br/norma/9527"
        }
      ],
      "subgroups": [
        {
          "id": "fap-fiscal",
          "shortLabel": "Fiscal Agropecuário (FAP-1301 · 5×7)",
          "label": "Fiscal Estadual Agropecuário (FAP-1301) — Nível Superior (5×7)",
          "type": "matrix",
          "cargosAbrangidos": "Fiscal Estadual Agropecuário (FAP-1301 — Nível Superior).",
          "estruturaResumo": "5 classes (A a E) × 7 níveis de referência (I a VII) = 35 posições.",
          "classes": [
            {
              "code": "E",
              "hint": "Doutorado"
            },
            {
              "code": "D",
              "hint": "Mestrado"
            },
            {
              "code": "C",
              "hint": "Especialização (≥ 360h)"
            },
            {
              "code": "B",
              "hint": "Aperfeiçoamento (≥ 180h)"
            },
            {
              "code": "A",
              "hint": "Graduação (ingresso)"
            }
          ],
          "niveis": [
            "I",
            "II",
            "III",
            "IV",
            "V",
            "VI",
            "VII"
          ],
          "horizontal": {
            "titulo": "Progressão Funcional Horizontal",
            "eixo": "Mudança de nível de referência (I → VII) na mesma classe",
            "regra": "Interstício de 5 anos de efetivo exercício em cada nível + Avaliação de Desempenho satisfatória + capacitação mínima de 80h-aula (exigência perde eficácia se o Estado não ofertar cursos — arts. 14–15; nota: a Seção II contém lapso redacional ao referir 'Vertical' no texto do art. 15, tratando materialmente da Horizontal).",
            "artigos": "Arts. 14 e 15 da Lei nº 8.641/2008"
          },
          "vertical": {
            "titulo": "Progressão Funcional Vertical",
            "eixo": "Mudança de classe (A → E) mantendo o mesmo nível",
            "regra": "Baseada em titulação/capacitação após estágio probatório: 5 anos da Classe A para B (incluído estágio probatório) e 2 anos para classes subsequentes, mantendo o mesmo nível.",
            "artigos": "Arts. 5º, 12 e 13 da Lei nº 8.641/2008"
          },
          "comoLer": {
            "horizontal": "A-I → A-II | mesma classe, próximo nível após 5 anos.",
            "vertical": "A-I → B-I | próxima classe por aperfeiçoamento/pós-graduação, mantendo o nível."
          }
        },
        {
          "id": "fap-tecnico",
          "shortLabel": "Técnico Defesa Agropecuária (FAP-1302 · 3×7)",
          "label": "Técnico em Defesa Agropecuária (FAP-1302) — Nível Médio/Técnico (3×7)",
          "type": "matrix",
          "cargosAbrangidos": "Técnico em Defesa Agropecuária (FAP-1302 — Nível Médio Técnico Agrícola ou Agropecuária).",
          "estruturaResumo": "3 classes (A a C) × 7 níveis de referência (I a VII) = 21 posições.",
          "classes": [
            {
              "code": "C",
              "hint": "Capacitação ≥ 120h ou Graduação afim"
            },
            {
              "code": "B",
              "hint": "Capacitação ≥ 80h"
            },
            {
              "code": "A",
              "hint": "Técnico Agrícola/Agropecuária (ingresso)"
            }
          ],
          "niveis": [
            "I",
            "II",
            "III",
            "IV",
            "V",
            "VI",
            "VII"
          ],
          "horizontal": {
            "titulo": "Progressão Funcional Horizontal",
            "eixo": "Mudança de nível de referência (I → VII) na mesma classe",
            "regra": "Interstício de 5 anos em cada nível + Avaliação de Desempenho satisfatória + capacitação mínima de 80h (perde eficácia se o Estado não ofertar cursos).",
            "artigos": "Arts. 14 e 15 da Lei nº 8.641/2008"
          },
          "vertical": {
            "titulo": "Progressão Funcional Vertical",
            "eixo": "Mudança de classe (A → C) mantendo o mesmo nível",
            "regra": "Após estágio probatório: 5 anos da Classe A para B (incluído probatório) e 2 anos da Classe B para C, mantendo o mesmo nível.",
            "artigos": "Arts. 5º, 12 e 13 da Lei nº 8.641/2008"
          },
          "comoLer": {
            "horizontal": "A-I → A-II | mesma classe, próximo nível após 5 anos.",
            "vertical": "A-I → B-I → C-I | próxima classe por capacitação ou graduação afim, mantendo o nível."
          }
        }
      ]
    },
    "funad": {
      "status": "confirmada",
      "type": "subgroups",
      "conferidoEm": "01/12/2026",
      "selectorLabel": "Selecione seu grupo ocupacional na FUNAD",
      "estruturaResumo": "4 subgrupos: Nível Superior (5×7, A–E) e 3 grupos de Nível Médio/Fundamental (3×7, A–C).",
      "notaEscopo": "Ressalva STF (ADI 7.218/PB): o cargo de Advogado (ATA-102) da FUNAD foi atingido pela declaração de inconstitucionalidade de carreiras jurídicas próprias fora da PGE-PB.",
      "fonteTitulo": "Lei Estadual nº 8.699/2008 (arts. 4º–6º e 11–19 — PCCR FUNAD)",
      "fonteUrl": "https://sapl.al.pb.leg.br/norma/9121",
      "subgroups": [
        {
          "id": "funad-superior",
          "shortLabel": "Nível Superior (5×7)",
          "label": "Nível Superior · Grupos ATA-100, ATE-200 e ATI-301 (5×7)",
          "type": "matrix",
          "cargosAbrangidos": "Cargos de Nível Superior dos grupos ATA-100, ATE-200 e ATI-301 (ressalvada a ADI 7.218/PB para Advogado ATA-102).",
          "estruturaResumo": "5 classes (A a E) × 7 níveis de referência (I a VII) = 35 posições.",
          "classes": [
            {
              "code": "E",
              "hint": "Doutorado"
            },
            {
              "code": "D",
              "hint": "Mestrado"
            },
            {
              "code": "C",
              "hint": "Especialização ≥ 360h"
            },
            {
              "code": "B",
              "hint": "Aperfeiçoamento ≥ 180h"
            },
            {
              "code": "A",
              "hint": "Graduação (ingresso)"
            }
          ],
          "niveis": [
            "I",
            "II",
            "III",
            "IV",
            "V",
            "VI",
            "VII"
          ],
          "horizontal": {
            "titulo": "Progressão Funcional Horizontal",
            "eixo": "Mudança de nível de referência (I → VII) na mesma classe",
            "regra": "Interstício de 5 anos em cada nível + Avaliação de Desempenho + 80h de capacitação + aferição periódica.",
            "artigos": "Arts. 18 e 19 da Lei nº 8.699/2008"
          },
          "vertical": {
            "titulo": "Progressão Funcional Vertical",
            "eixo": "Mudança de classe (A → E) mantendo o mesmo nível",
            "regra": "5 anos de A para B (incluído estágio probatório) e 2 anos para as classes subsequentes, mantendo o mesmo nível.",
            "artigos": "Arts. 6º e 11–15 da Lei nº 8.699/2008"
          },
          "comoLer": {
            "horizontal": "A-I → A-II | mesma classe, próximo nível após 5 anos.",
            "vertical": "A-I → B-I | próxima classe por aperfeiçoamento/pós-graduação, mantendo o nível."
          }
        },
        {
          "id": "funad-medio-prof",
          "shortLabel": "Médio Profissionalizante (3×7)",
          "label": "Nível Médio Profissionalizante · ATI-302/303 e ATMP-400 (3×7)",
          "type": "matrix",
          "cargosAbrangidos": "Cargos de Nível Médio Profissionalizante dos grupos ATI-302, ATI-303 e ATMP-400.",
          "estruturaResumo": "3 classes (A a C) × 7 níveis de referência (I a VII) = 21 posições.",
          "classes": [
            {
              "code": "C",
              "hint": "Graduação"
            },
            {
              "code": "B",
              "hint": "Capacitação ≥ 100h"
            },
            {
              "code": "A",
              "hint": "Ensino Médio Profissionalizante (ingresso)"
            }
          ],
          "niveis": [
            "I",
            "II",
            "III",
            "IV",
            "V",
            "VI",
            "VII"
          ],
          "horizontal": {
            "titulo": "Progressão Funcional Horizontal",
            "eixo": "Mudança de nível de referência (I → VII) na mesma classe",
            "regra": "Interstício de 5 anos em cada nível + Avaliação de Desempenho + 80h de capacitação + aferição.",
            "artigos": "Arts. 18 e 19 da Lei nº 8.699/2008"
          },
          "vertical": {
            "titulo": "Progressão Funcional Vertical",
            "eixo": "Mudança de classe (A → C) mantendo o mesmo nível",
            "regra": "5 anos de A para B e 2 anos de B para C, mantendo o nível.",
            "artigos": "Arts. 6º e 11–15 da Lei nº 8.699/2008"
          },
          "comoLer": {
            "horizontal": "A-I → A-II | mesma classe, próximo nível após 5 anos.",
            "vertical": "A-I → B-I → C-I | próxima classe por capacitação ou graduação, mantendo o nível."
          }
        },
        {
          "id": "funad-medio-reg",
          "shortLabel": "Médio Regular (ATM-500 · 3×7)",
          "label": "Nível Médio Regular · Grupo ATM-500 (3×7)",
          "type": "matrix",
          "cargosAbrangidos": "Cargos de Nível Médio Regular do Grupo ATM-500.",
          "estruturaResumo": "3 classes (A a C) × 7 níveis de referência (I a VII) = 21 posições.",
          "classes": [
            {
              "code": "C",
              "hint": "Capacitação ≥ 160h"
            },
            {
              "code": "B",
              "hint": "Capacitação ≥ 100h"
            },
            {
              "code": "A",
              "hint": "Ensino Médio Regular (ingresso)"
            }
          ],
          "niveis": [
            "I",
            "II",
            "III",
            "IV",
            "V",
            "VI",
            "VII"
          ],
          "horizontal": {
            "titulo": "Progressão Funcional Horizontal",
            "eixo": "Mudança de nível de referência (I → VII) na mesma classe",
            "regra": "Interstício de 5 anos em cada nível + Avaliação de Desempenho + 80h de capacitação + aferição.",
            "artigos": "Arts. 18 e 19 da Lei nº 8.699/2008"
          },
          "vertical": {
            "titulo": "Progressão Funcional Vertical",
            "eixo": "Mudança de classe (A → C) mantendo o mesmo nível",
            "regra": "5 anos de A para B e 2 anos de B para C, mantendo o nível.",
            "artigos": "Arts. 6º e 11–15 da Lei nº 8.699/2008"
          },
          "comoLer": {
            "horizontal": "A-I → A-II | mesma classe, próximo nível após 5 anos.",
            "vertical": "A-I → B-I → C-I | próxima classe por cursos (100h / 160h), mantendo o nível."
          }
        },
        {
          "id": "funad-fundamental",
          "shortLabel": "Fundamental (ATSA-600 · 3×7)",
          "label": "Nível Fundamental · Grupo ATSA-600 (3×7)",
          "type": "matrix",
          "cargosAbrangidos": "Cargos de Apoio / Nível Fundamental do Grupo ATSA-600.",
          "estruturaResumo": "3 classes (A a C) × 7 níveis de referência (I a VII) = 21 posições.",
          "classes": [
            {
              "code": "C",
              "hint": "Ensino Médio ou capacitação ≥ 120h"
            },
            {
              "code": "B",
              "hint": "Capacitação ≥ 80h"
            },
            {
              "code": "A",
              "hint": "Ensino Fundamental (ingresso)"
            }
          ],
          "niveis": [
            "I",
            "II",
            "III",
            "IV",
            "V",
            "VI",
            "VII"
          ],
          "horizontal": {
            "titulo": "Progressão Funcional Horizontal",
            "eixo": "Mudança de nível de referência (I → VII) na mesma classe",
            "regra": "Interstício de 5 anos em cada nível + Avaliação de Desempenho + 80h de capacitação + aferição.",
            "artigos": "Arts. 18 e 19 da Lei nº 8.699/2008"
          },
          "vertical": {
            "titulo": "Progressão Funcional Vertical",
            "eixo": "Mudança de classe (A → C) mantendo o mesmo nível",
            "regra": "5 anos de A para B e 2 anos de B para C, mantendo o nível.",
            "artigos": "Arts. 6º e 11–15 da Lei nº 8.699/2008"
          },
          "comoLer": {
            "horizontal": "A-I → A-II | mesma classe, próximo nível após 5 anos.",
            "vertical": "A-I → B-I → C-I | próxima classe por cursos ou escolaridade, mantendo o nível."
          }
        }
      ]
    },
    "fundac": {
      "status": "parcial",
      "type": "subgroups",
      "conferidoEm": "01/12/2026",
      "selectorLabel": "Selecione seu grupo de cargos do PCCR da FUNDAC (Lei nº 8.322/2007)",
      "estruturaResumo": "3 subgrupos do PCCR (Lei nº 8.322/2007) em matriz 3×7 (A–C × I–VII); cargo de Agente Socioeducativo (Lei nº 10.987/2017) sem grade de classes/níveis naquela lei.",
      "pendencias": "Status parcial — abrangência por cargo: as matrizes abaixo aplicam-se aos cargos do PCCR instituído pela Lei nº 8.322/2007 (TNS-101, TNM-102 e SEAU-103). O cargo de Agente Socioeducativo (símbolo CAS, 300 vagas), criado posteriormente pela Lei nº 10.987/2017 (arts. 1º e 6º, Anexo II), foi instituído com vencimento-base único + GAER (40%) + adicional noturno (e GASE da Lei nº 14.654/2026), sem previsão legal de classes ou níveis de progressão naquela norma — permanecendo pendente de PCCR específico ou lei de enquadramento.",
      "fonteTitulo": "Lei nº 8.322/2007 (arts. 4º–5º, 9º–16 e Anexo II), Lei nº 10.987/2017 (Agente Socioeducativo) e Lei nº 14.654/2026",
      "fonteUrl": "https://sapl.al.pb.leg.br/norma/8705",
      "fontesAdicionais": [
        {
          "titulo": "Lei nº 10.987/2017 (criação do cargo Agente Socioeducativo — vencimento único)",
          "url": "https://sapl.al.pb.leg.br/norma/12768"
        }
      ],
      "subgroups": [
        {
          "id": "fundac-superior",
          "shortLabel": "Nível Superior (TNS-101 · 3×7)",
          "label": "Técnico de Nível Superior · Grupo TNS-101 (3×7)",
          "type": "matrix",
          "cargosAbrangidos": "Cargos de Nível Superior do Grupo TNS-101 previstos na Lei nº 8.322/2007.",
          "estruturaResumo": "3 classes (A a C) × 7 níveis de referência (I a VII) = 21 posições.",
          "classes": [
            {
              "code": "C",
              "hint": "Mestrado"
            },
            {
              "code": "B",
              "hint": "Especialização ≥ 360h"
            },
            {
              "code": "A",
              "hint": "Graduação (ingresso)"
            }
          ],
          "niveis": [
            "I",
            "II",
            "III",
            "IV",
            "V",
            "VI",
            "VII"
          ],
          "horizontal": {
            "titulo": "Progressão Funcional Horizontal",
            "eixo": "Mudança de nível de referência (I → VII) na mesma classe",
            "regra": "Interstício de 5 anos em cada nível + Avaliação de Desempenho + capacitação mínima de 40h.",
            "artigos": "Art. 16 da Lei nº 8.322/2007"
          },
          "vertical": {
            "titulo": "Progressão Funcional Vertical",
            "eixo": "Mudança de classe (A → C) mantendo o mesmo nível",
            "regra": "5 anos de A para B (incluído estágio probatório) e 2 anos de B para C, mantendo o mesmo nível.",
            "artigos": "Arts. 5º e 9º–14 da Lei nº 8.322/2007"
          },
          "comoLer": {
            "horizontal": "A-I → A-II | mesma classe, próximo nível após 5 anos.",
            "vertical": "A-I → B-I → C-I | próxima classe por Especialização / Mestrado, mantendo o nível."
          }
        },
        {
          "id": "fundac-medio",
          "shortLabel": "Nível Médio (TNM-102 · 3×7)",
          "label": "Técnico de Nível Médio · Grupo TNM-102 (3×7)",
          "type": "matrix",
          "cargosAbrangidos": "Cargos de Nível Médio/Técnico do Grupo TNM-102 da Lei nº 8.322/2007 (não abrange Agente Socioeducativo da Lei nº 10.987/2017).",
          "estruturaResumo": "3 classes (A a C) × 7 níveis de referência (I a VII) = 21 posições.",
          "classes": [
            {
              "code": "C",
              "hint": "Capacitação ≥ 180h"
            },
            {
              "code": "B",
              "hint": "Capacitação ≥ 100h"
            },
            {
              "code": "A",
              "hint": "Ensino Médio / Técnico (ingresso)"
            }
          ],
          "niveis": [
            "I",
            "II",
            "III",
            "IV",
            "V",
            "VI",
            "VII"
          ],
          "horizontal": {
            "titulo": "Progressão Funcional Horizontal",
            "eixo": "Mudança de nível de referência (I → VII) na mesma classe",
            "regra": "Interstício de 5 anos em cada nível + Avaliação de Desempenho + capacitação mínima de 40h.",
            "artigos": "Art. 16 da Lei nº 8.322/2007"
          },
          "vertical": {
            "titulo": "Progressão Funcional Vertical",
            "eixo": "Mudança de classe (A → C) mantendo o mesmo nível",
            "regra": "5 anos de A para B e 2 anos de B para C, mantendo o nível.",
            "artigos": "Arts. 5º e 9º–14 da Lei nº 8.322/2007"
          },
          "comoLer": {
            "horizontal": "A-I → A-II | mesma classe, próximo nível após 5 anos.",
            "vertical": "A-I → B-I → C-I | próxima classe por capacitação (100h / 180h), mantendo o nível."
          }
        },
        {
          "id": "fundac-auxiliares",
          "shortLabel": "Auxiliares (SEAU-103 · 3×7)",
          "label": "Serviços Auxiliares · Grupo SEAU-103 (3×7)",
          "type": "matrix",
          "cargosAbrangidos": "Cargos Auxiliares / Nível Fundamental do Grupo SEAU-103 previstos na Lei nº 8.322/2007.",
          "estruturaResumo": "3 classes (A a C) × 7 níveis de referência (I a VII) = 21 posições.",
          "classes": [
            {
              "code": "C",
              "hint": "Capacitação ≥ 160h"
            },
            {
              "code": "B",
              "hint": "Capacitação ≥ 100h"
            },
            {
              "code": "A",
              "hint": "Ensino Fundamental (ingresso)"
            }
          ],
          "niveis": [
            "I",
            "II",
            "III",
            "IV",
            "V",
            "VI",
            "VII"
          ],
          "horizontal": {
            "titulo": "Progressão Funcional Horizontal",
            "eixo": "Mudança de nível de referência (I → VII) na mesma classe",
            "regra": "Interstício de 5 anos em cada nível + Avaliação de Desempenho + capacitação mínima de 40h.",
            "artigos": "Art. 16 da Lei nº 8.322/2007"
          },
          "vertical": {
            "titulo": "Progressão Funcional Vertical",
            "eixo": "Mudança de classe (A → C) mantendo o mesmo nível",
            "regra": "5 anos de A para B e 2 anos de B para C, mantendo o nível.",
            "artigos": "Arts. 5º e 9º–14 da Lei nº 8.322/2007"
          },
          "comoLer": {
            "horizontal": "A-I → A-II | mesma classe, próximo nível após 5 anos.",
            "vertical": "A-I → B-I → C-I | próxima classe por capacitação (100h / 160h), mantendo o nível."
          }
        }
      ]
    },
    "pbsaude": {
      "status": "pendente",
      "type": "pending",
      "conferidoEm": "01/12/2026",
      "motivo": "Regime CLT aprovado pelo Conselho de Administração (CONSAD) sem tabela pública de classes, níveis ou regras de progressão funcional.",
      "oQueFalta": "Ato normativo ou Plano de Empregos, Carreiras e Salários (PECS/PCCS) aprovado pelo Conselho de Administração da PB Saúde que estabeleça degraus de progressão horizontal/vertical, interstícios e critérios de avanço.",
      "fontesConsultadas": [
        "Lei Complementar nº 157/2020 (SAPL/13582), art. 15 e § 3º — estabelece regime CLT e atribui ao Conselho de Administração a aprovação do quadro de empregos e da estrutura remuneratória",
        "Resolução Normativa CONSAD nº 02/2024 (assinada em 21/05/2024, alterando art. 6º da Resolução nº 01/2024 — pbsaude.pb.gov.br) — publica salário-base único por emprego concursado, sem colunas de classes ou níveis de progressão",
        "Pesquisa no SAPL/ALPB (nenhuma lei estadual estabelece progressão para a PB Saúde)"
      ],
      "proximoPasso": "Acompanhar eventual publicação de PCCS/Resolução CONSAD pela PB Saúde que institua níveis e critérios de progressão funcional para os empregados concursados CLT.",
      "fonteTitulo": "LC nº 157/2020 (art. 15, § 3º) e Resolução CONSAD nº 02/2024 (PB Saúde)",
      "fonteUrl": "https://sapl.al.pb.leg.br/norma/13582",
      "fontesAdicionais": [
        {
          "titulo": "Resolução CONSAD nº 02/2024 (tabela de salário-base único CLT)",
          "url": "https://www.pbsaude.pb.gov.br/arquivos/resolucao-002-2024.pdf"
        }
      ]
    },
    "imeq": {
      "status": "confirmada",
      "type": "subgroups",
      "conferidoEm": "01/12/2026",
      "selectorLabel": "Selecione seu grupo ocupacional no IMEQ-PB",
      "estruturaResumo": "4 subgrupos: Nível Superior (5×7, A–E) e Técnico, Médio e Básico (3×7, A–C).",
      "notaEscopo": "Ressalva STF (ADI 7.218/PB): o cargo de Advogado (GAS-202) do IMEQ-PB foi atingido pela decisão do STF sobre procuradorias autárquicas.",
      "fonteTitulo": "Lei Estadual nº 8.437/2007 (arts. 4º–6º e 11–19 — PCCR IMEQ-PB)",
      "fonteUrl": "https://sapl.al.pb.leg.br/norma/8826",
      "subgroups": [
        {
          "id": "imeq-superior",
          "shortLabel": "Nível Superior (5×7)",
          "label": "Nível Superior · GLMQ-101/102/103 e GAS-200 (5×7)",
          "type": "matrix",
          "cargosAbrangidos": "Cargos de Nível Superior dos grupos GLMQ-101, 102, 103 e GAS-200 (ressalvada a ADI 7.218/PB para Advogado GAS-202).",
          "estruturaResumo": "5 classes (A a E) × 7 níveis de referência (I a VII) = 35 posições.",
          "classes": [
            {
              "code": "E",
              "hint": "Doutorado"
            },
            {
              "code": "D",
              "hint": "Mestrado"
            },
            {
              "code": "C",
              "hint": "Especialização ≥ 360h"
            },
            {
              "code": "B",
              "hint": "Aperfeiçoamento ≥ 220h"
            },
            {
              "code": "A",
              "hint": "Graduação (ingresso)"
            }
          ],
          "niveis": [
            "I",
            "II",
            "III",
            "IV",
            "V",
            "VI",
            "VII"
          ],
          "horizontal": {
            "titulo": "Progressão Funcional Horizontal",
            "eixo": "Mudança de nível de referência (I → VII) na mesma classe",
            "regra": "Interstício de 5 anos em cada nível + Avaliação de Desempenho + capacitação mínima de 40h.",
            "artigos": "Arts. 18 e 19 da Lei nº 8.437/2007"
          },
          "vertical": {
            "titulo": "Progressão Funcional Vertical",
            "eixo": "Mudança de classe (A → E) mantendo o mesmo nível",
            "regra": "5 anos de A para B (incluído probatório) e 2 anos para classes subsequentes, mantendo o mesmo nível.",
            "artigos": "Arts. 6º e 11–15 da Lei nº 8.437/2007"
          },
          "comoLer": {
            "horizontal": "A-I → A-II | mesma classe, próximo nível após 5 anos.",
            "vertical": "A-I → B-I | próxima classe por aperfeiçoamento/pós-graduação, mantendo o nível."
          }
        },
        {
          "id": "imeq-tecnico",
          "shortLabel": "Técnico (GLMQ-104 · 3×7)",
          "label": "Nível Técnico · Grupo GLMQ-104 (3×7)",
          "type": "matrix",
          "cargosAbrangidos": "Cargos de Nível Técnico em Metrologia e Qualidade do Grupo GLMQ-104.",
          "estruturaResumo": "3 classes (A a C) × 7 níveis de referência (I a VII) = 21 posições.",
          "classes": [
            {
              "code": "C",
              "hint": "Capacitação ≥ 200h"
            },
            {
              "code": "B",
              "hint": "Capacitação ≥ 120h"
            },
            {
              "code": "A",
              "hint": "Nível Técnico (ingresso)"
            }
          ],
          "niveis": [
            "I",
            "II",
            "III",
            "IV",
            "V",
            "VI",
            "VII"
          ],
          "horizontal": {
            "titulo": "Progressão Funcional Horizontal",
            "eixo": "Mudança de nível de referência (I → VII) na mesma classe",
            "regra": "Interstício de 5 anos em cada nível + Avaliação de Desempenho + 40h de capacitação.",
            "artigos": "Arts. 18 e 19 da Lei nº 8.437/2007"
          },
          "vertical": {
            "titulo": "Progressão Funcional Vertical",
            "eixo": "Mudança de classe (A → C) mantendo o mesmo nível",
            "regra": "5 anos de A para B e 2 anos de B para C, mantendo o nível.",
            "artigos": "Arts. 6º e 11–15 da Lei nº 8.437/2007"
          },
          "comoLer": {
            "horizontal": "A-I → A-II | mesma classe, próximo nível após 5 anos.",
            "vertical": "A-I → B-I → C-I | próxima classe por cursos (120h / 200h), mantendo o nível."
          }
        },
        {
          "id": "imeq-medio",
          "shortLabel": "Médio (GAI-301 · 3×7)",
          "label": "Nível Médio · Grupo GAI-301 (3×7)",
          "type": "matrix",
          "cargosAbrangidos": "Cargos de Apoio Intermediário / Nível Médio do Grupo GAI-301.",
          "estruturaResumo": "3 classes (A a C) × 7 níveis de referência (I a VII) = 21 posições.",
          "classes": [
            {
              "code": "C",
              "hint": "Capacitação ≥ 160h"
            },
            {
              "code": "B",
              "hint": "Capacitação ≥ 100h"
            },
            {
              "code": "A",
              "hint": "Ensino Médio (ingresso)"
            }
          ],
          "niveis": [
            "I",
            "II",
            "III",
            "IV",
            "V",
            "VI",
            "VII"
          ],
          "horizontal": {
            "titulo": "Progressão Funcional Horizontal",
            "eixo": "Mudança de nível de referência (I → VII) na mesma classe",
            "regra": "Interstício de 5 anos em cada nível + Avaliação de Desempenho + 40h de capacitação.",
            "artigos": "Arts. 18 e 19 da Lei nº 8.437/2007"
          },
          "vertical": {
            "titulo": "Progressão Funcional Vertical",
            "eixo": "Mudança de classe (A → C) mantendo o mesmo nível",
            "regra": "5 anos de A para B e 2 anos de B para C, mantendo o nível.",
            "artigos": "Arts. 6º e 11–15 da Lei nº 8.437/2007"
          },
          "comoLer": {
            "horizontal": "A-I → A-II | mesma classe, próximo nível após 5 anos.",
            "vertical": "A-I → B-I → C-I | próxima classe por cursos (100h / 160h), mantendo o nível."
          }
        },
        {
          "id": "imeq-basico",
          "shortLabel": "Básico (GSO-401/402 · 3×7)",
          "label": "Nível Básico · Grupos GSO-401 e GSO-402 (3×7)",
          "type": "matrix",
          "cargosAbrangidos": "Cargos de Serviços Operacionais / Nível Básico dos grupos GSO-401 e GSO-402.",
          "estruturaResumo": "3 classes (A a C) × 7 níveis de referência (I a VII) = 21 posições.",
          "classes": [
            {
              "code": "C",
              "hint": "Ensino Médio ou capacitação ≥ 120h"
            },
            {
              "code": "B",
              "hint": "Capacitação ≥ 80h"
            },
            {
              "code": "A",
              "hint": "Ensino Fundamental (ingresso)"
            }
          ],
          "niveis": [
            "I",
            "II",
            "III",
            "IV",
            "V",
            "VI",
            "VII"
          ],
          "horizontal": {
            "titulo": "Progressão Funcional Horizontal",
            "eixo": "Mudança de nível de referência (I → VII) na mesma classe",
            "regra": "Interstício de 5 anos em cada nível + Avaliação de Desempenho + 40h de capacitação.",
            "artigos": "Arts. 18 e 19 da Lei nº 8.437/2007"
          },
          "vertical": {
            "titulo": "Progressão Funcional Vertical",
            "eixo": "Mudança de classe (A → C) mantendo o mesmo nível",
            "regra": "5 anos de A para B e 2 anos de B para C, mantendo o nível.",
            "artigos": "Arts. 6º e 11–15 da Lei nº 8.437/2007"
          },
          "comoLer": {
            "horizontal": "A-I → A-II | mesma classe, próximo nível após 5 anos.",
            "vertical": "A-I → B-I → C-I | próxima classe por cursos ou escolaridade, mantendo o nível."
          }
        }
      ]
    },
    "interpa": {
      "status": "confirmada",
      "type": "subgroups",
      "conferidoEm": "01/12/2026",
      "selectorLabel": "Selecione seu grupo de cargos no Quadro Especial INTERPA",
      "estruturaResumo": "3 grupos de cargos (Analistas, Técnicos e Auxiliar de Gestão), todos em matriz 5×7 (A–E × I–VII) com requisitos de classe distintos (art. 7º).",
      "notaEscopo": "A autarquia INTERPA foi extinta pela Lei nº 11.316/2019 (art. 10, parágrafo único), sendo os servidores estatutários absorvidos/redistribuídos ao Poder Executivo (SEAD), preservada a tabela de vencimentos no Padrão Remuneratório SEAD/PB 2026 (p. 16). Engenheiros e Veterinários regidos pela Lei Federal nº 4.950-A/1966 integram Quadro Suplementar (art. 21 da Lei nº 8.591/2008).",
      "fonteTitulo": "Lei nº 8.591/2008 (arts. 7º, 12, 15 e 21), Lei nº 11.316/2019 (extinção) e Tabela SEAD/PB 2026 (p. 16)",
      "fonteUrl": "https://sapl.al.pb.leg.br/norma/9006",
      "fontesAdicionais": [
        {
          "titulo": "Lei nº 11.316/2019 (extinção da autarquia e absorção de pessoal)",
          "url": "https://sapl.al.pb.leg.br/norma/13157"
        }
      ],
      "subgroups": [
        {
          "id": "interpa-analistas",
          "shortLabel": "Analistas (Nível Superior · 5×7)",
          "label": "Analistas de Gestão e Desenvolvimento Fundiário (Nível Superior · 5×7)",
          "type": "matrix",
          "cargosAbrangidos": "Cargos de Nível Superior / Analistas do Quadro Especial originário do INTERPA (art. 7º, I).",
          "estruturaResumo": "5 classes (A a E) × 7 níveis de referência (I a VII) = 35 posições.",
          "classes": [
            {
              "code": "E",
              "hint": "Doutorado"
            },
            {
              "code": "D",
              "hint": "Mestrado"
            },
            {
              "code": "C",
              "hint": "Especialização (≥ 360h)"
            },
            {
              "code": "B",
              "hint": "Aperfeiçoamento (≥ 280h)"
            },
            {
              "code": "A",
              "hint": "Graduação (ingresso)"
            }
          ],
          "niveis": [
            "I",
            "II",
            "III",
            "IV",
            "V",
            "VI",
            "VII"
          ],
          "horizontal": {
            "titulo": "Progressão Funcional Horizontal",
            "eixo": "Mudança de nível de referência (I → VII) na mesma classe",
            "regra": "Interstício de 5 anos em cada nível + Avaliação de Desempenho satisfatória + capacitação mínima de 80h + aferição periódica de conhecimentos.",
            "artigos": "Art. 15 da Lei nº 8.591/2008"
          },
          "vertical": {
            "titulo": "Progressão Funcional Vertical",
            "eixo": "Mudança de classe (A → E) mantendo o mesmo nível",
            "regra": "Após estágio probatório: 5 anos para a 1ª progressão (A→B) e 2 anos para classes subsequentes, mantendo o mesmo nível.",
            "artigos": "Arts. 7º (I) e 12 da Lei nº 8.591/2008"
          },
          "comoLer": {
            "horizontal": "A-I → A-II | mesma classe, próximo nível após 5 anos.",
            "vertical": "A-I → B-I | próxima classe por aperfeiçoamento/pós-graduação, mantendo o nível."
          }
        },
        {
          "id": "interpa-tecnicos",
          "shortLabel": "Técnicos (Nível Médio · 5×7)",
          "label": "Técnicos de Gestão Fundiária / Nível Médio (5×7)",
          "type": "matrix",
          "cargosAbrangidos": "Cargos de Nível Médio / Técnicos do Quadro Especial originário do INTERPA (art. 7º, II).",
          "estruturaResumo": "5 classes (A a E) × 7 níveis de referência (I a VII) = 35 posições.",
          "classes": [
            {
              "code": "E",
              "hint": "Graduação"
            },
            {
              "code": "D",
              "hint": "Capacitação ≥ 120h"
            },
            {
              "code": "C",
              "hint": "Capacitação ≥ 100h"
            },
            {
              "code": "B",
              "hint": "Capacitação ≥ 80h"
            },
            {
              "code": "A",
              "hint": "Ensino Médio (ingresso)"
            }
          ],
          "niveis": [
            "I",
            "II",
            "III",
            "IV",
            "V",
            "VI",
            "VII"
          ],
          "horizontal": {
            "titulo": "Progressão Funcional Horizontal",
            "eixo": "Mudança de nível de referência (I → VII) na mesma classe",
            "regra": "Interstício de 5 anos em cada nível + Avaliação de Desempenho + 80h de capacitação + aferição periódica.",
            "artigos": "Art. 15 da Lei nº 8.591/2008"
          },
          "vertical": {
            "titulo": "Progressão Funcional Vertical",
            "eixo": "Mudança de classe (A → E) mantendo o mesmo nível",
            "regra": "5 anos para a 1ª progressão (A→B) e 2 anos para as demais, mantendo o nível.",
            "artigos": "Arts. 7º (II) e 12 da Lei nº 8.591/2008"
          },
          "comoLer": {
            "horizontal": "A-I → A-II | mesma classe, próximo nível após 5 anos.",
            "vertical": "A-I → B-I | próxima classe por capacitação/graduação, mantendo o nível."
          }
        },
        {
          "id": "interpa-auxiliar",
          "shortLabel": "Auxiliar de Gestão (Fundamental · 5×7)",
          "label": "Auxiliar de Gestão / Nível Fundamental (5×7)",
          "type": "matrix",
          "cargosAbrangidos": "Cargos de Auxiliar de Gestão / Nível Fundamental do Quadro Especial originário do INTERPA (art. 7º, III).",
          "estruturaResumo": "5 classes (A a E) × 7 níveis de referência (I a VII) = 35 posições.",
          "classes": [
            {
              "code": "E",
              "hint": "Graduação"
            },
            {
              "code": "D",
              "hint": "Ensino Médio"
            },
            {
              "code": "C",
              "hint": "Capacitação ≥ 80h"
            },
            {
              "code": "B",
              "hint": "Capacitação ≥ 60h"
            },
            {
              "code": "A",
              "hint": "Ensino Fundamental (ingresso)"
            }
          ],
          "niveis": [
            "I",
            "II",
            "III",
            "IV",
            "V",
            "VI",
            "VII"
          ],
          "horizontal": {
            "titulo": "Progressão Funcional Horizontal",
            "eixo": "Mudança de nível de referência (I → VII) na mesma classe",
            "regra": "Interstício de 5 anos em cada nível + Avaliação de Desempenho + 80h de capacitação + aferição periódica.",
            "artigos": "Art. 15 da Lei nº 8.591/2008"
          },
          "vertical": {
            "titulo": "Progressão Funcional Vertical",
            "eixo": "Mudança de classe (A → E) mantendo o mesmo nível",
            "regra": "5 anos para a 1ª progressão (A→B) e 2 anos para as demais, mantendo o nível.",
            "artigos": "Arts. 7º (III) e 12 da Lei nº 8.591/2008"
          },
          "comoLer": {
            "horizontal": "A-I → A-II | mesma classe, próximo nível após 5 anos.",
            "vertical": "A-I → B-I | próxima classe por cursos/escolaridade, mantendo o nível."
          }
        }
      ]
    },
    "jucep": {
      "status": "confirmada",
      "type": "subgroups",
      "conferidoEm": "01/12/2026",
      "selectorLabel": "Selecione seu grupo ocupacional na JUCEP",
      "estruturaResumo": "3 subgrupos (GANS, GATI e GAOP), todos em matriz 3×7 (A–C × I–VII = 21 posições).",
      "notaEscopo": "Ressalva STF (ADI 7.218/PB): o cargo de Advogado (GANS-JUCEP-101) da JUCEP foi atingido pela declaração de inconstitucionalidade de carreiras jurídicas autárquicas.",
      "fonteTitulo": "Lei Estadual nº 8.642/2008 (arts. 4º–5º e 14–21 — PCCR JUCEP)",
      "fonteUrl": "https://sapl.al.pb.leg.br/norma/9051",
      "subgroups": [
        {
          "id": "jucep-superior",
          "shortLabel": "Superior (GANS-100 · 3×7)",
          "label": "Nível Superior · Grupo GANS-JUCEP-100 (3×7)",
          "type": "matrix",
          "cargosAbrangidos": "Cargos de Nível Superior do Grupo GANS-JUCEP-100 (ressalvada a ADI 7.218/PB para Advogado GANS-JUCEP-101).",
          "estruturaResumo": "3 classes (A a C) × 7 níveis de referência (I a VII) = 21 posições.",
          "classes": [
            {
              "code": "C",
              "hint": "Mestrado"
            },
            {
              "code": "B",
              "hint": "Especialização ≥ 360h"
            },
            {
              "code": "A",
              "hint": "Graduação (ingresso)"
            }
          ],
          "niveis": [
            "I",
            "II",
            "III",
            "IV",
            "V",
            "VI",
            "VII"
          ],
          "horizontal": {
            "titulo": "Progressão Funcional Horizontal",
            "eixo": "Mudança de nível de referência (I → VII) na mesma classe",
            "regra": "Interstício de 5 anos em cada nível + Avaliação de Desempenho + capacitação mínima de 40h.",
            "artigos": "Arts. 20 e 21 da Lei nº 8.642/2008"
          },
          "vertical": {
            "titulo": "Progressão Funcional Vertical",
            "eixo": "Mudança de classe (A → C) mantendo o mesmo nível",
            "regra": "5 anos de A para B (incluído probatório) e 2 anos de B para C, mantendo o mesmo nível.",
            "artigos": "Arts. 5º e 14–19 da Lei nº 8.642/2008"
          },
          "comoLer": {
            "horizontal": "A-I → A-II | mesma classe, próximo nível após 5 anos.",
            "vertical": "A-I → B-I → C-I | próxima classe por Especialização / Mestrado, mantendo o nível."
          }
        },
        {
          "id": "jucep-intermediario",
          "shortLabel": "Intermediário (GATI-200 · 3×7)",
          "label": "Nível Intermediário/Médio · Grupo GATI-JUCEP-200 (3×7)",
          "type": "matrix",
          "cargosAbrangidos": "Cargos de Nível Médio/Técnico do Grupo GATI-JUCEP-200.",
          "estruturaResumo": "3 classes (A a C) × 7 níveis de referência (I a VII) = 21 posições.",
          "classes": [
            {
              "code": "C",
              "hint": "Capacitação ≥ 180h"
            },
            {
              "code": "B",
              "hint": "Capacitação ≥ 100h"
            },
            {
              "code": "A",
              "hint": "Ensino Médio / Técnico (ingresso)"
            }
          ],
          "niveis": [
            "I",
            "II",
            "III",
            "IV",
            "V",
            "VI",
            "VII"
          ],
          "horizontal": {
            "titulo": "Progressão Funcional Horizontal",
            "eixo": "Mudança de nível de referência (I → VII) na mesma classe",
            "regra": "Interstício de 5 anos em cada nível + Avaliação de Desempenho + 40h de capacitação.",
            "artigos": "Arts. 20 e 21 da Lei nº 8.642/2008"
          },
          "vertical": {
            "titulo": "Progressão Funcional Vertical",
            "eixo": "Mudança de classe (A → C) mantendo o mesmo nível",
            "regra": "5 anos de A para B e 2 anos de B para C, mantendo o nível.",
            "artigos": "Arts. 5º e 14–19 da Lei nº 8.642/2008"
          },
          "comoLer": {
            "horizontal": "A-I → A-II | mesma classe, próximo nível após 5 anos.",
            "vertical": "A-I → B-I → C-I | próxima classe por cursos (100h / 180h), mantendo o nível."
          }
        },
        {
          "id": "jucep-operacional",
          "shortLabel": "Operacional (GAOP-300 · 3×7)",
          "label": "Nível Operacional/Fundamental · Grupo GAOP-JUCEP-300 (3×7)",
          "type": "matrix",
          "cargosAbrangidos": "Cargos de Apoio Operacional / Nível Fundamental do Grupo GAOP-JUCEP-300.",
          "estruturaResumo": "3 classes (A a C) × 7 níveis de referência (I a VII) = 21 posições.",
          "classes": [
            {
              "code": "C",
              "hint": "Capacitação ≥ 160h"
            },
            {
              "code": "B",
              "hint": "Capacitação ≥ 100h"
            },
            {
              "code": "A",
              "hint": "Ensino Fundamental (ingresso)"
            }
          ],
          "niveis": [
            "I",
            "II",
            "III",
            "IV",
            "V",
            "VI",
            "VII"
          ],
          "horizontal": {
            "titulo": "Progressão Funcional Horizontal",
            "eixo": "Mudança de nível de referência (I → VII) na mesma classe",
            "regra": "Interstício de 5 anos em cada nível + Avaliação de Desempenho + 40h de capacitação.",
            "artigos": "Arts. 20 e 21 da Lei nº 8.642/2008"
          },
          "vertical": {
            "titulo": "Progressão Funcional Vertical",
            "eixo": "Mudança de classe (A → C) mantendo o mesmo nível",
            "regra": "5 anos de A para B e 2 anos de B para C, mantendo o nível.",
            "artigos": "Arts. 5º e 14–19 da Lei nº 8.642/2008"
          },
          "comoLer": {
            "horizontal": "A-I → A-II | mesma classe, próximo nível após 5 anos.",
            "vertical": "A-I → B-I → C-I | próxima classe por cursos (100h / 160h), mantendo o nível."
          }
        }
      ]
    },
    "mppb": {
      "status": "confirmada",
      "type": "steps",
      "conferidoEm": "01/12/2026",
      "cargosAbrangidos": "Analista Ministerial (Nível Superior), Técnico Ministerial (Nível Médio) e Técnico Ministerial — Diligência e Apoio Administrativo (antigo Auxiliar Ministerial) — todos compartilham a mesma estrutura de 6 classes e 14 padrões (arts. 3º–4º, 17 e Anexo II).",
      "estruturaResumo": "Escala sequencial em 6 classes (A a F) totalizando 14 padrões: A (1), B (1–3), C (1–3), D (1–3), E (1–3) e F (1).",
      "notaEscopo": "A Lei nº 14.658/2026 criou novas vagas de Analista Ministerial (Psicologia e Assistência Social), preservando integralmente a estrutura de classes e padrões da Lei nº 10.432/2015.",
      "groups": [
        {
          "label": "Classe A",
          "hint": "Ingresso · Padrão único",
          "items": [
            {
              "code": "A-1",
              "label": "Padrão 1"
            }
          ]
        },
        {
          "label": "Classe B",
          "hint": "Padrões 1 a 3",
          "items": [
            {
              "code": "B-1",
              "label": "Padrão 1"
            },
            {
              "code": "B-2",
              "label": "Padrão 2"
            },
            {
              "code": "B-3",
              "label": "Padrão 3"
            }
          ]
        },
        {
          "label": "Classe C",
          "hint": "Padrões 1 a 3",
          "items": [
            {
              "code": "C-1",
              "label": "Padrão 1"
            },
            {
              "code": "C-2",
              "label": "Padrão 2"
            },
            {
              "code": "C-3",
              "label": "Padrão 3"
            }
          ]
        },
        {
          "label": "Classe D",
          "hint": "Padrões 1 a 3",
          "items": [
            {
              "code": "D-1",
              "label": "Padrão 1"
            },
            {
              "code": "D-2",
              "label": "Padrão 2"
            },
            {
              "code": "D-3",
              "label": "Padrão 3"
            }
          ]
        },
        {
          "label": "Classe E",
          "hint": "Padrões 1 a 3",
          "items": [
            {
              "code": "E-1",
              "label": "Padrão 1"
            },
            {
              "code": "E-2",
              "label": "Padrão 2"
            },
            {
              "code": "E-3",
              "label": "Padrão 3"
            }
          ]
        },
        {
          "label": "Classe F",
          "hint": "Topo · Padrão único",
          "items": [
            {
              "code": "F-1",
              "label": "Padrão 1"
            }
          ]
        }
      ],
      "stepRuleSameGroup": {
        "titulo": "Progressão Funcional (na mesma classe)",
        "regra": "Movimentação de um padrão para o seguinte dentro da mesma classe (ex.: B-1 → B-2 → B-3): interstício de 2 anos (1ª progressão após estágio probatório — art. 18, § 4º) + 60h de cursos/eventos realizados pelo CEAF (perde eficácia se o CEAF não ofertar cursos ou vagas — art. 19, par. único).",
        "artigos": "Arts. 17, 18 (§§ 1º e 4º) e 19 da Lei nº 10.432/2015"
      },
      "stepRuleNextGroup": {
        "titulo": "Promoção (mudança de classe)",
        "regra": "Movimentação do último padrão de uma classe para o 1º padrão da classe seguinte (A-1→B-1, B-3→C-1, C-3→D-1, D-3→E-1, E-3→F-1): interstício de 3 anos em relação à progressão imediatamente anterior + 60h de capacitação pelo CEAF (perde eficácia sem oferta/vagas).",
        "artigos": "Arts. 17, 18 (§ 2º) e 19 da Lei nº 10.432/2015"
      },
      "comoLer": {
        "steps": "A-1 → B-1 → B-2 → B-3 → C-1 ... → F-1 | 14 posições sequenciais; clique em qualquer padrão para ver se o próximo degrau é Progressão (2 anos) ou Promoção (3 anos)."
      },
      "fonteTitulo": "Lei nº 10.432/2015 (arts. 3º–4º, 16–22 e Anexo II) e Lei nº 14.658/2026",
      "fonteUrl": "https://sapl.al.pb.leg.br/norma/11628"
    },
    "gerais": {
      "status": "nao_aplicavel",
      "type": "not_applicable",
      "conferidoEm": "01/12/2026",
      "motivo": "A Lei Complementar nº 58/2003 é o Estatuto e Regime Jurídico Único geral dos servidores civis da Paraíba — não constitui uma carreira isolada nem fixa tabela própria de classes e níveis.",
      "orientacao": "Para consultar a tabela visual de progressão da sua carreira, selecione no Catálogo o plano específico do seu grupo ocupacional ou órgão (ex.: SSA, MAG, GPC-600, SFT, AST, SAT-1900, ANS-900, PPGG, SEI, FAP, DETRAN, UEPB, DPE, MPPB, TCE ou TJPB).",
      "fonteTitulo": "Lei Complementar nº 58/2003 (Regime Jurídico dos Servidores Públicos Civis da Paraíba)",
      "fonteUrl": "https://sapl.al.pb.leg.br/norma/10035"
    },
    "ospb": {
      "status": "confirmada",
      "type": "matrix",
      "conferidoEm": "01/12/2026",
      "cargosAbrangidos": "Quadro de Atividade Artística (ARS, 25h) e Quadro de Apoio Artístico (AA, 25h ou 40h) — ambos compartilham a mesma matriz A–E × I–VII (arts. 11–12).",
      "estruturaResumo": "5 classes (A a E) × 7 níveis de referência (I a VII) = 35 posições.",
      "notaEscopo": "Os dois quadros (ARS e AA) possuem tabelas de vencimentos distintas (Anexos III e IV) e áreas de formação específicas por cargo (art. 11, I–IV), mas compartilham a mesma matriz A–E × I–VII.",
      "classes": [
        {
          "code": "E",
          "hint": "Doutorado (área do cargo)"
        },
        {
          "code": "D",
          "hint": "Mestrado (área do cargo)"
        },
        {
          "code": "C",
          "hint": "Especialização (área do cargo)"
        },
        {
          "code": "B",
          "hint": "Nível Superior (área do cargo)"
        },
        {
          "code": "A",
          "hint": "Nível Médio"
        }
      ],
      "niveis": [
        "I",
        "II",
        "III",
        "IV",
        "V",
        "VI",
        "VII"
      ],
      "horizontal": {
        "titulo": "Progressão Funcional Horizontal",
        "eixo": "Mudança de nível de referência (I → VII) na mesma classe",
        "regra": "Interstício de 5 anos no nível anterior + aprovação na Avaliação de Desempenho anual + cursos de capacitação validados pela SECULT.",
        "artigos": "Arts. 22–25 da Lei nº 14.407/2026"
      },
      "vertical": {
        "titulo": "Progressão Funcional Vertical",
        "eixo": "Mudança de classe (A → E) mantendo o mesmo nível",
        "regra": "Dispensados quaisquer interstícios de tempo, mediante comprovação de formação ou titulação reconhecida pelo MEC e validada pela SECULT (art. 11).",
        "artigos": "Arts. 11 e 26–28 da Lei nº 14.407/2026"
      },
      "comoLer": {
        "horizontal": "A-I → A-II | mesma classe, próximo nível de referência.",
        "vertical": "A-I → B-I | próxima classe por titulação, mantendo o mesmo nível."
      },
      "fonteTitulo": "Lei Estadual nº 14.407/2026 (arts. 6º, 11–12, 16 e 22–28) e Tabela Padrão SEAD/PB 2026 (págs. 18–19)",
      "fonteUrl": "https://sapl.al.pb.leg.br/norma/18790"
    },
    "ati": {
      "status": "pendente",
      "type": "pending",
      "conferidoEm": "01/12/2026",
      "motivo": "Quadro residual/histórico sem lei de PCCR com matriz de classes e níveis localizada em fonte pública.",
      "oQueFalta": "Ato normativo ou lei estadual vigente que estabeleça eventual estrutura de classes, referências, interstícios e critérios de progressão aplicáveis ao Grupo Outras Atividades Auxiliares (ATI-1300).",
      "fontesConsultadas": [
        "SAPL / Assembleia Legislativa da Paraíba (pesquisa por 'Outras Atividades Auxiliares' e ATI-1300 — nenhum PCCR localizado)",
        "Tabela com o Padrão Remuneratório das Categorias Funcionais — SEAD/PB 2026 (assinada em 09/06/2026 — não publica grade nominal do ATI-1300)",
        "Lei nº 14.381/2026 (reajuste geral linear de 10%, sem republicar estrutura de carreira do ATI)"
      ],
      "proximoPasso": "Solicitar junto à SEAD/PB (GEDIV/DEREH) confirmação formal sobre eventual tabela residual de progressão ou enquadramento em quadro em extinção antes de habilitar visualização gráfica.",
      "fonteTitulo": "Lei nº 14.381/2026 (reajuste linear de 10%) — sem PCCR específico no SAPL",
      "fonteUrl": "https://sapl.al.pb.leg.br/norma/19111"
    },
    "ans": {
      "status": "confirmada",
      "type": "matrix",
      "conferidoEm": "01/12/2026",
      "cargosAbrangidos": "9 cargos efetivos do Grupo ANS-900: Administrador, Advogado (incluindo Assistentes Jurídicos do art. 22), Bibliotecário, Contador, Economista, Estatístico, Sociólogo, Técnico em Comunicação Social e Técnico de Nível Superior — todos compartilham a matriz A–E × I–VII.",
      "estruturaResumo": "5 classes (A a E) × 7 níveis de referência (I a VII) = 35 posições.",
      "classes": [
        {
          "code": "E",
          "hint": "Doutorado"
        },
        {
          "code": "D",
          "hint": "Mestrado"
        },
        {
          "code": "C",
          "hint": "Especialização (≥ 360h)"
        },
        {
          "code": "B",
          "hint": "Aperfeiçoamento (≥ 180h)"
        },
        {
          "code": "A",
          "hint": "Graduação (ingresso)"
        }
      ],
      "niveis": [
        "I",
        "II",
        "III",
        "IV",
        "V",
        "VI",
        "VII"
      ],
      "horizontal": {
        "titulo": "Progressão Funcional Horizontal",
        "eixo": "Mudança de nível de referência (I → VII) na mesma classe",
        "regra": "Interstício de 5 anos em cada nível + Avaliação de Desempenho satisfatória + capacitação mínima de 80h-aula + aferição periódica de conhecimentos.",
        "artigos": "Art. 14 da Lei nº 8.634/2008"
      },
      "vertical": {
        "titulo": "Progressão Funcional Vertical",
        "eixo": "Mudança de classe (A → E) mantendo o mesmo nível",
        "regra": "Baseada em titulação após estágio probatório: 5 anos da Classe A para B (incluído probatório) e 2 anos para classes subsequentes, mantendo o mesmo nível.",
        "artigos": "Arts. 6º, 12 e 13 da Lei nº 8.634/2008"
      },
      "comoLer": {
        "horizontal": "A-I → A-II | mesma classe, próximo nível após 5 anos.",
        "vertical": "A-I → B-I | próxima classe por aperfeiçoamento/pós-graduação, mantendo o nível."
      },
      "fonteTitulo": "Lei nº 8.634/2008 (arts. 4º–6º, 12–14 e 22), Lei nº 14.380/2026 e Tabela SEAD/PB 2026 (p. 17)",
      "fonteUrl": "https://sapl.al.pb.leg.br/norma/9056",
      "fontesAdicionais": [
        {
          "titulo": "Lei nº 14.380/2026 (atualização remuneratória do ANS-900)",
          "url": "https://sapl.al.pb.leg.br/norma/18739"
        }
      ]
    },
    "gpc": {
      "status": "confirmada",
      "type": "matrix",
      "verticalRule": "gpc-from-3-to-1",
      "cellJoin": " · ",
      "conferidoEm": "01/12/2026",
      "cargosAbrangidos": "Todos os 11 cargos efetivos da Polícia Civil compartilham a mesma matriz (art. 5º): Delegado de Polícia; Peritos Oficiais (Criminal, Médico-Legal, Odonto-Legal e Químico-Legal); Investigador, Escrivão e Agente Operacional; Técnico em Perícia, Papiloscopista e Necrotomista (além de Agente de Telecomunicações equiparado no art. 38, parágrafo único).",
      "estruturaResumo": "5 classes (4ª Classe a Classe Especial) × 5 níveis (I a V) = 25 posições (tabelas de subsídio distintas por cargo, mesma estrutura funcional).",
      "notaEscopo": "Atenção à regra legal de Promoção (vertical) da Polícia Civil: na promoção por merecimento (art. 20), o servidor habilita-se a partir do Nível III da classe atual e ascende ao Nível I da classe imediatamente superior (ex.: 4ª Classe · III → 3ª Classe · I). Clique em qualquer célula da tabela para simular exatamente essa regra.",
      "classes": [
        {
          "code": "Especial",
          "hint": "Classe Especial (topo)"
        },
        {
          "code": "1ª Classe",
          "hint": "1ª Classe"
        },
        {
          "code": "2ª Classe",
          "hint": "2ª Classe"
        },
        {
          "code": "3ª Classe",
          "hint": "3ª Classe"
        },
        {
          "code": "4ª Classe",
          "hint": "Classe inicial (ingresso)"
        }
      ],
      "niveis": [
        "I",
        "II",
        "III",
        "IV",
        "V"
      ],
      "horizontal": {
        "titulo": "Progressão (Horizontal — anual)",
        "eixo": "Passagem para o nível seguinte (I → V) na mesma classe",
        "regra": "Ocorre anualmente (365 dias de efetivo exercício no nível, após estágio probatório), sem dependência de vagas (art. 13, § 3º), exigindo aproveitamento ≥ 50% em capacitação na ACADEPOL, média ≥ 30 na Avaliação de Desempenho Funcional anual e ausência de punição disciplinar.",
        "artigos": "Arts. 12 e 13 da Lei nº 12.455/2022"
      },
      "vertical": {
        "titulo": "Promoção (Vertical — entre classes)",
        "eixo": "Acesso à classe superior (4ª → Especial), ingressando no Nível I",
        "regra": "Processada em abril e agosto sem dependência de vagas: por Merecimento (art. 20), pode ser pleiteada a partir do Nível III, ascendendo ao Nível I da classe seguinte; por Antiguidade (art. 30), após 7 anos na 4ª Classe e 5 anos nas demais classes (atendidos os requisitos do art. 17). Prevê ainda Promoção Extraordinária (arts. 31–35).",
        "artigos": "Arts. 5º, 12, 17–20 e 30–35 da Lei nº 12.455/2022"
      },
      "comoLer": {
        "horizontal": "4ª Classe · I → 4ª Classe · II | avanço anual (365 dias) na mesma classe.",
        "vertical": "4ª Classe · III (ou IV/V) → 3ª Classe · I | promoção para o Nível I da classe superior (art. 20)."
      },
      "fonteTitulo": "Lei nº 12.455/2022 (arts. 5º, 12–13, 17–20 e 30–38), LC nº 85/2008 e Tabela SEAD/PB 2026 (págs. 6–9)",
      "fonteUrl": "https://sapl.al.pb.leg.br/norma/15824",
      "fontesAdicionais": [
        {
          "titulo": "Lei Complementar nº 85/2008 (Lei Orgânica da Polícia Civil)",
          "url": "https://sapl.al.pb.leg.br/norma/9541"
        }
      ]
    },
    "militares": {
      "status": "parcial",
      "type": "subgroups",
      "conferidoEm": "01/12/2026",
      "selectorLabel": "Selecione o círculo hierárquico (PMPB / CBMPB)",
      "estruturaResumo": "Regime militar estatutário próprio (sem PCCR civil): 2 escalas hierárquicas lineares — Praças (6 graduações) e Oficiais (7 postos/graus).",
      "pendencias": "Status parcial — regulamentação complementar pendente: as escalas hierárquicas oficiais (Tabela SEAD/PB 2026, p. 5) e os critérios legais principais de promoção de Praças por tempo na graduação (Leis nº 12.227/2022 e 14.189/2025) e de Oficiais (Lei nº 3.908/1977) foram conferidos na íntegra. Permanecem pendentes de consolidação em texto oficial pesquisável no SAPL os interstícios regulamentares ordinários por posto previstos no regulamento da Lei nº 3.908/1977 (art. 14, par. único) e no Decreto nº 8.463/1980 (Praças), bem como eventuais especificidades do Quadro de Oficiais de Administração/Especialistas.",
      "fonteTitulo": "Lei nº 12.227/2022, Lei nº 14.189/2025, Lei nº 3.908/1977 e Tabela SEAD/PB 2026 (p. 5)",
      "fonteUrl": "https://sapl.al.pb.leg.br/norma/14988",
      "fontesAdicionais": [
        {
          "titulo": "Lei nº 14.189/2025 (adequação de interstícios de Praças)",
          "url": "https://sapl.al.pb.leg.br/norma/18445"
        },
        {
          "titulo": "Lei nº 3.908/1977 (Lei de Promoções de Oficiais da PMPB)",
          "url": "https://sapl.al.pb.leg.br/norma/8219"
        }
      ],
      "subgroups": [
        {
          "id": "mil-pracas",
          "shortLabel": "Praças (Soldado → Subtenente)",
          "label": "Praças Militares Estaduais · PMPB e CBMPB (6 graduações)",
          "type": "linear",
          "cargosAbrangidos": "Praças de carreira na ativa da Polícia Militar (PMPB) e do Corpo de Bombeiros Militar (CBMPB).",
          "estruturaResumo": "6 graduações hierárquicas lineares: Soldado → Cabo → 3º Sargento → 2º Sargento → 1º Sargento → Subtenente.",
          "steps": [
            {
              "code": "Soldado",
              "sub": "Graduação inicial"
            },
            {
              "code": "Cabo",
              "sub": "7 anos como Sd + CHC"
            },
            {
              "code": "3º Sargento",
              "sub": "7 anos como Cb + CHS"
            },
            {
              "code": "2º Sargento",
              "sub": "7 anos como 3º Sgt + CHS"
            },
            {
              "code": "1º Sargento",
              "sub": "7 anos como 2º Sgt + CHS"
            },
            {
              "code": "Subtenente",
              "sub": "Topo das Praças (ou reserva, Lei 14.189/2025)"
            }
          ],
          "modalidadeUnica": {
            "titulo": "Promoção por Tempo na Graduação e Regras Ordinárias",
            "regra": "Pela Lei nº 12.227/2022 (arts. 1º–5º), é assegurada promoção por tempo na graduação após 7 anos em cada degrau (Soldado→Cabo→3º Sgt→2º Sgt→1º Sgt) + conclusão do CHC/CHS + comportamento bom e aptidão física/saúde. A Lei nº 14.189/2025 acrescentou §§ 1º–3º com faixas de adequação por tempo acumulado (7/14/21/28 anos, prazo de 4 anos) e acesso de 1º Sargento a Subtenente no ato da reserva remunerada (§ 1º, VI), além das promoções ordinárias (Decreto nº 8.463/1980 e Lei nº 4.816/1986).",
            "artigos": "Arts. 1º–5º da Lei nº 12.227/2022 c/c art. 1º da Lei nº 14.189/2025"
          },
          "comoLer": {
            "linear": "Soldado → Cabo → 3º Sgt → 2º Sgt → 1º Sgt → Subtenente | hierarquia militar linear sujeita a curso de habilitação, comportamento e critérios legais/regulamentares."
          },
          "fonteTitulo": "Lei nº 12.227/2022 (arts. 1º–5º), Lei nº 14.189/2025 e Tabela SEAD/PB 2026 (p. 5)",
          "fonteUrl": "https://sapl.al.pb.leg.br/norma/14988"
        },
        {
          "id": "mil-oficiais",
          "shortLabel": "Oficiais (Aspirante → Coronel)",
          "label": "Oficiais Militares Estaduais · PMPB e CBMPB (7 postos/graus)",
          "type": "linear",
          "cargosAbrangidos": "Oficiais da ativa da Polícia Militar (PMPB) e do Corpo de Bombeiros Militar (CBMPB).",
          "estruturaResumo": "7 graus hierárquicos lineares: Aspirante a Oficial → 2º Tenente → 1º Tenente → Capitão → Major → Tenente-Coronel → Coronel.",
          "steps": [
            {
              "code": "Aspirante",
              "sub": "Aspirante a Oficial"
            },
            {
              "code": "2º Tenente",
              "sub": "Oficial Subalterno · Antiguidade"
            },
            {
              "code": "1º Tenente",
              "sub": "Oficial Subalterno · Antiguidade"
            },
            {
              "code": "Capitão",
              "sub": "Oficial Intermediário · Antiguidade"
            },
            {
              "code": "Major",
              "sub": "Oficial Superior · Antig. e Merec."
            },
            {
              "code": "Ten.-Coronel",
              "sub": "Oficial Superior · Antig. e Merec."
            },
            {
              "code": "Coronel",
              "sub": "Topo · Exclusivo por Merecimento"
            }
          ],
          "modalidadeUnica": {
            "titulo": "Promoção Gradual e Sucessiva de Oficiais (Lei nº 3.908/1977)",
            "regra": "Processada pela CPOPM em 21/04, 25/08 e 25/12 (art. 20), condicionada a vaga e inclusão em Quadro de Acesso (interstício regulamentar, aptidão física, conceitos profissional e moral — arts. 13–14): Subalternos e Intermediários (2º Ten → Cap) por antiguidade (art. 10, 'a'); Major e Tenente-Coronel por antiguidade e merecimento (art. 10, 'b'); Coronel exclusivamente por merecimento (art. 10, 'c'), além de bravura, post-mortem e ressarcimento de preterição.",
            "artigos": "Arts. 1º–4º, 10, 13–14, 20 e 27–29 da Lei nº 3.908/1977"
          },
          "comoLer": {
            "linear": "Aspirante → 2º Ten → 1º Ten → Cap → Maj → Ten-Cel → Cel | promoção seletiva em datas anuais, dependente de vaga e Quadro de Acesso (interstícios específicos pendentes de decreto consolidado)."
          },
          "fonteTitulo": "Lei nº 3.908/1977 (arts. 1º–34 — Lei de Promoções de Oficiais) e Tabela SEAD/PB 2026 (p. 5)",
          "fonteUrl": "https://sapl.al.pb.leg.br/norma/8219"
        }
      ]
    },
    "ppgg": {
      "status": "confirmada",
      "type": "matrix",
      "conferidoEm": "01/12/2026",
      "cargosAbrangidos": "Técnico em Políticas Públicas e Gestão Governamental — Grupo PPGG-1100 (carreira única).",
      "estruturaResumo": "5 classes (A a E) × 7 níveis de referência (I a VII) = 35 posições.",
      "classes": [
        {
          "code": "E",
          "hint": "Doutorado (defesa de tese)"
        },
        {
          "code": "D",
          "hint": "Mestrado (defesa de dissertação)"
        },
        {
          "code": "C",
          "hint": "Especialização (≥ 360h)"
        },
        {
          "code": "B",
          "hint": "Aperfeiçoamento (≥ 280h)"
        },
        {
          "code": "A",
          "hint": "Graduação (ingresso)"
        }
      ],
      "niveis": [
        "I",
        "II",
        "III",
        "IV",
        "V",
        "VI",
        "VII"
      ],
      "horizontal": {
        "titulo": "Progressão Funcional Horizontal",
        "eixo": "Mudança de nível de referência (I → VII) na mesma classe",
        "regra": "Interstício de 5 anos em cada nível + Avaliação de Desempenho satisfatória + cursos de capacitação (mínimo 80h-aula não cumulativas) + avaliação periódica de aferição de conhecimentos.",
        "artigos": "Arts. 15 e 16 da Lei nº 8.435/2007"
      },
      "vertical": {
        "titulo": "Progressão Funcional Vertical",
        "eixo": "Mudança de classe (A → E) mantendo o mesmo nível",
        "regra": "Baseada em titulação (art. 6º): 5 anos da Classe A para B (incluído estágio probatório) e interstício de 2 anos para classes subsequentes.",
        "artigos": "Arts. 6º, 13 e 14 da Lei nº 8.435/2007"
      },
      "comoLer": {
        "horizontal": "A-I → A-II | mesma classe, próximo nível de referência.",
        "vertical": "A-I → B-I | próxima classe por titulação, mantendo o mesmo nível."
      },
      "fonteTitulo": "Lei nº 8.435/2007 (arts. 6º e 12–16), confirmada pela Lei nº 14.467/2026 e Tabela SEAD/PB 2026 (p. 13)",
      "fonteUrl": "https://sapl.al.pb.leg.br/norma/8824"
    },
    "pge": {
      "status": "confirmada",
      "type": "linear",
      "conferidoEm": "01/12/2026",
      "cargosAbrangidos": "Procurador do Estado — códigos SEJ-301, SEJ-302 e SEJ-303 (carreira única).",
      "estruturaResumo": "Estrutura linear em 3 classes (sem desdobramento horizontal em níveis).",
      "steps": [
        {
          "code": "2ª Classe",
          "sub": "SEJ-301 · Ingresso na carreira"
        },
        {
          "code": "1ª Classe",
          "sub": "SEJ-302 · Promoção intermediária"
        },
        {
          "code": "Classe Especial",
          "sub": "SEJ-303 · Topo da carreira"
        }
      ],
      "modalidadeUnica": {
        "titulo": "Promoção entre classes (modalidade única)",
        "regra": "Acesso à classe imediatamente superior processado pelo Conselho Superior da PGE segundo critérios alternativos de antiguidade e merecimento (2/3 das vagas por merecimento), exigindo 2 anos de efetivo exercício na classe de origem. Estrutura mantida pelas LCs nº 206/2025 e 217/2025.",
        "artigos": "Arts. 15, 30, 31 (§ 2º) e 32 da Lei Complementar nº 86/2008"
      },
      "comoLer": {
        "linear": "2ª Classe → 1ª Classe → Classe Especial | a carreira não possui níveis horizontais; o avanço ocorre apenas por promoção entre classes."
      },
      "fonteTitulo": "LC nº 86/2008 (arts. 15 e 30–32), confirmada pelas LCs nº 206/2025 e 217/2025, e Tabela SEAD/PB 2026 (p. 10)",
      "fonteUrl": "https://sapl.al.pb.leg.br/norma/9387"
    },
    "educacao": {
      "status": "parcial",
      "type": "subgroups",
      "conferidoEm": "01/12/2026",
      "selectorLabel": "Selecione sua carreira na Educação (MAG)",
      "estruturaResumo": "2 grades com 9 níveis horizontais (I a IX): PEB I / Indígena I (5×9, Classes A–E) e Nível Superior / Quadro Complementar (4×9, Classes B–E).",
      "pendencias": "Status parcial — pendência normativa identificada: o art. 12 da Lei nº 13.258/2024 (que detalharia as classes dos cargos efetivos) foi VETADO no texto oficial publicado (Art. 12. (VETADO)). As 9 referências (I–IX) e as faixas A–E (PEB I) e B–E (Nível Superior e Quadro Complementar) estão confirmadas nos arts. 13, 26, 28 e 39 (§ 2º) da Lei nº 13.258/2024, no art. 9º da Lei nº 7.419/2003 (não revogado expressamente pelo art. 43) e na Tabela SEAD/PB 2026 (págs. 2–3), restando pendente consolidação legal expressa dos critérios de classe para os cargos criados em 2024 (PEB IV, Psicólogo, Assistente Social e Bibliotecário).",
      "notaEscopo": "Os Regentes de Ensino (RE-1 a RE-10) integram Quadro Suplementar em extinção ao vagar e não possuem progressão funcional (art. 40, § 2º, da Lei nº 13.258/2024).",
      "fonteTitulo": "Lei nº 13.258/2024 (arts. 13, 26–28, 37–40), Lei nº 7.419/2003 (art. 9º) e Tabela SEAD/PB 2026 (págs. 2–3)",
      "fonteUrl": "https://sapl.al.pb.leg.br/norma/16918",
      "fontesAdicionais": [
        {
          "titulo": "Lei nº 7.419/2003 (art. 9º — classes originais do Magistério)",
          "url": "https://sapl.al.pb.leg.br/norma/7246"
        }
      ],
      "subgroups": [
        {
          "id": "mag-superior",
          "shortLabel": "PEB II–IV, Especialistas e Complementar (B–E)",
          "label": "Nível Superior · PEB II, III e IV, Indígenas II–IV, Psicólogo, Assistente Social, Bibliotecário e Quadro Complementar (4×9)",
          "type": "matrix",
          "cargosAbrangidos": "Professor de Educação Básica II, III e IV; Professor Indígena II, III e IV; Psicólogo Educacional; Assistente Social Educacional; Bibliotecário; e Quadro Complementar (Pedagogo e Inspetor Educacional — art. 39, § 2º).",
          "estruturaResumo": "4 classes (B a E) × 9 níveis de referência (I a IX) = 36 posições (em vigor desde jan/2025, art. 37).",
          "classes": [
            {
              "code": "E",
              "hint": "Doutorado (+30% sobre D)"
            },
            {
              "code": "D",
              "hint": "Mestrado (+20% sobre C)"
            },
            {
              "code": "C",
              "hint": "Especialização ≥ 360h (+15% sobre B)"
            },
            {
              "code": "B",
              "hint": "Licenciatura / Graduação (ingresso)"
            }
          ],
          "niveis": [
            "I",
            "II",
            "III",
            "IV",
            "V",
            "VI",
            "VII",
            "VIII",
            "IX"
          ],
          "horizontal": {
            "titulo": "Progressão Funcional Horizontal",
            "eixo": "Mudança de nível de referência (I → IX) na mesma classe",
            "regra": "Interstício de 3 anos de efetivo exercício em cada nível + avaliação de desempenho + 120h cumulativas de formação continuada (se a SEE não ofertar, ocorre pelo simples decurso do interstício — art. 26, § 2º). Acréscimo de +2% entre níveis em 2025 e +3% a partir de jan/2026 (art. 38).",
            "artigos": "Arts. 13, 26, 37 e 38 da Lei nº 13.258/2024"
          },
          "vertical": {
            "titulo": "Progressão Funcional Vertical",
            "eixo": "Mudança de classe (B → E) mantendo o mesmo nível",
            "regra": "Após estágio probatório, dispensados quaisquer interstícios de tempo, mantendo o mesmo nível de referência (art. 28, § 1º), mediante titulação compatível: B→C (+15%), C→D (+20%), D→E (+30%) (art. 28, § 3º). Critérios detalhados de classe impactados pelo veto do art. 12.",
            "artigos": "Arts. 28 e 39 (§ 2º) da Lei nº 13.258/2024 c/c art. 9º da Lei nº 7.419/2003"
          },
          "comoLer": {
            "horizontal": "B-I → B-II | mesma classe, próximo nível após 3 anos + avaliação + 120h.",
            "vertical": "B-I → C-I | mudança de classe por pós-graduação, mantendo o mesmo nível de referência."
          }
        },
        {
          "id": "mag-peb1",
          "shortLabel": "PEB I e Prof. Indígena I (A–E)",
          "label": "Nível Médio Normal · Professor de Educação Básica I e Prof. Indígena I (5×9)",
          "type": "matrix",
          "cargosAbrangidos": "Professor de Educação Básica I (PEB I, 30h) e Professor Indígena I com ingresso em Nível Médio (Modalidade Normal).",
          "estruturaResumo": "5 classes (A a E) × 9 níveis de referência (I a IX) = 45 posições (em vigor desde jan/2025, art. 37).",
          "classes": [
            {
              "code": "E",
              "hint": "Doutorado (+30% sobre D)"
            },
            {
              "code": "D",
              "hint": "Mestrado (+20% sobre C)"
            },
            {
              "code": "C",
              "hint": "Especialização ≥ 360h (+15% sobre B)"
            },
            {
              "code": "B",
              "hint": "Licenciatura / Graduação (+10% sobre A)"
            },
            {
              "code": "A",
              "hint": "Nível Médio Normal (ingresso)"
            }
          ],
          "niveis": [
            "I",
            "II",
            "III",
            "IV",
            "V",
            "VI",
            "VII",
            "VIII",
            "IX"
          ],
          "horizontal": {
            "titulo": "Progressão Funcional Horizontal",
            "eixo": "Mudança de nível de referência (I → IX) na mesma classe",
            "regra": "Interstício de 3 anos de efetivo exercício + avaliação de desempenho + 120h cumulativas de formação continuada (se a SEE não ofertar, ocorre pelo decurso do interstício — art. 26, § 2º). Acréscimos: +2% (2025) e +3% a partir de jan/2026 (art. 38).",
            "artigos": "Arts. 13, 26, 37 e 38 da Lei nº 13.258/2024"
          },
          "vertical": {
            "titulo": "Progressão Funcional Vertical",
            "eixo": "Mudança de classe (A → E) mantendo o mesmo nível",
            "regra": "Após estágio probatório, dispensados interstícios, mantendo o mesmo nível (art. 28, § 1º): A→B (+10%), B→C (+15%), C→D (+20%), D→E (+30%) (art. 28, § 3º). Observação: o art. 12 da Lei nº 13.258/2024 foi vetado, usando-se como referência complementar o art. 9º, I, da Lei nº 7.419/2003 e a Tabela SEAD/PB 2026.",
            "artigos": "Art. 28 da Lei nº 13.258/2024 c/c art. 9º, I, da Lei nº 7.419/2003"
          },
          "comoLer": {
            "horizontal": "A-I → A-II | mesma classe, próximo nível após 3 anos + avaliação + 120h.",
            "vertical": "A-I → B-I | mudança de classe por graduação ou pós-graduação, mantendo o mesmo nível."
          }
        }
      ]
    },
    "sei": {
      "status": "confirmada",
      "type": "subgroups",
      "conferidoEm": "01/12/2026",
      "selectorLabel": "Selecione seu grupo de cargos no SEI-2000",
      "estruturaResumo": "4 subgrupos (Consultores, Analistas, Nível Médio e Nível Básico), todos em matriz 3×7 (A–C × I–VII = 21 posições) com critérios de classe específicos (arts. 14–17).",
      "fonteTitulo": "Lei Estadual nº 8.436/2007 (arts. 4º, 9º e 11–18) e Tabela Padrão SEAD/PB 2026 (págs. 16–17)",
      "fonteUrl": "https://sapl.al.pb.leg.br/media/sapl/public/normajuridica/2007/8825/8825_texto_integral.pdf",
      "subgroups": [
        {
          "id": "sei-consultores",
          "shortLabel": "Consultores (SEI-2001/2002)",
          "label": "Consultores · Consultor de Sistema (SEI-2001) e Consultor Organizacional (SEI-2002)",
          "type": "matrix",
          "cargosAbrangidos": "Consultor de Sistema (SEI-2001) e Consultor Organizacional (SEI-2002) — ingresso exige Pós-Graduação ≥ 360h em informática (art. 9º, I).",
          "estruturaResumo": "3 classes (A a C) × 7 níveis de referência (I a VII) = 21 posições.",
          "classes": [
            {
              "code": "C",
              "hint": "Doutorado (tese concluída) + 5 anos em B"
            },
            {
              "code": "B",
              "hint": "Mestrado (dissertação concluída) + 5 anos em A"
            },
            {
              "code": "A",
              "hint": "Pós-Graduação ≥ 360h (ingresso)"
            }
          ],
          "niveis": [
            "I",
            "II",
            "III",
            "IV",
            "V",
            "VI",
            "VII"
          ],
          "horizontal": {
            "titulo": "Progressão Funcional Horizontal",
            "eixo": "Mudança de nível de referência (I → VII) na mesma classe",
            "regra": "Interstício de 5 anos em cada nível + Avaliação de Desempenho satisfatória + curso de capacitação (mínimo 40h-aula não cumulativas; exigência perde eficácia sem oferta pelo Estado — art. 18, par. único).",
            "artigos": "Art. 18 da Lei nº 8.436/2007"
          },
          "vertical": {
            "titulo": "Progressão Funcional Vertical",
            "eixo": "Mudança de classe (A → C) mantendo o mesmo nível",
            "regra": "Após estágio probatório, interstício de 5 anos na Classe A (Mestrado para Classe B) e 5 anos na Classe B (Doutorado para Classe C), mantendo o mesmo nível (art. 12, par. único).",
            "artigos": "Arts. 9º (I), 12–14 da Lei nº 8.436/2007"
          },
          "comoLer": {
            "horizontal": "A-I → A-II | mesma classe, próximo nível após 5 anos.",
            "vertical": "A-I → B-I → C-I | avanço de classe por Mestrado / Doutorado + interstício de 5 anos."
          }
        },
        {
          "id": "sei-analistas",
          "shortLabel": "Analistas (SEI-2003 a 2006)",
          "label": "Analistas · Sistema, Produção, O&M e Programador (SEI-2003 a 2006)",
          "type": "matrix",
          "cargosAbrangidos": "Analista de Sistema (SEI-2003), Analista de Produção (SEI-2004), Analista de O&M (SEI-2005) e Analista Programador (SEI-2006) — ingresso exige Graduação (art. 9º, II).",
          "estruturaResumo": "3 classes (A a C) × 7 níveis de referência (I a VII) = 21 posições.",
          "classes": [
            {
              "code": "C",
              "hint": "Graduação + Mestrado + 5 anos em B"
            },
            {
              "code": "B",
              "hint": "Graduação + Especialização ≥ 360h + 5 anos em A"
            },
            {
              "code": "A",
              "hint": "Graduação (ingresso)"
            }
          ],
          "niveis": [
            "I",
            "II",
            "III",
            "IV",
            "V",
            "VI",
            "VII"
          ],
          "horizontal": {
            "titulo": "Progressão Funcional Horizontal",
            "eixo": "Mudança de nível de referência (I → VII) na mesma classe",
            "regra": "Interstício de 5 anos em cada nível + Avaliação de Desempenho satisfatória + capacitação ≥ 40h (perde eficácia sem oferta pública).",
            "artigos": "Art. 18 da Lei nº 8.436/2007"
          },
          "vertical": {
            "titulo": "Progressão Funcional Vertical",
            "eixo": "Mudança de classe (A → C) mantendo o mesmo nível",
            "regra": "Após estágio probatório, 5 anos na Classe A + Especialização ≥ 360h (Classe B) e 5 anos na Classe B + Mestrado (Classe C), mantendo o nível.",
            "artigos": "Arts. 9º (II), 12, 13 e 15 da Lei nº 8.436/2007"
          },
          "comoLer": {
            "horizontal": "A-I → A-II | mesma classe, próximo nível após 5 anos.",
            "vertical": "A-I → B-I → C-I | avanço de classe por Especialização / Mestrado + 5 anos."
          }
        },
        {
          "id": "sei-medio",
          "shortLabel": "Nível Médio (SEI-2007 a 2009)",
          "label": "Nível Médio · Operador de Sistema, Assistente Proc. Dados e Programador",
          "type": "matrix",
          "cargosAbrangidos": "Operador de Sistema (SEI-2007), Assistente em Processamento de Dados (SEI-2008) e Programador (SEI-2009) — ingresso exige Ensino Médio (art. 9º, III).",
          "estruturaResumo": "3 classes (A a C) × 7 níveis de referência (I a VII) = 21 posições.",
          "classes": [
            {
              "code": "C",
              "hint": "Ensino Médio + Curso ≥ 200h + 5 anos em B"
            },
            {
              "code": "B",
              "hint": "Ensino Médio + Curso ≥ 120h + 5 anos em A"
            },
            {
              "code": "A",
              "hint": "Ensino Médio (ingresso)"
            }
          ],
          "niveis": [
            "I",
            "II",
            "III",
            "IV",
            "V",
            "VI",
            "VII"
          ],
          "horizontal": {
            "titulo": "Progressão Funcional Horizontal",
            "eixo": "Mudança de nível de referência (I → VII) na mesma classe",
            "regra": "Interstício de 5 anos em cada nível + Avaliação de Desempenho satisfatória + capacitação ≥ 40h (perde eficácia sem oferta pública).",
            "artigos": "Art. 18 da Lei nº 8.436/2007"
          },
          "vertical": {
            "titulo": "Progressão Funcional Vertical",
            "eixo": "Mudança de classe (A → C) mantendo o mesmo nível",
            "regra": "Após estágio probatório, 5 anos na Classe A + curso ≥ 120h (Classe B) e 5 anos na Classe B + curso ≥ 200h (Classe C), mantendo o nível.",
            "artigos": "Arts. 9º (III), 12, 13 e 16 da Lei nº 8.436/2007"
          },
          "comoLer": {
            "horizontal": "A-I → A-II | mesma classe, próximo nível após 5 anos.",
            "vertical": "A-I → B-I → C-I | avanço de classe por cursos (120h / 200h) + 5 anos."
          }
        },
        {
          "id": "sei-basico",
          "shortLabel": "Nível Básico (SEI-2010 a 2012)",
          "label": "Nível Básico · Operador de Equipamento, Controlador e Digitador",
          "type": "matrix",
          "cargosAbrangidos": "Operador de Equipamento (SEI-2010), Controlador (SEI-2011) e Digitador (SEI-2012) — ingresso exige Ensino Fundamental (art. 9º, IV).",
          "estruturaResumo": "3 classes (A a C) × 7 níveis de referência (I a VII) = 21 posições.",
          "classes": [
            {
              "code": "C",
              "hint": "Ensino Médio + Curso ≥ 120h + 5 anos em B"
            },
            {
              "code": "B",
              "hint": "Fundamental + Curso ≥ 80h + 5 anos em A"
            },
            {
              "code": "A",
              "hint": "Ensino Fundamental (ingresso)"
            }
          ],
          "niveis": [
            "I",
            "II",
            "III",
            "IV",
            "V",
            "VI",
            "VII"
          ],
          "horizontal": {
            "titulo": "Progressão Funcional Horizontal",
            "eixo": "Mudança de nível de referência (I → VII) na mesma classe",
            "regra": "Interstício de 5 anos em cada nível + Avaliação de Desempenho satisfatória + capacitação ≥ 40h (perde eficácia sem oferta pública).",
            "artigos": "Art. 18 da Lei nº 8.436/2007"
          },
          "vertical": {
            "titulo": "Progressão Funcional Vertical",
            "eixo": "Mudança de classe (A → C) mantendo o mesmo nível",
            "regra": "Após estágio probatório, 5 anos na Classe A + curso ≥ 80h (Classe B) e 5 anos na Classe B + Ensino Médio e curso ≥ 120h (Classe C), mantendo o nível.",
            "artigos": "Arts. 9º (IV), 12, 13 e 17 da Lei nº 8.436/2007"
          },
          "comoLer": {
            "horizontal": "A-I → A-II | mesma classe, próximo nível após 5 anos.",
            "vertical": "A-I → B-I → C-I | avanço de classe por capacitação/escolaridade + 5 anos."
          }
        }
      ]
    },
    "ssa": {
      "status": "confirmada",
      "type": "subgroups",
      "conferidoEm": "01/12/2026",
      "selectorLabel": "Selecione seu grupo de cargos na Saúde (SSA)",
      "estruturaResumo": "3 estruturas conforme o cargo: Médicos/Dentistas (4×7), Demais Nível Superior (4×7) e Nível Médio/Básico (Classe Única linear I–VII).",
      "notaEscopo": "Guarda Sanitário integra o Quadro Suplementar em extinção do SSA (art. 25, caput, da Lei nº 7.376/2003, redação da Lei nº 8.357/2007), com vedação expressa de progressão funcional (art. 25, § 2º, da Lei nº 7.376/2003). Já o cargo de Parteira (Quadro Suplementar do Estado da Paraíba) não consta no art. 2º nem no art. 25 da Lei nº 7.376/2003: o art. 2º da Lei nº 12.699/2023 dispõe exclusivamente sobre equiparação salarial ao cargo de Auxiliar de Enfermagem (Lei Federal nº 14.434/2022), sem enquadrar o cargo no art. 2º da Lei nº 7.376/2003 nem reproduzir a tabela de níveis I–VII que havia constado no Anexo Único da MP nº 318/2023; eventual existência ou vedação de progressão para Parteira depende de norma própria do Quadro Suplementar estadual ou confirmação administrativa junto à SEAD/PB.",
      "fonteTitulo": "Lei nº 7.376/2003 (arts. 8º–14 e 25), Leis nº 8.357/2007, 8.359/2007, 8.551/2008, 12.699/2023 e Tabela SEAD/PB 2026 (págs. 3–5)",
      "fonteUrl": "https://sapl.al.pb.leg.br/norma/9947",
      "fontesAdicionais": [
        {
          "titulo": "Lei nº 8.357/2007 (alterações de estrutura, art. 25 e níveis)",
          "url": "https://sapl.al.pb.leg.br/norma/12584"
        },
        {
          "titulo": "Lei nº 8.551/2008 (critérios de Classe B)",
          "url": "https://sapl.al.pb.leg.br/norma/8955"
        },
        {
          "titulo": "Lei nº 12.699/2023 (piso da Enfermagem e equiparação salarial de Parteira — art. 2º)",
          "url": "https://sapl.al.pb.leg.br/norma/16209"
        }
      ],
      "subgroups": [
        {
          "id": "ssa-medicos",
          "shortLabel": "Médicos e Cirurgiões-Dentistas",
          "label": "Nível Superior · Médicos e Cirurgiões-Dentistas (4×7)",
          "type": "matrix",
          "cargosAbrangidos": "Médico (20h/40h) e Cirurgião-Dentista do Grupo Serviços de Saúde (SSA).",
          "estruturaResumo": "4 classes (A a D) × 7 níveis de referência (I a VII) = 28 posições.",
          "classes": [
            {
              "code": "D",
              "hint": "Doutorado em saúde"
            },
            {
              "code": "C",
              "hint": "Mestrado em saúde"
            },
            {
              "code": "B",
              "hint": "Residência Méd./Odont. ou Título de Especialista (Conselho)"
            },
            {
              "code": "A",
              "hint": "Graduação (ingresso)"
            }
          ],
          "niveis": [
            "I",
            "II",
            "III",
            "IV",
            "V",
            "VI",
            "VII"
          ],
          "horizontal": {
            "titulo": "Progressão Funcional Horizontal",
            "eixo": "Mudança de nível de referência (I → VII) na mesma classe",
            "regra": "Interstício de 5 anos de efetivo exercício em cada nível + avaliação de desempenho + cursos de capacitação (exigências perdem eficácia se a SES não oferecer/regulamentar os cursos ou avaliações — art. 14, § 1º).",
            "artigos": "Art. 14 da Lei nº 7.376/2003 (redação da Lei nº 8.357/2007)"
          },
          "vertical": {
            "titulo": "Progressão Funcional Vertical",
            "eixo": "Mudança de classe (A → D) mantendo o mesmo nível",
            "regra": "Após aprovação no estágio probatório, dispensados quaisquer interstícios de tempo, mantendo-se o mesmo nível de referência (art. 13, § 3º). Classe B exige Residência Médica/Odontológica ou Título de Especialista reconhecido pelo respectivo Conselho (Lei nº 8.551/2008, art. 1º, II, 'a').",
            "artigos": "Arts. 9º e 13 da Lei nº 7.376/2003 c/c Lei nº 8.551/2008"
          },
          "comoLer": {
            "horizontal": "A-I → A-II | mesma classe, próximo nível de referência após interstício de 5 anos.",
            "vertical": "A-I → B-I | mudança de classe por residência/título/mestrado/doutorado, mantendo o mesmo nível."
          }
        },
        {
          "id": "ssa-superior",
          "shortLabel": "Demais Nível Superior (11 cargos)",
          "label": "Nível Superior · Demais Profissionais de Saúde (4×7)",
          "type": "matrix",
          "cargosAbrangidos": "Assistente Social, Biólogo, Bioquímico, Enfermeiro (com piso nacional da Lei nº 12.699/2023 na mesma grade), Farmacêutico, Fisioterapeuta, Fonoaudiólogo, Médico Veterinário, Nutricionista, Psicólogo e Terapeuta Ocupacional (Lei nº 8.359/2007).",
          "estruturaResumo": "4 classes (A a D) × 7 níveis de referência (I a VII) = 28 posições.",
          "classes": [
            {
              "code": "D",
              "hint": "Doutorado em saúde"
            },
            {
              "code": "C",
              "hint": "Mestrado em saúde"
            },
            {
              "code": "B",
              "hint": "Especialização ≥ 360h em saúde"
            },
            {
              "code": "A",
              "hint": "Graduação (ingresso)"
            }
          ],
          "niveis": [
            "I",
            "II",
            "III",
            "IV",
            "V",
            "VI",
            "VII"
          ],
          "horizontal": {
            "titulo": "Progressão Funcional Horizontal",
            "eixo": "Mudança de nível de referência (I → VII) na mesma classe",
            "regra": "Interstício de 5 anos de efetivo exercício em cada nível + avaliação de desempenho + capacitação (perdem eficácia se a SES não ofertar/regulamentar — art. 14, § 1º).",
            "artigos": "Art. 14 da Lei nº 7.376/2003 (redação da Lei nº 8.357/2007)"
          },
          "vertical": {
            "titulo": "Progressão Funcional Vertical",
            "eixo": "Mudança de classe (A → D) mantendo o mesmo nível",
            "regra": "Após estágio probatório, dispensados interstícios, mantendo o mesmo nível (art. 13, § 3º). Classe B exige curso de Especialização em saúde com carga mínima de 360h (Lei nº 8.551/2008, art. 1º, II, 'b').",
            "artigos": "Arts. 9º e 13 da Lei nº 7.376/2003 c/c Leis nº 8.359/2007 e 8.551/2008"
          },
          "comoLer": {
            "horizontal": "A-I → A-II | mesma classe, próximo nível de referência após 5 anos.",
            "vertical": "A-I → B-I | mudança de classe por pós-graduação (≥ 360h / Mestrado / Doutorado), mantendo o nível."
          }
        },
        {
          "id": "ssa-medio-basico",
          "shortLabel": "Nível Médio e Básico (Classe Única)",
          "label": "Nível Médio e Nível Básico · Classe Única (7 referências)",
          "type": "linear",
          "cargosAbrangidos": "Nível Médio: Técnico de Enfermagem, Técnico em Higiene Dental, Técnico de Laboratório, Técnico em Prótese Dentária e Técnico em Radiologia. Nível Básico (art. 2º, III da Lei nº 8.357/2007): Auxiliar de Consultório Dentário, Auxiliar de Enfermagem, Auxiliar de Laboratório, Auxiliar de Radiologia, Agente de Saúde e Atendente.",
          "estruturaResumo": "Classe Única com evolução linear em 7 níveis de referência (I a VII) — sem progressão vertical entre classes.",
          "notaEscopo": "Nos termos do art. 8º, parágrafo único, e do art. 9º da Lei nº 7.376/2003, os cargos de Nível Médio e de Nível Básico estruturam-se em Classe Única, evoluindo exclusivamente de forma horizontal nos níveis I a VII.",
          "steps": [
            {
              "code": "Nível I",
              "sub": "Classe Única · Ingresso"
            },
            {
              "code": "Nível II",
              "sub": "Classe Única · +5 anos"
            },
            {
              "code": "Nível III",
              "sub": "Classe Única · +5 anos"
            },
            {
              "code": "Nível IV",
              "sub": "Classe Única · +5 anos"
            },
            {
              "code": "Nível V",
              "sub": "Classe Única · +5 anos"
            },
            {
              "code": "Nível VI",
              "sub": "Classe Única · +5 anos"
            },
            {
              "code": "Nível VII",
              "sub": "Classe Única · Topo"
            }
          ],
          "modalidadeUnica": {
            "titulo": "Progressão Funcional Horizontal (modalidade única)",
            "regra": "Interstício de 5 anos de efetivo exercício em cada nível de referência (I → VII) + avaliação de desempenho + capacitação (perdem eficácia se a SES não ofertar/regulamentar — art. 14, § 1º). Não há progressão vertical para estes cargos (Classe Única).",
            "artigos": "Arts. 8º (parágrafo único), 9º e 14 da Lei nº 7.376/2003 (redação da Lei nº 8.357/2007)"
          },
          "comoLer": {
            "linear": "Nível I → Nível VII | sem mudança de classe; o avanço ocorre apenas horizontalmente entre as 7 referências da Classe Única."
          }
        }
      ]
    },
    "sft": {
      "status": "confirmada",
      "type": "matrix",
      "conferidoEm": "01/12/2026",
      "cargosAbrangidos": "Auditor Fiscal Tributário Estadual (AFTE) e Auditor/Agente Fiscal de Mercadorias em Trânsito (AFMT) — ambos compartilham a mesma matriz A–E × I–VII (arts. 4º–7º).",
      "estruturaResumo": "5 classes (A a E) × 7 níveis de referência (I a VII) = 35 posições — interstício horizontal reduzido para 3 anos pela Lei nº 14.379/2026.",
      "notaEscopo": "Atualização legal de 2026 incorporada: a Lei nº 14.379/2026 (pub. 24/04/2026, efeitos desde 01/01/2026) reduziu o interstício da Promoção Funcional Horizontal de 5 para 3 anos (níveis II a VII atingíveis aos 3, 6, 9, 12, 15 e 18 anos), mantendo o interstício de 5 anos para a Promoção Funcional Vertical (art. 8º, parágrafo único, II).",
      "classes": [
        {
          "code": "E",
          "hint": "Pós-Graduação ou capacitação ≥ 360h"
        },
        {
          "code": "D",
          "hint": "Aperfeiçoamento ≥ 300h"
        },
        {
          "code": "C",
          "hint": "Aperfeiçoamento ≥ 250h"
        },
        {
          "code": "B",
          "hint": "Aperfeiçoamento ≥ 200h"
        },
        {
          "code": "A",
          "hint": "Graduação (ingresso)"
        }
      ],
      "niveis": [
        "I",
        "II",
        "III",
        "IV",
        "V",
        "VI",
        "VII"
      ],
      "horizontal": {
        "titulo": "Promoção Funcional Horizontal",
        "eixo": "Mudança de nível de referência (I → VII) na mesma classe",
        "regra": "Interstício reduzido para 3 anos em cada nível (mudança aos 3, 6, 9, 12, 15 e 18 anos de efetivo exercício para os níveis II a VII) + avaliação de desempenho + capacitação (art. 24). Inclui regra de transição de reposicionamento em 2026 (art. 2º da Lei nº 14.379/2026).",
        "artigos": "Arts. 8º e 24 da Lei nº 8.427/2007 c/c arts. 1º–3º da Lei nº 14.379/2026"
      },
      "vertical": {
        "titulo": "Promoção Funcional Vertical",
        "eixo": "Mudança de classe (A → E) mantendo o mesmo nível",
        "regra": "Após estágio probatório, com interstício de 5 anos de efetivo exercício na carreira (art. 8º, parágrafo único, II, redação da Lei nº 14.379/2026), mantendo o mesmo nível de referência (art. 21, parágrafo único), mediante capacitação ou pós-graduação convalidada pela ESAT (art. 5º, §§ 1º e 3º).",
        "artigos": "Arts. 5º, 8º (par. único, II) e 20–22 da Lei nº 8.427/2007 c/c Lei nº 14.379/2026"
      },
      "comoLer": {
        "horizontal": "A-I → A-II | mesma classe, próximo nível a cada 3 anos (redação 2026).",
        "vertical": "A-I → B-I | próxima classe por aperfeiçoamento/pós-graduação (5 anos), mantendo o nível."
      },
      "fonteTitulo": "Lei nº 8.427/2007 (arts. 4º–8º e 20–25), Lei nº 14.379/2026 (arts. 1º–3º) e Tabela SEAD/PB 2026 (págs. 11–12)",
      "fonteUrl": "https://sapl.al.pb.leg.br/norma/8816",
      "fontesAdicionais": [
        {
          "titulo": "Lei nº 14.379/2026 (redução do interstício horizontal para 3 anos)",
          "url": "https://sapl.al.pb.leg.br/norma/18738"
        }
      ]
    },
    "suplan": {
      "status": "pendente",
      "type": "pending",
      "conferidoEm": "01/12/2026",
      "motivo": "Ausência de lei estadual instituindo PCCR próprio com regras de progressão funcional para a SUPLAN.",
      "oQueFalta": "Lei estadual de PCCR da SUPLAN contendo definição vigente de classes, estágios/níveis, interstícios, avaliação de desempenho e critérios de promoção para todo o quadro da autarquia.",
      "fontesConsultadas": [
        "Lei nº 5.265/1990 (SAPL/4869) — dispõe apenas sobre quantitativos do Quadro Permanente Estatutário da SUPLAN (STC-1900, ANS-900, Planos Administrativo e Operacional), sem regras de progressão",
        "Lei nº 8.742/2009 (SAPL/12456) — transfere cargos do IPEP para a SUPLAN com tabelas de enquadramento originário (Anexo II: Classes I–IV × Estágios 1–7; Anexo III: Classes I–IX × Estágios 1–7), sem disciplinar interstícios, avaliação ou promoção",
        "Pesquisa integral no SAPL/ALPB por 'SUPLAN' (nenhuma lei de PCCR localizada até 01/12/2026) e registro da ADI 7.218/PB (STF) quanto a Advogado"
      ],
      "proximoPasso": "Confirmar junto à SUPLAN e à SEAD/PB se o quadro efetivo permanece sem PCCR próprio ou se aplica norma específica/interna não indexada no SAPL.",
      "fonteTitulo": "Lei nº 5.265/1990 (Quadro Permanente Estatutário) e Lei nº 8.742/2009 (transferência IPEP→SUPLAN)",
      "fonteUrl": "https://sapl.al.pb.leg.br/norma/4869",
      "fontesAdicionais": [
        {
          "titulo": "Lei nº 8.742/2009 (Anexos I–III — enquadramento originário)",
          "url": "https://sapl.al.pb.leg.br/norma/12456"
        }
      ]
    },
    "ast": {
      "status": "confirmada",
      "type": "matrix",
      "conferidoEm": "01/12/2026",
      "cargosAbrangidos": "Técnico Administrativo — Grupo Ocupacional AST (cargo único, jornada de 40h semanais — art. 15).",
      "estruturaResumo": "6 classes (A a F) × 7 níveis de referência (I a VII) = 42 posições.",
      "classes": [
        {
          "code": "F",
          "hint": "Mestrado compatível"
        },
        {
          "code": "E",
          "hint": "Especialização compatível"
        },
        {
          "code": "D",
          "hint": "Graduação compatível"
        },
        {
          "code": "C",
          "hint": "Médio/Técnico + 240h"
        },
        {
          "code": "B",
          "hint": "Médio/Técnico + 160h"
        },
        {
          "code": "A",
          "hint": "Nível Médio ou Técnico (ingresso)"
        }
      ],
      "niveis": [
        "I",
        "II",
        "III",
        "IV",
        "V",
        "VI",
        "VII"
      ],
      "horizontal": {
        "titulo": "Progressão Funcional Horizontal",
        "eixo": "Mudança de nível de referência (I → VII) na mesma classe",
        "regra": "Após estágio probatório (3 anos), AED e estabilidade: aprovação nas Avaliações de Desempenho dos últimos 5 anos + cursos de capacitação com carga mínima de 40h não cumulativas.",
        "artigos": "Arts. 19 e 23–25 da Lei nº 14.386/2026"
      },
      "vertical": {
        "titulo": "Progressão Funcional Vertical",
        "eixo": "Mudança de classe (A → F) mantendo o mesmo nível",
        "regra": "Após estágio probatório (3 anos), AED e estabilidade: dispensados quaisquer interstícios de tempo, mediante comprovação de capacitação ou titulação compatível (art. 9º).",
        "artigos": "Arts. 9º, 19, 20 e 21 da Lei nº 14.386/2026"
      },
      "comoLer": {
        "horizontal": "A-I → A-II | mesma classe, próximo nível de referência.",
        "vertical": "A-I → B-I | próxima classe por capacitação/titulação, mantendo o nível."
      },
      "fonteTitulo": "Lei Estadual nº 14.386/2026 (conversão da MP nº 357/2026; arts. 8º–10, 15 e 18–25) e Tabela SEAD/PB 2026 (págs. 17–18)",
      "fonteUrl": "https://sapl.al.pb.leg.br/norma/18744"
    },
    "tce": {
      "status": "confirmada",
      "type": "subgroups",
      "conferidoEm": "01/12/2026",
      "selectorLabel": "Selecione seu grupo ocupacional no TCE-PB",
      "estruturaResumo": "Escala linear única de 30 níveis (Nível 1 a Nível 30 — sem classes, art. 14), com 2 faixas distintas de avanços por titulação (arts. 27–29).",
      "fonteTitulo": "Lei nº 13.236/2024 (arts. 3º, 5º, 14–29 e 33) e Lei nº 14.389/2026",
      "fonteUrl": "https://sapl.al.pb.leg.br/norma/16894",
      "fontesAdicionais": [
        {
          "titulo": "Lei nº 14.389/2026 (atualização remuneratória TCE-PB)",
          "url": "https://sapl.al.pb.leg.br/norma/18747"
        }
      ],
      "subgroups": [
        {
          "id": "tce-superior",
          "shortLabel": "Apoio Graduado e Controle Externo (1–30)",
          "label": "Apoio Graduado e Controle Externo · Nível Superior (Níveis 1 a 30)",
          "type": "steps",
          "stepsUniform": true,
          "cargosAbrangidos": "Grupos Ocupacionais Controle Externo (Auditor de Controle Externo) e Apoio Graduado (Nível Superior — art. 3º e arts. 28–29).",
          "estruturaResumo": "Escala sequencial de 30 níveis (N-1 a N-30), sem divisão em classes, combinando avanço anual por tempo e saltos por titulação.",
          "groups": [
            {
              "label": "Níveis 1 a 10",
              "hint": "Faixa inicial da escala única",
              "items": [
                {
                  "code": "N-1",
                  "label": "Nível 1"
                },
                {
                  "code": "N-2",
                  "label": "Nível 2"
                },
                {
                  "code": "N-3",
                  "label": "Nível 3"
                },
                {
                  "code": "N-4",
                  "label": "Nível 4"
                },
                {
                  "code": "N-5",
                  "label": "Nível 5"
                },
                {
                  "code": "N-6",
                  "label": "Nível 6"
                },
                {
                  "code": "N-7",
                  "label": "Nível 7"
                },
                {
                  "code": "N-8",
                  "label": "Nível 8"
                },
                {
                  "code": "N-9",
                  "label": "Nível 9"
                },
                {
                  "code": "N-10",
                  "label": "Nível 10"
                }
              ]
            },
            {
              "label": "Níveis 11 a 20",
              "hint": "Faixa intermediária da escala única",
              "items": [
                {
                  "code": "N-11",
                  "label": "Nível 11"
                },
                {
                  "code": "N-12",
                  "label": "Nível 12"
                },
                {
                  "code": "N-13",
                  "label": "Nível 13"
                },
                {
                  "code": "N-14",
                  "label": "Nível 14"
                },
                {
                  "code": "N-15",
                  "label": "Nível 15"
                },
                {
                  "code": "N-16",
                  "label": "Nível 16"
                },
                {
                  "code": "N-17",
                  "label": "Nível 17"
                },
                {
                  "code": "N-18",
                  "label": "Nível 18"
                },
                {
                  "code": "N-19",
                  "label": "Nível 19"
                },
                {
                  "code": "N-20",
                  "label": "Nível 20"
                }
              ]
            },
            {
              "label": "Níveis 21 a 30",
              "hint": "Faixa final da escala única (topo: Nível 30)",
              "items": [
                {
                  "code": "N-21",
                  "label": "Nível 21"
                },
                {
                  "code": "N-22",
                  "label": "Nível 22"
                },
                {
                  "code": "N-23",
                  "label": "Nível 23"
                },
                {
                  "code": "N-24",
                  "label": "Nível 24"
                },
                {
                  "code": "N-25",
                  "label": "Nível 25"
                },
                {
                  "code": "N-26",
                  "label": "Nível 26"
                },
                {
                  "code": "N-27",
                  "label": "Nível 27"
                },
                {
                  "code": "N-28",
                  "label": "Nível 28"
                },
                {
                  "code": "N-29",
                  "label": "Nível 29"
                },
                {
                  "code": "N-30",
                  "label": "Nível 30"
                }
              ]
            }
          ],
          "stepRuleSameGroup": {
            "titulo": "Progressão por Tempo de Serviço (+1 nível/ano)",
            "regra": "Avanço de +1 nível por ano de efetivo exercício mediante avaliação de desempenho e comprovação de 20h a 40h de aperfeiçoamento (arts. 19–22).",
            "artigos": "Arts. 14 e 19–22 da Lei nº 13.236/2024"
          },
          "stepRuleNextGroup": {
            "titulo": "Progressão por Titulação (saltos adicionais na escala 1–30)",
            "regra": "Concede avanços adicionais na mesma escala de 30 níveis: Especialização (+4 níveis), 2ª Graduação (+5 níveis), Mestrado (+6 níveis) e Doutorado (+7 níveis), observados limites e requisitos legais (arts. 28–29).",
            "artigos": "Arts. 28 e 29 da Lei nº 13.236/2024"
          },
          "comoLer": {
            "steps": "N-1 → N-30 | escala única contínua; cada nível pode avançar anualmente (+1 por tempo) ou por saltos adicionais de titulação (+4 a +7 níveis)."
          }
        },
        {
          "id": "tce-auxiliares",
          "shortLabel": "Serviços Auxiliares Básicos e Médio (1–30)",
          "label": "Serviços Auxiliares Básicos e de Nível Médio (Níveis 1 a 30)",
          "type": "steps",
          "stepsUniform": true,
          "cargosAbrangidos": "Grupos Ocupacionais Serviços Auxiliares de Nível Médio e Serviços Auxiliares Básicos (art. 3º e art. 27).",
          "estruturaResumo": "Escala sequencial de 30 níveis (N-1 a N-30), sem classes, com saltos específicos por escolaridade/titulação (art. 27).",
          "groups": [
            {
              "label": "Níveis 1 a 10",
              "hint": "Faixa inicial da escala única",
              "items": [
                {
                  "code": "N-1",
                  "label": "Nível 1"
                },
                {
                  "code": "N-2",
                  "label": "Nível 2"
                },
                {
                  "code": "N-3",
                  "label": "Nível 3"
                },
                {
                  "code": "N-4",
                  "label": "Nível 4"
                },
                {
                  "code": "N-5",
                  "label": "Nível 5"
                },
                {
                  "code": "N-6",
                  "label": "Nível 6"
                },
                {
                  "code": "N-7",
                  "label": "Nível 7"
                },
                {
                  "code": "N-8",
                  "label": "Nível 8"
                },
                {
                  "code": "N-9",
                  "label": "Nível 9"
                },
                {
                  "code": "N-10",
                  "label": "Nível 10"
                }
              ]
            },
            {
              "label": "Níveis 11 a 20",
              "hint": "Faixa intermediária da escala única",
              "items": [
                {
                  "code": "N-11",
                  "label": "Nível 11"
                },
                {
                  "code": "N-12",
                  "label": "Nível 12"
                },
                {
                  "code": "N-13",
                  "label": "Nível 13"
                },
                {
                  "code": "N-14",
                  "label": "Nível 14"
                },
                {
                  "code": "N-15",
                  "label": "Nível 15"
                },
                {
                  "code": "N-16",
                  "label": "Nível 16"
                },
                {
                  "code": "N-17",
                  "label": "Nível 17"
                },
                {
                  "code": "N-18",
                  "label": "Nível 18"
                },
                {
                  "code": "N-19",
                  "label": "Nível 19"
                },
                {
                  "code": "N-20",
                  "label": "Nível 20"
                }
              ]
            },
            {
              "label": "Níveis 21 a 30",
              "hint": "Faixa final da escala única (topo: Nível 30)",
              "items": [
                {
                  "code": "N-21",
                  "label": "Nível 21"
                },
                {
                  "code": "N-22",
                  "label": "Nível 22"
                },
                {
                  "code": "N-23",
                  "label": "Nível 23"
                },
                {
                  "code": "N-24",
                  "label": "Nível 24"
                },
                {
                  "code": "N-25",
                  "label": "Nível 25"
                },
                {
                  "code": "N-26",
                  "label": "Nível 26"
                },
                {
                  "code": "N-27",
                  "label": "Nível 27"
                },
                {
                  "code": "N-28",
                  "label": "Nível 28"
                },
                {
                  "code": "N-29",
                  "label": "Nível 29"
                },
                {
                  "code": "N-30",
                  "label": "Nível 30"
                }
              ]
            }
          ],
          "stepRuleSameGroup": {
            "titulo": "Progressão por Tempo de Serviço (+1 nível/ano)",
            "regra": "Avanço de +1 nível por ano de efetivo exercício com avaliação de desempenho e aperfeiçoamento de 20h a 40h (arts. 19–22).",
            "artigos": "Arts. 14 e 19–22 da Lei nº 13.236/2024"
          },
          "stepRuleNextGroup": {
            "titulo": "Progressão por Titulação (art. 27)",
            "regra": "Concede avanços adicionais na escala de 30 níveis: Graduação (+4 níveis), Especialização (+5 níveis), 2ª Graduação (+6 níveis) e Mestrado (+7 níveis), conforme o art. 27.",
            "artigos": "Art. 27 da Lei nº 13.236/2024"
          },
          "comoLer": {
            "steps": "N-1 → N-30 | escala única contínua com avanço anual por tempo (+1) e saltos por titulação (art. 27: +4 a +7 níveis)."
          }
        }
      ]
    },
    "tjpb": {
      "status": "confirmada",
      "type": "subgroups",
      "conferidoEm": "01/12/2026",
      "selectorLabel": "Selecione o regime de referência do TJPB (Lei nº 14.572/2026 vigente vs. Lei nº 9.586/2011 anterior/transitória)",
      "estruturaResumo": "Lei nº 14.572/2026 em vigor desde a publicação (DOE 27/06/2026; repub. 18/07/2026, art. 105): 17 padrões (A-I → D-II) e interstício imediato de 18 meses (art. 100), com cronograma diferenciado de implantação e efeitos financeiros entre out/2026 e dez/2029.",
      "notaEscopo": "Vigência × implantação e efeitos na Lei nº 14.572/2026: (1) Entrada em vigor imediata na publicação — sancionada em 26/06/2026, publicada no DOE de 27/06/2026 e republicada em 18/07/2026 (art. 105), com criação da Classe D (arts. 6º, § 2º e 99) e redução imediata do interstício para 18 meses, revogando o antigo interstício de 2 anos da Lei nº 9.586/2011 (art. 100), mantidos provisoriamente apenas critérios e procedimentos operacionais compatíveis até novas resoluções do TJPB; (2) Out/2026: coluna inicial 'Atual (Out/26)' das tabelas do Anexo II (já com D-I e D-II); (3) Jan/2027: implantação, com reflexos financeiros, do reposicionamento extraordinário em +1 padrão na mesma classe ou promoção V→I seguinte, preservadas as datas individuais de interstício e excetuado o estágio probatório (art. 87 e art. 101, II); (4) Mar e Dez de 2027, 2028 e 2029: reajustes remuneratórios escalonados (Analista +2% mar/+8% dez; Técnico, Auxiliar e Oficial de Justiça +2% mar/+6% dez — art. 101, I e IV–VI, e Anexo II); (5) Dez/2027, Dez/2028 e Dez/2029: escalonamento da Gratificação de Gabinete para Analista (79% até nov/2027; 78% dez/2027–nov/2028; 77% dez/2028–nov/2029; 75% a partir de dez/2029 — art. 59, § 2º, I); (6) Out/2029: início de incidência dos novos percentuais do Adicional de Qualificação do art. 66 (art. 97 — com erro material de remissão ao 'art. 67' — e art. 101, III).",
      "fonteTitulo": "Lei nº 14.572/2026 (DOE 27/06/2026; repub. 18/07/2026) e Lei nº 9.586/2011 (referência transitória do art. 100)",
      "fonteUrl": "https://sapl.al.pb.leg.br/norma/19017",
      "fontesAdicionais": [
        {
          "titulo": "Lei nº 9.586/2011 (PCCR anterior — transição operacional compatível pelo art. 100)",
          "url": "https://sapl.al.pb.leg.br/norma/10336"
        }
      ],
      "subgroups": [
        {
          "id": "tjpb-2027",
          "shortLabel": "PCCR vigente (Lei 14.572/2026 · 17 padrões)",
          "label": "PCCR vigente desde 27/06/2026 · Lei nº 14.572/2026 (Classes A–C I–V + Classe D I–II = 17 posições)",
          "type": "steps",
          "cargosAbrangidos": "Servidores efetivos do Poder Judiciário da Paraíba: Analista Judiciário, Oficial de Justiça (nível médio para atuais ocupantes e nível superior para futuros concursos — art. 102), Técnico Judiciário e Auxiliar Judiciário (art. 6º e Anexos I–II).",
          "estruturaResumo": "4 classes totalizando 17 padrões sequenciais: Classes A, B e C (padrões I–V cada) + nova Classe D (padrões I e II — arts. 6º, § 2º e 99).",
          "groups": [
            {
              "label": "Classe A",
              "hint": "Ingresso · Padrões I a V",
              "items": [
                {
                  "code": "A-I",
                  "label": "Padrão I"
                },
                {
                  "code": "A-II",
                  "label": "Padrão II"
                },
                {
                  "code": "A-III",
                  "label": "Padrão III"
                },
                {
                  "code": "A-IV",
                  "label": "Padrão IV"
                },
                {
                  "code": "A-V",
                  "label": "Padrão V"
                }
              ]
            },
            {
              "label": "Classe B",
              "hint": "Padrões I a V",
              "items": [
                {
                  "code": "B-I",
                  "label": "Padrão I"
                },
                {
                  "code": "B-II",
                  "label": "Padrão II"
                },
                {
                  "code": "B-III",
                  "label": "Padrão III"
                },
                {
                  "code": "B-IV",
                  "label": "Padrão IV"
                },
                {
                  "code": "B-V",
                  "label": "Padrão V"
                }
              ]
            },
            {
              "label": "Classe C",
              "hint": "Padrões I a V",
              "items": [
                {
                  "code": "C-I",
                  "label": "Padrão I"
                },
                {
                  "code": "C-II",
                  "label": "Padrão II"
                },
                {
                  "code": "C-III",
                  "label": "Padrão III"
                },
                {
                  "code": "C-IV",
                  "label": "Padrão IV"
                },
                {
                  "code": "C-V",
                  "label": "Padrão V"
                }
              ]
            },
            {
              "label": "Classe D",
              "hint": "Nova classe final (arts. 6º, § 2º e 99) · Padrões I e II",
              "items": [
                {
                  "code": "D-I",
                  "label": "Padrão I"
                },
                {
                  "code": "D-II",
                  "label": "Padrão II"
                }
              ]
            }
          ],
          "stepRuleSameGroup": {
            "titulo": "Progressão Funcional (tempo ou tempo + merecimento)",
            "regra": "Por tempo de efetivo exercício (padrões I a V): interstício de 18 meses + requisitos em resolução (art. 26, I). Por tempo combinado com merecimento (especificamente na passagem do Padrão IV para o Padrão V): interstício de 15 meses + mínimo de 70% na avaliação de desempenho + capacitação mínima de 24h/ano e 30h no interstício (art. 26, II e § 1º). Interstício de 18 meses aplicável desde a publicação (art. 100).",
            "artigos": "Arts. 6º, 21–27 e 100 da Lei nº 14.572/2026"
          },
          "stepRuleNextGroup": {
            "titulo": "Promoção (do Padrão V para o Padrão I da classe seguinte)",
            "regra": "Passagem do Padrão V para o Padrão I da classe imediatamente superior (A-V→B-I, B-V→C-I, C-V→D-I) mediante interstício de 18 meses em relação à progressão anterior + avaliação formal de desempenho + curso de aperfeiçoamento na forma de resolução (art. 28 e art. 100).",
            "artigos": "Arts. 28, 99, 100 e Anexo II da Lei nº 14.572/2026"
          },
          "comoLer": {
            "steps": "A-I → A-V → B-I → B-V → C-I → C-V → D-I → D-II | Lei nº 14.572/2026 em vigor desde 27/06/2026 (interstício imediato de 18 meses); reposicionamento em jan/2027, reajustes mar/dez 2027–2029 e novo AQ em out/2029."
          },
          "fonteTitulo": "Lei nº 14.572/2026 (arts. 6º, 21–28, 59, 66, 87, 97, 99–102, 105–106 e Anexo II — DOE 27/06/2026; repub. 18/07/2026)",
          "fonteUrl": "https://sapl.al.pb.leg.br/norma/19017"
        },
        {
          "id": "tjpb-2026",
          "shortLabel": "PCCR anterior / transição (Lei 9.586/2011 · 15 padrões)",
          "label": "PCCR anterior e transição operacional · Lei nº 9.586/2011 (Classes A–C × Padrões I–V = 15 posições)",
          "type": "steps",
          "cargosAbrangidos": "Servidores efetivos do Poder Judiciário da Paraíba (Analista Judiciário, Oficial de Justiça, Técnico Judiciário e Auxiliar Judiciário) na estrutura histórica da Lei nº 9.586/2011.",
          "estruturaResumo": "3 classes (A, B, C) × 5 padrões (I a V) = 15 posições em trilha sequencial contínua (A-I → C-V), anterior à criação da Classe D.",
          "notaEscopo": "Regra de transição (art. 100 da Lei nº 14.572/2026): critérios, procedimentos e requisitos operacionais das normas anteriores compatíveis permanecem aplicáveis apenas até a edição das novas resoluções regulamentares do TJPB — estando já revogado desde 27/06/2026 o antigo interstício de 2 anos (24 meses), substituído imediatamente pelo interstício de 18 meses.",
          "groups": [
            {
              "label": "Classe A",
              "hint": "Ingresso · Padrões I a V",
              "items": [
                {
                  "code": "A-I",
                  "label": "Padrão I"
                },
                {
                  "code": "A-II",
                  "label": "Padrão II"
                },
                {
                  "code": "A-III",
                  "label": "Padrão III"
                },
                {
                  "code": "A-IV",
                  "label": "Padrão IV"
                },
                {
                  "code": "A-V",
                  "label": "Padrão V"
                }
              ]
            },
            {
              "label": "Classe B",
              "hint": "Intermediária · Padrões I a V",
              "items": [
                {
                  "code": "B-I",
                  "label": "Padrão I"
                },
                {
                  "code": "B-II",
                  "label": "Padrão II"
                },
                {
                  "code": "B-III",
                  "label": "Padrão III"
                },
                {
                  "code": "B-IV",
                  "label": "Padrão IV"
                },
                {
                  "code": "B-V",
                  "label": "Padrão V"
                }
              ]
            },
            {
              "label": "Classe C",
              "hint": "Topo no PCCR anterior (Lei nº 9.586/2011) · Padrões I a V",
              "items": [
                {
                  "code": "C-I",
                  "label": "Padrão I"
                },
                {
                  "code": "C-II",
                  "label": "Padrão II"
                },
                {
                  "code": "C-III",
                  "label": "Padrão III"
                },
                {
                  "code": "C-IV",
                  "label": "Padrão IV"
                },
                {
                  "code": "C-V",
                  "label": "Padrão V"
                }
              ]
            }
          ],
          "stepRuleSameGroup": {
            "titulo": "Progressão Funcional (regra histórica da Lei nº 9.586/2011)",
            "regra": "No texto original da Lei nº 9.586/2011 (art. 8º), a passagem para o padrão seguinte na mesma classe exigia interstício de 2 anos e critérios fixados em resolução. Atenção: o interstício de 2 anos foi revogado pelo art. 100 da Lei nº 14.572/2026 (passando a 18 meses desde 27/06/2026).",
            "artigos": "Arts. 5º e 7º–10 da Lei nº 9.586/2011 c/c art. 100 da Lei nº 14.572/2026"
          },
          "stepRuleNextGroup": {
            "titulo": "Promoção (regra histórica da Lei nº 9.586/2011)",
            "regra": "No texto original da Lei nº 9.586/2011 (art. 11), a passagem do Padrão V para o Padrão I da classe seguinte (A-V → B-I; B-V → C-I) exigia interstício de 2 anos + avaliação formal de desempenho + curso de aperfeiçoamento em resolução. Atenção: o interstício passou imediatamente a 18 meses (art. 100 da Lei nº 14.572/2026).",
            "artigos": "Art. 11 da Lei nº 9.586/2011 c/c art. 100 da Lei nº 14.572/2026"
          },
          "comoLer": {
            "steps": "A-I → A-V (Progressão) → B-I (Promoção) → B-V → C-I (Promoção) → C-V | grade histórica da Lei nº 9.586/2011 (interstício de 2 anos já revogado pelo art. 100 da Lei nº 14.572/2026)."
          },
          "fonteTitulo": "Lei nº 9.586/2011 (arts. 2º, 5º e 7º–11 — transição operacional delimitada pelo art. 100 da Lei nº 14.572/2026)",
          "fonteUrl": "https://sapl.al.pb.leg.br/norma/10336"
        }
      ]
    },
    "uepb-docentes": {
      "status": "confirmada",
      "type": "matrix",
      "verticalRule": "uepb-docentes",
      "cellJoin": " · ",
      "conferidoEm": "01/12/2026",
      "cargosAbrangidos": "Magistério Superior da UEPB (Professor Graduado, Professor Mestre, Professor Doutor e Professor Doutor Associado — arts. 5º–11).",
      "estruturaResumo": "4 classes de progressão (Graduado a Doutor Associado) × 4 níveis (A a D) = 16 posições + classe apartada Professor Doutor Pleno (Nível Único, provimento exclusivo por concurso público).",
      "notaEscopo": "Regras próprias da carreira docente (arts. 8º–10): (1) a passagem Graduado → Mestre → Doutor por titulação posiciona o docente sempre no Nível A da nova classe (art. 9º, par. único); (2) o acesso a Doutor Associado exige estar no Nível D da classe Doutor há pelo menos 2 anos + defesa perante banca examinadora (art. 10), ingressando no Nível A de Associado; (3) a classe Professor Doutor Pleno (Nível Único, limite de 10% por departamento) é provida exclusivamente por concurso público (art. 8º), não decorrendo de progressão interna.",
      "classes": [
        {
          "code": "Associado",
          "hint": "Doutor Associado (Doutor-D ≥2a + banca)"
        },
        {
          "code": "Doutor",
          "hint": "Professor Doutor (título de Doutor)"
        },
        {
          "code": "Mestre",
          "hint": "Professor Mestre (título de Mestre)"
        },
        {
          "code": "Graduado",
          "hint": "Professor Graduado (ingresso)"
        }
      ],
      "niveis": [
        "A",
        "B",
        "C",
        "D"
      ],
      "horizontal": {
        "titulo": "Progressão entre Níveis (A → D)",
        "eixo": "Passagem de um nível ao seguinte (A → D) na mesma classe",
        "regra": "Interstício mínimo de 2 anos no nível anterior + aprovação de memorial/avaliação de pontuação acadêmica (ensino, pesquisa, extensão e gestão — art. 11).",
        "artigos": "Art. 11 da Lei nº 8.441/2007"
      },
      "vertical": {
        "titulo": "Progressão entre Classes (Titulação / Banca)",
        "eixo": "Mudança de classe sempre para o Nível A da classe superior",
        "regra": "Graduado → Mestre → Doutor mediante apresentação de diploma de Mestrado/Doutorado, sempre posicionando no Nível A da classe subsequente (art. 9º, par. único). Doutor → Doutor Associado exige permanência mínima de 2 anos no Nível D de Doutor + avaliação por banca examinadora (art. 10).",
        "artigos": "Arts. 5º–10 da Lei nº 8.441/2007"
      },
      "comoLer": {
        "horizontal": "Mestre · A → Mestre · B | avanço de nível na mesma classe após 2 anos + pontuação.",
        "vertical": "Mestre · B → Doutor · A (titulação) | Doutor · D → Associado · A (2 anos em D + banca)."
      },
      "fonteTitulo": "Lei nº 8.441/2007 (arts. 5º–11), Lei nº 9.240/2010 e Lei nº 10.279/2014 (Anexo I)",
      "fonteUrl": "https://sapl.al.pb.leg.br/norma/8857"
    },
    "uepb-tecnicos": {
      "status": "confirmada",
      "type": "subgroups",
      "conferidoEm": "01/12/2026",
      "selectorLabel": "Selecione sua Classe de ingresso na UEPB (Técnicos Administrativos)",
      "estruturaResumo": "3 classes independentes de concurso público (sem passagem entre A, B e C — art. 12): Classe A (5×15), Classe B (3×15) e Classe C (Nível Único, Ref. 1–15).",
      "notaEscopo": "Atenção à terminologia legal própria da UEPB (art. 11 da Lei nº 8.442/2007): a lei chama de 'Progressão Vertical' a mudança de Referência Salarial (1 → 15, por tempo de serviço a cada 4 anos + PAD) e de 'Progressão Horizontal' a mudança de Nível dentro da Classe (I → V na A; I → III na B, por escolaridade). Não existe transposição entre as Classes A, B e C (ingresso exclusivo por concurso público — art. 12).",
      "fonteTitulo": "Lei nº 8.442/2007 (arts. 3º–6º e 11–12), Lei nº 9.240/2010 e Lei nº 10.279/2014 (Anexo II)",
      "fonteUrl": "https://sapl.al.pb.leg.br/norma/8858",
      "fontesAdicionais": [
        {
          "titulo": "Lei nº 9.240/2010 (reestruturação UEPB)",
          "url": "https://sapl.al.pb.leg.br/norma/11151"
        }
      ],
      "subgroups": [
        {
          "id": "uepb-tec-a",
          "shortLabel": "Classe A (Fundamental · 5×15)",
          "label": "Classe A · 26 funções de ingresso em Nível Fundamental incompleto (5 Níveis × 15 Referências)",
          "type": "matrix",
          "cornerVLabel": "↑ Nível (Horiz. na lei)",
          "cornerHLabel": "Referência (Vert. na lei) →",
          "cargosAbrangidos": "26 funções da Classe A (ingresso: Ensino Fundamental incompleto — art. 4º e Anexo I da Lei nº 8.442/2007).",
          "estruturaResumo": "5 níveis de escolaridade (I a V) × 15 referências salariais (1 a 15) = 75 posições.",
          "classes": [
            {
              "code": "V",
              "hint": "Nível V (escolaridade)"
            },
            {
              "code": "IV",
              "hint": "Nível IV (escolaridade)"
            },
            {
              "code": "III",
              "hint": "Nível III (escolaridade)"
            },
            {
              "code": "II",
              "hint": "Nível II (escolaridade)"
            },
            {
              "code": "I",
              "hint": "Nível I (ingresso)"
            }
          ],
          "niveis": [
            "1",
            "2",
            "3",
            "4",
            "5",
            "6",
            "7",
            "8",
            "9",
            "10",
            "11",
            "12",
            "13",
            "14",
            "15"
          ],
          "horizontal": {
            "titulo": "Progressão Vertical (Referência 1 → 15 na lei)",
            "eixo": "Avanço de referência salarial (1 → 15) no mesmo nível",
            "regra": "Interstício de 4 anos de efetivo exercício + aprovação no Processo de Avaliação de Desempenho (PAD), na denominação do art. 11 da Lei nº 8.442/2007.",
            "artigos": "Art. 11 da Lei nº 8.442/2007"
          },
          "vertical": {
            "titulo": "Progressão Horizontal (Nível I → V na lei)",
            "eixo": "Mudança de nível de escolaridade (I → V) na Classe A",
            "regra": "Concedida mediante comprovação de elevação de escolaridade dentro dos 5 níveis previstos para a Classe A (art. 11), vedada mudança para Classe B ou C sem concurso (art. 12).",
            "artigos": "Arts. 6º, 11 e 12 da Lei nº 8.442/2007"
          },
          "comoLer": {
            "horizontal": "I-1 → I-2 | avanço de referência salarial a cada 4 anos + PAD (eixo horizontal da grade; denominado 'Vertical' na lei).",
            "vertical": "I-1 → II-1 | elevação de nível por escolaridade na Classe A (denominado 'Horizontal' na lei)."
          }
        },
        {
          "id": "uepb-tec-b",
          "shortLabel": "Classe B (Médio · 3×15)",
          "label": "Classe B · 18 funções de ingresso em Ensino Médio (3 Níveis × 15 Referências)",
          "type": "matrix",
          "cornerVLabel": "↑ Nível (Horiz. na lei)",
          "cornerHLabel": "Referência (Vert. na lei) →",
          "cargosAbrangidos": "18 funções da Classe B (ingresso: Ensino Médio completo — art. 4º e Anexo I da Lei nº 8.442/2007).",
          "estruturaResumo": "3 níveis de escolaridade (I a III) × 15 referências salariais (1 a 15) = 45 posições.",
          "classes": [
            {
              "code": "III",
              "hint": "Nível III (escolaridade)"
            },
            {
              "code": "II",
              "hint": "Nível II (escolaridade)"
            },
            {
              "code": "I",
              "hint": "Nível I (ingresso)"
            }
          ],
          "niveis": [
            "1",
            "2",
            "3",
            "4",
            "5",
            "6",
            "7",
            "8",
            "9",
            "10",
            "11",
            "12",
            "13",
            "14",
            "15"
          ],
          "horizontal": {
            "titulo": "Progressão Vertical (Referência 1 → 15 na lei)",
            "eixo": "Avanço de referência salarial (1 → 15) no mesmo nível",
            "regra": "Interstício de 4 anos de efetivo exercício + aprovação no PAD (art. 11 da Lei nº 8.442/2007).",
            "artigos": "Art. 11 da Lei nº 8.442/2007"
          },
          "vertical": {
            "titulo": "Progressão Horizontal (Nível I → III na lei)",
            "eixo": "Mudança de nível de escolaridade (I → III) na Classe B",
            "regra": "Concedida mediante comprovação de elevação de escolaridade dentro dos 3 níveis da Classe B (art. 11), vedada mudança para Classe C sem concurso (art. 12).",
            "artigos": "Arts. 6º, 11 e 12 da Lei nº 8.442/2007"
          },
          "comoLer": {
            "horizontal": "I-1 → I-2 | avanço de referência salarial a cada 4 anos + PAD.",
            "vertical": "I-1 → II-1 → III-1 | elevação de nível por escolaridade dentro da Classe B."
          }
        },
        {
          "id": "uepb-tec-c",
          "shortLabel": "Classe C (Superior · Ref. 1–15)",
          "label": "Classe C · 21 funções de Nível Superior (Nível Único, Referências 1 a 15)",
          "type": "steps",
          "cargosAbrangidos": "21 funções de Nível Superior da Classe C (art. 4º e Anexo I da Lei nº 8.442/2007).",
          "estruturaResumo": "Nível Único em 15 referências salariais sequenciais (1 a 15). Pós-graduação gera gratificação específica (art. 11, § 5º), sem abrir novos níveis na matriz.",
          "groups": [
            {
              "label": "Nível Único · Referências 1 a 15",
              "hint": "Avanço salarial por tempo de serviço (4 anos) e PAD",
              "items": [
                {
                  "code": "Ref. 1",
                  "label": "Referência 1"
                },
                {
                  "code": "Ref. 2",
                  "label": "Referência 2"
                },
                {
                  "code": "Ref. 3",
                  "label": "Referência 3"
                },
                {
                  "code": "Ref. 4",
                  "label": "Referência 4"
                },
                {
                  "code": "Ref. 5",
                  "label": "Referência 5"
                },
                {
                  "code": "Ref. 6",
                  "label": "Referência 6"
                },
                {
                  "code": "Ref. 7",
                  "label": "Referência 7"
                },
                {
                  "code": "Ref. 8",
                  "label": "Referência 8"
                },
                {
                  "code": "Ref. 9",
                  "label": "Referência 9"
                },
                {
                  "code": "Ref. 10",
                  "label": "Referência 10"
                },
                {
                  "code": "Ref. 11",
                  "label": "Referência 11"
                },
                {
                  "code": "Ref. 12",
                  "label": "Referência 12"
                },
                {
                  "code": "Ref. 13",
                  "label": "Referência 13"
                },
                {
                  "code": "Ref. 14",
                  "label": "Referência 14"
                },
                {
                  "code": "Ref. 15",
                  "label": "Referência 15"
                }
              ]
            }
          ],
          "stepRuleSameGroup": {
            "titulo": "Progressão Vertical (Referências 1 → 15)",
            "regra": "Avanço de uma referência salarial para a seguinte a cada 4 anos de efetivo exercício + aprovação no PAD (art. 11). A titulação de pós-graduação na Classe C é incentivada mediante gratificação de titulação (art. 11, § 5º).",
            "artigos": "Art. 11 (e § 5º) da Lei nº 8.442/2007"
          },
          "comoLer": {
            "steps": "Ref. 1 → Ref. 15 | escala sequencial única na Classe C (a cada 4 anos + PAD); titulação adicional incide via gratificação."
          }
        }
      ]
    }
  },
  "siglaDescriptions": {
    "GAJ": "Grupo Apoio Judiciário da Administração Penitenciária",
    "ALPB": "Assembleia Legislativa da Paraíba",
    "SAT": "Grupo Servidores Civis da Área Tecnológica",
    "ACI": "Grupo Auditoria e Controle Interno",
    "CEHAP": "Companhia Estadual de Habitação Popular",
    "DPE-PB": "Defensoria Pública do Estado da Paraíba",
    "DETRAN-PB": "Departamento Estadual de Trânsito da Paraíba",
    "DPS": "Grupo Divulgação e Promoção",
    "FAP": "Grupo Fiscalização Agropecuária",
    "FUNAD": "Fundação Centro Integrado de Apoio à Pessoa com Deficiência",
    "FUNDAC": "Fundação Desenvolvimento da Criança e do Adolescente",
    "PB Saúde": "Fundação Paraibana de Gestão em Saúde",
    "IMEQ-PB": "Instituto de Metrologia e Qualidade Industrial da Paraíba",
    "INTERPA": "Instituto de Terras e Planejamento Agrícola da Paraíba",
    "JUCEP": "Junta Comercial do Estado da Paraíba",
    "MPPB": "Ministério Público da Paraíba",
    "LC 58/2003": "Regime Jurídico dos Servidores Públicos Civis da Paraíba",
    "OSPB": "Orquestra Sinfônica da Paraíba",
    "ATI": "Grupo Outras Atividades Auxiliares",
    "ANS": "Grupo Outras Atividades de Nível Superior",
    "GPC": "Grupo Polícia Civil",
    "PMPB / CBMPB": "Polícia Militar e Corpo de Bombeiros Militar da Paraíba",
    "PPGG": "Grupo Políticas Públicas e Gestão Governamental",
    "PGE-PB": "Procuradoria-Geral do Estado da Paraíba",
    "MAG": "Grupo Magistério / Profissionais da Educação",
    "SEI": "Grupo Serviços de Informática",
    "SSA": "Grupo Serviços de Saúde",
    "SFT": "Grupo Servidores Fiscais Tributários",
    "SUPLAN": "Superintendência de Obras do Plano de Desenvolvimento do Estado",
    "AST": "Grupo Técnicos Administrativos",
    "TCE-PB": "Tribunal de Contas do Estado da Paraíba",
    "TJPB": "Tribunal de Justiça da Paraíba",
    "UEPB": "Universidade Estadual da Paraíba"
  },
  "glossary": [
    {
      "termo": "PCCR",
      "categoria": "Carreira",
      "definicao": "Plano de Cargos, Carreira e Remuneração. É a lei (ou conjunto de leis) que define os cargos, requisitos de ingresso, regras de evolução e estrutura remuneratória de uma carreira pública."
    },
    {
      "termo": "Vencimento básico",
      "categoria": "Remuneração",
      "definicao": "Valor-base fixado em lei para o cargo, classe e nível de referência. Pode ser acrescido de gratificações, adicionais ou parcelas indenizatórias conforme a legislação da carreira."
    },
    {
      "termo": "Subsídio",
      "categoria": "Remuneração",
      "definicao": "Modalidade de remuneração paga em parcela única, vedado o acréscimo de gratificações ou adicionais comuns, salvo parcelas indenizatórias ou exceções constitucionais."
    },
    {
      "termo": "Total com parcelas",
      "categoria": "Remuneração",
      "definicao": "Soma publicada pela fonte oficial que reúne vencimento básico e parcelas adicionais (como representação, gratificação de risco, produtividade ou auxílio-alimentação). Não deve ser comparada diretamente a tabelas que informam apenas o vencimento básico."
    },
    {
      "termo": "Reajuste linear",
      "categoria": "Remuneração",
      "definicao": "Percentual de revisão geral aplicado em lei sobre tabelas existentes (como os +10% da Lei nº 14.381/2026). Quando não há republicação de tabela nominal consolidada, o valor exato depende de conferência na lei-base e no órgão."
    },
    {
      "termo": "Classe",
      "categoria": "Evolução",
      "definicao": "Agrupamento vertical dentro de uma carreira (geralmente indicado por letras, como A, B, C, D, E, conforme o plano específico). A mudança de classe costuma ocorrer por promoção (titulação, qualificação ou mérito)."
    },
    {
      "termo": "Nível ou Referência",
      "categoria": "Evolução",
      "definicao": "Degrau horizontal dentro de uma mesma classe (geralmente indicado por algarismos romanos, como I a VII, ou números, conforme a lei do plano). O avanço de nível costuma ocorrer por tempo de serviço (interstício) e avaliação de desempenho."
    },
    {
      "termo": "Progressão horizontal e vertical",
      "categoria": "Evolução",
      "definicao": "Progressão horizontal é a mudança de nível/referência dentro da mesma classe. Progressão vertical (ou promoção) é a passagem para outra classe superior, geralmente exigindo qualificação, titulação ou critério específico previsto na lei da carreira."
    },
    {
      "termo": "Interstício",
      "categoria": "Evolução",
      "definicao": "Tempo mínimo de efetivo exercício exigido em lei para que o servidor possa concorrer a uma nova progressão ou promoção."
    },
    {
      "termo": "AED e Estágio Probatório",
      "categoria": "Evolução",
      "definicao": "Estágio probatório é o período inicial (em regra 3 anos) de avaliação para aquisição de estabilidade no cargo efetivo. AED é a Avaliação Especial ou Periódica de Desempenho exigida pela legislação."
    },
    {
      "termo": "ADI 7.218/PB (STF)",
      "categoria": "Legislação",
      "definicao": "Ação Direta de Inconstitucionalidade julgada pelo Supremo Tribunal Federal que declarou inconstitucionalidade parcial (com modulação de 24 meses) de dispositivos sobre cargos jurídicos em cinco entidades estaduais (DETRAN, FUNAD, IMEQ, JUCEP e SUPLAN), preservando a UEPB em condição distinta e reafirmando a exclusividade da PGE-PB (art. 132 da CF)."
    },
    {
      "termo": "SEAD · DEREH · GEDIV",
      "categoria": "Institucional",
      "definicao": "Secretaria de Estado da Administração (SEAD), Diretoria Executiva de Recursos Humanos (DEREH) e Gerência Executiva de Concessão de Direitos e Vantagens (GEDIV)."
    }
  ]
};

  global.PCCR_DATA = PCCR_DATA;
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = PCCR_DATA;
  }
})(typeof window !== 'undefined' ? window : globalThis);