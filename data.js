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
        "classes": ["E", "D", "C", "B", "A"],
        "niveis": ["I", "II", "III", "IV", "V", "VI", "VII"]
      }
    }
  },
  "progressionStructures": {
    "sat": {
      "type": "matrix",
      "conferidoEm": "01/12/2026",
      "cargosAbrangidos": "Engenheiro, Engenheiro Agrônomo, Químico, Arquiteto, Tecnólogo em Cooperativismo, Zootecnista, Geólogo e Geógrafo (Administração Direta — mesma estrutura).",
      "estruturaResumo": "5 classes (A a E) × 7 níveis de referência (I a VII) = 35 posições.",
      "classes": [
        { "code": "E", "hint": "Doutorado" },
        { "code": "D", "hint": "Mestrado" },
        { "code": "C", "hint": "Especialização (≥ 360h)" },
        { "code": "B", "hint": "Graduação + Aperfeiçoamento" },
        { "code": "A", "hint": "Graduação (ingresso)" }
      ],
      "niveis": ["I", "II", "III", "IV", "V", "VI", "VII"],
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
    "ast": {
      "type": "matrix",
      "conferidoEm": "01/12/2026",
      "cargosAbrangidos": "Técnico Administrativo — Grupo Ocupacional AST (cargo único, jornada de 40h semanais — art. 15).",
      "estruturaResumo": "6 classes (A a F) × 7 níveis de referência (I a VII) = 42 posições.",
      "classes": [
        { "code": "F", "hint": "Mestrado compatível" },
        { "code": "E", "hint": "Especialização compatível" },
        { "code": "D", "hint": "Graduação compatível" },
        { "code": "C", "hint": "Médio/Técnico + 240h" },
        { "code": "B", "hint": "Médio/Técnico + 160h" },
        { "code": "A", "hint": "Nível Médio ou Técnico (ingresso)" }
      ],
      "niveis": ["I", "II", "III", "IV", "V", "VI", "VII"],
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
      "fonteTitulo": "Lei Estadual nº 14.386/2026 (arts. 8º–10, 15 e 18–25) e Tabela Padrão SEAD/PB 2026 (págs. 17–18)",
      "fonteUrl": "https://sapl.al.pb.leg.br/norma/18744"
    },
    "ppgg": {
      "type": "matrix",
      "conferidoEm": "01/12/2026",
      "cargosAbrangidos": "Técnico em Políticas Públicas e Gestão Governamental — Grupo PPGG-1100 (carreira única).",
      "estruturaResumo": "5 classes (A a E) × 7 níveis de referência (I a VII) = 35 posições.",
      "classes": [
        { "code": "E", "hint": "Doutorado (defesa de tese)" },
        { "code": "D", "hint": "Mestrado (defesa de dissertação)" },
        { "code": "C", "hint": "Especialização (≥ 360h)" },
        { "code": "B", "hint": "Aperfeiçoamento (≥ 280h)" },
        { "code": "A", "hint": "Graduação (ingresso)" }
      ],
      "niveis": ["I", "II", "III", "IV", "V", "VI", "VII"],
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
      "fonteTitulo": "Lei Estadual nº 8.435/2007 (arts. 6º e 12–16) e Tabela Padrão SEAD/PB 2026 (p. 13)",
      "fonteUrl": "https://sapl.al.pb.leg.br/norma/8824"
    },
    "aci": {
      "type": "matrix",
      "conferidoEm": "01/12/2026",
      "cargosAbrangidos": "Auditor de Contas Públicas / Auditor de Controle Interno (quadro efetivo ACI-1800, excluídas funções/gerências em comissão).",
      "estruturaResumo": "7 classes (A a G) × 7 níveis de referência (I a VII) = 49 posições.",
      "notaEscopo": "A Lei nº 8.698/2008 denomina ambas as modalidades como 'Promoção Funcional' (Horizontal e Vertical). A estrutura A–G × I–VII foi confirmada também na Tabela de Subsídio SEAD/PB 2026 (págs. 10–11).",
      "classes": [
        { "code": "G", "hint": "Classe G (topo)" },
        { "code": "F", "hint": "Classe F" },
        { "code": "E", "hint": "Classe E" },
        { "code": "D", "hint": "Classe D" },
        { "code": "C", "hint": "Classe C" },
        { "code": "B", "hint": "Após estágio probatório" },
        { "code": "A", "hint": "Nível Superior (ingresso)" }
      ],
      "niveis": ["I", "II", "III", "IV", "V", "VI", "VII"],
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
        "artigos": "Arts. 5º, 8º e 10 da Lei nº 8.698/2008"
      },
      "comoLer": {
        "horizontal": "A-I → A-II | mesma classe, próximo nível de referência.",
        "vertical": "A-I → B-I (ou salto previsto no art. 10) | mudança de classe mantendo o mesmo nível."
      },
      "fonteTitulo": "Lei Estadual nº 8.698/2008 (arts. 5º e 8º–10) e Tabela Padrão SEAD/PB 2026 (págs. 10–11)",
      "fonteUrl": "https://sapl.al.pb.leg.br/norma/9120"
    },
    "gaj": {
      "type": "matrix",
      "conferidoEm": "01/12/2026",
      "cargosAbrangidos": "Agente de Segurança Penitenciária / Policial Penal — Grupo Ocupacional GAJ-1700 (códigos 1701 a 1705).",
      "estruturaResumo": "5 classes (A a E) × 7 níveis de referência (I a VII) = 35 posições.",
      "notaEscopo": "A Lei nº 11.359/2019 denomina a mudança de classe como 'Progressão Funcional Vertical' (arts. 19–20, condicionada a vagas por classe) e a mudança de nível como 'Promoção Funcional Horizontal' (arts. 21–22).",
      "classes": [
        { "code": "E", "hint": "Pós-Graduação" },
        { "code": "D", "hint": "Graduação" },
        { "code": "C", "hint": "Superior / Tecnólogo" },
        { "code": "B", "hint": "Médio + qualificação" },
        { "code": "A", "hint": "Nível Médio (ingresso)" }
      ],
      "niveis": ["I", "II", "III", "IV", "V", "VI", "VII"],
      "horizontal": {
        "titulo": "Promoção Funcional Horizontal",
        "eixo": "Mudança de nível de referência (I → VII) na mesma classe",
        "regra": "Interstício de 5 anos de efetivo exercício em cada nível + avaliação de desempenho satisfatória + cursos de capacitação (mínimo 40h), observadas as ressalvas dos §§ 1º e 2º do art. 22.",
        "artigos": "Arts. 21 e 22 da Lei nº 11.359/2019"
      },
      "vertical": {
        "titulo": "Progressão Funcional Vertical",
        "eixo": "Mudança de classe (A → E) mantendo o mesmo nível",
        "regra": "Baseada em titulação (art. 5º), após estágio probatório e condicionada à quantidade de vagas ofertadas por classe: 5 anos da Classe A para B (incluído probatório) e mínimo de 2 anos para classes subsequentes.",
        "artigos": "Arts. 5º, 18, 19 e 20 da Lei nº 11.359/2019"
      },
      "comoLer": {
        "horizontal": "A-I → A-II | mesma classe, próximo nível de referência.",
        "vertical": "A-I → B-I | próxima classe (respeitadas vagas e requisitos), mantendo o nível."
      },
      "fonteTitulo": "Lei Estadual nº 11.359/2019 (arts. 4º–5º e 18–22) e Tabela Padrão SEAD/PB 2026 (págs. 9–10)",
      "fonteUrl": "https://sapl.al.pb.leg.br/norma/13275"
    },
    "ospb": {
      "type": "matrix",
      "conferidoEm": "01/12/2026",
      "cargosAbrangidos": "Quadro de Atividade Artística (ARS, 25h) e Quadro de Apoio Artístico (AA, 25h ou 40h) — ambos compartilham a mesma matriz A–E × I–VII (arts. 11–12).",
      "estruturaResumo": "5 classes (A a E) × 7 níveis de referência (I a VII) = 35 posições.",
      "notaEscopo": "Os dois quadros (ARS e AA) possuem tabelas de vencimentos distintas (Anexos III e IV) e áreas de formação específicas por cargo (art. 11, I–IV), mas compartilham a mesma matriz A–E × I–VII.",
      "classes": [
        { "code": "E", "hint": "Doutorado (área do cargo)" },
        { "code": "D", "hint": "Mestrado (área do cargo)" },
        { "code": "C", "hint": "Especialização (área do cargo)" },
        { "code": "B", "hint": "Nível Superior (área do cargo)" },
        { "code": "A", "hint": "Nível Médio" }
      ],
      "niveis": ["I", "II", "III", "IV", "V", "VI", "VII"],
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
        "artigos": "Arts. 11, 26–28 da Lei nº 14.407/2026"
      },
      "comoLer": {
        "horizontal": "A-I → A-II | mesma classe, próximo nível de referência.",
        "vertical": "A-I → B-I | próxima classe por titulação, mantendo o mesmo nível."
      },
      "fonteTitulo": "Lei Estadual nº 14.407/2026 (arts. 6º, 11–12, 16 e 22–28) e Tabela Padrão SEAD/PB 2026 (págs. 18–19)",
      "fonteUrl": "https://sapl.al.pb.leg.br/norma/18790"
    },
    "sei": {
      "type": "matrix",
      "conferidoEm": "01/12/2026",
      "cargosAbrangidos": "12 cargos efetivos do Grupo SEI-2000 (Consultores, Analistas, Nível Médio e Nível Fundamental — art. 4º), todos escalonados em 3 classes (A–C) × 7 níveis (I–VII).",
      "estruturaResumo": "3 classes (A a C) × 7 níveis de referência (I a VII) = 21 posições.",
      "notaEscopo": "Todos os 12 cargos compartilham a grade A–C × I–VII (art. 4º, §§ 2º–3º), mas o requisito de titulação para cada classe varia conforme o nível do cargo (Consultor: Esp./Mest./Dout.; Analista: Sup./Esp. 360h/Mest.; Médio: cursos 120h/200h).",
      "classes": [
        { "code": "C", "hint": "3ª classe (titulação/cursos conforme cargo)" },
        { "code": "B", "hint": "2ª classe (titulação/cursos conforme cargo)" },
        { "code": "A", "hint": "Classe inicial de ingresso" }
      ],
      "niveis": ["I", "II", "III", "IV", "V", "VI", "VII"],
      "horizontal": {
        "titulo": "Progressão Funcional Horizontal",
        "eixo": "Mudança de nível de referência (I → VII) na mesma classe",
        "regra": "Interstício de 5 anos em cada nível + avaliação de desempenho satisfatória + cursos de capacitação (mínimo 40h-aula não cumulativas; exigência perde eficácia se não houver oferta pelo Estado).",
        "artigos": "Art. 18 (e parágrafo único) da Lei nº 8.436/2007"
      },
      "vertical": {
        "titulo": "Progressão Funcional Vertical",
        "eixo": "Mudança de classe (A → C) mantendo o mesmo nível",
        "regra": "Após estágio probatório, com interstício de 5 anos por classe e comprovação da titulação/capacitação específica do cargo (arts. 14–16).",
        "artigos": "Arts. 11–16 da Lei nº 8.436/2007"
      },
      "comoLer": {
        "horizontal": "A-I → A-II | mesma classe, próximo nível de referência.",
        "vertical": "A-I → B-I | próxima classe conforme titulação do cargo, mantendo o nível."
      },
      "fonteTitulo": "Lei Estadual nº 8.436/2007 (arts. 4º, 9º e 11–18) e Tabela Padrão SEAD/PB 2026 (págs. 16–17)",
      "fonteUrl": "https://sapl.al.pb.leg.br/media/sapl/public/normajuridica/2007/8825/8825_texto_integral.pdf"
    },
    "dps": {
      "type": "matrix",
      "conferidoEm": "01/12/2026",
      "cargosAbrangidos": "Áreas de Jornalismo, Publicidade e Propaganda (nível superior) e Serviços Técnicos (nível médio) — todos os 12 cargos compartilham a grade A–C × I–VII (art. 5º).",
      "estruturaResumo": "3 classes (A a C) × 7 níveis de referência (I a VII) = 21 posições.",
      "notaEscopo": "As áreas de Nível Superior e de Serviços Técnicos possuem tabelas de vencimentos separadas na SEAD (pág. 13), mas compartilham a mesma estrutura A–C × I–VII.",
      "classes": [
        { "code": "C", "hint": "Classe C (topo)" },
        { "code": "B", "hint": "Classe B" },
        { "code": "A", "hint": "Classe A (ingresso)" }
      ],
      "niveis": ["I", "II", "III", "IV", "V", "VI", "VII"],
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
      "fonteTitulo": "Lei Estadual nº 7.956/2006 (arts. 4º–5º, 8º e 10–15) e Tabela Padrão SEAD/PB 2026 (p. 13)",
      "fonteUrl": "https://sapl.al.pb.leg.br/norma/8105"
    },
    "cehap": {
      "type": "matrix",
      "conferidoEm": "01/12/2026",
      "cargosAbrangidos": "Empregados efetivos do Quadro Permanente CLT da CEHAP (Grupos de Engenharia/Arquitetura, Adm./Finanças, Jurídico, Apoio Técnico e Apoio Administrativo — art. 4º).",
      "estruturaResumo": "3 classes (A a C) × 7 níveis de referência (I a VII) = 21 posições.",
      "notaEscopo": "Todos os cargos do Quadro Permanente CLT compartilham a grade A–C × I–VII (art. 13, parágrafo único), variando a qualificação exigida por escolaridade (Superior: Esp. 360h / Mestrado; Médio: cursos ≥ 120h).",
      "classes": [
        { "code": "C", "hint": "Classe C (Mestrado / qualificação)" },
        { "code": "B", "hint": "Classe B (Esp. 360h / cursos 120h)" },
        { "code": "A", "hint": "Classe A (ingresso)" }
      ],
      "niveis": ["I", "II", "III", "IV", "V", "VI", "VII"],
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
      "fonteTitulo": "Lei Estadual nº 8.447/2008 (arts. 4º, 12–13 e 15–20 — DOE-PB 03/01/2008)",
      "fonteUrl": "https://cehap.pb.gov.br/anexos/RH-ControleInterno/LEI%20N%C2%BA%208.447-2008%20%20-%20PCCR%20CEHAP.pdf"
    },
    "pge": {
      "type": "linear",
      "conferidoEm": "01/12/2026",
      "cargosAbrangidos": "Procurador do Estado — códigos SEJ-301, SEJ-302 e SEJ-303 (carreira única).",
      "estruturaResumo": "Estrutura linear em 3 classes (sem desdobramento horizontal em níveis).",
      "steps": [
        { "code": "2ª Classe", "sub": "SEJ-301 · Ingresso na carreira" },
        { "code": "1ª Classe", "sub": "SEJ-302 · Promoção intermediária" },
        { "code": "Classe Especial", "sub": "SEJ-303 · Topo da carreira" }
      ],
      "modalidadeUnica": {
        "titulo": "Promoção entre classes (modalidade única)",
        "regra": "Acesso à classe imediatamente superior processado pelo Conselho Superior da PGE segundo critérios alternativos de antiguidade e merecimento (2/3 das vagas por merecimento), exigindo 2 anos de efetivo exercício na classe de origem.",
        "artigos": "Arts. 15, 30, 31 (§ 2º) e 32 da Lei Complementar nº 86/2008"
      },
      "comoLer": {
        "linear": "2ª Classe → 1ª Classe → Classe Especial | a carreira não possui níveis horizontais; o avanço ocorre apenas por promoção entre classes."
      },
      "fonteTitulo": "Lei Complementar Estadual nº 86/2008 (arts. 15 e 30–32) e Tabela Padrão SEAD/PB 2026 (p. 10)",
      "fonteUrl": "https://sapl.al.pb.leg.br/norma/9387"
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