/**
 * Base consolidada dos 34 registros mapeados no Portal PCCR da Paraíba (v4.0)
 * Consolidação legislativa geral: 01/12/2026 | Tabela Padrão SEAD/PB: 09/06/2026 | Levantamento documental: 21/08/2026
 * Fontes oficiais: SAPL/ALPB, DOE-PB, Portal da Transparência PB (SEAD) e portais institucionais dos órgãos
 */
(function (global) {
  'use strict';

  const PCCR_DATA = {
  "metadata": {
    "title": "PCCR da Paraíba | SEAD · DEREH · GEDIV",
    "version": "4.0.0",
    "baseDate": "2026-12-01",
    "baseDateBR": "01/12/2026",
    "seadTableDateBR": "09/06/2026",
    "driveAuditCutoffBR": "21/08/2026",
    "documentAuditDateBR": "21/08/2026",
    "totalPlans": 34,
    "governanceNote": "Estrutura editorial em 4 camadas alinhada às atribuições da GEDIV/DEREH/SEAD-PB (Decreto nº 41.415/2021, art. 56; Lei nº 13.099/2024).",
    "masterSourceTitle": "Tabela com o Padrão Remuneratório das Categorias Funcionais do Estado da Paraíba | 2026 (SEAD-PB, 09/06/2026)",
    "masterSourceUrl": "https://transparencia.pb.gov.br/upload/SADDES202637630A_95491254.pdf",
    "portalTransparenciaUrl": "https://transparencia.pb.gov.br/tabela-padrao-remuneratorio"
  },
  "transversalLaws": [
    {
      "numero": "Lei Complementar nº 58/2003",
      "data": "2003-12-30",
      "resumo": "Regime Jurídico dos Servidores Públicos Civis do Estado da Paraíba (Estatuto do Servidor).",
      "url": "https://sapl.al.pb.leg.br/norma/10035",
      "fonteNota": "SAPL/ALPB — ficha oficial da LC nº 58/2003"
    },
    {
      "numero": "Lei Complementar nº 190/2024",
      "data": "2024-01-22",
      "resumo": "Altera a LC nº 58/2003: amplia licença-maternidade, paternidade, adoção conjunta/uniparental, amamentação até 12 meses, alteração automática de férias e jornada (art. 19). Última LC alteradora da LC nº 58/2003 localizada no SAPL até 2026.",
      "url": "https://sapl.al.pb.leg.br/norma/16690",
      "fonteNota": "SAPL/ALPB — ficha oficial da LC nº 190/2024"
    },
    {
      "numero": "Decreto nº 41.415/2021 (art. 56)",
      "data": "2021-07-12",
      "resumo": "Regimento Interno da SEAD — disciplina as competências da Gerência Executiva de Concessão de Direitos e Vantagens (GEDIV) na Administração Direta. Publicado no DOE-PB de 13/07/2021 (listado no repositório oficial da ESPEP/SEAD-PB; decretos do Executivo não possuem ficha própria no SAPL/ALPB).",
      "url": "https://espep.pb.gov.br/institucional/legislacoes",
      "fonteNota": "Repositório oficial de Legislações ESPEP/SEAD-PB (DOE-PB 13/07/2021)"
    },
    {
      "numero": "Lei nº 13.099/2024",
      "data": "2024-03-14",
      "resumo": "Altera a Estrutura Organizacional Básica da SEAD — confirma a GEDIV na Diretoria Executiva de Recursos Humanos (DEREH) e detalha suas atribuições (art. 1º e Anexo IV, pág. 33).",
      "url": "https://sapl.al.pb.leg.br/norma/16721",
      "fonteNota": "SAPL/ALPB — ficha oficial com texto integral em PDF"
    },
    {
      "numero": "Lei nº 13.644/2025",
      "data": "2025-04-24",
      "resumo": "Reajuste geral linear de 5% a partir de 01/01/2025 e atualização do piso do magistério (+6,27%).",
      "url": "https://sapl.al.pb.leg.br/norma/17624",
      "fonteNota": "SAPL/ALPB — ficha oficial"
    },
    {
      "numero": "Lei nº 14.381/2026",
      "data": "2026-04-23",
      "resumo": "Reajuste geral linear de 10% a partir de 01/01/2026 (Administração Direta e Indireta) e menor vencimento estadual fixado em R$ 1.621,00.",
      "url": "https://sapl.al.pb.leg.br/norma/19111",
      "fonteNota": "SAPL/ALPB — ficha oficial"
    },
    {
      "numero": "Lei nº 14.406/2026",
      "data": "2026-05-07",
      "resumo": "Institui parcelas transitórias (PPI e PPR de R$ 380,00) em substituição à Bolsa Desempenho, com previsão legal de extinção em 01/01/2026 (Segurança/Fisco) e 01/06/2026 (Educação).",
      "url": "https://sapl.al.pb.leg.br/norma/18789",
      "fonteNota": "SAPL/ALPB — ficha oficial"
    }
  ],
  "fourLevelModel": [
    {
      "nivel": "Camada 1 · Identificação e enquadramento",
      "escopo": "Nome de consulta, denominação normativa, sigla, tipo de registro (plano civil, quadro especial, regime militar ou estatuto geral), órgão, cargos, regime jurídico e situação de vigência.",
      "criterioEditorial": "Exibe abertamente o estado documental de cada registro, separando o que está publicado do que depende de consolidação ou levantamento.",
      "status": "Ativo nos 34 registros"
    },
    {
      "nivel": "Camada 2 · Consulta remuneratória estruturada",
      "escopo": "Consulta por cargo/tabela, classe e nível/referência com distinção explícita entre vencimento básico, subsídio, total com parcelas, parcelas à parte, jornada confirmada e fonte oficial.",
      "criterioEditorial": "Nunca agrupa valores de naturezas diferentes sob o rótulo genérico de 'salário' nem soma automaticamente parcelas condicionadas ou tabelas judiciais.",
      "status": "19 tabelas nominais 2026 transcritas (42 subtabelas)"
    },
    {
      "nivel": "Camada 3 · Guia de Direitos e Vantagens",
      "escopo": "Fichas estruturadas (quem tem direito, requisitos, documentos, duração/cálculo, início, impedimentos, acumulação, procedimento, unidade responsável, prazo, recurso e base legal).",
      "criterioEditorial": "Separa direitos estatutários gerais da LC nº 58/2003 (redação da LC nº 190/2024) das vantagens específicas de cada carreira e dos regimes CLT e militar.",
      "status": "3 licenças estatutárias detalhadas · expansão contínua"
    },
    {
      "nivel": "Camada 4 · Legislação, histórico e decisões judiciais",
      "escopo": "Norma instituidora, alterações, regulamentos, normas históricas revogadas e decisões judiciais (ADI 7.218/PB, ADI 825.584, ADI 5559) com links oficiais.",
      "criterioEditorial": "Mantém leis revogadas apenas na linha do tempo histórica (sem duplicar fichas ativas) e delimita precisamente o alcance de cada decisão judicial.",
      "status": "Integrado às 34 fichas"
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
      "id": "licenca-saude",
      "nome": "Licença para tratamento de saúde",
      "quemTemDireito": "Servidores públicos civis estatutários do Estado da Paraíba regidos pela LC nº 58/2003.",
      "requisitos": "Incapacidade temporária para o exercício das atribuições do cargo, comprovada mediante perícia médica oficial.",
      "documentos": "Requerimento do interessado (ou instauração de ofício), atestado/laudo médico assistente e homologação pela Junta Médica Oficial do Estado.",
      "formaCalculo": "Afastamento remunerado sem prejuízo da remuneração ou subsídio devido, pelo prazo fixado no laudo pericial.",
      "baseLegal": "Lei Complementar nº 58/2003, arts. 177 e 178.",
      "urlBaseLegal": "https://sapl.al.pb.leg.br/norma/10035",
      "dataInicio": "A partir da data fixada no laudo da perícia médica oficial.",
      "impedimentos": "Ausência de comparecimento ou de homologação pela junta médica oficial quando legalmente exigida.",
      "acumulacao": "Incompatível com o exercício de atividade remunerada durante o período de afastamento.",
      "procedimento": "Abertura de processo administrativo a pedido do servidor ou de ofício, com encaminhamento à perícia oficial.",
      "unidadeResponsavel": "Órgão de lotação / Perícia Médica Oficial / SEAD · DEREH · GEDIV (Administração Direta).",
      "prazoAnalise": "Conforme agenda da perícia oficial e tramitação administrativa.",
      "recurso": "Pedido de reconsideração ou recurso administrativo na forma da LC nº 58/2003.",
      "historicoAlteracoes": "Texto consolidado conferido no SAPL/ALPB até 2026 (última LC alteradora da LC nº 58/2003: LC nº 190/2024)."
    },
    {
      "id": "licenca-maternidade-adocao",
      "nome": "Licença-maternidade, adoção e amamentação",
      "quemTemDireito": "Servidora gestante e servidora que adotar ou obtiver guarda judicial para fins de adoção de criança ou adolescente (regidas pela LC nº 58/2003). Em caso de falecimento da mãe ou abandono da criança por sua mãe, o período remanescente é deferido ao servidor pai mediante requerimento e comprovação (art. 181, § 4º).",
      "requisitos": "Gestação/parto ou obtenção de termo judicial de adoção ou guarda judicial para fins de adoção expedido pela autoridade judiciária competente (art. 181, § 5º).",
      "documentos": "Certidão de nascimento (ou atestado médico a partir da 36ª semana) ou termo judicial de adoção/guarda expedido por autoridade judiciária; em caso de aborto ou natimorto, laudo/atestado da Junta Médica Oficial.",
      "formaCalculo": "180 dias consecutivos de licença remunerada integral (art. 181). Natimorto ou nascimento com vida seguido de óbito: retorno após 30 dias do evento se julgada apta (art. 181, § 2º). Aborto entre a 1ª e a 20ª semana gestacional atestado pela Junta Médica: 30 dias (art. 181, § 3º). Após o término da licença, direito a 1 hora por dia (parcelável em dois períodos de 30 minutos) para amamentação até os 12 meses de idade do filho (art. 183-D). Para servidora comissionada sem vínculo efetivo, os últimos 60 dias correm à conta do Tesouro Estadual (art. 183-A).",
      "baseLegal": "Lei Complementar nº 58/2003, arts. 181, 183 e 183-A a 183-D (redação da Lei Complementar nº 190/2024).",
      "urlBaseLegal": "https://sapl.al.pb.leg.br/norma/16690",
      "dataInicio": "Por prescrição médica a partir da 36ª semana gestacional (podendo ser antecipada em até 28 dias do parto — art. 181, § 1º), na data do parto ou na data do termo judicial de adoção/guarda. Se coincidir com férias, estas são automaticamente alteradas pela Administração para a data imediatamente posterior ao término da licença (art. 183-B).",
      "impedimentos": "Eventual revogação da guarda judicial deve ser comunicada imediatamente; a omissão acarreta cassação da licença, perda total da remuneração ou subsídio desde a data da revogação e apuração disciplinar a qualquer tempo (art. 183-C e parágrafo único).",
      "acumulacao": "Adoção conjunta por cônjuges ou companheiros (ambos servidores públicos estaduais, ou um policial/bombeiro militar e o outro servidor estadual — art. 183, I e II): 180 dias ao adotante que requerer e 20 dias ao outro cônjuge ou companheiro adotante.",
      "procedimento": "Requerimento instruído no setor de pessoal do órgão de lotação, com tramitação junto à SEAD/DEREH/GEDIV na Administração Direta.",
      "unidadeResponsavel": "SEAD · DEREH · GEDIV (Administração Direta) ou setor de gestão de pessoas da entidade autárquica/fundacional.",
      "prazoAnalise": "Tramitação prioritária conforme fluxo administrativo da SEAD.",
      "recurso": "Pedido de reconsideração ou recurso hierárquico administrativo (LC nº 58/2003).",
      "historicoAlteracoes": "Nova redação dada pela LC nº 190, de 22/01/2024 (SAPL 16690). Conferência no SAPL/ALPB (2024–2026) confirmou ausência de lei complementar alteradora posterior."
    },
    {
      "id": "licenca-paternidade-adocao",
      "nome": "Licença-paternidade e adoção (conjunta ou uniparental)",
      "quemTemDireito": "Servidor público civil estatutário em razão de nascimento de filho (inclusive natimorto), adoção conjunta, guarda judicial para fins de adoção ou adoção uniparental quando único responsável (LC nº 58/2003).",
      "requisitos": "Nascimento de filho (inclusive natimorto — art. 183-E, par. único) ou expedição de termo judicial de adoção/guarda pela autoridade judiciária competente.",
      "documentos": "Certidão de nascimento (ou registro de natimorto) ou termo judicial de adoção/guarda expedido por autoridade judiciária; em caso de morte ou abandono pela mãe, comprovante documental para fruição do saldo de 180 dias (art. 181, § 4º).",
      "formaCalculo": "20 dias remunerados com a remuneração ou subsídio do cargo em caso de nascimento, natimorto ou adoção/guarda conjunta (art. 183-E); 180 dias remunerados em caso de adoção uniparental ou guarda judicial quando for o único responsável pela criança ou adolescente (art. 183-G). Em caso de aborto de filho, admite-se afastamento nos termos do art. 92, IV, 'b' da LC nº 58/2003 (art. 183-F).",
      "baseLegal": "Lei Complementar nº 58/2003, arts. 181 (§ 4º), 183 e 183-E a 183-I (incluídos pela Lei Complementar nº 190/2024).",
      "urlBaseLegal": "https://sapl.al.pb.leg.br/norma/16690",
      "dataInicio": "Data do nascimento ou do termo judicial de adoção/guarda. Se o período da licença coincidir com a fruição de férias, estas são automaticamente alteradas pela Administração para a data imediatamente posterior ao término da licença (art. 183-I).",
      "impedimentos": "O servidor deve comunicar imediatamente eventual revogação da guarda judicial; a falta de comunicação implica cassação da licença, perda total da remuneração ou subsídio a partir da revogação e penalidades disciplinares cabíveis (art. 183-H e parágrafo único).",
      "acumulacao": "Na adoção ou guarda judicial conjunta por cônjuges ou companheiros (ambos servidores estaduais, ou um policial/bombeiro militar e o outro servidor estadual — art. 183, I e II): 180 dias ao adotante que requerer e 20 dias ao outro.",
      "procedimento": "Requerimento administrativo instruído com a certidão ou termo judicial no órgão de lotação / SEAD.",
      "unidadeResponsavel": "SEAD · DEREH · GEDIV (Administração Direta) ou setor de gestão de pessoas da entidade.",
      "prazoAnalise": "Conforme fluxo administrativo da SEAD e do órgão de lotação.",
      "recurso": "Pedido de reconsideração ou recurso administrativo (LC nº 58/2003).",
      "historicoAlteracoes": "Seção IV-A incluída pela LC nº 190, de 22/01/2024 (SAPL 16690). Conferência no SAPL/ALPB (2024–2026) confirmou ausência de lei complementar alteradora posterior."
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
      "faixa_resumo": "Total na tabela SEAD (35 posições, A-I a E-VII): R$ 6.308,96 a R$ 12.515,69 — Vencimento (R$ 3.079,11–R$ 7.216,93) + Risco de Vida 50% + Representação (R$ 1.090,30) + Aux. Alimentação (R$ 600,00)",
      "evolucao": "5 classes (A–E) × 7 níveis (I–VII). Progressão vertical condicionada a vagas por classe; horizontal conforme Lei nº 11.359/2019.",
      "alertas": "A faixa exibida corresponde ao somatório publicado na Tabela SEAD/PB 2026 (págs. 9–10) e não equivale automaticamente ao salário individual: a Gratificação de Risco de Vida (50%) exige efetivo exercício na SEAP e não é devida a servidor afastado ou à disposição de outro órgão (art. 17, par. único, da Lei nº 11.359/2019). Jornada legal (art. 12 da Lei nº 11.359/2019): até 8h diárias sob dedicação exclusiva, máximo de 40h semanais em funções administrativas ou plantão 24h × 72h a critério da Administração. A PPI prevista na Lei nº 14.406/2026 foi extinta em 01/01/2026; entendimentos adicionais sobre o art. 8º, § 2º da Lei nº 14.381/2026 dependem de manifestação formal da PGE.",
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
      ],
      "tipo_registro": "PCCR civil",
      "denominacao_normativa": "Grupo Ocupacional de Apoio Judiciário da Administração Penitenciária (GAJ-1700) — cargo de Agente de Segurança Penitenciária (Lei nº 11.359/2019), referenciado na tabela SEAD/PB 2026 como Polícia Penal",
      "nome_consulta": "Polícia Penal (Grupo GAJ-1700 — Apoio Judiciário da Administração Penitenciária)",
      "conferido_em": "01/12/2026",
      "cargos_resumo": "Agente de Segurança Penitenciária (denominação da Lei nº 11.359/2019) / Polícia Penal (referência da Tabela SEAD/PB 2026)",
      "jornada_confirmada": "Até 8h diárias (dedicação exclusiva); limite de 40h semanais em funções administrativas ou plantão 24h × 72h (art. 12 da Lei nº 11.359/2019)"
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
      "url_ultima_alteracao": "https://sapl.al.pb.leg.br/norma/19227",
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
      ],
      "tipo_registro": "PCCR civil",
      "denominacao_normativa": "Assembleia Legislativa da Paraíba",
      "nome_consulta": "Assembleia Legislativa da Paraíba",
      "conferido_em": "01/12/2026"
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
      "faixa_resumo": "Vencimento básico — Tabela Padrão: R$ 3.747,10 (A-I) a R$ 8.782,60 (E-VII); Tabela por Decisão Judicial (somente beneficiários): R$ 11.910,34 (A-I) a R$ 27.915,90 (E-VII). Gratificação Isonômica (R$ 400,00 · Cód. 124) registrada em observação separada na fonte.",
      "evolucao": "5 classes (A–E) × 7 níveis (I–VII). Vertical por titulação (240h/360h/Mestrado/Doutorado); horizontal a cada 5 anos.",
      "alertas": "Ambas as tabelas publicadas na pág. 18 da Tabela SEAD/PB 2026 representam Vencimento Básico (art. 8º da Lei nº 8.428/2007), não total com parcelas. A 'Tabela 2026 — Por Decisão Judicial' aplica-se exclusivamente aos servidores alcançados por decisão judicial específica, não podendo ser generalizada à categoria. A Gratificação Isonômica (R$ 400,00 — Código 124) aparece em nota separada na fonte e não é somada automaticamente neste portal.",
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
      ],
      "tipo_registro": "PCCR civil",
      "denominacao_normativa": "Servidores Civis de Nível Superior da Área Tecnológica (SAT-1900 — Lei nº 8.428/2007)",
      "nome_consulta": "Área Tecnológica — Engenheiros, Arquitetos e afins (SAT-1900)",
      "conferido_em": "01/12/2026",
      "cargos_resumo": "Engenheiro, Engenheiro Agrônomo, Químico, Arquiteto, Tecnólogo em Cooperativismo, Zootecnista, Geólogo e Geógrafo (Administração Direta)",
      "jornada_confirmada": "Art. 7º da Lei nº 8.428/2007 c/c art. 19 da LC nº 58/2003 (6h a 8h diárias; máximo de 44h semanais)"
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
      "alertas": "Os valores de subsídio e as regras de carreira aplicam-se exclusivamente aos cargos efetivos de Auditor de Contas Públicas / Auditor de Controle Interno (75 cargos efetivos no texto-base), não se confundindo com cargos comissionados de gerência executiva ou operacional.",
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
      ],
      "tipo_registro": "PCCR civil",
      "denominacao_normativa": "Auditoria e Controle Interno",
      "nome_consulta": "Auditoria e Controle Interno",
      "conferido_em": "01/12/2026"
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
      "alertas": "Norma instituidora (Lei nº 8.447/2008) apresentada separadamente das leis alteradoras posteriores (Leis nº 8.550/2008 e nº 8.675/2008). Sem tabela nominal 2026 publicada pela SEAD; incidência de reajuste linear de +10% (art. 4º da Lei nº 14.381/2026) a ser confirmada junto ao RH da companhia.",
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
      ],
      "tipo_registro": "PCCR civil",
      "denominacao_normativa": "Companhia Estadual de Habitação Popular",
      "nome_consulta": "Companhia Estadual de Habitação Popular",
      "conferido_em": "01/12/2026"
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
      "alertas": "Tabelas de vencimento básico (Padrões 1 a 10) transcritas do Anexo I da Lei nº 14.259/2026 (+10% com efeitos a partir de 01/01/2026). Prevalecem sobre tabelas anteriores de 2024 eventualmente ainda exibidas em páginas estáticas da DPE-PB.",
      "fonte_tabela": "Anexo I da Lei nº 14.259/2026 (SAPL 18530 / DOE 13/02/2026, pág. 2)",
      "url_tabela": "https://sapl.al.pb.leg.br/media/sapl/public/normajuridica/2026/18530/14259.pdf",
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
      ],
      "tipo_registro": "PCCR civil",
      "denominacao_normativa": "Defensoria Pública do Estado",
      "nome_consulta": "Defensoria Pública do Estado",
      "conferido_em": "01/12/2026"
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
      "alertas": "Na ADI 7.218/PB, o STF declarou inconstitucionalidade parcial (com modulação de 24 meses) do art. 39 da Lei nº 8.660/2008 (representação judicial) e restringiu o cargo de Advogado (SJT-501) à consultoria jurídica histórica (art. 69 do ADCT). Não há tabela nominal 2026 publicada pela SEAD (aplica-se reajuste linear de +10% da Lei nº 14.381/2026). Eventuais estudos técnicos ou estimativas de impacto financeiro sem documento primário público anexado não são divulgados neste portal até publicação oficial.",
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
      ],
      "tipo_registro": "PCCR civil",
      "denominacao_normativa": "Departamento Estadual de Trânsito",
      "nome_consulta": "Departamento Estadual de Trânsito",
      "conferido_em": "01/12/2026"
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
      "url_ultima_alteracao": "https://sapl.al.pb.leg.br/norma/18736",
      "status_tabela": "Tabela 2026 publicada",
      "faixa_resumo": "Vencimento básico — Jornalismo, Publicidade e Propaganda (Superior): R$ 3.465,00 (A-I) a R$ 6.140,94 (C-VII); Serviços Técnicos (Médio): R$ 2.425,50 (A-I) a R$ 4.298,66 (C-VII)",
      "evolucao": "Progressão funcional com capacitação, desempenho e promoção conforme Lei nº 7.956/2006 e LC nº 58/2003.",
      "alertas": "Divergência verificada no texto da Lei nº 14.377/2026 (conversão da MP nº 351/2025, SAPL 18736): o art. 1º menciona expressamente apenas a Área de Jornalismo, Publicidade e Propaganda, mas o Anexo Único da própria lei publica as tabelas das duas áreas (incluindo Serviços Técnicos). A Tabela SEAD/PB de 09/06/2026 (pág. 13) apresenta os valores das duas áreas já atualizados com o reajuste de 10% da Lei nº 14.381/2026. Recomenda-se confirmação junto ao setor de pessoal quanto ao alcance normativo em casos concretos.",
      "fonte_tabela": "SEAD/PB — Padrão Remuneratório 2026 (pág. 13)",
      "url_tabela": "https://transparencia.pb.gov.br/upload/SADDES202637630A_95491254.pdf",
      "historico_normativo": [
        {
          "data": "2006-04-05",
          "norma": "Lei nº 7.956/2006",
          "efeito": "Institui o PCCR do Grupo Ocupacional Divulgação e Promoção (DPS-1600)",
          "url": "https://sapl.al.pb.leg.br/norma/8105"
        },
        {
          "data": "2026-04-23",
          "norma": "Lei nº 14.377/2026 (conversão MP nº 351/2025)",
          "efeito": "Altera Anexo II (art. 1º cita Jornalismo/Publicidade e Propaganda; Anexo Único traz ambas as áreas)",
          "url": "https://sapl.al.pb.leg.br/norma/18736"
        },
        {
          "data": "2026-04-23",
          "norma": "Lei nº 14.381/2026",
          "efeito": "Reajuste geral linear de 10% refletido na Tabela SEAD/PB 2026 (pág. 13)",
          "url": "https://sapl.al.pb.leg.br/norma/19111"
        }
      ],
      "tipo_registro": "PCCR civil",
      "denominacao_normativa": "Divulgação e Promoção",
      "nome_consulta": "Divulgação e Promoção — Comunicação e Serviços Técnicos (DPS-1600)",
      "conferido_em": "01/12/2026",
      "cargos_resumo": "Nível Superior: Redator, Publicitário, Repórter, Repórter Cinematográfico, Repórter Fotográfico, Locutor Apresentador e Diagramador; Nível Médio: Operador de Áudio, Arquivista Pesquisador, Ilustrador e Revisor"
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
      ],
      "tipo_registro": "PCCR civil",
      "denominacao_normativa": "Fiscalização Agropecuária",
      "nome_consulta": "Fiscalização Agropecuária",
      "conferido_em": "01/12/2026"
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
      ],
      "tipo_registro": "PCCR civil",
      "denominacao_normativa": "Fundação Centro Integrado de Apoio ao Portador de Deficiência",
      "nome_consulta": "Fundação Centro Integrado de Apoio ao Portador de Deficiência",
      "conferido_em": "01/12/2026"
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
      ],
      "tipo_registro": "PCCR civil",
      "denominacao_normativa": "Fundação Desenvolvimento da Criança e do Adolescente",
      "nome_consulta": "Fundação Desenvolvimento da Criança e do Adolescente",
      "conferido_em": "01/12/2026"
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
      ],
      "tipo_registro": "PCCR civil",
      "denominacao_normativa": "Fundação Paraibana de Gestão em Saúde",
      "nome_consulta": "Fundação Paraibana de Gestão em Saúde",
      "conferido_em": "01/12/2026"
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
      ],
      "tipo_registro": "PCCR civil",
      "denominacao_normativa": "Instituto de Metrologia e Qualidade Industrial",
      "nome_consulta": "Instituto de Metrologia e Qualidade Industrial",
      "conferido_em": "01/12/2026"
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
      ],
      "tipo_registro": "Quadro especial (autarquia extinta)",
      "denominacao_normativa": "Instituto de Terras e Planejamento Agrícola (Quadro Especial)",
      "nome_consulta": "Instituto de Terras e Planejamento Agrícola (Quadro Especial)",
      "conferido_em": "01/12/2026"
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
      ],
      "tipo_registro": "PCCR civil",
      "denominacao_normativa": "Junta Comercial do Estado da Paraíba",
      "nome_consulta": "Junta Comercial do Estado da Paraíba",
      "conferido_em": "01/12/2026"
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
      "alertas": "O STF (ADI 5559) declarou a inconstitucionalidade do art. 5º, § 1º da Lei nº 10.432/2015. As tabelas nominais de 2026 encontram-se disponibilizadas pelo MPPB em arquivos de planilha (.ods) na seção 'Plano de Carreira' do Portal da Transparência do órgão e aguardam transcrição estruturada para este catálogo.",
      "fonte_tabela": "Transparência MPPB — Gestão de Pessoas (arquivos .ods) e Lei nº 14.263/2026",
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
      ],
      "tipo_registro": "PCCR civil",
      "denominacao_normativa": "Ministério Público da Paraíba",
      "nome_consulta": "Ministério Público da Paraíba",
      "conferido_em": "01/12/2026"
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
      ],
      "tipo_registro": "Norma estatutária geral",
      "denominacao_normativa": "Normas gerais do serviço público",
      "nome_consulta": "Normas gerais do serviço público",
      "conferido_em": "01/12/2026"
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
      "faixa_resumo": "Vencimento básico — Atividade Artística (ARS-3000): R$ 6.938,92 a R$ 12.854,72; Apoio Artístico (AA-3001): R$ 4.886,30 a R$ 9.052,13. Adicional de Representação e Gratificação de Manutenção constam em tabela apartada na fonte.",
      "evolucao": "5 classes (A–E) × 7 níveis (I–VII). Horizontal a cada 5 anos; vertical por titulação sem interstício após probatório de 3 anos.",
      "alertas": "Novo PCCR instituído pela Lei nº 14.407/2026 (conversão da MP nº 350/2025), mantendo-se a Lei nº 7.861/2005 apenas como referência histórica. A Tabela SEAD/PB (09/06/2026, págs. 18–19) publica os vencimentos básicos já com +10% e apresenta separadamente o Adicional de Representação e a Gratificação de Manutenção.",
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
      ],
      "tipo_registro": "PCCR civil",
      "denominacao_normativa": "Orquestra Sinfônica da Paraíba",
      "nome_consulta": "Orquestra Sinfônica da Paraíba",
      "conferido_em": "01/12/2026"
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
      "alertas": "Não foi localizada lei própria de PCCR no SAPL/ALPB nem tabela autônoma no consolidado SEAD/PB 2026 (Decreto nº 13.515/1990 sem registro digitalizado no SAPL). Pendente confirmação formal junto à SEAD sobre permanência em quadro residual ou eventual absorção pelo Grupo AST (Lei nº 14.386/2026).",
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
      ],
      "tipo_registro": "PCCR civil",
      "denominacao_normativa": "Outras Atividades Auxiliares",
      "nome_consulta": "Outras Atividades Auxiliares",
      "conferido_em": "01/12/2026"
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
      "url_norma_base": "https://sapl.al.pb.leg.br/norma/9056",
      "ultima_alteracao": "Lei nº 14.380/2026 (23/04/2026) + reajuste +10% (SEAD 2026)",
      "url_ultima_alteracao": "https://sapl.al.pb.leg.br/norma/18739",
      "status_tabela": "Tabela 2026 publicada",
      "faixa_resumo": "Vencimento básico (Classes A–E × Níveis I–VII): R$ 3.566,20 (A-I) a R$ 8.358,59 (E-VII)",
      "evolucao": "Vertical por titulação após probatório (promoção A→B após 5 anos no texto-base); horizontal a cada 5 anos + avaliação + 80h de cursos.",
      "alertas": "Valores de vencimento básico conferidos na Tabela SEAD/PB de 09/06/2026 (pág. 17), consolidando o Anexo II da Lei nº 14.380/2026 e o reajuste linear de 10% da Lei nº 14.381/2026. Cargos listados na tabela oficial: Bibliotecário, Contador, Economista, Estatístico, Administrador, Advogado, Sociólogo e Comunicação.",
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
      ],
      "tipo_registro": "PCCR civil",
      "denominacao_normativa": "Outras Atividades de Nível Superior",
      "nome_consulta": "Outras Atividades de Nível Superior — Administração Direta (ANS-900)",
      "conferido_em": "01/12/2026",
      "cargos_resumo": "Bibliotecário, Contador, Economista, Estatístico, Administrador, Advogado, Sociólogo e Comunicação"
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
      "alertas": "Para Delegados de Polícia Civil, a Tabela SEAD/PB 2026 (pág. 6) apresenta duas estruturas distintas: subsídio (exclusivamente para quem aderiu ao acordo judicial) e composição por parcelas (vencimento + risco + representação + auxílio-alimentação). A PPI prevista na Lei nº 14.406/2026 foi extinta em 01/01/2026.",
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
      ],
      "tipo_registro": "PCCR civil",
      "denominacao_normativa": "Polícia Civil",
      "nome_consulta": "Polícia Civil",
      "conferido_em": "01/12/2026"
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
      "norma_base": "Lei nº 4.816/1986 (03/06/1986 — promoções militares; sem PCCR civil)",
      "url_norma_base": "https://sapl.al.pb.leg.br/norma/4367",
      "ultima_alteracao": "Lei nº 14.381/2026 (Anexo VII) e Lei nº 14.188/2025",
      "url_ultima_alteracao": "https://sapl.al.pb.leg.br/norma/19111",
      "status_tabela": "Tabela 2026 publicada",
      "faixa_resumo": "Soldado: R$ 6.152,99; Subtenente: R$ 9.586,36; 2º Tenente: R$ 11.284,87; Coronel: R$ 24.611,97 (Soldo + Anuênio + Habilitação + Alim.)",
      "evolucao": "Promoções hierárquicas militares (praças e oficiais), sem matriz civil de classes/níveis.",
      "alertas": "Carreira regida por estatuto militar próprio — não há lei de PCCR civil militar sancionada até 01/12/2026. Na Tabela SEAD/PB 2026 (pág. 5), a parcela de Anuênio é valor de referência padronizado e varia individualmente conforme o tempo de serviço. A PPI prevista na Lei nº 14.406/2026 foi extinta em 01/01/2026.",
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
      ],
      "tipo_registro": "Regime militar próprio",
      "denominacao_normativa": "Polícia Militar e Corpo de Bombeiros Militar",
      "nome_consulta": "Polícia Militar e Corpo de Bombeiros Militar",
      "conferido_em": "01/12/2026"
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
      "url_ultima_alteracao": "https://sapl.al.pb.leg.br/norma/18862",
      "status_tabela": "Tabela 2026 publicada",
      "faixa_resumo": "Vencimento básico (Classes A–E × Níveis I–VII): R$ 2.692,11 (A-I) a R$ 6.309,85 (E-VII)",
      "evolucao": "5 classes (A–E) × 7 níveis (I–VII); desenvolvimento funcional conforme plano e capacitação/avaliação.",
      "alertas": "Valores de vencimento básico conferidos na Tabela SEAD/PB de 09/06/2026 (pág. 13), consolidando a alteração do Anexo Único pela Lei nº 14.467/2026 (efeitos desde 01/01/2026) e o reajuste linear de 10% da Lei nº 14.381/2026.",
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
      ],
      "tipo_registro": "PCCR civil",
      "denominacao_normativa": "Políticas Públicas e Gestão Governamental",
      "nome_consulta": "Políticas Públicas e Gestão Governamental (PPGG-1100)",
      "conferido_em": "01/12/2026",
      "cargos_resumo": "Técnico em Políticas Públicas e Gestão Governamental (PPGG-1100)"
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
      ],
      "tipo_registro": "PCCR civil",
      "denominacao_normativa": "Procuradoria-Geral do Estado",
      "nome_consulta": "Procuradoria-Geral do Estado",
      "conferido_em": "01/12/2026"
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
      ],
      "tipo_registro": "PCCR civil",
      "denominacao_normativa": "Profissionais da Educação",
      "nome_consulta": "Magistério / Profissionais da Educação (MAG)",
      "conferido_em": "01/12/2026"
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
      "evolucao": "3 classes (A–C) × 7 níveis (I–VII). Progressão horizontal: interstício de 5 anos + cursos de 40h; vertical após estágio probatório (Consultor: 5 anos + Mestrado/Doutorado).",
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
      ],
      "tipo_registro": "PCCR civil",
      "denominacao_normativa": "Serviços de Informática",
      "nome_consulta": "Serviços de Informática",
      "conferido_em": "01/12/2026"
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
      "alertas": "Norma instituidora: Lei nº 7.376/2003 (SAPL 9947), com cadeia de alterações nas Leis nº 8.357/2007, 8.359/2007, 8.551/2008, 8.556/2008, 8.701/2008, 8.705/2008 e 12.699/2023. Na Tabela SEAD/PB 2026 (págs. 3–5), os cargos de enfermagem têm vencimento unificado, enquanto médicos, dentistas e demais cargos têm Vencimento Básico e Adicional de Representação discriminados.",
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
      ],
      "tipo_registro": "PCCR civil",
      "denominacao_normativa": "Serviços de Saúde",
      "nome_consulta": "Serviços de Saúde — Médicos, Enfermeiros, Técnicos e Demais Cargos (SSA)",
      "conferido_em": "01/12/2026"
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
      ],
      "tipo_registro": "PCCR civil",
      "denominacao_normativa": "Servidores Fiscais Tributários",
      "nome_consulta": "Fisco Estadual — Auditores Fiscais (SFT)",
      "conferido_em": "01/12/2026"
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
      "norma_base": "Lei nº 5.265/1990 (18/04/1990 — Quadro Permanente Estatutário)",
      "url_norma_base": "https://sapl.al.pb.leg.br/norma/4869",
      "ultima_alteracao": "Lei nº 14.381/2026 (23/04/2026, +10% linear)",
      "url_ultima_alteracao": "https://sapl.al.pb.leg.br/norma/19111",
      "status_tabela": "Reajuste 2026 linear (+10%)",
      "faixa_resumo": "Sem tabela nominal 2026 publicada pela SEAD; aplica-se o reajuste linear de +10% (art. 4º da Lei nº 14.381/2026) sobre a estrutura remuneratória da autarquia.",
      "evolucao": "Quadro Permanente Estatutário previsto na Lei nº 5.265/1990 (SAPL 4869); critérios completos de progressão vigentes aguardam consolidação normativa junto à autarquia.",
      "alertas": "Na ADI 7.218/PB, o STF declarou inconstitucionalidade parcial (com modulação de 24 meses) sobre cargos jurídicos da autarquia (Advogado — Anexo II e Procurador — Anexo V). A ADPF 243 tratou de plano anterior. Sem tabela nominal 2026 publicada pela SEAD.",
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
      ],
      "tipo_registro": "PCCR civil",
      "denominacao_normativa": "Superintendência de Obras do Plano de Desenvolvimento do Estado",
      "nome_consulta": "Superintendência de Obras do Plano de Desenvolvimento do Estado",
      "conferido_em": "01/12/2026"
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
      "alertas": "Quanto ao estágio probatório (arts. 19 e 23–25 da Lei nº 14.386/2026): o período é computado para o interstício de 5 anos, mas a concessão efetiva da progressão depende da conclusão dos 3 anos, aprovação na Avaliação Especial de Desempenho (AED) e aquisição de estabilidade. Projeto de lei apresentado em 05/05/2026 para reduzir o interstício horizontal para 3 anos permanecia sem sanção até 01/12/2026.",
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
      ],
      "tipo_registro": "PCCR civil",
      "denominacao_normativa": "Técnicos Administrativos",
      "nome_consulta": "Técnicos Administrativos (AST)",
      "conferido_em": "01/12/2026"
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
      ],
      "tipo_registro": "PCCR civil",
      "denominacao_normativa": "Tribunal de Contas do Estado",
      "nome_consulta": "Tribunal de Contas do Estado",
      "conferido_em": "01/12/2026"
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
      "alertas": "A Lei nº 14.572/2026 institui o novo PCCR do Poder Judiciário em substituição à Lei nº 9.586/2011 (mantida como referência transitória), com efeitos financeiros previstos para janeiro de 2027 e publicação da tabela monetária atribuída à DIFIN/TJPB (art. 101).",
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
      ],
      "tipo_registro": "PCCR civil",
      "denominacao_normativa": "Tribunal de Justiça da Paraíba",
      "nome_consulta": "Tribunal de Justiça da Paraíba",
      "conferido_em": "01/12/2026"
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
      "alertas": "Há registro de suspensão parcial judicial (ADI 825.584). Na ADI 7.218/PB (STF), a UEPB foi preservada em condição jurídica distinta. O Portal da Transparência da UEPB não disponibiliza tabela nominal consolidada de 2025/2026; aplicam-se os reajustes lineares (+5% em 2025 e +10% em 2026).",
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
      ],
      "tipo_registro": "PCCR civil",
      "denominacao_normativa": "Universidade Estadual da Paraíba · Docentes",
      "nome_consulta": "Universidade Estadual da Paraíba · Docentes",
      "conferido_em": "01/12/2026"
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
      "url_norma_base": "https://sapl.al.pb.leg.br/norma/8858",
      "ultima_alteracao": "Lei nº 9.240/2010 e Lei nº 14.381/2026 (23/04/2026, +10% linear)",
      "url_ultima_alteracao": "https://sapl.al.pb.leg.br/norma/19111",
      "status_tabela": "Reajuste 2026 linear (+10%)",
      "faixa_resumo": "Base na Lei nº 8.442/2007 (alt. Leis 8.700/2008 e 9.240/2010) + reajustes lineares (+5% em 2025; +10% em 2026)",
      "evolucao": "Progressão por capacitação a cada 5 anos (30h Classe A, 60h B, 90h C) + PAD anual nos 3 últimos anos do quadriênio.",
      "alertas": "As Leis nº 8.700/2008 e nº 9.240/2010 alteraram e revogaram parcialmente dispositivos da Lei nº 8.442/2007. Na ADI 7.218/PB (STF), a UEPB foi preservada em condição distinta. Proposta aprovada no Consuni (set/2023) permanecia sem conversão em lei estadual até 01/12/2026.",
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
      ],
      "tipo_registro": "PCCR civil",
      "denominacao_normativa": "Universidade Estadual da Paraíba · Técnicos administrativos",
      "nome_consulta": "Universidade Estadual da Paraíba · Técnicos administrativos",
      "conferido_em": "01/12/2026"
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
      "regime": "Vencimento básico (Decisão Judicial · +R$ 400 Ison. à parte)",
      "inicial": 11910.34,
      "final": 27915.9,
      "fonte": "SEAD/PB 2026 (p. 18)",
      "url": "https://transparencia.pb.gov.br/upload/SADDES202637630A_95491254.pdf",
      "natureKey": "vencimento_base"
    },
    {
      "plano": "Área Tecnológica (SAT-1900)",
      "cargo": "Engenheiro / Arquiteto / Área Tec. (Tabela Padrão)",
      "regime": "Vencimento básico (Tabela Padrão · +R$ 400 Ison. à parte)",
      "inicial": 3747.1,
      "final": 8782.6,
      "fonte": "SEAD/PB 2026 (p. 18)",
      "url": "https://transparencia.pb.gov.br/upload/SADDES202637630A_95491254.pdf",
      "natureKey": "vencimento_base"
    },
    {
      "plano": "Orquestra Sinfônica (OSPB)",
      "cargo": "Atividade Artística (ARS-3000)",
      "regime": "Vencimento básico (Repr. e Manut. em tabela apartada)",
      "inicial": 6938.92,
      "final": 12854.72,
      "fonte": "SEAD/PB 2026 (p. 18–19)",
      "url": "https://transparencia.pb.gov.br/upload/SADDES202637630A_95491254.pdf",
      "natureKey": "vencimento_base"
    },
    {
      "plano": "Orquestra Sinfônica (OSPB)",
      "cargo": "Apoio Artístico (AA-3001)",
      "regime": "Vencimento básico (Repr. e Manut. em tabela apartada)",
      "inicial": 4886.3,
      "final": 9052.13,
      "fonte": "SEAD/PB 2026 (p. 18–19)",
      "url": "https://transparencia.pb.gov.br/upload/SADDES202637630A_95491254.pdf",
      "natureKey": "vencimento_base"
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
      "fonte": "Anexo I da Lei nº 14.259/2026 (SAPL 18530, pág. 2)",
      "url": "https://sapl.al.pb.leg.br/media/sapl/public/normajuridica/2026/18530/14259.pdf"
    },
    {
      "plano": "Defensoria Pública (DPE-PB)",
      "cargo": "Técnico da Defensoria (DP-TC)",
      "regime": "Vencimento básico (2026)",
      "inicial": 4042.5,
      "final": 5948.25,
      "fonte": "Anexo I da Lei nº 14.259/2026 (SAPL 18530, pág. 2)",
      "url": "https://sapl.al.pb.leg.br/media/sapl/public/normajuridica/2026/18530/14259.pdf"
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
    },
    {
      "plano": "Divulgação e Promoção (DPS-1600)",
      "cargo": "Jornalismo, Publicidade e Propaganda (Nível Superior)",
      "regime": "Vencimento básico",
      "natureKey": "vencimento_base",
      "inicial": 3465.0,
      "final": 6140.94,
      "fonte": "SEAD/PB 2026 (p. 13) · Lei nº 14.377/2026",
      "url": "https://transparencia.pb.gov.br/upload/SADDES202637630A_95491254.pdf"
    },
    {
      "plano": "Divulgação e Promoção (DPS-1600)",
      "cargo": "Serviços Técnicos (Nível Médio)",
      "regime": "Vencimento básico",
      "natureKey": "vencimento_base",
      "inicial": 2425.5,
      "final": 4298.66,
      "fonte": "SEAD/PB 2026 (p. 13) · Lei nº 14.377/2026",
      "url": "https://transparencia.pb.gov.br/upload/SADDES202637630A_95491254.pdf"
    }
  ],
  "auditGovernance": [
    {
      "categoria": "Tabelas nominais 2026",
      "planos": "19 categorias publicadas (SEAD/PB e DPE-PB)",
      "status": "Atualizado",
      "situacao": "Todas as 19 categorias com tabela nominal publicada em 2026 — incluindo DPS-1600 (duas áreas), GAJ-1700 (35 posições discriminadas), SAT-1900 (padrão e decisão judicial como vencimento básico), ANS-900, PPGG-1100 e DPE-PB — foram transcritas célula a célula para consulta interativa.",
      "acao": "Manter acompanhamento de novas leis ou republicações da Tabela Padrão SEAD/PB.",
      "url": "https://transparencia.pb.gov.br/upload/SADDES202637630A_95491254.pdf"
    },
    {
      "categoria": "Normas e fontes oficiais",
      "planos": "Lei nº 13.099/2024, Decreto nº 41.415/2021, LC nº 190/2024, SSA, ANS, SUPLAN, UEPB e Militares",
      "status": "Atualizado",
      "situacao": "Links diretos conferidos e corrigidos contra o SAPL/ALPB (incluindo Lei nº 13.099/2024 em SAPL 16721, Lei nº 14.377/2026 em SAPL 18736, Lei nº 8.634/2008 em SAPL 9056, Lei nº 5.265/1990 em SAPL 4869 e Lei nº 4.816/1986 em SAPL 4367) e listagem oficial ESPEP/SEAD para o Decreto nº 41.415/2021.",
      "acao": "Revisão periódica de disponibilidade de URLs e eventuais normas alteradoras.",
      "url": "https://sapl.al.pb.leg.br/norma/16721"
    },
    {
      "categoria": "Decisões judiciais",
      "planos": "DETRAN, FUNAD, IMEQ, JUCEP, SUPLAN, UEPB e PGE-PB (STF · ADI 7.218/PB)",
      "status": "Atualizado",
      "situacao": "Efeitos da ADI 7.218/PB delimitados por entidade e cargo jurídico (modulação de 24 meses nas 5 autarquias/fundações; UEPB preservada em condição distinta; exclusividade da PGE-PB reafirmada).",
      "acao": "Acompanhar eventual regulamentação ou transição ao fim do prazo de modulação.",
      "url": "https://www.stf.jus.br/arquivo/informativo/documento/informativo1127.htm"
    },
    {
      "categoria": "Transcrição pendente (Outros Poderes)",
      "planos": "ALPB, MPPB e TCE-PB",
      "status": "Em aberto",
      "situacao": "Normas e anexos remuneratórios oficiais existem em arquivos PDF ou planilhas (.ods) publicados pelos respectivos órgãos, mas ainda não possuem tabela transcrita por classe e nível neste portal.",
      "acao": "Transcrever e validar os Anexos I–IV da Lei nº 12.730/2023 (ALPB), as planilhas 2026 do Portal da Transparência do MPPB e o Anexo IV da Lei nº 13.236/2024 com a revisão da Lei nº 14.389/2026 (TCE-PB).",
      "url": "https://sapl.al.pb.leg.br/norma/18747"
    },
    {
      "categoria": "Implantação futura (2027)",
      "planos": "TJPB (Lei nº 14.572/2026)",
      "status": "Em aberto",
      "situacao": "Novo PCCR do Poder Judiciário sancionado sem tabela monetária em anexo; o art. 101 atribui à DIFIN/TJPB a publicação da tabela conforme cronograma com efeitos financeiros a partir de janeiro de 2027.",
      "acao": "Incorporar a tabela monetária oficial assim que publicada pela DIFIN/TJPB.",
      "url": "https://sapl.al.pb.leg.br/norma/19017"
    },
    {
      "categoria": "Reajuste linear sem tabela republicada",
      "planos": "Entidades da Administração Indireta (CEHAP, DETRAN, FUNAD, FUNDAC, IMEQ, JUCEP, SUPLAN, UEPB) e ATI-1300",
      "status": "Em aberto",
      "situacao": "A Lei nº 14.381/2026 concedeu reajuste linear de 10%, sem republicação consolidada de tabelas nominais pela SEAD para essas entidades. No caso do ATI-1300, permanece pendente confirmar se há quadro residual ativo ou absorção pelo Grupo AST.",
      "acao": "Solicitar tabelas nominais vigentes aos setores de pessoal das entidades e confirmação cadastral do ATI-1300 à SEAD.",
      "url": "https://sapl.al.pb.leg.br/norma/19111"
    },
    {
      "categoria": "Validação jurídica / documentação primária",
      "planos": "DETRAN-PB, GAJ-1700 e DPS-1600 (Serviços Técnicos)",
      "status": "Em aberto",
      "situacao": "Estudos técnicos sem documento primário público anexado (DETRAN), interpretações administrativas adicionais sobre o art. 8º, § 2º da Lei nº 14.381/2026 (GAJ) e a divergência textual entre art. 1º e Anexo Único da Lei nº 14.377/2026 (DPS) aguardam consolidação ou manifestação formal dos órgãos competentes.",
      "acao": "Manter ressalvas visíveis nas fichas e atualizar somente mediante publicação oficial ou parecer formal.",
      "url": "https://sapl.al.pb.leg.br/norma/18736"
    },
    {
      "categoria": "Regime próprio (CLT)",
      "planos": "PB Saúde",
      "status": "Em aberto",
      "situacao": "Última tabela salarial localizada refere-se à Resolução Normativa CONSAD nº 002/2024 (regime CLT, fora do alcance da Lei nº 14.381/2026), sem resolução posterior de 2025/2026 localizada.",
      "acao": "Monitorar novas resoluções normativas do CONSAD/PB Saúde.",
      "url": "https://pbsaude.pb.gov.br/resolucoes-normativas-1/ResoluoNormativaCONSADn0022024.pdf"
    },
    {
      "categoria": "Direitos e vantagens",
      "planos": "Seção Direitos e vantagens",
      "status": "Em aberto",
      "situacao": "Atualmente reúne 3 fichas completas de licenças gerais da LC nº 58/2003 (redação da LC nº 190/2024) e 7 normas transversais. Demais adicionais, gratificações, licenças e regras próprias de carreiras, CLT e militares seguem em levantamento.",
      "acao": "Expandir progressivamente as fichas padronizadas de direitos e vantagens com base na legislação estadual.",
      "url": "https://sapl.al.pb.leg.br/norma/16690"
    }
  ],
  "progressionRules": {
    "AST": {
      "status": "Conferido · Lei nº 14.386/2026",
      "horizontal": "Por antiguidade e mérito (Avaliação Especial/Periódica de Desempenho)",
      "vertical": "Promoção por titulação/capacitação conforme classes da carreira",
      "intersticio": "3 anos (contagem inicia no ingresso; aquisição efetiva após estabilidade)",
      "estagio_probatorio": "O período de estágio probatório conta para o interstício de 5 anos, mas a concessão efetiva exige estabilidade e aprovação na AED (3 anos).",
      "requisitos": "Estabilidade, AED satisfatória e capacitação prevista em lei-base"
    },
    "SEI-2000": {
      "status": "Conferido · Lei nº 8.436/2007",
      "horizontal": "Por tempo de serviço e avaliação de desempenho",
      "vertical": "Por qualificação/titulação e capacitação técnica",
      "intersticio": "5 anos (conforme Lei nº 8.436/2007)",
      "estagio_probatorio": "Exige estabilidade para efetivação da progressão",
      "requisitos": "Cursos de capacitação de 40h + avaliação de desempenho satisfatória"
    },
    "UEPB-TAE": {
      "status": "Conferido · Lei nº 8.442/2007",
      "horizontal": "Progressão funcional por tempo e avaliação (Lei nº 8.442/2007)",
      "vertical": "Promoção por titulação acadêmica",
      "intersticio": "Conforme Lei nº 8.442/2007 com alterações da Lei nº 9.240/2010",
      "estagio_probatorio": "Regra histórica separada da revogação parcial pela Lei nº 9.240/2010; eficácia atual condicionada à estabilidade.",
      "requisitos": "Estabilidade, AED e comprovação de titulação/cursos"
    },
    "ACI-1800": {
      "status": "Conferido · Lei nº 8.698/2008",
      "horizontal": "Progressão nas referências do quadro efetivo de Auditor de Controle Interno",
      "vertical": "Promoção entre classes da carreira efetiva",
      "intersticio": "Conforme lei-base do grupo ACI-1800",
      "estagio_probatorio": "Aplicável exclusivamente ao quadro efetivo (separado de gerências/cargos em comissão).",
      "requisitos": "Avaliação de desempenho e requisitos específicos da CGE/PB"
    },
    "CEHAP": {
      "status": "Conferido · Lei nº 8.447/2008",
      "horizontal": "Progressão funcional prevista na Lei instituidora nº 8.447/2008",
      "vertical": "Alterações de enquadramento pela Lei nº 8.675/2008 (versionamento separado)",
      "intersticio": "Conforme norma instituidora e regulamento interno",
      "estagio_probatorio": "Conforme regime jurídico aplicável",
      "requisitos": "Avaliação de desempenho e disponibilidade orçamentária"
    },
    "OSPB": {
      "status": "Conferido · Lei nº 14.407/2026",
      "horizontal": "Regime vigente reestruturado pela Lei nº 14.407/2026 (ARS-3000 e AA-3001)",
      "vertical": "Promoção conforme nova estrutura da Lei nº 14.407/2026",
      "intersticio": "Conforme Lei nº 14.407/2026 (Lei nº 8.009/2005 mantida apenas como histórico)",
      "estagio_probatorio": "Exige estabilidade",
      "requisitos": "Avaliação artística/funcional e titulação"
    },
    "SUPLAN": {
      "status": "Conferido · Lei nº 5.265/1990",
      "horizontal": "Progressão funcional do quadro efetivo (39 cargos mapeados)",
      "vertical": "Promoção sujeita à modulação de efeitos da ADI 7.218/PB (STF)",
      "intersticio": "Conforme lei-base da autarquia",
      "estagio_probatorio": "Exige estabilidade; observar ressalva da ADI 7.218/PB",
      "requisitos": "Avaliação de desempenho e conformidade constitucional"
    },
    "SSA": {
      "status": "Conferido · Lei nº 7.376/2003",
      "horizontal": "Progressão funcional pela Lei nº 7.376/2003 (SAPL/norma/9947) e alterações",
      "vertical": "Promoção por titulação na área de saúde",
      "intersticio": "Conforme cadeia normativa 2003–2023",
      "estagio_probatorio": "Exige estabilidade",
      "requisitos": "AED e comprovação de qualificação/titulação"
    },
    "SFT": {
      "status": "Conferido · Lei nº 8.427/2007",
      "horizontal": "Progressão por mérito e tempo de serviço na carreira fiscal",
      "vertical": "Promoção entre classes (AFTE / AFMT)",
      "intersticio": "Conforme estatuto do Fisco Estadual",
      "estagio_probatorio": "Exige estabilidade",
      "requisitos": "Avaliação de desempenho fiscal e capacitação"
    },
    "GPC-600": {
      "status": "Conferido · Lei nº 12.455/2022",
      "horizontal": "Progressão funcional por classe/nível na Polícia Civil",
      "vertical": "Promoção técnico-policial por antiguidade e merecimento",
      "intersticio": "Conforme Lei Orgânica da Polícia Civil e PCCR GPC-600",
      "estagio_probatorio": "Exige conclusão do estágio probatório",
      "requisitos": "Avaliação de desempenho, cursos de formação/aperfeiçoamento e ausência de sanções"
    },
    "GAJ-1700": {
      "status": "Conferido · Lei nº 11.359/2019",
      "horizontal": "Progressão nas referências da Polícia Penal / Administração Penitenciária",
      "vertical": "Promoção entre classes conforme lei-base",
      "intersticio": "Conforme PCCR GAJ-1700",
      "estagio_probatorio": "Exige estabilidade",
      "requisitos": "Avaliação de desempenho, capacitação (mín. 40h) e vagas por classe na progressão vertical (Lei nº 11.359/2019)"
    },
    "MAG": {
      "status": "Conferido · Lei nº 13.258/2024",
      "tempo": "Conforme Estatuto do Magistério e PCCR MAG",
      "graduacao": "Licenciatura / Graduação, Especialização, Mestrado e Doutorado (MEC)",
      "horizontal": "Progressão por tempo de serviço e avaliação (30h e 40h)",
      "vertical": "Promoção por titulação acadêmica (graduação, especialização, mestrado, doutorado)",
      "intersticio": "Conforme Estatuto do Magistério e PCCR MAG",
      "estagio_probatorio": "Exige estabilidade",
      "requisitos": "Titulação reconhecida pelo MEC e avaliação de desempenho"
    },
    "SAT-1900": {
      "status": "Conferido · Lei nº 8.428/2007",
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
    "GAJ": "Grupo Apoio Judiciário da Administração Penitenciária (Polícia Penal)",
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
    "UEPB": "Universidade Estadual da Paraíba",
    "GEDIV": "Gerência Executiva de Concessão de Direitos e Vantagens (DEREH / SEAD-PB)"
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
  ],
  "salaryTables2026": {
    "educacao": {
      "referenceDate": "09/06/2026",
      "vigenciaEfeitos": "01/01/2026",
      "sourceTitle": "SEAD/PB — Padrão Remuneratório 2026 (págs. 2–3)",
      "sourceUrl": "https://transparencia.pb.gov.br/upload/SADDES202637630A_95491254.pdf",
      "tables": [
        {
          "id": "mag-30h",
          "label": "Professor / Profissionais da Educação — 30h",
          "cargos": "Profissionais da Educação Básica (Magistério Estadual — jornada de 30h semanais)",
          "jornada": "30h semanais (confirmada na Tabela SEAD/PB 2026 e Lei nº 13.258/2024)",
          "natureKey": "total_parcelas",
          "natureLabel": "Total informado na tabela SEAD (com parcelas discriminadas)",
          "layout": "breakdown_matrix",
          "classLabel": "Classe",
          "levelLabel": "Nível de referência",
          "classes": [
            {
              "code": "A",
              "label": "Classe A — Graduação / Licenciatura"
            },
            {
              "code": "B",
              "label": "Classe B — Especialização"
            },
            {
              "code": "C",
              "label": "Classe C — Mestrado"
            },
            {
              "code": "D",
              "label": "Classe D — Doutorado"
            },
            {
              "code": "E",
              "label": "Classe E — Pós-Doutorado / Classe E"
            }
          ],
          "levels": [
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
          "parcelColumns": [
            {
              "key": "vencimento",
              "label": "Vencimento básico (30h)"
            },
            {
              "key": "incorp_bolsa",
              "label": "Incorp. Bolsa — Acordo Judicial (Cód. 056)"
            },
            {
              "key": "bolsa_fixa",
              "label": "Bolsa Desempenho Fixo"
            },
            {
              "key": "pmega",
              "label": "Bolsa Desempenho Variável (PMEGA)"
            },
            {
              "key": "total",
              "label": "Total na tabela SEAD (30h)",
              "isTotal": true
            }
          ],
          "values": {
            "A": {
              "I": {
                "vencimento": 4199.8,
                "incorp_bolsa": 686.27,
                "bolsa_fixa": 216.91,
                "pmega": 150.0,
                "total": 5252.98
              },
              "II": {
                "vencimento": 4325.8,
                "incorp_bolsa": 701.9,
                "bolsa_fixa": 221.85,
                "pmega": 150.0,
                "total": 5399.54
              },
              "III": {
                "vencimento": 4455.57,
                "incorp_bolsa": 717.84,
                "bolsa_fixa": 226.89,
                "pmega": 150.0,
                "total": 5550.29
              },
              "IV": {
                "vencimento": 4589.24,
                "incorp_bolsa": 734.08,
                "bolsa_fixa": 232.02,
                "pmega": 150.0,
                "total": 5705.34
              },
              "V": {
                "vencimento": 4726.92,
                "incorp_bolsa": 750.66,
                "bolsa_fixa": 237.26,
                "pmega": 150.0,
                "total": 5864.84
              },
              "VI": {
                "vencimento": 4868.72,
                "incorp_bolsa": 767.58,
                "bolsa_fixa": 242.61,
                "pmega": 150.0,
                "total": 6028.91
              },
              "VII": {
                "vencimento": 5014.79,
                "incorp_bolsa": 784.83,
                "bolsa_fixa": 248.06,
                "pmega": 150.0,
                "total": 6197.68
              },
              "VIII": {
                "vencimento": 5165.23,
                "incorp_bolsa": 784.83,
                "bolsa_fixa": 248.06,
                "pmega": 150.0,
                "total": 6348.12
              },
              "IX": {
                "vencimento": 5320.19,
                "incorp_bolsa": 784.83,
                "bolsa_fixa": 248.06,
                "pmega": 150.0,
                "total": 6503.08
              }
            },
            "B": {
              "I": {
                "vencimento": 4619.79,
                "incorp_bolsa": 764.4,
                "bolsa_fixa": 241.6,
                "pmega": 150.0,
                "total": 5775.79
              },
              "II": {
                "vencimento": 4758.38,
                "incorp_bolsa": 781.57,
                "bolsa_fixa": 247.03,
                "pmega": 150.0,
                "total": 5936.98
              },
              "III": {
                "vencimento": 4901.13,
                "incorp_bolsa": 799.11,
                "bolsa_fixa": 252.58,
                "pmega": 150.0,
                "total": 6102.81
              },
              "IV": {
                "vencimento": 5048.16,
                "incorp_bolsa": 817.0,
                "bolsa_fixa": 258.23,
                "pmega": 150.0,
                "total": 6273.38
              },
              "V": {
                "vencimento": 5199.61,
                "incorp_bolsa": 835.23,
                "bolsa_fixa": 263.99,
                "pmega": 150.0,
                "total": 6448.83
              },
              "VI": {
                "vencimento": 5355.6,
                "incorp_bolsa": 853.83,
                "bolsa_fixa": 269.87,
                "pmega": 150.0,
                "total": 6629.3
              },
              "VII": {
                "vencimento": 5516.27,
                "incorp_bolsa": 872.82,
                "bolsa_fixa": 275.87,
                "pmega": 150.0,
                "total": 6814.95
              },
              "VIII": {
                "vencimento": 5681.75,
                "incorp_bolsa": 872.82,
                "bolsa_fixa": 275.87,
                "pmega": 150.0,
                "total": 6980.43
              },
              "IX": {
                "vencimento": 5852.21,
                "incorp_bolsa": 872.82,
                "bolsa_fixa": 275.87,
                "pmega": 150.0,
                "total": 7150.89
              }
            },
            "C": {
              "I": {
                "vencimento": 5312.75,
                "incorp_bolsa": 850.32,
                "bolsa_fixa": 268.76,
                "pmega": 150.0,
                "total": 6581.83
              },
              "II": {
                "vencimento": 5472.14,
                "incorp_bolsa": 869.25,
                "bolsa_fixa": 274.74,
                "pmega": 150.0,
                "total": 6766.12
              },
              "III": {
                "vencimento": 5636.3,
                "incorp_bolsa": 888.51,
                "bolsa_fixa": 280.83,
                "pmega": 150.0,
                "total": 6955.64
              },
              "IV": {
                "vencimento": 5805.39,
                "incorp_bolsa": 908.19,
                "bolsa_fixa": 287.05,
                "pmega": 150.0,
                "total": 7150.62
              },
              "V": {
                "vencimento": 5979.55,
                "incorp_bolsa": 928.25,
                "bolsa_fixa": 293.39,
                "pmega": 150.0,
                "total": 7351.19
              },
              "VI": {
                "vencimento": 6158.94,
                "incorp_bolsa": 948.71,
                "bolsa_fixa": 299.86,
                "pmega": 150.0,
                "total": 7557.5
              },
              "VII": {
                "vencimento": 6343.7,
                "incorp_bolsa": 969.56,
                "bolsa_fixa": 306.45,
                "pmega": 150.0,
                "total": 7769.71
              },
              "VIII": {
                "vencimento": 6534.02,
                "incorp_bolsa": 969.56,
                "bolsa_fixa": 306.45,
                "pmega": 150.0,
                "total": 7960.03
              },
              "IX": {
                "vencimento": 6730.04,
                "incorp_bolsa": 969.56,
                "bolsa_fixa": 306.45,
                "pmega": 150.0,
                "total": 8156.05
              }
            },
            "D": {
              "I": {
                "vencimento": 6375.3,
                "incorp_bolsa": 944.86,
                "bolsa_fixa": 298.64,
                "pmega": 150.0,
                "total": 7768.79
              },
              "II": {
                "vencimento": 6566.56,
                "incorp_bolsa": 965.65,
                "bolsa_fixa": 305.21,
                "pmega": 150.0,
                "total": 7987.42
              },
              "III": {
                "vencimento": 6763.56,
                "incorp_bolsa": 986.86,
                "bolsa_fixa": 311.92,
                "pmega": 150.0,
                "total": 8212.33
              },
              "IV": {
                "vencimento": 6966.47,
                "incorp_bolsa": 1008.48,
                "bolsa_fixa": 318.75,
                "pmega": 150.0,
                "total": 8443.7
              },
              "V": {
                "vencimento": 7175.46,
                "incorp_bolsa": 1030.57,
                "bolsa_fixa": 325.73,
                "pmega": 150.0,
                "total": 8681.75
              },
              "VI": {
                "vencimento": 7390.72,
                "incorp_bolsa": 1053.06,
                "bolsa_fixa": 332.84,
                "pmega": 150.0,
                "total": 8926.62
              },
              "VII": {
                "vencimento": 7612.45,
                "incorp_bolsa": 1076.03,
                "bolsa_fixa": 340.1,
                "pmega": 150.0,
                "total": 9178.58
              },
              "VIII": {
                "vencimento": 7840.82,
                "incorp_bolsa": 1076.03,
                "bolsa_fixa": 340.1,
                "pmega": 150.0,
                "total": 9406.95
              },
              "IX": {
                "vencimento": 8076.04,
                "incorp_bolsa": 1076.03,
                "bolsa_fixa": 340.1,
                "pmega": 150.0,
                "total": 9642.17
              }
            },
            "E": {
              "I": {
                "vencimento": 8287.89,
                "incorp_bolsa": 1048.82,
                "bolsa_fixa": 331.5,
                "pmega": 150.0,
                "total": 9818.21
              },
              "II": {
                "vencimento": 8536.53,
                "incorp_bolsa": 1071.7,
                "bolsa_fixa": 338.73,
                "pmega": 150.0,
                "total": 10096.96
              },
              "III": {
                "vencimento": 8792.63,
                "incorp_bolsa": 1095.04,
                "bolsa_fixa": 346.11,
                "pmega": 150.0,
                "total": 10383.77
              },
              "IV": {
                "vencimento": 9056.41,
                "incorp_bolsa": 1118.84,
                "bolsa_fixa": 353.63,
                "pmega": 150.0,
                "total": 10678.87
              },
              "V": {
                "vencimento": 9328.1,
                "incorp_bolsa": 1143.11,
                "bolsa_fixa": 361.3,
                "pmega": 150.0,
                "total": 10982.51
              },
              "VI": {
                "vencimento": 9607.94,
                "incorp_bolsa": 1167.87,
                "bolsa_fixa": 369.13,
                "pmega": 150.0,
                "total": 11294.93
              },
              "VII": {
                "vencimento": 9896.18,
                "incorp_bolsa": 1193.13,
                "bolsa_fixa": 377.11,
                "pmega": 150.0,
                "total": 11616.41
              },
              "VIII": {
                "vencimento": 10193.07,
                "incorp_bolsa": 1193.13,
                "bolsa_fixa": 377.11,
                "pmega": 150.0,
                "total": 11913.3
              },
              "IX": {
                "vencimento": 10498.86,
                "incorp_bolsa": 1193.13,
                "bolsa_fixa": 377.11,
                "pmega": 150.0,
                "total": 12219.09
              }
            }
          },
          "caveat": "A Tabela SEAD/PB 2026 discrimina vencimento básico, incorporação de bolsa (Cód. 056), bolsa fixa e parcela variável (PMEGA). A Lei nº 14.406/2026 previu extinção legal da PPI/PPR em 01/06/2026 para a Educação; confirme a incidência de parcelas variáveis no contracheque e na SEE/SEAD."
        },
        {
          "id": "mag-40h",
          "label": "Professor / Profissionais da Educação — 40h (Tempo Integral)",
          "cargos": "Profissionais da Educação Básica em Regime de Tempo Integral (40h semanais)",
          "jornada": "40h semanais — Tempo Integral (confirmada na Tabela SEAD/PB 2026 e Lei nº 13.258/2024)",
          "natureKey": "total_parcelas",
          "natureLabel": "Total informado na tabela SEAD (Vencimento 40h + PMEGA)",
          "layout": "breakdown_matrix",
          "classLabel": "Classe",
          "levelLabel": "Nível de referência",
          "classes": [
            {
              "code": "A",
              "label": "Classe A — Graduação / Licenciatura"
            },
            {
              "code": "B",
              "label": "Classe B — Especialização"
            },
            {
              "code": "C",
              "label": "Classe C — Mestrado"
            },
            {
              "code": "D",
              "label": "Classe D — Doutorado"
            },
            {
              "code": "E",
              "label": "Classe E — Pós-Doutorado / Classe E"
            }
          ],
          "levels": [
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
          "parcelColumns": [
            {
              "key": "vencimento",
              "label": "Vencimento básico (40h)"
            },
            {
              "key": "pmega",
              "label": "Bolsa Desempenho Variável (PMEGA)"
            },
            {
              "key": "total",
              "label": "Total na tabela SEAD (Tempo Integral)",
              "isTotal": true
            }
          ],
          "values": {
            "A": {
              "I": {
                "vencimento": 6754.71,
                "pmega": 150.0,
                "total": 6904.71
              },
              "II": {
                "vencimento": 6957.35,
                "pmega": 150.0,
                "total": 7107.35
              },
              "III": {
                "vencimento": 7166.07,
                "pmega": 150.0,
                "total": 7316.07
              },
              "IV": {
                "vencimento": 7381.05,
                "pmega": 150.0,
                "total": 7531.05
              },
              "V": {
                "vencimento": 7602.48,
                "pmega": 150.0,
                "total": 7752.48
              },
              "VI": {
                "vencimento": 7830.56,
                "pmega": 150.0,
                "total": 7980.56
              },
              "VII": {
                "vencimento": 8065.47,
                "pmega": 150.0,
                "total": 8215.47
              },
              "VIII": {
                "vencimento": 8307.44,
                "pmega": 150.0,
                "total": 8457.44
              },
              "IX": {
                "vencimento": 8556.66,
                "pmega": 150.0,
                "total": 8706.66
              }
            },
            "B": {
              "I": {
                "vencimento": 7430.18,
                "pmega": 150.0,
                "total": 7580.18
              },
              "II": {
                "vencimento": 7653.08,
                "pmega": 150.0,
                "total": 7803.08
              },
              "III": {
                "vencimento": 7882.68,
                "pmega": 150.0,
                "total": 8032.68
              },
              "IV": {
                "vencimento": 8119.16,
                "pmega": 150.0,
                "total": 8269.16
              },
              "V": {
                "vencimento": 8362.73,
                "pmega": 150.0,
                "total": 8512.73
              },
              "VI": {
                "vencimento": 8613.61,
                "pmega": 150.0,
                "total": 8763.61
              },
              "VII": {
                "vencimento": 8872.02,
                "pmega": 150.0,
                "total": 9022.02
              },
              "VIII": {
                "vencimento": 9138.18,
                "pmega": 150.0,
                "total": 9288.18
              },
              "IX": {
                "vencimento": 9412.33,
                "pmega": 150.0,
                "total": 9562.33
              }
            },
            "C": {
              "I": {
                "vencimento": 8544.7,
                "pmega": 150.0,
                "total": 8694.7
              },
              "II": {
                "vencimento": 8801.05,
                "pmega": 150.0,
                "total": 8951.05
              },
              "III": {
                "vencimento": 9065.08,
                "pmega": 150.0,
                "total": 9215.08
              },
              "IV": {
                "vencimento": 9337.03,
                "pmega": 150.0,
                "total": 9487.03
              },
              "V": {
                "vencimento": 9617.14,
                "pmega": 150.0,
                "total": 9767.14
              },
              "VI": {
                "vencimento": 9905.65,
                "pmega": 150.0,
                "total": 10055.65
              },
              "VII": {
                "vencimento": 10202.82,
                "pmega": 150.0,
                "total": 10352.82
              },
              "VIII": {
                "vencimento": 10508.91,
                "pmega": 150.0,
                "total": 10658.91
              },
              "IX": {
                "vencimento": 10824.18,
                "pmega": 150.0,
                "total": 10974.18
              }
            },
            "D": {
              "I": {
                "vencimento": 10253.64,
                "pmega": 150.0,
                "total": 10403.64
              },
              "II": {
                "vencimento": 10561.25,
                "pmega": 150.0,
                "total": 10711.25
              },
              "III": {
                "vencimento": 10878.09,
                "pmega": 150.0,
                "total": 11028.09
              },
              "IV": {
                "vencimento": 11204.43,
                "pmega": 150.0,
                "total": 11354.43
              },
              "V": {
                "vencimento": 11540.57,
                "pmega": 150.0,
                "total": 11690.57
              },
              "VI": {
                "vencimento": 11886.78,
                "pmega": 150.0,
                "total": 12036.78
              },
              "VII": {
                "vencimento": 12243.39,
                "pmega": 150.0,
                "total": 12393.39
              },
              "VIII": {
                "vencimento": 12610.69,
                "pmega": 150.0,
                "total": 12760.69
              },
              "IX": {
                "vencimento": 12989.01,
                "pmega": 150.0,
                "total": 13139.01
              }
            },
            "E": {
              "I": {
                "vencimento": 13329.74,
                "pmega": 150.0,
                "total": 13479.74
              },
              "II": {
                "vencimento": 13729.63,
                "pmega": 150.0,
                "total": 13879.63
              },
              "III": {
                "vencimento": 14141.52,
                "pmega": 150.0,
                "total": 14291.52
              },
              "IV": {
                "vencimento": 14565.76,
                "pmega": 150.0,
                "total": 14715.76
              },
              "V": {
                "vencimento": 15002.74,
                "pmega": 150.0,
                "total": 15152.74
              },
              "VI": {
                "vencimento": 15452.82,
                "pmega": 150.0,
                "total": 15602.82
              },
              "VII": {
                "vencimento": 15916.4,
                "pmega": 150.0,
                "total": 16066.4
              },
              "VIII": {
                "vencimento": 16393.9,
                "pmega": 150.0,
                "total": 16543.9
              },
              "IX": {
                "vencimento": 16885.71,
                "pmega": 150.0,
                "total": 17035.71
              }
            }
          },
          "caveat": "A soma de Tempo Integral publicada pela SEAD/PB reúne o vencimento 40h e a parcela variável PMEGA (R$ 150,00). Parcelas variáveis dependem do cumprimento dos requisitos legais em exercício."
        }
      ]
    },
    "ssa": {
      "referenceDate": "09/06/2026",
      "vigenciaEfeitos": "01/01/2026",
      "sourceTitle": "SEAD/PB — Padrão Remuneratório 2026 (págs. 3–5)",
      "sourceUrl": "https://transparencia.pb.gov.br/upload/SADDES202637630A_95491254.pdf",
      "tables": [
        {
          "id": "ssa-medico",
          "label": "Médico (Nível Superior)",
          "cargos": "Médico — Grupo Serviços de Saúde (SSA)",
          "jornada": "Não informada na tabela SEAD 2026 (conferir na Lei nº 7.376/2003 e normas da SES)",
          "natureKey": "total_parcelas",
          "natureLabel": "Total na tabela SEAD (Vencimento + Adicional de Representação)",
          "layout": "breakdown_matrix",
          "classLabel": "Classe",
          "levelLabel": "Nível",
          "classes": [
            {
              "code": "A",
              "label": "Classe A"
            },
            {
              "code": "B",
              "label": "Classe B"
            },
            {
              "code": "C",
              "label": "Classe C"
            },
            {
              "code": "D",
              "label": "Classe D"
            }
          ],
          "levels": [
            "I",
            "II",
            "III",
            "IV",
            "V",
            "VI",
            "VII"
          ],
          "parcelColumns": [
            {
              "key": "vencimento",
              "label": "Vencimento básico"
            },
            {
              "key": "representacao",
              "label": "Adicional de Representação"
            },
            {
              "key": "total",
              "label": "Total (Vencimento + Representação)",
              "isTotal": true
            }
          ],
          "values": {
            "A": {
              "I": {
                "vencimento": 1797.68,
                "representacao": 1887.0,
                "total": 3684.67
              },
              "II": {
                "vencimento": 1887.56,
                "representacao": 1894.28,
                "total": 3781.83
              },
              "III": {
                "vencimento": 1977.46,
                "representacao": 1901.56,
                "total": 3879.02
              },
              "IV": {
                "vencimento": 2067.36,
                "representacao": 1908.84,
                "total": 3976.2
              },
              "V": {
                "vencimento": 2157.27,
                "representacao": 1916.12,
                "total": 4073.39
              },
              "VI": {
                "vencimento": 2247.11,
                "representacao": 1923.41,
                "total": 4170.52
              },
              "VII": {
                "vencimento": 2337.02,
                "representacao": 1930.69,
                "total": 4267.7
              }
            },
            "B": {
              "I": {
                "vencimento": 2067.36,
                "representacao": 4680.27,
                "total": 6747.63
              },
              "II": {
                "vencimento": 2170.72,
                "representacao": 4684.0,
                "total": 6854.72
              },
              "III": {
                "vencimento": 2274.09,
                "representacao": 4687.72,
                "total": 6961.8
              },
              "IV": {
                "vencimento": 2377.45,
                "representacao": 4691.43,
                "total": 7068.89
              },
              "V": {
                "vencimento": 2480.85,
                "representacao": 4695.16,
                "total": 7176.02
              },
              "VI": {
                "vencimento": 2584.21,
                "representacao": 4698.88,
                "total": 7283.09
              },
              "VII": {
                "vencimento": 2687.59,
                "representacao": 4702.6,
                "total": 7390.19
              }
            },
            "C": {
              "I": {
                "vencimento": 2377.45,
                "representacao": 4691.43,
                "total": 7068.89
              },
              "II": {
                "vencimento": 2496.33,
                "representacao": 4695.71,
                "total": 7192.04
              },
              "III": {
                "vencimento": 2615.2,
                "representacao": 4700.0,
                "total": 7315.2
              },
              "IV": {
                "vencimento": 2734.08,
                "representacao": 4704.28,
                "total": 7438.37
              },
              "V": {
                "vencimento": 2852.99,
                "representacao": 4708.56,
                "total": 7561.55
              },
              "VI": {
                "vencimento": 2971.84,
                "representacao": 4712.84,
                "total": 7684.68
              },
              "VII": {
                "vencimento": 3090.73,
                "representacao": 4717.12,
                "total": 7807.84
              }
            },
            "D": {
              "I": {
                "vencimento": 2734.08,
                "representacao": 4704.28,
                "total": 7438.37
              },
              "II": {
                "vencimento": 2870.79,
                "representacao": 4709.2,
                "total": 7579.99
              },
              "III": {
                "vencimento": 3007.48,
                "representacao": 4714.12,
                "total": 7721.59
              },
              "IV": {
                "vencimento": 3144.21,
                "representacao": 4719.04,
                "total": 7863.25
              },
              "V": {
                "vencimento": 3280.9,
                "representacao": 4723.96,
                "total": 8004.87
              },
              "VI": {
                "vencimento": 3417.63,
                "representacao": 4728.89,
                "total": 8146.52
              },
              "VII": {
                "vencimento": 3554.35,
                "representacao": 4733.81,
                "total": 8288.16
              }
            }
          },
          "caveat": "A Tabela SEAD/PB 2026 discrimina Vencimento Básico, Adicional de Representação (Lei nº 8.705/2008 e alterações) e a soma de ambos. Demais adicionais setoriais ou plantões não integram esta tabela."
        },
        {
          "id": "ssa-dentista",
          "label": "Dentista (Nível Superior)",
          "cargos": "Dentista / Odontólogo — Grupo Serviços de Saúde (SSA)",
          "jornada": "Não informada na tabela SEAD 2026 (conferir na Lei nº 7.376/2003 e normas da SES)",
          "natureKey": "total_parcelas",
          "natureLabel": "Total na tabela SEAD (Vencimento + Adicional de Representação)",
          "layout": "breakdown_matrix",
          "classLabel": "Classe",
          "levelLabel": "Nível",
          "classes": [
            {
              "code": "A",
              "label": "Classe A"
            },
            {
              "code": "B",
              "label": "Classe B"
            },
            {
              "code": "C",
              "label": "Classe C"
            },
            {
              "code": "D",
              "label": "Classe D"
            }
          ],
          "levels": [
            "I",
            "II",
            "III",
            "IV",
            "V",
            "VI",
            "VII"
          ],
          "parcelColumns": [
            {
              "key": "vencimento",
              "label": "Vencimento básico"
            },
            {
              "key": "representacao",
              "label": "Adicional de Representação"
            },
            {
              "key": "total",
              "label": "Total (Vencimento + Representação)",
              "isTotal": true
            }
          ],
          "values": {
            "A": {
              "I": {
                "vencimento": 1797.68,
                "representacao": 1887.0,
                "total": 3684.67
              },
              "II": {
                "vencimento": 1887.56,
                "representacao": 1894.28,
                "total": 3781.83
              },
              "III": {
                "vencimento": 1977.46,
                "representacao": 1901.56,
                "total": 3879.02
              },
              "IV": {
                "vencimento": 2067.36,
                "representacao": 1908.84,
                "total": 3976.2
              },
              "V": {
                "vencimento": 2157.27,
                "representacao": 1916.12,
                "total": 4073.39
              },
              "VI": {
                "vencimento": 2247.11,
                "representacao": 1923.41,
                "total": 4170.52
              },
              "VII": {
                "vencimento": 2337.02,
                "representacao": 1930.69,
                "total": 4267.7
              }
            },
            "B": {
              "I": {
                "vencimento": 2067.36,
                "representacao": 1908.84,
                "total": 3976.2
              },
              "II": {
                "vencimento": 2170.72,
                "representacao": 1917.21,
                "total": 4087.93
              },
              "III": {
                "vencimento": 2274.09,
                "representacao": 1925.58,
                "total": 4199.67
              },
              "IV": {
                "vencimento": 2377.45,
                "representacao": 1933.95,
                "total": 4311.41
              },
              "V": {
                "vencimento": 2480.85,
                "representacao": 1942.34,
                "total": 4423.19
              },
              "VI": {
                "vencimento": 2584.21,
                "representacao": 1950.71,
                "total": 4534.92
              },
              "VII": {
                "vencimento": 2687.59,
                "representacao": 1959.08,
                "total": 4646.66
              }
            },
            "C": {
              "I": {
                "vencimento": 2377.45,
                "representacao": 1933.95,
                "total": 4311.41
              },
              "II": {
                "vencimento": 2496.33,
                "representacao": 1943.59,
                "total": 4439.92
              },
              "III": {
                "vencimento": 2615.2,
                "representacao": 1953.22,
                "total": 4568.41
              },
              "IV": {
                "vencimento": 2734.08,
                "representacao": 1962.85,
                "total": 4696.93
              },
              "V": {
                "vencimento": 2852.99,
                "representacao": 1972.48,
                "total": 4825.47
              },
              "VI": {
                "vencimento": 2971.84,
                "representacao": 1982.11,
                "total": 4953.95
              },
              "VII": {
                "vencimento": 3090.73,
                "representacao": 1991.74,
                "total": 5082.46
              }
            },
            "D": {
              "I": {
                "vencimento": 2734.08,
                "representacao": 1962.85,
                "total": 4696.93
              },
              "II": {
                "vencimento": 2870.79,
                "representacao": 1973.93,
                "total": 4844.72
              },
              "III": {
                "vencimento": 3007.48,
                "representacao": 1984.99,
                "total": 4992.47
              },
              "IV": {
                "vencimento": 3144.21,
                "representacao": 1996.07,
                "total": 5140.28
              },
              "V": {
                "vencimento": 3280.9,
                "representacao": 2007.15,
                "total": 5288.05
              },
              "VI": {
                "vencimento": 3417.63,
                "representacao": 2018.23,
                "total": 5435.86
              },
              "VII": {
                "vencimento": 3554.35,
                "representacao": 2029.29,
                "total": 5583.64
              }
            }
          },
          "caveat": "A Tabela SEAD/PB 2026 discrimina Vencimento Básico, Adicional de Representação (Lei nº 8.705/2008 e alterações) e a soma de ambos. Demais adicionais setoriais ou plantões não integram esta tabela."
        },
        {
          "id": "ssa-enfermeiro",
          "label": "Enfermeiro (Nível Superior)",
          "cargos": "Enfermeiro — Grupo Serviços de Saúde (SSA)",
          "jornada": "Não informada na tabela SEAD 2026 (conferir na Lei nº 7.376/2003 e normas da SES)",
          "natureKey": "unificado",
          "natureLabel": "Vencimento unificado (sem parcela de representação separada na tabela)",
          "layout": "matrix",
          "classLabel": "Classe",
          "levelLabel": "Nível",
          "classes": [
            {
              "code": "A",
              "label": "Classe A"
            },
            {
              "code": "B",
              "label": "Classe B"
            },
            {
              "code": "C",
              "label": "Classe C"
            },
            {
              "code": "D",
              "label": "Classe D"
            }
          ],
          "levels": [
            "I",
            "II",
            "III",
            "IV",
            "V",
            "VI",
            "VII"
          ],
          "values": {
            "A": {
              "I": 5760.57,
              "II": 5818.16,
              "III": 5876.35,
              "IV": 5935.11,
              "V": 5994.46,
              "VI": 6054.41,
              "VII": 6114.96
            },
            "B": {
              "I": 6048.58,
              "II": 6109.07,
              "III": 6170.16,
              "IV": 6231.87,
              "V": 6294.19,
              "VI": 6357.12,
              "VII": 6420.69
            },
            "C": {
              "I": 6351.03,
              "II": 6414.53,
              "III": 6478.67,
              "IV": 6543.46,
              "V": 6608.89,
              "VI": 6674.99,
              "VII": 6741.74
            },
            "D": {
              "I": 6668.56,
              "II": 6735.26,
              "III": 6802.61,
              "IV": 6870.63,
              "V": 6939.33,
              "VI": 7008.74,
              "VII": 7078.82
            }
          },
          "caveat": "Na Tabela SEAD/PB 2026 (págs. 3–5), a enfermagem (Enfermeiro, Técnico e Auxiliar de Enfermagem) possui valor unificado na coluna de vencimento (sem parcela separada de representação)."
        },
        {
          "id": "ssa-sup-outros",
          "label": "Nível Superior — Outros cargos da Saúde",
          "cargos": "Demais cargos de Nível Superior do Grupo SSA",
          "jornada": "Não informada na tabela SEAD 2026 (conferir na Lei nº 7.376/2003 e normas da SES)",
          "natureKey": "total_parcelas",
          "natureLabel": "Total na tabela SEAD (Vencimento + Adicional de Representação)",
          "layout": "breakdown_matrix",
          "classLabel": "Classe",
          "levelLabel": "Nível",
          "classes": [
            {
              "code": "A",
              "label": "Classe A"
            },
            {
              "code": "B",
              "label": "Classe B"
            },
            {
              "code": "C",
              "label": "Classe C"
            },
            {
              "code": "D",
              "label": "Classe D"
            }
          ],
          "levels": [
            "I",
            "II",
            "III",
            "IV",
            "V",
            "VI",
            "VII"
          ],
          "parcelColumns": [
            {
              "key": "vencimento",
              "label": "Vencimento básico"
            },
            {
              "key": "representacao",
              "label": "Adicional de Representação"
            },
            {
              "key": "total",
              "label": "Total (Vencimento + Representação)",
              "isTotal": true
            }
          ],
          "values": {
            "A": {
              "I": {
                "vencimento": 1797.68,
                "representacao": 1520.79,
                "total": 3318.47
              },
              "II": {
                "vencimento": 1887.56,
                "representacao": 1528.08,
                "total": 3415.63
              },
              "III": {
                "vencimento": 1977.46,
                "representacao": 1535.36,
                "total": 3512.82
              },
              "IV": {
                "vencimento": 2067.36,
                "representacao": 1542.64,
                "total": 3610.0
              },
              "V": {
                "vencimento": 2157.27,
                "representacao": 1549.92,
                "total": 3707.19
              },
              "VI": {
                "vencimento": 2247.11,
                "representacao": 1557.2,
                "total": 3804.32
              },
              "VII": {
                "vencimento": 2337.02,
                "representacao": 1564.49,
                "total": 3901.5
              }
            },
            "B": {
              "I": {
                "vencimento": 2067.36,
                "representacao": 1542.64,
                "total": 3610.0
              },
              "II": {
                "vencimento": 2170.72,
                "representacao": 1551.01,
                "total": 3721.73
              },
              "III": {
                "vencimento": 2274.09,
                "representacao": 1559.38,
                "total": 3833.47
              },
              "IV": {
                "vencimento": 2377.45,
                "representacao": 1567.76,
                "total": 3945.22
              },
              "V": {
                "vencimento": 2480.85,
                "representacao": 1576.14,
                "total": 4056.99
              },
              "VI": {
                "vencimento": 2584.21,
                "representacao": 1584.51,
                "total": 4168.71
              },
              "VII": {
                "vencimento": 2687.59,
                "representacao": 1592.89,
                "total": 4280.47
              }
            },
            "C": {
              "I": {
                "vencimento": 2377.45,
                "representacao": 1567.76,
                "total": 3945.22
              },
              "II": {
                "vencimento": 2496.33,
                "representacao": 1577.39,
                "total": 4073.72
              },
              "III": {
                "vencimento": 2615.2,
                "representacao": 1587.03,
                "total": 4202.22
              },
              "IV": {
                "vencimento": 2734.08,
                "representacao": 1596.65,
                "total": 4330.73
              },
              "V": {
                "vencimento": 2852.99,
                "representacao": 1606.29,
                "total": 4459.28
              },
              "VI": {
                "vencimento": 2971.84,
                "representacao": 1615.91,
                "total": 4587.75
              },
              "VII": {
                "vencimento": 3090.73,
                "representacao": 1625.54,
                "total": 4716.26
              }
            },
            "D": {
              "I": {
                "vencimento": 2734.08,
                "representacao": 1596.65,
                "total": 4330.73
              },
              "II": {
                "vencimento": 2870.79,
                "representacao": 1607.73,
                "total": 4478.52
              },
              "III": {
                "vencimento": 3007.48,
                "representacao": 1618.8,
                "total": 4626.28
              },
              "IV": {
                "vencimento": 3144.21,
                "representacao": 1629.87,
                "total": 4774.08
              },
              "V": {
                "vencimento": 3280.9,
                "representacao": 1640.95,
                "total": 4921.85
              },
              "VI": {
                "vencimento": 3417.63,
                "representacao": 1652.02,
                "total": 5069.66
              },
              "VII": {
                "vencimento": 3554.35,
                "representacao": 1663.1,
                "total": 5217.45
              }
            }
          },
          "caveat": "A Tabela SEAD/PB 2026 discrimina Vencimento Básico, Adicional de Representação (Lei nº 8.705/2008 e alterações) e a soma de ambos. Demais adicionais setoriais ou plantões não integram esta tabela."
        },
        {
          "id": "ssa-tec-enf",
          "label": "Técnico de Enfermagem (Classe Única)",
          "cargos": "Técnico de Enfermagem — Grupo SSA",
          "jornada": "Não informada na tabela SEAD 2026 (conferir na Lei nº 7.376/2003 e normas da SES)",
          "natureKey": "unificado",
          "natureLabel": "Vencimento unificado (sem parcela de representação separada na tabela)",
          "layout": "matrix",
          "classLabel": "Classe",
          "levelLabel": "Nível",
          "classes": [
            {
              "code": "ÚNICA",
              "label": "Classe Única"
            }
          ],
          "levels": [
            "I",
            "II",
            "III",
            "IV",
            "V",
            "VI",
            "VII"
          ],
          "values": {
            "ÚNICA": {
              "I": 4032.39,
              "II": 4072.72,
              "III": 4113.44,
              "IV": 4154.57,
              "V": 4196.13,
              "VI": 4238.09,
              "VII": 4280.45
            }
          },
          "caveat": "Na Tabela SEAD/PB 2026 (págs. 3–5), a enfermagem (Enfermeiro, Técnico e Auxiliar de Enfermagem) possui valor unificado na coluna de vencimento (sem parcela separada de representação)."
        },
        {
          "id": "ssa-med-outros",
          "label": "Nível Médio — Outros cargos da Saúde",
          "cargos": "Demais cargos de Nível Médio do Grupo SSA",
          "jornada": "Não informada na tabela SEAD 2026 (conferir na Lei nº 7.376/2003 e normas da SES)",
          "natureKey": "total_parcelas",
          "natureLabel": "Total na tabela SEAD (Vencimento + Adicional de Representação)",
          "layout": "breakdown_matrix",
          "classLabel": "Classe",
          "levelLabel": "Nível",
          "classes": [
            {
              "code": "ÚNICA",
              "label": "Classe Única"
            }
          ],
          "levels": [
            "I",
            "II",
            "III",
            "IV",
            "V",
            "VI",
            "VII"
          ],
          "parcelColumns": [
            {
              "key": "vencimento",
              "label": "Vencimento básico"
            },
            {
              "key": "representacao",
              "label": "Adicional de Representação"
            },
            {
              "key": "total",
              "label": "Total (Vencimento + Representação)",
              "isTotal": true
            }
          ],
          "values": {
            "ÚNICA": {
              "I": {
                "vencimento": 1669.8,
                "representacao": 615.62,
                "total": 2285.42
              },
              "II": {
                "vencimento": 1669.8,
                "representacao": 620.51,
                "total": 2290.31
              },
              "III": {
                "vencimento": 1669.8,
                "representacao": 625.41,
                "total": 2295.21
              },
              "IV": {
                "vencimento": 1669.8,
                "representacao": 630.3,
                "total": 2300.1
              },
              "V": {
                "vencimento": 1669.8,
                "representacao": 635.2,
                "total": 2305.0
              },
              "VI": {
                "vencimento": 1669.8,
                "representacao": 640.09,
                "total": 2309.89
              },
              "VII": {
                "vencimento": 1669.8,
                "representacao": 644.99,
                "total": 2314.79
              }
            }
          },
          "caveat": "A Tabela SEAD/PB 2026 discrimina Vencimento Básico, Adicional de Representação (Lei nº 8.705/2008 e alterações) e a soma de ambos. Demais adicionais setoriais ou plantões não integram esta tabela."
        },
        {
          "id": "ssa-aux-enf",
          "label": "Auxiliar de Enfermagem (Classe Única)",
          "cargos": "Auxiliar de Enfermagem — Grupo SSA",
          "jornada": "Não informada na tabela SEAD 2026 (conferir na Lei nº 7.376/2003 e normas da SES)",
          "natureKey": "unificado",
          "natureLabel": "Vencimento unificado (sem parcela de representação separada na tabela)",
          "layout": "matrix",
          "classLabel": "Classe",
          "levelLabel": "Nível",
          "classes": [
            {
              "code": "ÚNICA",
              "label": "Classe Única"
            }
          ],
          "levels": [
            "I",
            "II",
            "III",
            "IV",
            "V",
            "VI",
            "VII"
          ],
          "values": {
            "ÚNICA": {
              "I": 2880.28,
              "II": 2909.07,
              "III": 2938.17,
              "IV": 2967.55,
              "V": 2997.23,
              "VI": 3027.2,
              "VII": 3057.47
            }
          },
          "caveat": "Na Tabela SEAD/PB 2026 (págs. 3–5), a enfermagem (Enfermeiro, Técnico e Auxiliar de Enfermagem) possui valor unificado na coluna de vencimento (sem parcela separada de representação)."
        },
        {
          "id": "ssa-bas-outros",
          "label": "Nível Básico — Outros cargos da Saúde",
          "cargos": "Demais cargos de Nível Básico do Grupo SSA",
          "jornada": "Não informada na tabela SEAD 2026 (conferir na Lei nº 7.376/2003 e normas da SES)",
          "natureKey": "total_parcelas",
          "natureLabel": "Total na tabela SEAD (Vencimento + Adicional de Representação)",
          "layout": "breakdown_matrix",
          "classLabel": "Classe",
          "levelLabel": "Nível",
          "classes": [
            {
              "code": "ÚNICA",
              "label": "Classe Única"
            }
          ],
          "levels": [
            "I",
            "II",
            "III",
            "IV",
            "V",
            "VI",
            "VII"
          ],
          "parcelColumns": [
            {
              "key": "vencimento",
              "label": "Vencimento básico"
            },
            {
              "key": "representacao",
              "label": "Adicional de Representação"
            },
            {
              "key": "total",
              "label": "Total (Vencimento + Representação)",
              "isTotal": true
            }
          ],
          "values": {
            "ÚNICA": {
              "I": {
                "vencimento": 1669.8,
                "representacao": 448.93,
                "total": 2118.73
              },
              "II": {
                "vencimento": 1669.8,
                "representacao": 453.59,
                "total": 2123.39
              },
              "III": {
                "vencimento": 1669.8,
                "representacao": 458.24,
                "total": 2128.04
              },
              "IV": {
                "vencimento": 1669.8,
                "representacao": 462.89,
                "total": 2132.69
              },
              "V": {
                "vencimento": 1669.8,
                "representacao": 467.54,
                "total": 2137.34
              },
              "VI": {
                "vencimento": 1669.8,
                "representacao": 472.19,
                "total": 2141.99
              },
              "VII": {
                "vencimento": 1669.8,
                "representacao": 476.84,
                "total": 2146.64
              }
            }
          },
          "caveat": "A Tabela SEAD/PB 2026 discrimina Vencimento Básico, Adicional de Representação (Lei nº 8.705/2008 e alterações) e a soma de ambos. Demais adicionais setoriais ou plantões não integram esta tabela."
        }
      ]
    },
    "militares": {
      "referenceDate": "09/06/2026",
      "vigenciaEfeitos": "01/01/2026",
      "sourceTitle": "SEAD/PB — Padrão Remuneratório 2026 (pág. 5)",
      "sourceUrl": "https://transparencia.pb.gov.br/upload/SADDES202637630A_95491254.pdf",
      "tables": [
        {
          "id": "militares-geral",
          "label": "Praças e Oficiais (PMPB e CBMPB)",
          "cargos": "Policiais Militares (PMPB) e Bombeiros Militares (CBMPB) — Soldado a Coronel",
          "jornada": "Regime estatutário militar próprio (sem jornada civil padronizada na tabela SEAD)",
          "natureKey": "total_parcelas",
          "natureLabel": "Total informado na tabela SEAD (Soldo + Anuênio médio + Habilitação + Aux. Alimentação)",
          "layout": "rows",
          "rowLabel": "Posto ou Graduação",
          "parcelColumns": [
            {
              "key": "soldo",
              "label": "Soldo"
            },
            {
              "key": "anuenio",
              "label": "Anuênio (referência da tabela)"
            },
            {
              "key": "habilitacao",
              "label": "Habilitação Militar"
            },
            {
              "key": "alimentacao",
              "label": "Auxílio-Alimentação"
            },
            {
              "key": "total",
              "label": "Total informado na tabela SEAD",
              "isTotal": true
            }
          ],
          "rows": [
            {
              "code": "Soldado",
              "label": "Soldado",
              "soldo": 2749.21,
              "anuenio": 54.58,
              "habilitacao": 2749.21,
              "alimentacao": 600.0,
              "total": 6152.99
            },
            {
              "code": "Cabo",
              "label": "Cabo",
              "soldo": 2860.69,
              "anuenio": 94.96,
              "habilitacao": 2860.69,
              "alimentacao": 600.0,
              "total": 6416.33
            },
            {
              "code": "3º Sargento",
              "label": "3º Sargento",
              "soldo": 3069.03,
              "anuenio": 133.6,
              "habilitacao": 3069.03,
              "alimentacao": 600.0,
              "total": 6871.66
            },
            {
              "code": "2º Sargento",
              "label": "2º Sargento",
              "soldo": 3422.39,
              "anuenio": 187.39,
              "habilitacao": 3422.39,
              "alimentacao": 600.0,
              "total": 7632.17
            },
            {
              "code": "1º Sargento",
              "label": "1º Sargento",
              "soldo": 3846.25,
              "anuenio": 218.31,
              "habilitacao": 3846.25,
              "alimentacao": 600.0,
              "total": 8510.81
            },
            {
              "code": "Subtenente",
              "label": "Subtenente",
              "soldo": 4337.63,
              "anuenio": 311.1,
              "habilitacao": 4337.63,
              "alimentacao": 600.0,
              "total": 9586.36
            },
            {
              "code": "Aspirante-a-Oficial",
              "label": "Aspirante-a-Oficial",
              "soldo": 4350.07,
              "anuenio": 0.0,
              "habilitacao": 4350.07,
              "alimentacao": 600.0,
              "total": 9300.15
            },
            {
              "code": "2º Tenente",
              "label": "2º Tenente",
              "soldo": 5271.48,
              "anuenio": 141.9,
              "habilitacao": 5271.48,
              "alimentacao": 600.0,
              "total": 11284.87
            },
            {
              "code": "1º Tenente",
              "label": "1º Tenente",
              "soldo": 6020.51,
              "anuenio": 235.77,
              "habilitacao": 6020.51,
              "alimentacao": 600.0,
              "total": 12876.8
            },
            {
              "code": "Capitão",
              "label": "Capitão",
              "soldo": 7143.76,
              "anuenio": 293.18,
              "habilitacao": 7143.76,
              "alimentacao": 600.0,
              "total": 15180.7
            },
            {
              "code": "Major",
              "label": "Major",
              "soldo": 8284.42,
              "anuenio": 375.49,
              "habilitacao": 8284.42,
              "alimentacao": 600.0,
              "total": 17544.34
            },
            {
              "code": "Tenente-Coronel",
              "label": "Tenente-Coronel",
              "soldo": 9393.38,
              "anuenio": 507.57,
              "habilitacao": 9393.38,
              "alimentacao": 600.0,
              "total": 19894.32
            },
            {
              "code": "Coronel",
              "label": "Coronel",
              "soldo": 11733.1,
              "anuenio": 545.78,
              "habilitacao": 11733.1,
              "alimentacao": 600.0,
              "total": 24611.97
            }
          ],
          "caveat": "Regime jurídico militar próprio (não há lei de PCCR civil militar sancionada até 01/12/2026). A coluna 'Anuênio' da tabela SEAD representa referência padronizada e varia individualmente conforme o tempo de serviço. A PPI prevista na Lei nº 14.406/2026 foi extinta em 01/01/2026."
        }
      ]
    },
    "gpc": {
      "referenceDate": "09/06/2026",
      "vigenciaEfeitos": "01/01/2026",
      "sourceTitle": "SEAD/PB — Padrão Remuneratório 2026 (págs. 6–9)",
      "sourceUrl": "https://transparencia.pb.gov.br/upload/SADDES202637630A_95491254.pdf",
      "tables": [
        {
          "id": "gpc-delegado-subsidio",
          "label": "Delegado de Polícia Civil — Subsídio (Acordo Judicial)",
          "cargos": "Delegado de Polícia Civil (servidores que aderiram ao acordo celebrado judicialmente)",
          "jornada": "Dedicação exclusiva / 40h semanais (LC nº 85/2008 e Lei nº 12.455/2022)",
          "natureKey": "subsidio",
          "natureLabel": "Subsídio (parcela única — Acordo Judicial)",
          "layout": "matrix",
          "classLabel": "Classe",
          "levelLabel": "Nível",
          "classes": [
            {
              "code": "4ª Classe",
              "label": "4ª Classe (ingresso)"
            },
            {
              "code": "3ª Classe",
              "label": "3ª Classe"
            },
            {
              "code": "2ª Classe",
              "label": "2ª Classe"
            },
            {
              "code": "1ª Classe",
              "label": "1ª Classe"
            },
            {
              "code": "Classe Especial",
              "label": "Classe Especial (topo)"
            }
          ],
          "levels": [
            "I",
            "II",
            "III",
            "IV",
            "V"
          ],
          "values": {
            "4ª Classe": {
              "I": 18826.32,
              "II": 19014.58,
              "III": 19204.73,
              "IV": 19396.77,
              "V": 19590.74
            },
            "3ª Classe": {
              "I": 20918.13,
              "II": 21127.31,
              "III": 21338.59,
              "IV": 21551.97,
              "V": 21767.49
            },
            "2ª Classe": {
              "I": 23009.94,
              "II": 23240.04,
              "III": 23472.44,
              "IV": 23707.17,
              "V": 23944.24
            },
            "1ª Classe": {
              "I": 25310.94,
              "II": 25564.05,
              "III": 25819.69,
              "IV": 26077.88,
              "V": 26338.66
            },
            "Classe Especial": {
              "I": 27842.03,
              "II": 28120.45,
              "III": 28401.66,
              "IV": 28685.67,
              "V": 28972.53
            }
          },
          "isJudicial": true,
          "caveat": "Observação expressa da Tabela SEAD/PB 2026 (p. 6): valores vigentes exclusivamente para os Delegados que aderiram ao acordo celebrado judicialmente. Demais Delegados seguem a tabela de composição por parcelas."
        },
        {
          "id": "gpc-delegado-comp",
          "label": "Delegado de Polícia Civil — Composição por parcelas",
          "cargos": "Delegado de Polícia Civil (regime de vencimento + parcelas)",
          "jornada": "Dedicação exclusiva / 40h semanais (LC nº 85/2008 e Lei nº 12.455/2022)",
          "natureKey": "total_parcelas",
          "natureLabel": "Total informado na tabela SEAD (com parcelas discriminadas)",
          "layout": "breakdown_matrix",
          "classLabel": "Classe",
          "levelLabel": "Nível",
          "classes": [
            {
              "code": "4ª Classe",
              "label": "4ª Classe (ingresso)"
            },
            {
              "code": "3ª Classe",
              "label": "3ª Classe"
            },
            {
              "code": "2ª Classe",
              "label": "2ª Classe"
            },
            {
              "code": "1ª Classe",
              "label": "1ª Classe"
            },
            {
              "code": "Classe Especial",
              "label": "Classe Especial (topo)"
            }
          ],
          "levels": [
            "I",
            "II",
            "III",
            "IV",
            "V"
          ],
          "parcelColumns": [
            {
              "key": "vencimento",
              "label": "Vencimento básico"
            },
            {
              "key": "risco",
              "label": "Risco de Vida"
            },
            {
              "key": "representacao",
              "label": "Representação"
            },
            {
              "key": "alimentacao",
              "label": "Auxílio-Alimentação"
            },
            {
              "key": "total",
              "label": "Remuneração total na tabela SEAD",
              "isTotal": true
            }
          ],
          "values": {
            "4ª Classe": {
              "I": {
                "vencimento": 12105.62,
                "risco": 1473.61,
                "representacao": 3270.64,
                "alimentacao": 600.0,
                "total": 17449.87
              },
              "II": {
                "vencimento": 12226.68,
                "risco": 1488.34,
                "representacao": 3303.35,
                "alimentacao": 600.0,
                "total": 17618.37
              },
              "III": {
                "vencimento": 12348.94,
                "risco": 1503.22,
                "representacao": 3336.39,
                "alimentacao": 600.0,
                "total": 17788.56
              },
              "IV": {
                "vencimento": 12472.43,
                "risco": 1518.26,
                "representacao": 3369.75,
                "alimentacao": 600.0,
                "total": 17960.44
              },
              "V": {
                "vencimento": 12597.16,
                "risco": 1533.43,
                "representacao": 3403.44,
                "alimentacao": 600.0,
                "total": 18134.03
              }
            },
            "3ª Classe": {
              "I": {
                "vencimento": 13450.69,
                "risco": 1620.96,
                "representacao": 3597.71,
                "alimentacao": 600.0,
                "total": 19269.36
              },
              "II": {
                "vencimento": 13585.2,
                "risco": 1637.18,
                "representacao": 3633.7,
                "alimentacao": 600.0,
                "total": 19456.07
              },
              "III": {
                "vencimento": 13721.05,
                "risco": 1653.55,
                "representacao": 3670.02,
                "alimentacao": 600.0,
                "total": 19644.61
              },
              "IV": {
                "vencimento": 13858.26,
                "risco": 1670.08,
                "representacao": 3706.73,
                "alimentacao": 600.0,
                "total": 19835.07
              },
              "V": {
                "vencimento": 13996.84,
                "risco": 1686.79,
                "representacao": 3743.79,
                "alimentacao": 600.0,
                "total": 20027.43
              }
            },
            "2ª Classe": {
              "I": {
                "vencimento": 14795.76,
                "risco": 1783.06,
                "representacao": 3957.48,
                "alimentacao": 600.0,
                "total": 21136.3
              },
              "II": {
                "vencimento": 14943.72,
                "risco": 1800.89,
                "representacao": 3997.06,
                "alimentacao": 600.0,
                "total": 21341.67
              },
              "III": {
                "vencimento": 15093.15,
                "risco": 1818.89,
                "representacao": 4037.02,
                "alimentacao": 600.0,
                "total": 21549.07
              },
              "IV": {
                "vencimento": 15244.08,
                "risco": 1837.08,
                "representacao": 4077.39,
                "alimentacao": 600.0,
                "total": 21758.55
              },
              "V": {
                "vencimento": 15396.52,
                "risco": 1855.46,
                "representacao": 4118.18,
                "alimentacao": 600.0,
                "total": 21970.17
              }
            },
            "1ª Classe": {
              "I": {
                "vencimento": 16275.33,
                "risco": 1961.38,
                "representacao": 4353.23,
                "alimentacao": 600.0,
                "total": 23189.94
              },
              "II": {
                "vencimento": 16438.09,
                "risco": 1980.99,
                "representacao": 4396.76,
                "alimentacao": 600.0,
                "total": 23415.83
              },
              "III": {
                "vencimento": 16602.47,
                "risco": 2000.81,
                "representacao": 4440.73,
                "alimentacao": 600.0,
                "total": 23644.01
              },
              "IV": {
                "vencimento": 16768.49,
                "risco": 2020.81,
                "representacao": 4485.14,
                "alimentacao": 600.0,
                "total": 23874.44
              },
              "V": {
                "vencimento": 16936.18,
                "risco": 2041.01,
                "representacao": 4529.99,
                "alimentacao": 600.0,
                "total": 24107.18
              }
            },
            "Classe Especial": {
              "I": {
                "vencimento": 17902.87,
                "risco": 2212.57,
                "representacao": 4788.55,
                "alimentacao": 600.0,
                "total": 25503.99
              },
              "II": {
                "vencimento": 18081.9,
                "risco": 2234.69,
                "representacao": 4836.44,
                "alimentacao": 600.0,
                "total": 25753.03
              },
              "III": {
                "vencimento": 18262.71,
                "risco": 2257.04,
                "representacao": 4884.81,
                "alimentacao": 600.0,
                "total": 26004.56
              },
              "IV": {
                "vencimento": 18445.34,
                "risco": 2279.6,
                "representacao": 4933.65,
                "alimentacao": 600.0,
                "total": 26258.59
              },
              "V": {
                "vencimento": 18629.8,
                "risco": 2302.41,
                "representacao": 4982.98,
                "alimentacao": 600.0,
                "total": 26515.18
              }
            }
          },
          "caveat": "A tabela SEAD discrimina Vencimento, Risco de Vida, Representação e Auxílio-Alimentação (R$ 600,00). A PPI da Lei nº 14.406/2026 foi extinta em 01/01/2026."
        },
        {
          "id": "gpc-peritos",
          "label": "Peritos Oficiais (Criminal, Médico-Legal, Odonto-Legal, Químico-Legal)",
          "cargos": "Perito Oficial Criminal, Perito Oficial Médico-Legal, Perito Oficial Odonto-Legal e Perito Oficial Químico-Legal",
          "jornada": "Conforme LC nº 85/2008 e Lei nº 12.455/2022",
          "natureKey": "total_parcelas",
          "natureLabel": "Total informado na tabela SEAD (com parcelas discriminadas)",
          "layout": "breakdown_matrix",
          "classLabel": "Classe",
          "levelLabel": "Nível",
          "classes": [
            {
              "code": "4ª Classe",
              "label": "4ª Classe (ingresso)"
            },
            {
              "code": "3ª Classe",
              "label": "3ª Classe"
            },
            {
              "code": "2ª Classe",
              "label": "2ª Classe"
            },
            {
              "code": "1ª Classe",
              "label": "1ª Classe"
            },
            {
              "code": "Classe Especial",
              "label": "Classe Especial (topo)"
            }
          ],
          "levels": [
            "I",
            "II",
            "III",
            "IV",
            "V"
          ],
          "parcelColumns": [
            {
              "key": "vencimento",
              "label": "Vencimento básico"
            },
            {
              "key": "risco",
              "label": "Risco de Vida"
            },
            {
              "key": "representacao",
              "label": "Representação"
            },
            {
              "key": "alimentacao",
              "label": "Auxílio-Alimentação"
            },
            {
              "key": "total",
              "label": "Remuneração total na tabela SEAD",
              "isTotal": true
            }
          ],
          "values": {
            "4ª Classe": {
              "I": {
                "vencimento": 10444.82,
                "risco": 1487.01,
                "representacao": 1065.01,
                "alimentacao": 600.0,
                "total": 13596.84
              },
              "II": {
                "vencimento": 10549.27,
                "risco": 1501.87,
                "representacao": 1075.67,
                "alimentacao": 600.0,
                "total": 13726.81
              },
              "III": {
                "vencimento": 10654.76,
                "risco": 1516.89,
                "representacao": 1086.42,
                "alimentacao": 600.0,
                "total": 13858.07
              },
              "IV": {
                "vencimento": 10761.31,
                "risco": 1532.06,
                "representacao": 1097.29,
                "alimentacao": 600.0,
                "total": 13990.66
              },
              "V": {
                "vencimento": 10868.92,
                "risco": 1547.37,
                "representacao": 1108.26,
                "alimentacao": 600.0,
                "total": 14124.55
              }
            },
            "3ª Classe": {
              "I": {
                "vencimento": 11605.36,
                "risco": 1635.7,
                "representacao": 1171.52,
                "alimentacao": 600.0,
                "total": 15012.58
              },
              "II": {
                "vencimento": 11721.41,
                "risco": 1652.06,
                "representacao": 1183.24,
                "alimentacao": 600.0,
                "total": 15156.72
              },
              "III": {
                "vencimento": 11838.63,
                "risco": 1668.58,
                "representacao": 1195.07,
                "alimentacao": 600.0,
                "total": 15302.28
              },
              "IV": {
                "vencimento": 11957.01,
                "risco": 1685.26,
                "representacao": 1207.01,
                "alimentacao": 600.0,
                "total": 15449.29
              },
              "V": {
                "vencimento": 12076.58,
                "risco": 1702.13,
                "representacao": 1219.1,
                "alimentacao": 600.0,
                "total": 15597.81
              }
            },
            "2ª Classe": {
              "I": {
                "vencimento": 12765.89,
                "risco": 1799.27,
                "representacao": 1288.69,
                "alimentacao": 600.0,
                "total": 16453.85
              },
              "II": {
                "vencimento": 12893.55,
                "risco": 1817.26,
                "representacao": 1301.57,
                "alimentacao": 600.0,
                "total": 16612.38
              },
              "III": {
                "vencimento": 13022.49,
                "risco": 1835.43,
                "representacao": 1314.58,
                "alimentacao": 600.0,
                "total": 16772.5
              },
              "IV": {
                "vencimento": 13152.71,
                "risco": 1853.79,
                "representacao": 1327.73,
                "alimentacao": 600.0,
                "total": 16934.24
              },
              "V": {
                "vencimento": 13284.24,
                "risco": 1872.33,
                "representacao": 1340.99,
                "alimentacao": 600.0,
                "total": 17097.57
              }
            },
            "1ª Classe": {
              "I": {
                "vencimento": 14042.48,
                "risco": 1979.21,
                "representacao": 1417.53,
                "alimentacao": 600.0,
                "total": 18039.23
              },
              "II": {
                "vencimento": 14182.91,
                "risco": 1999.0,
                "representacao": 1431.72,
                "alimentacao": 600.0,
                "total": 18213.62
              },
              "III": {
                "vencimento": 14324.74,
                "risco": 2019.0,
                "representacao": 1446.03,
                "alimentacao": 600.0,
                "total": 18389.77
              },
              "IV": {
                "vencimento": 14467.99,
                "risco": 2039.18,
                "representacao": 1460.5,
                "alimentacao": 600.0,
                "total": 18567.66
              },
              "V": {
                "vencimento": 14612.67,
                "risco": 2059.57,
                "representacao": 1475.1,
                "alimentacao": 600.0,
                "total": 18747.34
              }
            },
            "Classe Especial": {
              "I": {
                "vencimento": 15446.73,
                "risco": 2177.12,
                "representacao": 1559.3,
                "alimentacao": 600.0,
                "total": 19783.16
              },
              "II": {
                "vencimento": 15601.2,
                "risco": 2198.91,
                "representacao": 1574.89,
                "alimentacao": 600.0,
                "total": 19974.99
              },
              "III": {
                "vencimento": 15757.21,
                "risco": 2220.89,
                "representacao": 1590.65,
                "alimentacao": 600.0,
                "total": 20168.75
              },
              "IV": {
                "vencimento": 15914.78,
                "risco": 2243.1,
                "representacao": 1606.55,
                "alimentacao": 600.0,
                "total": 20364.43
              },
              "V": {
                "vencimento": 16073.93,
                "risco": 2265.54,
                "representacao": 1622.62,
                "alimentacao": 600.0,
                "total": 20562.09
              }
            }
          },
          "caveat": "A tabela SEAD discrimina Vencimento, Risco de Vida, Representação e Auxílio-Alimentação (R$ 600,00). A PPI da Lei nº 14.406/2026 foi extinta em 01/01/2026."
        },
        {
          "id": "gpc-agentes",
          "label": "Investigador, Escrivão, Papiloscopista, Necrotomista, Téc. Perícia e Agente Operacional",
          "cargos": "Investigador de Polícia Civil, Escrivão de Polícia Civil, Necrotomista Policial, Papiloscopista Policial, Técnico em Perícia Policial e Agente Operacional de Polícia Civil",
          "jornada": "Conforme LC nº 85/2008 e Lei nº 12.455/2022",
          "natureKey": "total_parcelas",
          "natureLabel": "Total informado na tabela SEAD (com parcelas discriminadas)",
          "layout": "breakdown_matrix",
          "classLabel": "Classe",
          "levelLabel": "Nível",
          "classes": [
            {
              "code": "4ª Classe",
              "label": "4ª Classe (ingresso)"
            },
            {
              "code": "3ª Classe",
              "label": "3ª Classe"
            },
            {
              "code": "2ª Classe",
              "label": "2ª Classe"
            },
            {
              "code": "1ª Classe",
              "label": "1ª Classe"
            },
            {
              "code": "Classe Especial",
              "label": "Classe Especial (topo)"
            }
          ],
          "levels": [
            "I",
            "II",
            "III",
            "IV",
            "V"
          ],
          "parcelColumns": [
            {
              "key": "vencimento",
              "label": "Vencimento básico"
            },
            {
              "key": "risco",
              "label": "Risco de Vida"
            },
            {
              "key": "representacao",
              "label": "Representação"
            },
            {
              "key": "alimentacao",
              "label": "Auxílio-Alimentação"
            },
            {
              "key": "total",
              "label": "Remuneração total na tabela SEAD",
              "isTotal": true
            }
          ],
          "values": {
            "4ª Classe": {
              "I": {
                "vencimento": 3871.25,
                "risco": 1646.89,
                "representacao": 478.3,
                "alimentacao": 600.0,
                "total": 6596.44
              },
              "II": {
                "vencimento": 3909.96,
                "risco": 1663.35,
                "representacao": 483.07,
                "alimentacao": 600.0,
                "total": 6656.38
              },
              "III": {
                "vencimento": 3949.06,
                "risco": 1679.97,
                "representacao": 487.9,
                "alimentacao": 600.0,
                "total": 6716.93
              },
              "IV": {
                "vencimento": 3988.55,
                "risco": 1696.77,
                "representacao": 492.77,
                "alimentacao": 600.0,
                "total": 6778.1
              },
              "V": {
                "vencimento": 4028.44,
                "risco": 1713.76,
                "representacao": 497.7,
                "alimentacao": 600.0,
                "total": 6839.9
              }
            },
            "3ª Classe": {
              "I": {
                "vencimento": 4258.38,
                "risco": 1816.38,
                "representacao": 526.12,
                "alimentacao": 600.0,
                "total": 7200.87
              },
              "II": {
                "vencimento": 4300.96,
                "risco": 1834.54,
                "representacao": 531.38,
                "alimentacao": 600.0,
                "total": 7266.88
              },
              "III": {
                "vencimento": 4343.97,
                "risco": 1852.9,
                "representacao": 536.69,
                "alimentacao": 600.0,
                "total": 7333.55
              },
              "IV": {
                "vencimento": 4387.41,
                "risco": 1871.42,
                "representacao": 542.07,
                "alimentacao": 600.0,
                "total": 7400.9
              },
              "V": {
                "vencimento": 4431.28,
                "risco": 1890.13,
                "representacao": 547.46,
                "alimentacao": 600.0,
                "total": 7468.88
              }
            },
            "2ª Classe": {
              "I": {
                "vencimento": 4684.21,
                "risco": 1998.2,
                "representacao": 578.74,
                "alimentacao": 600.0,
                "total": 7861.15
              },
              "II": {
                "vencimento": 4731.05,
                "risco": 2018.19,
                "representacao": 584.52,
                "alimentacao": 600.0,
                "total": 7933.76
              },
              "III": {
                "vencimento": 4778.37,
                "risco": 2038.36,
                "representacao": 590.36,
                "alimentacao": 600.0,
                "total": 8007.09
              },
              "IV": {
                "vencimento": 4826.15,
                "risco": 2058.73,
                "representacao": 596.27,
                "alimentacao": 600.0,
                "total": 8081.15
              },
              "V": {
                "vencimento": 4874.41,
                "risco": 2079.33,
                "representacao": 602.24,
                "alimentacao": 600.0,
                "total": 8155.98
              }
            },
            "1ª Classe": {
              "I": {
                "vencimento": 5152.63,
                "risco": 2198.7,
                "representacao": 636.61,
                "alimentacao": 600.0,
                "total": 8587.94
              },
              "II": {
                "vencimento": 5204.16,
                "risco": 2220.69,
                "representacao": 642.98,
                "alimentacao": 600.0,
                "total": 8667.82
              },
              "III": {
                "vencimento": 5256.2,
                "risco": 2242.88,
                "representacao": 649.41,
                "alimentacao": 600.0,
                "total": 8748.49
              },
              "IV": {
                "vencimento": 5308.76,
                "risco": 2265.32,
                "representacao": 655.89,
                "alimentacao": 600.0,
                "total": 8829.97
              },
              "V": {
                "vencimento": 5361.85,
                "risco": 2287.97,
                "representacao": 662.45,
                "alimentacao": 600.0,
                "total": 8912.28
              }
            },
            "Classe Especial": {
              "I": {
                "vencimento": 5667.9,
                "risco": 2418.35,
                "representacao": 700.29,
                "alimentacao": 600.0,
                "total": 9386.54
              },
              "II": {
                "vencimento": 5724.58,
                "risco": 2442.54,
                "representacao": 707.28,
                "alimentacao": 600.0,
                "total": 9474.4
              },
              "III": {
                "vencimento": 5781.82,
                "risco": 2466.96,
                "representacao": 714.35,
                "alimentacao": 600.0,
                "total": 9563.13
              },
              "IV": {
                "vencimento": 5839.64,
                "risco": 2491.63,
                "representacao": 721.5,
                "alimentacao": 600.0,
                "total": 9652.77
              },
              "V": {
                "vencimento": 5898.04,
                "risco": 2516.54,
                "representacao": 728.7,
                "alimentacao": 600.0,
                "total": 9743.28
              }
            }
          },
          "caveat": "A tabela SEAD discrimina Vencimento, Risco de Vida, Representação e Auxílio-Alimentação (R$ 600,00). A PPI da Lei nº 14.406/2026 foi extinta em 01/01/2026."
        }
      ]
    },
    "gaj": {
      "referenceDate": "09/06/2026",
      "vigenciaEfeitos": "01/01/2026",
      "sourceTitle": "SEAD/PB — Padrão Remuneratório 2026 (págs. 9–10)",
      "sourceUrl": "https://transparencia.pb.gov.br/upload/SADDES202637630A_95491254.pdf",
      "tables": [
        {
          "id": "gaj-policia-penal",
          "label": "Agente de Segurança Penitenciária / Policial Penal (GAJ-1700)",
          "cargos": "Agente de Segurança Penitenciária (denominação da Lei nº 11.359/2019), referenciado na tabela SEAD/PB 2026 como Polícia Penal (códigos 1701 a 1705)",
          "jornada": "Máximo de 8h diárias sob dedicação exclusiva (art. 12, caput, Lei nº 11.359/2019); funções administrativas limitadas a 40h semanais (§ 1º); plantão 24h × 72h a critério da Administração (§ 2º)",
          "natureKey": "total_parcelas",
          "natureLabel": "Total informado na tabela SEAD (com parcelas discriminadas)",
          "layout": "breakdown_matrix",
          "classLabel": "Classe",
          "levelLabel": "Nível de referência",
          "classes": [
            {
              "code": "A",
              "label": "Classe A (1701) — Nível Médio (ingresso)"
            },
            {
              "code": "B",
              "label": "Classe B (1702) — Médio + qualificação (120h)"
            },
            {
              "code": "C",
              "label": "Classe C (1703) — Superior / Tecnólogo"
            },
            {
              "code": "D",
              "label": "Classe D (1704) — Graduação"
            },
            {
              "code": "E",
              "label": "Classe E (1705) — Pós-Graduação"
            }
          ],
          "levels": [
            "I",
            "II",
            "III",
            "IV",
            "V",
            "VI",
            "VII"
          ],
          "parcelColumns": [
            {
              "key": "vencimento",
              "label": "Vencimento básico"
            },
            {
              "key": "risco",
              "label": "Gratificação de Risco de Vida (50%)",
              "note": "Devida apenas em efetivo exercício na SEAP; não devida a servidor afastado ou à disposição de outro órgão (art. 17, par. único, Lei nº 11.359/2019)."
            },
            {
              "key": "representacao",
              "label": "Adicional de Representação"
            },
            {
              "key": "alimentacao",
              "label": "Auxílio-Alimentação"
            },
            {
              "key": "total",
              "label": "Total informado na tabela SEAD",
              "isTotal": true
            }
          ],
          "values": {
            "A": {
              "I": {
                "clas_func": "170111",
                "vencimento": 3079.11,
                "risco": 1539.56,
                "representacao": 1090.3,
                "alimentacao": 600.0,
                "total": 6308.96
              },
              "II": {
                "clas_func": "170112",
                "vencimento": 3233.07,
                "risco": 1616.53,
                "representacao": 1090.3,
                "alimentacao": 600.0,
                "total": 6539.9
              },
              "III": {
                "clas_func": "170113",
                "vencimento": 3394.72,
                "risco": 1697.36,
                "representacao": 1090.3,
                "alimentacao": 600.0,
                "total": 6782.38
              },
              "IV": {
                "clas_func": "170114",
                "vencimento": 3564.46,
                "risco": 1782.23,
                "representacao": 1090.3,
                "alimentacao": 600.0,
                "total": 7036.98
              },
              "V": {
                "clas_func": "170115",
                "vencimento": 3742.68,
                "risco": 1871.34,
                "representacao": 1090.3,
                "alimentacao": 600.0,
                "total": 7304.32
              },
              "VI": {
                "clas_func": "170116",
                "vencimento": 3929.81,
                "risco": 1964.91,
                "representacao": 1090.3,
                "alimentacao": 600.0,
                "total": 7585.02
              },
              "VII": {
                "clas_func": "170117",
                "vencimento": 4126.3,
                "risco": 2063.15,
                "representacao": 1090.3,
                "alimentacao": 600.0,
                "total": 7879.75
              }
            },
            "B": {
              "I": {
                "clas_func": "170221",
                "vencimento": 3540.98,
                "risco": 1770.49,
                "representacao": 1090.3,
                "alimentacao": 600.0,
                "total": 7001.76
              },
              "II": {
                "clas_func": "170222",
                "vencimento": 3718.03,
                "risco": 1859.01,
                "representacao": 1090.3,
                "alimentacao": 600.0,
                "total": 7267.34
              },
              "III": {
                "clas_func": "170223",
                "vencimento": 3903.93,
                "risco": 1951.96,
                "representacao": 1090.3,
                "alimentacao": 600.0,
                "total": 7546.19
              },
              "IV": {
                "clas_func": "170224",
                "vencimento": 4099.12,
                "risco": 2049.56,
                "representacao": 1090.3,
                "alimentacao": 600.0,
                "total": 7838.98
              },
              "V": {
                "clas_func": "170225",
                "vencimento": 4304.08,
                "risco": 2152.04,
                "representacao": 1090.3,
                "alimentacao": 600.0,
                "total": 8146.42
              },
              "VI": {
                "clas_func": "170226",
                "vencimento": 4519.28,
                "risco": 2259.64,
                "representacao": 1090.3,
                "alimentacao": 600.0,
                "total": 8469.22
              },
              "VII": {
                "clas_func": "170227",
                "vencimento": 4745.25,
                "risco": 2372.62,
                "representacao": 1090.3,
                "alimentacao": 600.0,
                "total": 8808.17
              }
            },
            "C": {
              "I": {
                "clas_func": "170331",
                "vencimento": 4072.12,
                "risco": 2036.06,
                "representacao": 1090.3,
                "alimentacao": 600.0,
                "total": 7798.48
              },
              "II": {
                "clas_func": "170332",
                "vencimento": 4275.73,
                "risco": 2137.87,
                "representacao": 1090.3,
                "alimentacao": 600.0,
                "total": 8103.89
              },
              "III": {
                "clas_func": "170333",
                "vencimento": 4489.52,
                "risco": 2244.76,
                "representacao": 1090.3,
                "alimentacao": 600.0,
                "total": 8424.57
              },
              "IV": {
                "clas_func": "170334",
                "vencimento": 4713.99,
                "risco": 2357.0,
                "representacao": 1090.3,
                "alimentacao": 600.0,
                "total": 8761.29
              },
              "V": {
                "clas_func": "170335",
                "vencimento": 4949.69,
                "risco": 2474.85,
                "representacao": 1090.3,
                "alimentacao": 600.0,
                "total": 9114.84
              },
              "VI": {
                "clas_func": "170336",
                "vencimento": 5197.18,
                "risco": 2598.59,
                "representacao": 1090.3,
                "alimentacao": 600.0,
                "total": 9486.06
              },
              "VII": {
                "clas_func": "170337",
                "vencimento": 5457.04,
                "risco": 2728.52,
                "representacao": 1090.3,
                "alimentacao": 600.0,
                "total": 9875.85
              }
            },
            "D": {
              "I": {
                "clas_func": "170441",
                "vencimento": 4682.94,
                "risco": 2341.47,
                "representacao": 1090.3,
                "alimentacao": 600.0,
                "total": 8714.71
              },
              "II": {
                "clas_func": "170442",
                "vencimento": 4917.09,
                "risco": 2458.54,
                "representacao": 1090.3,
                "alimentacao": 600.0,
                "total": 9065.93
              },
              "III": {
                "clas_func": "170443",
                "vencimento": 5162.94,
                "risco": 2581.47,
                "representacao": 1090.3,
                "alimentacao": 600.0,
                "total": 9434.71
              },
              "IV": {
                "clas_func": "170444",
                "vencimento": 5421.09,
                "risco": 2710.55,
                "representacao": 1090.3,
                "alimentacao": 600.0,
                "total": 9821.94
              },
              "V": {
                "clas_func": "170445",
                "vencimento": 5692.15,
                "risco": 2846.07,
                "representacao": 1090.3,
                "alimentacao": 600.0,
                "total": 10228.52
              },
              "VI": {
                "clas_func": "170446",
                "vencimento": 5976.75,
                "risco": 2988.38,
                "representacao": 1090.3,
                "alimentacao": 600.0,
                "total": 10655.43
              },
              "VII": {
                "clas_func": "170447",
                "vencimento": 6275.59,
                "risco": 3137.8,
                "representacao": 1090.3,
                "alimentacao": 600.0,
                "total": 11103.68
              }
            },
            "E": {
              "I": {
                "clas_func": "170551",
                "vencimento": 5385.38,
                "risco": 2692.69,
                "representacao": 1090.3,
                "alimentacao": 600.0,
                "total": 9768.37
              },
              "II": {
                "clas_func": "170552",
                "vencimento": 5654.65,
                "risco": 2827.33,
                "representacao": 1090.3,
                "alimentacao": 600.0,
                "total": 10172.28
              },
              "III": {
                "clas_func": "170553",
                "vencimento": 5937.39,
                "risco": 2968.69,
                "representacao": 1090.3,
                "alimentacao": 600.0,
                "total": 10596.38
              },
              "IV": {
                "clas_func": "170554",
                "vencimento": 6234.26,
                "risco": 3117.13,
                "representacao": 1090.3,
                "alimentacao": 600.0,
                "total": 11041.68
              },
              "V": {
                "clas_func": "170555",
                "vencimento": 6545.97,
                "risco": 3272.98,
                "representacao": 1090.3,
                "alimentacao": 600.0,
                "total": 11509.25
              },
              "VI": {
                "clas_func": "170556",
                "vencimento": 6873.27,
                "risco": 3436.63,
                "representacao": 1090.3,
                "alimentacao": 600.0,
                "total": 12000.2
              },
              "VII": {
                "clas_func": "170557",
                "vencimento": 7216.93,
                "risco": 3608.46,
                "representacao": 1090.3,
                "alimentacao": 600.0,
                "total": 12515.69
              }
            }
          },
          "caveat": "A faixa de R$ 6.308,96 (A-I) a R$ 12.515,69 (E-VII) representa a soma das parcelas publicadas na Tabela SEAD/PB 2026 e NÃO equivale automaticamente ao salário líquido ou individual de cada servidor: a Gratificação de Risco de Vida (50%) exige efetivo exercício na SEAP (art. 17, parágrafo único, da Lei nº 11.359/2019). A PPI da Lei nº 14.406/2026 foi extinta em 01/01/2026."
        }
      ]
    },
    "pge": {
      "referenceDate": "09/06/2026",
      "vigenciaEfeitos": "01/01/2026",
      "sourceTitle": "SEAD/PB — Padrão Remuneratório 2026 (pág. 10)",
      "sourceUrl": "https://transparencia.pb.gov.br/upload/SADDES202637630A_95491254.pdf",
      "tables": [
        {
          "id": "pge-procurador",
          "label": "Procurador do Estado (SEJ)",
          "cargos": "Procurador do Estado da Paraíba (LC nº 86/2008)",
          "jornada": "Regime próprio da Advocacia Pública Estadual (LC nº 86/2008)",
          "natureKey": "subsidio",
          "natureLabel": "Subsídio (parcela única)",
          "layout": "rows",
          "rowLabel": "Classe",
          "parcelColumns": [
            {
              "key": "subsidio",
              "label": "Subsídio mensal",
              "isTotal": true
            }
          ],
          "rows": [
            {
              "code": "Procurador de Estado -",
              "label": "Procurador de Estado -",
              "subsidio": 29279.53
            },
            {
              "code": "Procurador de Estado -",
              "label": "Procurador de Estado -",
              "subsidio": 32207.49
            },
            {
              "code": "Classe Especial",
              "label": "Procurador de Estado - Classe Especial",
              "subsidio": 35428.22
            }
          ],
          "caveat": "Remuneração em parcela única de subsídio (Anexo IV da Lei nº 14.381/2026). Verbas indenizatórias ou honorários previstos em legislação específica não integram a tabela de subsídio."
        }
      ]
    },
    "aci": {
      "referenceDate": "09/06/2026",
      "vigenciaEfeitos": "01/01/2026",
      "sourceTitle": "SEAD/PB — Padrão Remuneratório 2026 (págs. 10–11)",
      "sourceUrl": "https://transparencia.pb.gov.br/upload/SADDES202637630A_95491254.pdf",
      "tables": [
        {
          "id": "aci-auditor",
          "label": "Auditor de Contas Públicas / Auditor de Controle Interno (ACI-1800)",
          "cargos": "Auditor de Contas Públicas / Auditor de Controle Interno — quadro efetivo com lotação na CGE (excluídas gerências em comissão)",
          "jornada": "Não informada na tabela SEAD 2026 (conferir na Lei nº 8.698/2008 e Lei nº 11.784/2020)",
          "natureKey": "subsidio",
          "natureLabel": "Subsídio (parcela única)",
          "layout": "matrix",
          "classLabel": "Classe",
          "levelLabel": "Nível de referência",
          "classes": [
            {
              "code": "A",
              "label": "Classe A"
            },
            {
              "code": "B",
              "label": "Classe B"
            },
            {
              "code": "C",
              "label": "Classe C"
            },
            {
              "code": "D",
              "label": "Classe D"
            },
            {
              "code": "E",
              "label": "Classe E"
            },
            {
              "code": "F",
              "label": "Classe F"
            },
            {
              "code": "G",
              "label": "Classe G"
            }
          ],
          "levels": [
            "I",
            "II",
            "III",
            "IV",
            "V",
            "VI",
            "VII"
          ],
          "values": {
            "A": {
              "I": 18680.36,
              "II": 19240.77,
              "III": 19801.18,
              "IV": 20361.59,
              "V": 20922.0,
              "VI": 21842.41,
              "VII": 22042.82
            },
            "B": {
              "I": 22416.43,
              "II": 23088.93,
              "III": 23761.42,
              "IV": 24433.92,
              "V": 25106.4,
              "VI": 25778.9,
              "VII": 26451.39
            },
            "C": {
              "I": 23350.46,
              "II": 24050.98,
              "III": 24751.49,
              "IV": 25451.98,
              "V": 26152.5,
              "VI": 26853.02,
              "VII": 27599.46
            },
            "D": {
              "I": 24284.47,
              "II": 25013.0,
              "III": 25741.54,
              "IV": 26470.08,
              "V": 27198.61,
              "VI": 27927.15,
              "VII": 28655.67
            },
            "E": {
              "I": 25218.49,
              "II": 25975.04,
              "III": 26731.61,
              "IV": 27488.16,
              "V": 28244.71,
              "VI": 29001.26,
              "VII": 29757.82
            },
            "F": {
              "I": 26125.5,
              "II": 26937.08,
              "III": 27721.65,
              "IV": 28506.22,
              "V": 29290.81,
              "VI": 30075.39,
              "VII": 30859.96
            },
            "G": {
              "I": 28020.54,
              "II": 28861.16,
              "III": 29701.78,
              "IV": 30542.4,
              "V": 31383.0,
              "VI": 32223.64,
              "VII": 33064.24
            }
          },
          "caveat": "Valores de subsídio aplicáveis exclusivamente ao quadro efetivo da carreira ACI-1800, não se confundindo com cargos comissionados de gerência."
        }
      ]
    },
    "sft": {
      "referenceDate": "09/06/2026",
      "vigenciaEfeitos": "01/01/2026",
      "sourceTitle": "SEAD/PB — Padrão Remuneratório 2026 (págs. 11–12)",
      "sourceUrl": "https://transparencia.pb.gov.br/upload/SADDES202637630A_95491254.pdf",
      "tables": [
        {
          "id": "sft-afte",
          "label": "Auditor Fiscal Tributário Estadual (AFTE)",
          "cargos": "Auditor Fiscal Tributário Estadual (AFTE) — Grupo SFT",
          "jornada": "Não informada na tabela SEAD 2026 (conferir na Lei nº 8.427/2007 e alterações)",
          "natureKey": "total_parcelas",
          "natureLabel": "Total informado na tabela SEAD (Fixo + Variável + Indenização de Transporte)",
          "layout": "breakdown_matrix",
          "classLabel": "Classe",
          "levelLabel": "Nível",
          "classes": [
            {
              "code": "A",
              "label": "Classe A"
            },
            {
              "code": "B",
              "label": "Classe B"
            },
            {
              "code": "C",
              "label": "Classe C"
            },
            {
              "code": "D",
              "label": "Classe D"
            },
            {
              "code": "E",
              "label": "Classe E"
            }
          ],
          "levels": [
            "I",
            "II",
            "III",
            "IV",
            "V",
            "VI",
            "VII"
          ],
          "parcelColumns": [
            {
              "key": "fixo",
              "label": "Vencimento Fixo"
            },
            {
              "key": "variavel",
              "label": "Vencimento Variável (Produtividade)"
            },
            {
              "key": "transporte",
              "label": "Indenização de Transporte"
            },
            {
              "key": "total",
              "label": "Remuneração total na tabela SEAD",
              "isTotal": true
            }
          ],
          "values": {
            "A": {
              "I": {
                "fixo": 25171.78,
                "variavel": 3146.47,
                "transporte": 3040.75,
                "total": 31359.01
              },
              "II": {
                "fixo": 25926.93,
                "variavel": 3240.86,
                "transporte": 3040.75,
                "total": 32208.55
              },
              "III": {
                "fixo": 26704.74,
                "variavel": 3338.09,
                "transporte": 3040.75,
                "total": 33083.59
              },
              "IV": {
                "fixo": 27505.89,
                "variavel": 3438.24,
                "transporte": 3040.75,
                "total": 33984.87
              },
              "V": {
                "fixo": 28331.06,
                "variavel": 3541.38,
                "transporte": 3040.75,
                "total": 34913.2
              },
              "VI": {
                "fixo": 29181.0,
                "variavel": 3647.62,
                "transporte": 3040.75,
                "total": 35869.37
              },
              "VII": {
                "fixo": 30056.43,
                "variavel": 3757.05,
                "transporte": 3040.75,
                "total": 36854.24
              }
            },
            "B": {
              "I": {
                "fixo": 26430.37,
                "variavel": 3303.8,
                "transporte": 3040.75,
                "total": 32774.92
              },
              "II": {
                "fixo": 27223.28,
                "variavel": 3402.92,
                "transporte": 3040.75,
                "total": 33666.95
              },
              "III": {
                "fixo": 28039.98,
                "variavel": 3505.0,
                "transporte": 3040.75,
                "total": 34585.73
              },
              "IV": {
                "fixo": 28881.18,
                "variavel": 3610.15,
                "transporte": 3040.75,
                "total": 35532.08
              },
              "V": {
                "fixo": 29747.62,
                "variavel": 3718.45,
                "transporte": 3040.75,
                "total": 36506.82
              },
              "VI": {
                "fixo": 30640.05,
                "variavel": 3830.01,
                "transporte": 3040.75,
                "total": 37510.81
              },
              "VII": {
                "fixo": 31559.25,
                "variavel": 3944.91,
                "transporte": 3040.75,
                "total": 38544.91
              }
            },
            "C": {
              "I": {
                "fixo": 27751.89,
                "variavel": 3468.99,
                "transporte": 3040.75,
                "total": 34261.63
              },
              "II": {
                "fixo": 28584.45,
                "variavel": 3573.05,
                "transporte": 3040.75,
                "total": 35198.25
              },
              "III": {
                "fixo": 29441.98,
                "variavel": 3680.25,
                "transporte": 3040.75,
                "total": 36162.98
              },
              "IV": {
                "fixo": 30325.24,
                "variavel": 3790.66,
                "transporte": 3040.75,
                "total": 37156.65
              },
              "V": {
                "fixo": 31235.0,
                "variavel": 3904.37,
                "transporte": 3040.75,
                "total": 38180.12
              },
              "VI": {
                "fixo": 32172.05,
                "variavel": 4021.51,
                "transporte": 3040.75,
                "total": 39234.32
              },
              "VII": {
                "fixo": 33137.21,
                "variavel": 4142.15,
                "transporte": 3040.75,
                "total": 40320.12
              }
            },
            "D": {
              "I": {
                "fixo": 29139.48,
                "variavel": 3642.44,
                "transporte": 3040.75,
                "total": 35822.68
              },
              "II": {
                "fixo": 30013.68,
                "variavel": 3751.7,
                "transporte": 3040.75,
                "total": 36806.13
              },
              "III": {
                "fixo": 30914.08,
                "variavel": 3864.27,
                "transporte": 3040.75,
                "total": 37819.1
              },
              "IV": {
                "fixo": 31841.5,
                "variavel": 3980.2,
                "transporte": 3040.75,
                "total": 38862.45
              },
              "V": {
                "fixo": 32796.75,
                "variavel": 4099.59,
                "transporte": 3040.75,
                "total": 39937.1
              },
              "VI": {
                "fixo": 33780.65,
                "variavel": 4222.58,
                "transporte": 3040.75,
                "total": 41043.98
              },
              "VII": {
                "fixo": 34794.07,
                "variavel": 4349.26,
                "transporte": 3040.75,
                "total": 42184.08
              }
            },
            "E": {
              "I": {
                "fixo": 30596.47,
                "variavel": 3824.56,
                "transporte": 3040.75,
                "total": 37461.78
              },
              "II": {
                "fixo": 31514.35,
                "variavel": 3939.3,
                "transporte": 3040.75,
                "total": 38494.4
              },
              "III": {
                "fixo": 32459.79,
                "variavel": 4057.47,
                "transporte": 3040.75,
                "total": 39558.01
              },
              "IV": {
                "fixo": 33433.58,
                "variavel": 4179.2,
                "transporte": 3040.75,
                "total": 40653.53
              },
              "V": {
                "fixo": 34436.59,
                "variavel": 4304.58,
                "transporte": 3040.75,
                "total": 41781.92
              },
              "VI": {
                "fixo": 35469.69,
                "variavel": 4433.72,
                "transporte": 3040.75,
                "total": 42944.15
              },
              "VII": {
                "fixo": 36533.77,
                "variavel": 4566.73,
                "transporte": 3040.75,
                "total": 44141.25
              }
            }
          },
          "caveat": "A soma publicada pela SEAD/PB reúne Vencimento Fixo, parcela variável de produtividade e Indenização de Transporte (R$ 3.040,75). A parcela variável e a indenização seguem requisitos próprios da legislação fazendária."
        },
        {
          "id": "sft-afmt",
          "label": "Auditor Fiscal de Mercadorias em Trânsito (AFMT)",
          "cargos": "Auditor Fiscal de Mercadorias em Trânsito (AFMT) — Grupo SFT",
          "jornada": "Não informada na tabela SEAD 2026 (conferir na Lei nº 8.427/2007 e alterações)",
          "natureKey": "total_parcelas",
          "natureLabel": "Total informado na tabela SEAD (Fixo + Variável + Indenização de Transporte)",
          "layout": "breakdown_matrix",
          "classLabel": "Classe",
          "levelLabel": "Nível",
          "classes": [
            {
              "code": "A",
              "label": "Classe A"
            },
            {
              "code": "B",
              "label": "Classe B"
            },
            {
              "code": "C",
              "label": "Classe C"
            },
            {
              "code": "D",
              "label": "Classe D"
            },
            {
              "code": "E",
              "label": "Classe E"
            }
          ],
          "levels": [
            "I",
            "II",
            "III",
            "IV",
            "V",
            "VI",
            "VII"
          ],
          "parcelColumns": [
            {
              "key": "fixo",
              "label": "Vencimento Fixo"
            },
            {
              "key": "variavel",
              "label": "Vencimento Variável (Produtividade)"
            },
            {
              "key": "transporte",
              "label": "Indenização de Transporte"
            },
            {
              "key": "total",
              "label": "Remuneração total na tabela SEAD",
              "isTotal": true
            }
          ],
          "values": {
            "A": {
              "I": {
                "fixo": 20137.41,
                "variavel": 2288.34,
                "transporte": 3040.75,
                "total": 25466.51
              },
              "II": {
                "fixo": 20741.52,
                "variavel": 2356.99,
                "transporte": 3040.75,
                "total": 26139.27
              },
              "III": {
                "fixo": 21363.76,
                "variavel": 2427.7,
                "transporte": 3040.75,
                "total": 26832.21
              },
              "IV": {
                "fixo": 22004.7,
                "variavel": 2500.53,
                "transporte": 3040.75,
                "total": 27545.98
              },
              "V": {
                "fixo": 22664.8,
                "variavel": 2575.55,
                "transporte": 3040.75,
                "total": 28281.1
              },
              "VI": {
                "fixo": 23344.77,
                "variavel": 2652.81,
                "transporte": 3040.75,
                "total": 29038.33
              },
              "VII": {
                "fixo": 24045.1,
                "variavel": 2732.4,
                "transporte": 3040.75,
                "total": 29818.25
              }
            },
            "B": {
              "I": {
                "fixo": 21144.28,
                "variavel": 2402.76,
                "transporte": 3040.75,
                "total": 26587.79
              },
              "II": {
                "fixo": 21778.59,
                "variavel": 2474.84,
                "transporte": 3040.75,
                "total": 27294.18
              },
              "III": {
                "fixo": 22431.95,
                "variavel": 2549.09,
                "transporte": 3040.75,
                "total": 28021.79
              },
              "IV": {
                "fixo": 23104.91,
                "variavel": 2625.56,
                "transporte": 3040.75,
                "total": 28771.22
              },
              "V": {
                "fixo": 23798.05,
                "variavel": 2704.32,
                "transporte": 3040.75,
                "total": 29543.12
              },
              "VI": {
                "fixo": 24511.98,
                "variavel": 2785.45,
                "transporte": 3040.75,
                "total": 30338.18
              },
              "VII": {
                "fixo": 25247.38,
                "variavel": 2869.02,
                "transporte": 3040.75,
                "total": 31157.15
              }
            },
            "C": {
              "I": {
                "fixo": 22201.48,
                "variavel": 2522.9,
                "transporte": 3040.75,
                "total": 27765.13
              },
              "II": {
                "fixo": 22867.54,
                "variavel": 2598.58,
                "transporte": 3040.75,
                "total": 28506.87
              },
              "III": {
                "fixo": 23553.53,
                "variavel": 2676.54,
                "transporte": 3040.75,
                "total": 29270.82
              },
              "IV": {
                "fixo": 24260.16,
                "variavel": 2756.84,
                "transporte": 3040.75,
                "total": 30057.75
              },
              "V": {
                "fixo": 24987.96,
                "variavel": 2839.54,
                "transporte": 3040.75,
                "total": 30868.26
              },
              "VI": {
                "fixo": 25737.58,
                "variavel": 2924.73,
                "transporte": 3040.75,
                "total": 31703.06
              },
              "VII": {
                "fixo": 26509.73,
                "variavel": 3012.47,
                "transporte": 3040.75,
                "total": 32562.95
              }
            },
            "D": {
              "I": {
                "fixo": 23311.55,
                "variavel": 2649.04,
                "transporte": 3040.75,
                "total": 29001.34
              },
              "II": {
                "fixo": 24010.9,
                "variavel": 2728.51,
                "transporte": 3040.75,
                "total": 29780.16
              },
              "III": {
                "fixo": 24731.22,
                "variavel": 2810.37,
                "transporte": 3040.75,
                "total": 30582.35
              },
              "IV": {
                "fixo": 25473.16,
                "variavel": 2894.68,
                "transporte": 3040.75,
                "total": 31408.59
              },
              "V": {
                "fixo": 26237.33,
                "variavel": 2981.52,
                "transporte": 3040.75,
                "total": 32259.6
              },
              "VI": {
                "fixo": 27024.47,
                "variavel": 3070.96,
                "transporte": 3040.75,
                "total": 33136.18
              },
              "VII": {
                "fixo": 27835.24,
                "variavel": 3163.1,
                "transporte": 3040.75,
                "total": 34039.09
              }
            },
            "E": {
              "I": {
                "fixo": 24477.16,
                "variavel": 2781.5,
                "transporte": 3040.75,
                "total": 30299.41
              },
              "II": {
                "fixo": 25211.45,
                "variavel": 2864.94,
                "transporte": 3040.75,
                "total": 31117.14
              },
              "III": {
                "fixo": 25967.77,
                "variavel": 2950.89,
                "transporte": 3040.75,
                "total": 31959.41
              },
              "IV": {
                "fixo": 26746.83,
                "variavel": 3039.42,
                "transporte": 3040.75,
                "total": 32827.0
              },
              "V": {
                "fixo": 27549.26,
                "variavel": 3130.6,
                "transporte": 3040.75,
                "total": 33720.61
              },
              "VI": {
                "fixo": 28375.72,
                "variavel": 3224.52,
                "transporte": 3040.75,
                "total": 34640.99
              },
              "VII": {
                "fixo": 29226.97,
                "variavel": 3321.24,
                "transporte": 3040.75,
                "total": 35588.96
              }
            }
          },
          "caveat": "A soma publicada pela SEAD/PB reúne Vencimento Fixo, parcela variável e Indenização de Transporte (R$ 3.040,75)."
        }
      ]
    },
    "ppgg": {
      "referenceDate": "09/06/2026",
      "vigenciaEfeitos": "01/01/2026",
      "sourceTitle": "SEAD/PB — Padrão Remuneratório 2026 (pág. 13)",
      "sourceUrl": "https://transparencia.pb.gov.br/upload/SADDES202637630A_95491254.pdf",
      "tables": [
        {
          "id": "ppgg-tecnico",
          "label": "Técnico em Políticas Públicas e Gestão Governamental (PPGG-1100)",
          "cargos": "Técnico em Políticas Públicas e Gestão Governamental (PPGG-1100)",
          "jornada": "Não informada na tabela SEAD 2026 (conferir na Lei nº 8.435/2007 e art. 19 da LC nº 58/2003)",
          "natureKey": "vencimento_base",
          "natureLabel": "Vencimento básico",
          "layout": "matrix",
          "classLabel": "Classe",
          "levelLabel": "Nível de referência",
          "classes": [
            {
              "code": "A",
              "label": "Classe A"
            },
            {
              "code": "B",
              "label": "Classe B"
            },
            {
              "code": "C",
              "label": "Classe C"
            },
            {
              "code": "D",
              "label": "Classe D"
            },
            {
              "code": "E",
              "label": "Classe E"
            }
          ],
          "levels": [
            "I",
            "II",
            "III",
            "IV",
            "V",
            "VI",
            "VII"
          ],
          "values": {
            "A": {
              "I": 2692.11,
              "II": 2826.71,
              "III": 2968.05,
              "IV": 3116.45,
              "V": 3272.27,
              "VI": 3435.88,
              "VII": 3607.68
            },
            "B": {
              "I": 3095.93,
              "II": 3250.72,
              "III": 3413.26,
              "IV": 3583.92,
              "V": 3763.11,
              "VI": 3951.27,
              "VII": 4148.84
            },
            "C": {
              "I": 3560.32,
              "II": 3738.33,
              "III": 3925.24,
              "IV": 4121.5,
              "V": 4327.58,
              "VI": 4543.96,
              "VII": 4771.16
            },
            "D": {
              "I": 4094.35,
              "II": 4299.08,
              "III": 4514.03,
              "IV": 4739.74,
              "V": 4976.72,
              "VI": 5225.55,
              "VII": 5486.83
            },
            "E": {
              "I": 4708.52,
              "II": 4943.94,
              "III": 5191.13,
              "IV": 5450.69,
              "V": 5723.22,
              "VI": 6009.39,
              "VII": 6309.85
            }
          },
          "caveat": "Valores de vencimento básico da consolidação SEAD/PB (09/06/2026), incorporando a alteração do Anexo Único pela Lei nº 14.467/2026 e o reajuste linear de 10% da Lei nº 14.381/2026."
        }
      ]
    },
    "dps": {
      "referenceDate": "09/06/2026",
      "vigenciaEfeitos": "01/01/2026",
      "sourceTitle": "SEAD/PB — Padrão Remuneratório 2026 (pág. 13)",
      "sourceUrl": "https://transparencia.pb.gov.br/upload/SADDES202637630A_95491254.pdf",
      "tables": [
        {
          "id": "dps-jornalismo",
          "label": "Área de Jornalismo, Publicidade e Propaganda (Nível Superior)",
          "cargos": "Redator, Publicitário, Repórter, Repórter Cinematográfico, Repórter Fotográfico, Locutor Apresentador e Diagramador (Nível Superior)",
          "jornada": "Não informada na tabela SEAD 2026 (conferir na Lei nº 7.956/2006)",
          "natureKey": "vencimento_base",
          "natureLabel": "Vencimento básico",
          "layout": "matrix",
          "classLabel": "Classe",
          "levelLabel": "Nível de referência",
          "classes": [
            {
              "code": "A",
              "label": "Classe A"
            },
            {
              "code": "B",
              "label": "Classe B"
            },
            {
              "code": "C",
              "label": "Classe C"
            }
          ],
          "levels": [
            "I",
            "II",
            "III",
            "IV",
            "V",
            "VI",
            "VII"
          ],
          "values": {
            "A": {
              "I": 3465.0,
              "II": 3638.25,
              "III": 3820.17,
              "IV": 4011.17,
              "V": 4211.72,
              "VI": 4422.32,
              "VII": 4643.43
            },
            "B": {
              "I": 3984.75,
              "II": 4183.99,
              "III": 4393.19,
              "IV": 4612.85,
              "V": 4843.49,
              "VI": 5085.66,
              "VII": 5339.95
            },
            "C": {
              "I": 4582.47,
              "II": 4811.59,
              "III": 5052.17,
              "IV": 5304.77,
              "V": 5570.02,
              "VI": 5848.51,
              "VII": 6140.94
            }
          },
          "caveat": "Valores de vencimento básico da Tabela SEAD/PB 2026 (p. 13), correspondentes ao Anexo Único da Lei nº 14.377/2026 acrescido do reajuste geral de 10% (Lei nº 14.381/2026)."
        },
        {
          "id": "dps-servicos-tecnicos",
          "label": "Área de Serviços Técnicos (Nível Médio)",
          "cargos": "Operador de Áudio, Arquivista Pesquisador, Ilustrador e Revisor (Nível Médio)",
          "jornada": "Não informada na tabela SEAD 2026 (conferir na Lei nº 7.956/2006)",
          "natureKey": "vencimento_base",
          "natureLabel": "Vencimento básico",
          "layout": "matrix",
          "classLabel": "Classe",
          "levelLabel": "Nível de referência",
          "classes": [
            {
              "code": "A",
              "label": "Classe A"
            },
            {
              "code": "B",
              "label": "Classe B"
            },
            {
              "code": "C",
              "label": "Classe C"
            }
          ],
          "levels": [
            "I",
            "II",
            "III",
            "IV",
            "V",
            "VI",
            "VII"
          ],
          "values": {
            "A": {
              "I": 2425.5,
              "II": 2546.78,
              "III": 2674.11,
              "IV": 2807.82,
              "V": 2948.21,
              "VI": 3095.62,
              "VII": 3250.4
            },
            "B": {
              "I": 2789.33,
              "II": 2928.79,
              "III": 3075.23,
              "IV": 3229.0,
              "V": 3390.44,
              "VI": 3559.96,
              "VII": 3737.97
            },
            "C": {
              "I": 3207.72,
              "II": 3368.11,
              "III": 3536.51,
              "IV": 3713.34,
              "V": 3899.01,
              "VI": 4093.96,
              "VII": 4298.66
            }
          },
          "caveat": "Ressalva legislativa verificada na Lei nº 14.377/2026 (SAPL 18736): o art. 1º menciona expressamente apenas a Área de Jornalismo, Publicidade e Propaganda, mas o Anexo Único da mesma lei publica ambas as tabelas (incluindo Serviços Técnicos), e a Tabela SEAD/PB 2026 (p. 13) apresenta os valores atualizados com +10% para esta área."
        }
      ]
    },
    "fap": {
      "referenceDate": "09/06/2026",
      "vigenciaEfeitos": "01/01/2026",
      "sourceTitle": "SEAD/PB — Padrão Remuneratório 2026 (págs. 14–15)",
      "sourceUrl": "https://transparencia.pb.gov.br/upload/SADDES202637630A_95491254.pdf",
      "tables": [
        {
          "id": "fap-fiscal",
          "label": "Fiscal Estadual Agropecuário (1301 — Classes A–E)",
          "cargos": "Fiscal Estadual Agropecuário (Nível Superior — código 1301)",
          "jornada": "Não informada na tabela SEAD 2026 (conferir na Lei nº 8.641/2008 e Lei nº 9.080/2010)",
          "natureKey": "total_parcelas",
          "natureLabel": "Total informado na tabela SEAD (Vencimento + Gratificação)",
          "layout": "breakdown_matrix",
          "classLabel": "Classe",
          "levelLabel": "Nível",
          "classes": [
            {
              "code": "A",
              "label": "Classe A"
            },
            {
              "code": "B",
              "label": "Classe B"
            },
            {
              "code": "C",
              "label": "Classe C"
            },
            {
              "code": "D",
              "label": "Classe D"
            },
            {
              "code": "E",
              "label": "Classe E"
            }
          ],
          "levels": [
            "I",
            "II",
            "III",
            "IV",
            "V",
            "VI",
            "VII"
          ],
          "parcelColumns": [
            {
              "key": "vencimento",
              "label": "Vencimento básico"
            },
            {
              "key": "gratificacao",
              "label": "Gratificação"
            },
            {
              "key": "total",
              "label": "Total informado na tabela SEAD",
              "isTotal": true
            }
          ],
          "values": {
            "A": {
              "I": {
                "vencimento": 2521.46,
                "gratificacao": 1009.29,
                "total": 3530.76
              },
              "II": {
                "vencimento": 2647.54,
                "gratificacao": 1059.76,
                "total": 3707.3
              },
              "III": {
                "vencimento": 2773.61,
                "gratificacao": 1110.22,
                "total": 3883.83
              },
              "IV": {
                "vencimento": 2899.69,
                "gratificacao": 1160.69,
                "total": 4060.38
              },
              "V": {
                "vencimento": 3025.74,
                "gratificacao": 1211.16,
                "total": 4236.89
              },
              "VI": {
                "vencimento": 3151.83,
                "gratificacao": 1261.62,
                "total": 4413.45
              },
              "VII": {
                "vencimento": 3277.91,
                "gratificacao": 1312.08,
                "total": 4589.99
              }
            },
            "B": {
              "I": {
                "vencimento": 2899.69,
                "gratificacao": 1160.69,
                "total": 4060.38
              },
              "II": {
                "vencimento": 3044.67,
                "gratificacao": 1218.71,
                "total": 4263.38
              },
              "III": {
                "vencimento": 3189.66,
                "gratificacao": 1276.75,
                "total": 4466.41
              },
              "IV": {
                "vencimento": 3334.66,
                "gratificacao": 1334.78,
                "total": 4669.45
              },
              "V": {
                "vencimento": 3479.62,
                "gratificacao": 1392.82,
                "total": 4872.44
              },
              "VI": {
                "vencimento": 3624.62,
                "gratificacao": 1450.86,
                "total": 5075.48
              },
              "VII": {
                "vencimento": 3769.6,
                "gratificacao": 1508.89,
                "total": 5278.49
              }
            },
            "C": {
              "I": {
                "vencimento": 3334.66,
                "gratificacao": 1334.78,
                "total": 4669.45
              },
              "II": {
                "vencimento": 3501.36,
                "gratificacao": 1401.52,
                "total": 4902.88
              },
              "III": {
                "vencimento": 3668.09,
                "gratificacao": 1468.26,
                "total": 5136.35
              },
              "IV": {
                "vencimento": 3834.83,
                "gratificacao": 1535.01,
                "total": 5369.84
              },
              "V": {
                "vencimento": 4001.59,
                "gratificacao": 1601.74,
                "total": 5603.33
              },
              "VI": {
                "vencimento": 4168.33,
                "gratificacao": 1668.48,
                "total": 5836.81
              },
              "VII": {
                "vencimento": 4335.03,
                "gratificacao": 1735.23,
                "total": 6070.26
              }
            },
            "D": {
              "I": {
                "vencimento": 3834.83,
                "gratificacao": 1535.01,
                "total": 5369.84
              },
              "II": {
                "vencimento": 4026.59,
                "gratificacao": 1611.75,
                "total": 5638.35
              },
              "III": {
                "vencimento": 4218.32,
                "gratificacao": 1688.51,
                "total": 5906.84
              },
              "IV": {
                "vencimento": 4410.09,
                "gratificacao": 1765.26,
                "total": 6175.35
              },
              "V": {
                "vencimento": 4601.81,
                "gratificacao": 1842.02,
                "total": 6443.82
              },
              "VI": {
                "vencimento": 4793.57,
                "gratificacao": 1918.75,
                "total": 6712.32
              },
              "VII": {
                "vencimento": 4985.29,
                "gratificacao": 1995.51,
                "total": 6980.8
              }
            },
            "E": {
              "I": {
                "vencimento": 4410.09,
                "gratificacao": 1765.26,
                "total": 6175.35
              },
              "II": {
                "vencimento": 4630.58,
                "gratificacao": 1853.52,
                "total": 6484.1
              },
              "III": {
                "vencimento": 4851.07,
                "gratificacao": 1941.79,
                "total": 6792.85
              },
              "IV": {
                "vencimento": 5071.58,
                "gratificacao": 2030.05,
                "total": 7101.63
              },
              "V": {
                "vencimento": 5292.08,
                "gratificacao": 2118.31,
                "total": 7410.39
              },
              "VI": {
                "vencimento": 5512.6,
                "gratificacao": 2206.58,
                "total": 7719.17
              },
              "VII": {
                "vencimento": 5733.1,
                "gratificacao": 2294.83,
                "total": 8027.93
              }
            }
          },
          "caveat": "A Tabela SEAD/PB 2026 discrimina Vencimento Básico, Gratificação e o Total somado."
        },
        {
          "id": "fap-tecnico",
          "label": "Técnico em Defesa Agropecuária (1302 — Classes A–C)",
          "cargos": "Técnico em Defesa Agropecuária (Nível Médio/Técnico — código 1302)",
          "jornada": "Não informada na tabela SEAD 2026 (conferir na Lei nº 8.641/2008 e Lei nº 9.080/2010)",
          "natureKey": "total_parcelas",
          "natureLabel": "Total informado na tabela SEAD (Vencimento + Gratificação)",
          "layout": "breakdown_matrix",
          "classLabel": "Classe",
          "levelLabel": "Nível",
          "classes": [
            {
              "code": "A",
              "label": "Classe A"
            },
            {
              "code": "B",
              "label": "Classe B"
            },
            {
              "code": "C",
              "label": "Classe C"
            }
          ],
          "levels": [
            "I",
            "II",
            "III",
            "IV",
            "V",
            "VI",
            "VII"
          ],
          "parcelColumns": [
            {
              "key": "vencimento",
              "label": "Vencimento básico"
            },
            {
              "key": "gratificacao",
              "label": "Gratificação"
            },
            {
              "key": "total",
              "label": "Total informado na tabela SEAD",
              "isTotal": true
            }
          ],
          "values": {
            "A": {
              "I": {
                "vencimento": 1669.8,
                "gratificacao": 473.1,
                "total": 2142.9
              },
              "II": {
                "vencimento": 1669.8,
                "gratificacao": 496.74,
                "total": 2166.54
              },
              "III": {
                "vencimento": 1669.8,
                "gratificacao": 496.74,
                "total": 2166.54
              },
              "IV": {
                "vencimento": 1669.8,
                "gratificacao": 496.74,
                "total": 2166.54
              },
              "V": {
                "vencimento": 1669.8,
                "gratificacao": 496.74,
                "total": 2166.54
              },
              "VI": {
                "vencimento": 1669.8,
                "gratificacao": 496.74,
                "total": 2166.54
              },
              "VII": {
                "vencimento": 1669.8,
                "gratificacao": 496.74,
                "total": 2166.54
              }
            },
            "B": {
              "I": {
                "vencimento": 1669.8,
                "gratificacao": 544.05,
                "total": 2213.85
              },
              "II": {
                "vencimento": 1669.8,
                "gratificacao": 571.25,
                "total": 2241.05
              },
              "III": {
                "vencimento": 1669.8,
                "gratificacao": 571.25,
                "total": 2241.05
              },
              "IV": {
                "vencimento": 1669.8,
                "gratificacao": 571.25,
                "total": 2241.05
              },
              "V": {
                "vencimento": 1669.8,
                "gratificacao": 571.25,
                "total": 2241.05
              },
              "VI": {
                "vencimento": 1699.01,
                "gratificacao": 571.25,
                "total": 2270.26
              },
              "VII": {
                "vencimento": 1766.95,
                "gratificacao": 571.25,
                "total": 2338.2
              }
            },
            "C": {
              "I": {
                "vencimento": 1669.8,
                "gratificacao": 625.68,
                "total": 2295.48
              },
              "II": {
                "vencimento": 1669.8,
                "gratificacao": 656.95,
                "total": 2326.75
              },
              "III": {
                "vencimento": 1719.39,
                "gratificacao": 656.95,
                "total": 2376.34
              },
              "IV": {
                "vencimento": 1797.55,
                "gratificacao": 656.95,
                "total": 2454.51
              },
              "V": {
                "vencimento": 1875.7,
                "gratificacao": 656.95,
                "total": 2532.65
              },
              "VI": {
                "vencimento": 1953.86,
                "gratificacao": 656.95,
                "total": 2610.82
              },
              "VII": {
                "vencimento": 2032.03,
                "gratificacao": 656.95,
                "total": 2688.98
              }
            }
          },
          "caveat": "Nos níveis iniciais, o vencimento básico encontra-se nivelado em R$ 1.669,80 na Tabela SEAD/PB 2026, variando a gratificação conforme a classe e referência."
        }
      ]
    },
    "interpa": {
      "referenceDate": "09/06/2026",
      "vigenciaEfeitos": "01/01/2026",
      "sourceTitle": "SEAD/PB — Padrão Remuneratório 2026 (pág. 16)",
      "sourceUrl": "https://transparencia.pb.gov.br/upload/SADDES202637630A_95491254.pdf",
      "tables": [
        {
          "id": "interpa-analista",
          "label": "Analista de Planej. e Desenv. Rural / Gestão Organizacional",
          "cargos": "Analista de Planejamento e Desenvolvimento Rural e Analista de Gestão Organizacional (Quadro Especial)",
          "jornada": "Não informada na tabela SEAD 2026 (conferir na Lei nº 8.591/2008)",
          "natureKey": "vencimento_base",
          "natureLabel": "Vencimento básico",
          "layout": "matrix",
          "classLabel": "Classe",
          "levelLabel": "Nível",
          "classes": [
            {
              "code": "A",
              "label": "Classe A"
            },
            {
              "code": "B",
              "label": "Classe B"
            },
            {
              "code": "C",
              "label": "Classe C"
            },
            {
              "code": "D",
              "label": "Classe D"
            },
            {
              "code": "E",
              "label": "Classe E"
            }
          ],
          "levels": [
            "I",
            "II",
            "III",
            "IV",
            "V",
            "VI",
            "VII"
          ],
          "values": {
            "A": {
              "I": 2330.64,
              "II": 2453.31,
              "III": 2582.44,
              "IV": 2718.35,
              "V": 2836.68,
              "VI": 2954.88,
              "VII": 3073.06
            },
            "B": {
              "I": 2680.25,
              "II": 2814.25,
              "III": 2954.96,
              "IV": 3102.73,
              "V": 3226.82,
              "VI": 3355.89,
              "VII": 3490.14
            },
            "C": {
              "I": 3082.28,
              "II": 3236.39,
              "III": 3398.22,
              "IV": 3568.11,
              "V": 3751.48,
              "VI": 3907.82,
              "VII": 4064.13
            },
            "D": {
              "I": 3544.63,
              "II": 3721.85,
              "III": 3907.95,
              "IV": 4103.34,
              "V": 4267.48,
              "VI": 4438.18,
              "VII": 4615.7
            },
            "E": {
              "I": 4076.31,
              "II": 4280.13,
              "III": 4494.14,
              "IV": 4718.85,
              "V": 4907.6,
              "VI": 5103.9,
              "VII": 5308.06
            }
          },
          "caveat": "Autarquia extinta pela Lei nº 11.316/2019 (sucessão pela EMPAER); servidores estatutários remanescentes mantidos em Quadro Especial com tabela de vencimento básico publicada pela SEAD/PB."
        },
        {
          "id": "interpa-tecnico",
          "label": "Técnico de Planej. e Desenv. Rural / Gestão Organizacional",
          "cargos": "Técnico de Planejamento e Desenvolvimento Rural e Técnico de Gestão Organizacional (Quadro Especial)",
          "jornada": "Não informada na tabela SEAD 2026 (conferir na Lei nº 8.591/2008)",
          "natureKey": "vencimento_base",
          "natureLabel": "Vencimento básico",
          "layout": "matrix",
          "classLabel": "Classe",
          "levelLabel": "Nível",
          "classes": [
            {
              "code": "A",
              "label": "Classe A"
            },
            {
              "code": "B",
              "label": "Classe B"
            },
            {
              "code": "C",
              "label": "Classe C"
            },
            {
              "code": "D",
              "label": "Classe D"
            },
            {
              "code": "E",
              "label": "Classe E"
            }
          ],
          "levels": [
            "I",
            "II",
            "III",
            "IV",
            "V",
            "VI",
            "VII"
          ],
          "values": {
            "A": {
              "I": 1669.8,
              "II": 1697.67,
              "III": 1782.56,
              "IV": 1782.56,
              "V": 1871.69,
              "VI": 2024.42,
              "VII": 2105.39
            },
            "B": {
              "I": 1859.35,
              "II": 1952.34,
              "III": 2049.94,
              "IV": 2152.45,
              "V": 2238.54,
              "VI": 2328.08,
              "VII": 2421.2
            },
            "C": {
              "I": 2138.27,
              "II": 2245.17,
              "III": 2357.43,
              "IV": 2475.31,
              "V": 2574.32,
              "VI": 2677.3,
              "VII": 2784.39
            },
            "D": {
              "I": 2459.01,
              "II": 2581.95,
              "III": 2711.05,
              "IV": 2846.61,
              "V": 2960.47,
              "VI": 3078.89,
              "VII": 3202.05
            },
            "E": {
              "I": 2827.86,
              "II": 2969.24,
              "III": 3117.71,
              "IV": 2846.61,
              "V": 3404.53,
              "VI": 3540.72,
              "VII": 3682.35
            }
          },
          "caveat": "Reprodução literal da pág. 16 do PDF SEAD/PB 2026 (inclusive o valor impresso em E-IV: R$ 2.846,61; recomenda-se conferência junto à SEAD em caso de divergência de edição)."
        },
        {
          "id": "interpa-auxiliar",
          "label": "Auxiliar de Gestão Organizacional",
          "cargos": "Auxiliar de Gestão Organizacional (Quadro Especial)",
          "jornada": "Não informada na tabela SEAD 2026 (conferir na Lei nº 8.591/2008)",
          "natureKey": "vencimento_base",
          "natureLabel": "Vencimento básico",
          "layout": "matrix",
          "classLabel": "Classe",
          "levelLabel": "Nível",
          "classes": [
            {
              "code": "A",
              "label": "Classe A"
            },
            {
              "code": "B",
              "label": "Classe B"
            },
            {
              "code": "C",
              "label": "Classe C"
            },
            {
              "code": "D",
              "label": "Classe D"
            },
            {
              "code": "E",
              "label": "Classe E"
            }
          ],
          "levels": [
            "I",
            "II",
            "III",
            "IV",
            "V",
            "VI",
            "VII"
          ],
          "values": {
            "A": {
              "I": 1669.8,
              "II": 1669.8,
              "III": 1669.8,
              "IV": 1701.54,
              "V": 1769.59,
              "VI": 1840.38,
              "VII": 1914.0
            },
            "B": {
              "I": 1690.33,
              "II": 1774.84,
              "III": 1863.58,
              "IV": 1956.77,
              "V": 2035.04,
              "VI": 2116.43,
              "VII": 2201.1
            },
            "C": {
              "I": 1943.88,
              "II": 2041.07,
              "III": 2143.12,
              "IV": 2250.27,
              "V": 2340.28,
              "VI": 2433.89,
              "VII": 2531.27
            },
            "D": {
              "I": 2235.45,
              "II": 2347.24,
              "III": 2464.59,
              "IV": 2587.83,
              "V": 2691.34,
              "VI": 2798.98,
              "VII": 2910.95
            },
            "E": {
              "I": 2570.79,
              "II": 2699.31,
              "III": 2834.28,
              "IV": 2587.83,
              "V": 3095.04,
              "VI": 3218.83,
              "VII": 3347.6
            }
          },
          "caveat": "Reprodução literal da pág. 16 do PDF SEAD/PB 2026 (inclusive o valor impresso em E-IV: R$ 2.587,83; recomenda-se conferência junto à SEAD em caso de divergência de edição)."
        }
      ]
    },
    "sei": {
      "referenceDate": "09/06/2026",
      "vigenciaEfeitos": "01/01/2026",
      "sourceTitle": "SEAD/PB — Padrão Remuneratório 2026 (págs. 16–17)",
      "sourceUrl": "https://transparencia.pb.gov.br/upload/SADDES202637630A_95491254.pdf",
      "tables": [
        {
          "id": "sei-consultor",
          "label": "Consultor de Sistema / Consultor Organizacional",
          "cargos": "Consultor de Sistema e Consultor Organizacional (Grupo SEI-2000)",
          "jornada": "Não informada na tabela SEAD 2026 (conferir na Lei nº 8.436/2007)",
          "natureKey": "vencimento_base",
          "natureLabel": "Vencimento básico",
          "layout": "matrix",
          "classLabel": "Classe",
          "levelLabel": "Nível",
          "classes": [
            {
              "code": "A",
              "label": "Classe A — Especialização"
            },
            {
              "code": "B",
              "label": "Classe B — Mestrado"
            },
            {
              "code": "C",
              "label": "Classe C — Doutorado"
            }
          ],
          "levels": [
            "I",
            "II",
            "III",
            "IV",
            "V",
            "VI",
            "VII"
          ],
          "values": {
            "A": {
              "I": 1794.74,
              "II": 1884.49,
              "III": 1974.21,
              "IV": 2063.95,
              "V": 2153.68,
              "VI": 2243.43,
              "VII": 2333.17
            },
            "B": {
              "I": 2063.95,
              "II": 2167.14,
              "III": 2270.37,
              "IV": 2373.54,
              "V": 2476.73,
              "VI": 2579.95,
              "VII": 2683.14
            },
            "C": {
              "I": 2373.54,
              "II": 2492.24,
              "III": 2610.91,
              "IV": 2729.58,
              "V": 2848.29,
              "VI": 2966.95,
              "VII": 3085.63
            }
          },
          "caveat": "Valores de vencimento básico da Tabela SEAD/PB 2026 (p. 16)."
        },
        {
          "id": "sei-analista",
          "label": "Analista de Sistema / Programador / Produção",
          "cargos": "Analista de Sistema, Analista Programador e Analista de Produção (Grupo SEI-2000)",
          "jornada": "Não informada na tabela SEAD 2026 (conferir na Lei nº 8.436/2007)",
          "natureKey": "vencimento_base",
          "natureLabel": "Vencimento básico",
          "layout": "matrix",
          "classLabel": "Classe",
          "levelLabel": "Nível",
          "classes": [
            {
              "code": "A",
              "label": "Classe A — Superior"
            },
            {
              "code": "B",
              "label": "Classe B — Especialização"
            },
            {
              "code": "C",
              "label": "Classe C — Mestrado"
            }
          ],
          "levels": [
            "I",
            "II",
            "III",
            "IV",
            "V",
            "VI",
            "VII"
          ],
          "values": {
            "A": {
              "I": 1669.8,
              "II": 1669.8,
              "III": 1716.72,
              "IV": 1794.74,
              "V": 1872.77,
              "VI": 1950.8,
              "VII": 2028.85
            },
            "B": {
              "I": 1794.74,
              "II": 1884.49,
              "III": 1974.21,
              "IV": 2063.95,
              "V": 2153.68,
              "VI": 2243.43,
              "VII": 2333.17
            },
            "C": {
              "I": 2063.95,
              "II": 2167.14,
              "III": 2270.37,
              "IV": 2373.54,
              "V": 2476.73,
              "VI": 2579.95,
              "VII": 2683.14
            }
          },
          "caveat": "Valores de vencimento básico da Tabela SEAD/PB 2026 (p. 16)."
        },
        {
          "id": "sei-tecnico",
          "label": "Nível Técnico (Programador, Assist. Proc. Dados, Oper. Sistemas)",
          "cargos": "Programador, Assistente de Processamento de Dados e Operador de Sistemas",
          "jornada": "Não informada na tabela SEAD 2026 (conferir na Lei nº 8.436/2007)",
          "natureKey": "vencimento_base",
          "natureLabel": "Vencimento básico",
          "layout": "matrix",
          "classLabel": "Classe",
          "levelLabel": "Nível",
          "classes": [
            {
              "code": "A",
              "label": "Classe A — Técnico"
            },
            {
              "code": "B",
              "label": "Classe B — Técnico"
            },
            {
              "code": "C",
              "label": "Classe C — Técnico"
            }
          ],
          "levels": [
            "I",
            "II",
            "III",
            "IV",
            "V",
            "VI",
            "VII"
          ],
          "values": {
            "A": {
              "I": 1669.8,
              "II": 1669.8,
              "III": 1669.8,
              "IV": 1669.8,
              "V": 1669.8,
              "VI": 1669.8,
              "VII": 1669.8
            },
            "B": {
              "I": 1669.8,
              "II": 1669.8,
              "III": 1669.8,
              "IV": 1669.8,
              "V": 1669.8,
              "VI": 1669.8,
              "VII": 1669.8
            },
            "C": {
              "I": 1669.8,
              "II": 1669.8,
              "III": 1669.8,
              "IV": 1669.8,
              "V": 1669.8,
              "VI": 1669.8,
              "VII": 1669.8
            }
          },
          "caveat": "Na Tabela SEAD/PB 2026 (p. 17), todas as classes e níveis do segmento técnico estão comprimidos no valor uniforme de R$ 1.669,80."
        },
        {
          "id": "sei-basico",
          "label": "Nível Básico (Operador de Equipamento, Digitador)",
          "cargos": "Operador de Equipamento e Digitador",
          "jornada": "Não informada na tabela SEAD 2026 (conferir na Lei nº 8.436/2007)",
          "natureKey": "vencimento_base",
          "natureLabel": "Vencimento básico",
          "layout": "matrix",
          "classLabel": "Classe",
          "levelLabel": "Nível",
          "classes": [
            {
              "code": "A",
              "label": "Classe A — Básico"
            },
            {
              "code": "B",
              "label": "Classe B — Básico"
            },
            {
              "code": "C",
              "label": "Classe C — Básico"
            }
          ],
          "levels": [
            "I",
            "II",
            "III",
            "IV",
            "V",
            "VI",
            "VII"
          ],
          "values": {
            "A": {
              "I": 1669.8,
              "II": 1669.8,
              "III": 1669.8,
              "IV": 1669.8,
              "V": 1669.8,
              "VI": 1669.8,
              "VII": 1669.8
            },
            "B": {
              "I": 1669.8,
              "II": 1669.8,
              "III": 1669.8,
              "IV": 1669.8,
              "V": 1669.8,
              "VI": 1669.8,
              "VII": 1669.8
            },
            "C": {
              "I": 1669.8,
              "II": 1669.8,
              "III": 1669.8,
              "IV": 1669.8,
              "V": 1669.8,
              "VI": 1669.8,
              "VII": 1669.8
            }
          },
          "caveat": "Na Tabela SEAD/PB 2026 (p. 17), todas as classes e níveis do segmento básico estão comprimidos no valor uniforme de R$ 1.669,80."
        }
      ]
    },
    "ans": {
      "referenceDate": "09/06/2026",
      "vigenciaEfeitos": "01/01/2026",
      "sourceTitle": "SEAD/PB — Padrão Remuneratório 2026 (pág. 17)",
      "sourceUrl": "https://transparencia.pb.gov.br/upload/SADDES202637630A_95491254.pdf",
      "tables": [
        {
          "id": "ans-geral",
          "label": "Grupo Ocupacional Atividades de Nível Superior (ANS-900)",
          "cargos": "Bibliotecário, Contador, Economista, Estatístico, Administrador, Advogado, Sociólogo e Comunicação (listagem da Tabela SEAD/PB 2026, p. 17)",
          "jornada": "Não informada na tabela SEAD 2026 (conferir na Lei nº 8.634/2008 e art. 19 da LC nº 58/2003)",
          "natureKey": "vencimento_base",
          "natureLabel": "Vencimento básico",
          "layout": "matrix",
          "classLabel": "Classe",
          "levelLabel": "Nível de referência",
          "classes": [
            {
              "code": "A",
              "label": "Classe A"
            },
            {
              "code": "B",
              "label": "Classe B"
            },
            {
              "code": "C",
              "label": "Classe C"
            },
            {
              "code": "D",
              "label": "Classe D"
            },
            {
              "code": "E",
              "label": "Classe E"
            }
          ],
          "levels": [
            "I",
            "II",
            "III",
            "IV",
            "V",
            "VI",
            "VII"
          ],
          "values": {
            "A": {
              "I": 3566.2,
              "II": 3744.51,
              "III": 3931.74,
              "IV": 4128.32,
              "V": 4334.74,
              "VI": 4551.48,
              "VII": 4779.05
            },
            "B": {
              "I": 4101.13,
              "II": 4306.19,
              "III": 4521.5,
              "IV": 4747.57,
              "V": 4984.95,
              "VI": 5234.2,
              "VII": 5495.91
            },
            "C": {
              "I": 4716.3,
              "II": 4952.11,
              "III": 5199.72,
              "IV": 5459.71,
              "V": 5732.69,
              "VI": 6019.33,
              "VII": 6320.29
            },
            "D": {
              "I": 5423.74,
              "II": 5694.93,
              "III": 5979.68,
              "IV": 6278.66,
              "V": 6592.6,
              "VI": 6922.23,
              "VII": 7268.34
            },
            "E": {
              "I": 6237.31,
              "II": 6549.17,
              "III": 6876.63,
              "IV": 7220.46,
              "V": 7581.48,
              "VI": 7960.56,
              "VII": 8358.59
            }
          },
          "caveat": "Valores de vencimento básico da Tabela SEAD/PB (09/06/2026), contemplando a Lei nº 14.380/2026 e o reajuste linear de 10% da Lei nº 14.381/2026."
        }
      ]
    },
    "ast": {
      "referenceDate": "09/06/2026",
      "vigenciaEfeitos": "01/01/2026",
      "sourceTitle": "SEAD/PB — Padrão Remuneratório 2026 (págs. 17–18)",
      "sourceUrl": "https://transparencia.pb.gov.br/upload/SADDES202637630A_95491254.pdf",
      "tables": [
        {
          "id": "ast-tecnico",
          "label": "Técnicos Administrativos (Grupo AST — Classes A–F)",
          "cargos": "Técnico Administrativo e cargos integrados ao Grupo Ocupacional AST (Lei nº 14.386/2026)",
          "jornada": "Não informada na tabela SEAD 2026 (conferir na Lei nº 14.386/2026 e art. 19 da LC nº 58/2003)",
          "natureKey": "vencimento_base",
          "natureLabel": "Vencimento básico",
          "layout": "matrix",
          "classLabel": "Classe",
          "levelLabel": "Nível de referência",
          "classes": [
            {
              "code": "A",
              "label": "Classe A"
            },
            {
              "code": "B",
              "label": "Classe B"
            },
            {
              "code": "C",
              "label": "Classe C"
            },
            {
              "code": "D",
              "label": "Classe D"
            },
            {
              "code": "E",
              "label": "Classe E"
            },
            {
              "code": "F",
              "label": "Classe F"
            }
          ],
          "levels": [
            "I",
            "II",
            "III",
            "IV",
            "V",
            "VI",
            "VII"
          ],
          "values": {
            "A": {
              "I": 1912.78,
              "II": 2008.42,
              "III": 2108.84,
              "IV": 2214.28,
              "V": 2325.0,
              "VI": 2441.25,
              "VII": 2563.31
            },
            "B": {
              "I": 2199.7,
              "II": 2309.68,
              "III": 2425.17,
              "IV": 2546.42,
              "V": 2673.75,
              "VI": 2807.43,
              "VII": 2947.8
            },
            "C": {
              "I": 2529.65,
              "II": 2656.13,
              "III": 2788.94,
              "IV": 2928.39,
              "V": 3074.81,
              "VI": 3228.55,
              "VII": 3389.98
            },
            "D": {
              "I": 2909.1,
              "II": 3054.55,
              "III": 3207.28,
              "IV": 3367.65,
              "V": 3536.03,
              "VI": 3712.83,
              "VII": 3898.47
            },
            "E": {
              "I": 3345.46,
              "II": 3512.74,
              "III": 3688.37,
              "IV": 3872.79,
              "V": 4066.43,
              "VI": 4269.75,
              "VII": 4483.24
            },
            "F": {
              "I": 3847.28,
              "II": 4039.65,
              "III": 4241.63,
              "IV": 4453.71,
              "V": 4676.4,
              "VI": 4910.22,
              "VII": 5155.73
            }
          },
          "caveat": "Valores de vencimento básico do Anexo II da Lei nº 14.386/2026, reproduzidos na Tabela SEAD/PB 2026 (págs. 17–18)."
        }
      ]
    },
    "sat": {
      "referenceDate": "09/06/2026",
      "vigenciaEfeitos": "01/01/2026",
      "sourceTitle": "SEAD/PB — Padrão Remuneratório 2026 (pág. 18)",
      "sourceUrl": "https://transparencia.pb.gov.br/upload/SADDES202637630A_95491254.pdf",
      "tables": [
        {
          "id": "sat-padrao",
          "label": "Tabela Padrão (Janeiro/2026) — Vencimento Básico",
          "cargos": "Engenheiro, Engenheiro Agrônomo, Químico, Arquiteto, Tecnólogo em Cooperativismo, Zootecnista, Geólogo e Geógrafo (Administração Direta — Lei nº 8.428/2007)",
          "jornada": "Conforme art. 7º da Lei nº 8.428/2007 c/c art. 19 da LC nº 58/2003 (duração mínima de 6h e máxima de 8h diárias; limite máximo de 44h semanais)",
          "natureKey": "vencimento_base",
          "natureLabel": "Vencimento básico",
          "layout": "matrix",
          "classLabel": "Classe / Titulação",
          "levelLabel": "Nível de referência",
          "classes": [
            {
              "code": "A",
              "label": "Classe A — Graduação"
            },
            {
              "code": "B",
              "label": "Classe B — Graduação + Aperfeiçoamento (≥ 240h)"
            },
            {
              "code": "C",
              "label": "Classe C — Especialização (≥ 360h)"
            },
            {
              "code": "D",
              "label": "Classe D — Mestrado"
            },
            {
              "code": "E",
              "label": "Classe E — Doutorado"
            }
          ],
          "levels": [
            "I",
            "II",
            "III",
            "IV",
            "V",
            "VI",
            "VII"
          ],
          "values": {
            "A": {
              "I": 3747.1,
              "II": 3934.46,
              "III": 4131.17,
              "IV": 4337.74,
              "V": 4554.62,
              "VI": 4782.35,
              "VII": 5021.47
            },
            "B": {
              "I": 4309.17,
              "II": 4524.63,
              "III": 4750.86,
              "IV": 4988.4,
              "V": 5237.82,
              "VI": 5499.71,
              "VII": 5774.69
            },
            "C": {
              "I": 4955.53,
              "II": 5203.31,
              "III": 5463.48,
              "IV": 5736.65,
              "V": 6023.48,
              "VI": 6324.66,
              "VII": 6640.89
            },
            "D": {
              "I": 5698.88,
              "II": 5983.82,
              "III": 6283.01,
              "IV": 6597.16,
              "V": 6927.02,
              "VI": 7273.38,
              "VII": 7637.05
            },
            "E": {
              "I": 6553.71,
              "II": 6881.39,
              "III": 7225.46,
              "IV": 7586.73,
              "V": 7966.08,
              "VI": 8364.38,
              "VII": 8782.6
            }
          },
          "separateParcels": [
            {
              "name": "Gratificação Isonômica — Código 124",
              "value": 400.0,
              "note": "Consta em observação apartada na Tabela SEAD/PB 2026 (pág. 18): 'OBS: RECEBEM + 400,00 DE GRAT. ISONÔMICA - CODIGO 124'. Apresentada separadamente sem soma automática ao vencimento básico, pois a incidência individual depende do enquadramento em folha e das normas específicas."
            }
          ],
          "isJudicial": false,
          "caveat": "A tabela publicada pela SEAD/PB (p. 18) corresponde exclusivamente ao Vencimento Básico (art. 8º da Lei nº 8.428/2007). A Gratificação Isonômica (R$ 400,00 — Cód. 124) aparece em nota separada na fonte e não é somada automaticamente neste portal para evitar cálculos individuais indevidos."
        },
        {
          "id": "sat-judicial",
          "label": "Tabela 2026 — Por Decisão Judicial (somente beneficiários) — Vencimento Básico",
          "cargos": "Engenheiro, Engenheiro Agrônomo, Químico, Arquiteto, Tecnólogo em Cooperativismo, Zootecnista, Geólogo e Geógrafo (Administração Direta — Lei nº 8.428/2007) — exclusivamente servidores abrangidos por decisão judicial específica",
          "jornada": "Conforme art. 7º da Lei nº 8.428/2007 c/c art. 19 da LC nº 58/2003 (duração mínima de 6h e máxima de 8h diárias; limite máximo de 44h semanais)",
          "natureKey": "vencimento_base",
          "natureLabel": "Vencimento básico (por decisão judicial)",
          "layout": "matrix",
          "classLabel": "Classe / Titulação",
          "levelLabel": "Nível de referência",
          "classes": [
            {
              "code": "A",
              "label": "Classe A — Graduação"
            },
            {
              "code": "B",
              "label": "Classe B — Graduação + Aperfeiçoamento (≥ 240h)"
            },
            {
              "code": "C",
              "label": "Classe C — Especialização (≥ 360h)"
            },
            {
              "code": "D",
              "label": "Classe D — Mestrado"
            },
            {
              "code": "E",
              "label": "Classe E — Doutorado"
            }
          ],
          "levels": [
            "I",
            "II",
            "III",
            "IV",
            "V",
            "VI",
            "VII"
          ],
          "values": {
            "A": {
              "I": 11910.34,
              "II": 12505.84,
              "III": 13131.13,
              "IV": 13787.7,
              "V": 14477.1,
              "VI": 15200.97,
              "VII": 15961.02
            },
            "B": {
              "I": 13696.88,
              "II": 14381.73,
              "III": 15100.84,
              "IV": 15855.88,
              "V": 16648.67,
              "VI": 17481.11,
              "VII": 18355.16
            },
            "C": {
              "I": 15751.44,
              "II": 16539.0,
              "III": 17365.97,
              "IV": 18234.26,
              "V": 19145.96,
              "VI": 20103.29,
              "VII": 21108.44
            },
            "D": {
              "I": 18114.15,
              "II": 19019.86,
              "III": 19970.84,
              "IV": 20969.39,
              "V": 22017.86,
              "VI": 23118.77,
              "VII": 24274.72
            },
            "E": {
              "I": 20831.25,
              "II": 21872.84,
              "III": 22966.49,
              "IV": 24114.84,
              "V": 25320.56,
              "VI": 26586.59,
              "VII": 27915.9
            }
          },
          "separateParcels": [
            {
              "name": "Gratificação Isonômica — Código 124",
              "value": 400.0,
              "note": "Consta em observação apartada na Tabela SEAD/PB 2026 (pág. 18): 'OBS: RECEBEM + 400,00 DE GRAT. ISONÔMICA - CODIGO 124'. Apresentada separadamente sem soma automática ao vencimento básico, pois a incidência individual depende do enquadramento em folha e das normas específicas."
            }
          ],
          "isJudicial": true,
          "caveat": "ATENÇÃO: Esta tabela de vencimento básico aplica-se exclusivamente aos servidores beneficiados por decisão judicial específica, não se estendendo automaticamente a toda a categoria nem constituindo direito geral. A Gratificação Isonômica (R$ 400,00 — Cód. 124) consta em nota apartada na pág. 18 da Tabela SEAD/PB 2026 e não é somada automaticamente."
        }
      ]
    },
    "ospb": {
      "referenceDate": "09/06/2026",
      "vigenciaEfeitos": "01/01/2026",
      "sourceTitle": "SEAD/PB — Padrão Remuneratório 2026 (págs. 18–19)",
      "sourceUrl": "https://transparencia.pb.gov.br/upload/SADDES202637630A_95491254.pdf",
      "tables": [
        {
          "id": "ospb-artistica",
          "label": "Grupo Atividade Artística (ARS-3000) — Vencimento Básico",
          "cargos": "Músicos / Grupo Atividade Artística da Orquestra Sinfônica da Paraíba (ARS-3000)",
          "jornada": "Não informada na tabela SEAD 2026 (conferir na Lei nº 14.407/2026)",
          "natureKey": "vencimento_base",
          "natureLabel": "Vencimento básico",
          "layout": "matrix",
          "classLabel": "Classe",
          "levelLabel": "Nível de referência",
          "classes": [
            {
              "code": "A",
              "label": "Classe A"
            },
            {
              "code": "B",
              "label": "Classe B"
            },
            {
              "code": "C",
              "label": "Classe C"
            },
            {
              "code": "D",
              "label": "Classe D"
            },
            {
              "code": "E",
              "label": "Classe E"
            }
          ],
          "levels": [
            "I",
            "II",
            "III",
            "IV",
            "V",
            "VI",
            "VII"
          ],
          "values": {
            "A": {
              "I": 6938.92,
              "II": 7216.47,
              "III": 7505.14,
              "IV": 7805.35,
              "V": 8117.56,
              "VI": 8442.26,
              "VII": 8779.95
            },
            "B": {
              "I": 7632.81,
              "II": 7938.13,
              "III": 8255.65,
              "IV": 8585.87,
              "V": 8929.32,
              "VI": 9286.49,
              "VII": 9657.95
            },
            "C": {
              "I": 8396.09,
              "II": 8731.94,
              "III": 9048.22,
              "IV": 9444.47,
              "V": 9822.24,
              "VI": 10215.13,
              "VII": 10623.73
            },
            "D": {
              "I": 9235.7,
              "II": 9605.13,
              "III": 9989.34,
              "IV": 10388.91,
              "V": 10804.46,
              "VI": 11236.64,
              "VII": 11686.11
            },
            "E": {
              "I": 10159.27,
              "II": 10565.64,
              "III": 10988.27,
              "IV": 11427.8,
              "V": 11884.92,
              "VI": 12360.32,
              "VII": 12854.72
            }
          },
          "separateParcels": [
            {
              "name": "Adicional de Representação (ARS-3000)",
              "value": 1714.39,
              "note": "Tabela I — Gratificações da OSPB (SEAD/PB 2026, pág. 19). Apresentado separadamente do vencimento básico."
            },
            {
              "name": "Gratificação de Manutenção de Instrumento e Vestuário Profissional (ARS-3000)",
              "value": 480.25,
              "note": "Tabela I — Gratificações da OSPB (SEAD/PB 2026, pág. 19). Apresentada separadamente do vencimento básico."
            }
          ],
          "caveat": "A matriz exibe exclusivamente o vencimento básico (SEAD/PB 2026, págs. 18–19). Adicional de Representação e Gratificação de Manutenção constam em tabela apartada na fonte e não são somados automaticamente."
        },
        {
          "id": "ospb-apoio",
          "label": "Grupo Apoio Artístico (AA-3001) — Vencimento Básico",
          "cargos": "Servidores do Grupo de Apoio Artístico da Orquestra Sinfônica da Paraíba (AA-3001)",
          "jornada": "Não informada na tabela SEAD 2026 (conferir na Lei nº 14.407/2026)",
          "natureKey": "vencimento_base",
          "natureLabel": "Vencimento básico",
          "layout": "matrix",
          "classLabel": "Classe",
          "levelLabel": "Nível de referência",
          "classes": [
            {
              "code": "A",
              "label": "Classe A"
            },
            {
              "code": "B",
              "label": "Classe B"
            },
            {
              "code": "C",
              "label": "Classe C"
            },
            {
              "code": "D",
              "label": "Classe D"
            },
            {
              "code": "E",
              "label": "Classe E"
            }
          ],
          "levels": [
            "I",
            "II",
            "III",
            "IV",
            "V",
            "VI",
            "VII"
          ],
          "values": {
            "A": {
              "I": 4886.3,
              "II": 5081.75,
              "III": 5285.02,
              "IV": 5496.43,
              "V": 5716.28,
              "VI": 5944.93,
              "VII": 6182.73
            },
            "B": {
              "I": 5374.93,
              "II": 5589.93,
              "III": 5813.52,
              "IV": 6046.06,
              "V": 6287.91,
              "VI": 6539.42,
              "VII": 6801.0
            },
            "C": {
              "I": 5912.42,
              "II": 6148.92,
              "III": 6394.87,
              "IV": 6650.67,
              "V": 6916.7,
              "VI": 7193.36,
              "VII": 7481.1
            },
            "D": {
              "I": 6503.66,
              "II": 6763.81,
              "III": 7034.37,
              "IV": 7315.74,
              "V": 7608.37,
              "VI": 7912.71,
              "VII": 8229.21
            },
            "E": {
              "I": 7154.03,
              "II": 7440.19,
              "III": 7737.8,
              "IV": 8047.31,
              "V": 8369.21,
              "VI": 8703.97,
              "VII": 9052.13
            }
          },
          "separateParcels": [
            {
              "name": "Adicional de Representação (AA-3001)",
              "value": 1088.32,
              "note": "Tabela I — Gratificações da OSPB (SEAD/PB 2026, pág. 19). Apresentado separadamente do vencimento básico."
            },
            {
              "name": "Gratificação de Manutenção de Instrumento e Vestuário Profissional (AA-3001)",
              "value": 240.13,
              "note": "Tabela I — Gratificações da OSPB (SEAD/PB 2026, pág. 19). Apresentada separadamente do vencimento básico."
            }
          ],
          "caveat": "A matriz exibe exclusivamente o vencimento básico (SEAD/PB 2026, pág. 19). Funções Gratificadas OSFG-1 (R$ 277,30), OSFG-2 (R$ 415,95) e OSFG-3 (R$ 554,61) constam na Tabela II da pág. 19."
        }
      ]
    },
    "gerais": {
      "referenceDate": "09/06/2026",
      "vigenciaEfeitos": "01/01/2026",
      "sourceTitle": "SEAD/PB — Padrão Remuneratório 2026 (págs. 19–22 · Lei nº 14.381/2026)",
      "sourceUrl": "https://transparencia.pb.gov.br/upload/SADDES202637630A_95491254.pdf",
      "tables": [
        {
          "id": "gerais-comissionados",
          "label": "Cargos em Comissão (Anexo I da Lei nº 14.381/2026)",
          "cargos": "Cargos Comissionados da Administração Direta Estadual (CDS, CAD, CAT, CGI, CGS, CGF, CSS, CSP, CAC, Educação e CSE)",
          "jornada": "Integral dedicação ao serviço (art. 19, § 1º, LC nº 58/2003)",
          "natureKey": "total_parcelas",
          "natureLabel": "Vencimento + Representação (ou Subsídio / Valor único)",
          "layout": "rows",
          "rowLabel": "Símbolo do cargo comissionado",
          "parcelColumns": [
            {
              "key": "vencimento",
              "label": "Vencimento"
            },
            {
              "key": "representacao",
              "label": "Representação"
            },
            {
              "key": "total",
              "label": "Total (ou Subsídio)",
              "isTotal": true
            }
          ],
          "rows": [
            {
              "code": "CDS-1 (Secretário de Estado — Subsídio)",
              "label": "CDS-1 (Secretário de Estado — Subsídio)",
              "vencimento": null,
              "representacao": null,
              "total": 26273.92
            },
            {
              "code": "CDS-1",
              "label": "CDS-1",
              "vencimento": 13136.96,
              "representacao": 13136.96,
              "total": 26273.92
            },
            {
              "code": "CDS-2",
              "label": "CDS-2",
              "vencimento": 8056.59,
              "representacao": 8056.59,
              "total": 16113.18
            },
            {
              "code": "CDS-3",
              "label": "CDS-3",
              "vencimento": 3833.5,
              "representacao": 3833.5,
              "total": 7667.0
            },
            {
              "code": "CDS-4",
              "label": "CDS-4",
              "vencimento": 2511.6,
              "representacao": 2511.6,
              "total": 5023.2
            },
            {
              "code": "CAD-1",
              "label": "CAD-1",
              "vencimento": 6620.13,
              "representacao": 6620.13,
              "total": 13240.26
            },
            {
              "code": "CAD-2",
              "label": "CAD-2",
              "vencimento": 2511.6,
              "representacao": 2511.6,
              "total": 5023.2
            },
            {
              "code": "CAD-3",
              "label": "CAD-3",
              "vencimento": 1982.84,
              "representacao": 1982.84,
              "total": 3965.68
            },
            {
              "code": "CAD-4",
              "label": "CAD-4",
              "vencimento": 1321.89,
              "representacao": 1321.89,
              "total": 2643.78
            },
            {
              "code": "CAD-5",
              "label": "CAD-5",
              "vencimento": 1189.71,
              "representacao": 1189.71,
              "total": 2379.42
            },
            {
              "code": "CAD-6",
              "label": "CAD-6",
              "vencimento": 991.42,
              "representacao": 991.42,
              "total": 1982.84
            },
            {
              "code": "CAD-7",
              "label": "CAD-7",
              "vencimento": 859.23,
              "representacao": 859.23,
              "total": 1718.46
            },
            {
              "code": "CAT-1",
              "label": "CAT-1",
              "vencimento": 793.13,
              "representacao": 793.13,
              "total": 1586.26
            },
            {
              "code": "CAT-2",
              "label": "CAT-2",
              "vencimento": 660.95,
              "representacao": 660.95,
              "total": 1321.9
            },
            {
              "code": "CAT-3",
              "label": "CAT-3",
              "vencimento": 528.76,
              "representacao": 528.76,
              "total": 1057.52
            },
            {
              "code": "CGI-1",
              "label": "CGI-1",
              "vencimento": 1321.89,
              "representacao": 1321.89,
              "total": 2643.78
            },
            {
              "code": "CGI-2",
              "label": "CGI-2",
              "vencimento": 925.32,
              "representacao": 925.32,
              "total": 1850.64
            },
            {
              "code": "CGI-3",
              "label": "CGI-3",
              "vencimento": 660.95,
              "representacao": 660.95,
              "total": 1321.9
            },
            {
              "code": "CGI-4",
              "label": "CGI-4",
              "vencimento": 594.86,
              "representacao": 594.86,
              "total": 1189.72
            },
            {
              "code": "CGS-1",
              "label": "CGS-1",
              "vencimento": 2643.8,
              "representacao": 2643.8,
              "total": 5287.59
            },
            {
              "code": "CGF-1",
              "label": "CGF-1",
              "vencimento": 1321.89,
              "representacao": 1321.89,
              "total": 2643.78
            },
            {
              "code": "CGF-2",
              "label": "CGF-2",
              "vencimento": 925.32,
              "representacao": 925.32,
              "total": 1850.64
            },
            {
              "code": "CGF-3",
              "label": "CGF-3",
              "vencimento": 660.95,
              "representacao": 660.95,
              "total": 1321.9
            },
            {
              "code": "CGF-4",
              "label": "CGF-4",
              "vencimento": 594.86,
              "representacao": 594.86,
              "total": 1189.72
            },
            {
              "code": "CGF-5",
              "label": "CGF-5",
              "vencimento": 528.76,
              "representacao": 528.76,
              "total": 1057.52
            },
            {
              "code": "CGF-6",
              "label": "CGF-6",
              "vencimento": 396.56,
              "representacao": 396.56,
              "total": 793.12
            },
            {
              "code": "CSS-1",
              "label": "CSS-1",
              "vencimento": 1189.71,
              "representacao": 1189.71,
              "total": 2379.42
            },
            {
              "code": "CSS-2",
              "label": "CSS-2",
              "vencimento": 925.32,
              "representacao": 925.32,
              "total": 1850.64
            },
            {
              "code": "CSS-3",
              "label": "CSS-3",
              "vencimento": 660.95,
              "representacao": 660.95,
              "total": 1321.9
            },
            {
              "code": "CSS-4",
              "label": "CSS-4",
              "vencimento": 528.76,
              "representacao": 528.76,
              "total": 1057.52
            },
            {
              "code": "CSS-5",
              "label": "CSS-5",
              "vencimento": 396.56,
              "representacao": 396.56,
              "total": 793.12
            },
            {
              "code": "CSS-6",
              "label": "CSS-6",
              "vencimento": 264.37,
              "representacao": 264.37,
              "total": 528.74
            },
            {
              "code": "CSP-1",
              "label": "CSP-1",
              "vencimento": 1057.52,
              "representacao": 1057.52,
              "total": 2115.04
            },
            {
              "code": "CSP-2",
              "label": "CSP-2",
              "vencimento": 793.13,
              "representacao": 793.13,
              "total": 1586.27
            },
            {
              "code": "CSP-3",
              "label": "CSP-3",
              "vencimento": 660.95,
              "representacao": 660.95,
              "total": 1321.9
            },
            {
              "code": "CSP-4",
              "label": "CSP-4",
              "vencimento": 528.76,
              "representacao": 528.76,
              "total": 1057.52
            },
            {
              "code": "CSP-5",
              "label": "CSP-5",
              "vencimento": 396.56,
              "representacao": 396.56,
              "total": 793.12
            },
            {
              "code": "CAC-1",
              "label": "CAC-1",
              "vencimento": 660.95,
              "representacao": 660.95,
              "total": 1321.89
            },
            {
              "code": "CAC-2",
              "label": "CAC-2",
              "vencimento": 594.86,
              "representacao": 594.86,
              "total": 1189.72
            },
            {
              "code": "CAC-3",
              "label": "CAC-3",
              "vencimento": 528.76,
              "representacao": 528.76,
              "total": 1057.52
            },
            {
              "code": "CDER",
              "label": "CDER (Educação — valor único)",
              "vencimento": null,
              "representacao": null,
              "total": 3696.0
            },
            {
              "code": "CPER",
              "label": "CPER (Educação — valor único)",
              "vencimento": null,
              "representacao": null,
              "total": 2887.5
            },
            {
              "code": "SEER",
              "label": "SEER (Educação — valor único)",
              "vencimento": null,
              "representacao": null,
              "total": 1963.5
            },
            {
              "code": "AFER",
              "label": "AFER (Educação — valor único)",
              "vencimento": null,
              "representacao": null,
              "total": 2310.0
            },
            {
              "code": "CDEI",
              "label": "CDEI (Educação — valor único)",
              "vencimento": null,
              "representacao": null,
              "total": 3696.0
            },
            {
              "code": "CPEI",
              "label": "CPEI (Educação — valor único)",
              "vencimento": null,
              "representacao": null,
              "total": 2887.5
            },
            {
              "code": "SEEI",
              "label": "SEEI (Educação — valor único)",
              "vencimento": null,
              "representacao": null,
              "total": 1963.5
            },
            {
              "code": "AFEI",
              "label": "AFEI (Educação — valor único)",
              "vencimento": null,
              "representacao": null,
              "total": 2310.0
            },
            {
              "code": "CDECI",
              "label": "CDECI (Educação — valor único)",
              "vencimento": null,
              "representacao": null,
              "total": 3696.0
            },
            {
              "code": "CPECI",
              "label": "CPECI (Educação — valor único)",
              "vencimento": null,
              "representacao": null,
              "total": 2887.5
            },
            {
              "code": "SEECI",
              "label": "SEECI (Educação — valor único)",
              "vencimento": null,
              "representacao": null,
              "total": 1963.5
            },
            {
              "code": "CAFCI",
              "label": "CAFCI (Educação — valor único)",
              "vencimento": null,
              "representacao": null,
              "total": 2887.5
            },
            {
              "code": "CDECIT",
              "label": "CDECIT (Educação — valor único)",
              "vencimento": null,
              "representacao": null,
              "total": 3696.0
            },
            {
              "code": "CPECIT",
              "label": "CPECIT (Educação — valor único)",
              "vencimento": null,
              "representacao": null,
              "total": 2887.5
            },
            {
              "code": "SEECIT",
              "label": "SEECIT (Educação — valor único)",
              "vencimento": null,
              "representacao": null,
              "total": 1963.5
            },
            {
              "code": "CACIT",
              "label": "CACIT (Educação — valor único)",
              "vencimento": null,
              "representacao": null,
              "total": 2887.5
            },
            {
              "code": "CDEIS",
              "label": "CDEIS (Educação — valor único)",
              "vencimento": null,
              "representacao": null,
              "total": 3696.0
            },
            {
              "code": "CPEIS",
              "label": "CPEIS (Educação — valor único)",
              "vencimento": null,
              "representacao": null,
              "total": 2887.5
            },
            {
              "code": "SEEIS",
              "label": "SEEIS (Educação — valor único)",
              "vencimento": null,
              "representacao": null,
              "total": 1963.5
            },
            {
              "code": "CAEIS",
              "label": "CAEIS (Educação — valor único)",
              "vencimento": null,
              "representacao": null,
              "total": 2887.5
            },
            {
              "code": "CSE-1",
              "label": "CSE-1",
              "vencimento": 660.95,
              "representacao": 660.95,
              "total": 1321.9
            },
            {
              "code": "CSE-2",
              "label": "CSE-2",
              "vencimento": 528.76,
              "representacao": 528.76,
              "total": 1057.52
            },
            {
              "code": "CSE-3",
              "label": "CSE-3",
              "vencimento": 462.66,
              "representacao": 462.66,
              "total": 925.32
            },
            {
              "code": "CSE-4",
              "label": "CSE-4",
              "vencimento": 396.56,
              "representacao": 396.56,
              "total": 793.12
            },
            {
              "code": "CSE-5",
              "label": "CSE-5",
              "vencimento": 251.16,
              "representacao": 251.16,
              "total": 502.32
            }
          ],
          "caveat": "A LC nº 58/2003 é norma estatutária transversal (não constitui plano de carreira de cargo efetivo). Os valores abaixo referem-se aos Cargos Comissionados do Anexo I da Lei nº 14.381/2026; o menor vencimento estadual fixado em 2026 é R$ 1.621,00."
        },
        {
          "id": "gerais-fg",
          "label": "Funções Gratificadas — Apoio Administrativo (Anexo III)",
          "cargos": "Funções Gratificadas de Apoio Administrativo (FGT-1 a FGT-4)",
          "jornada": "Integral dedicação ao serviço (art. 19, § 1º, LC nº 58/2003)",
          "natureKey": "vencimento_base",
          "natureLabel": "Valor da função gratificada",
          "layout": "rows",
          "rowLabel": "Símbolo da Função Gratificada",
          "parcelColumns": [
            {
              "key": "total",
              "label": "Valor mensal",
              "isTotal": true
            }
          ],
          "rows": [
            {
              "code": "FGT-1",
              "label": "Função Gratificada FGT-1",
              "total": 462.66
            },
            {
              "code": "FGT-2",
              "label": "Função Gratificada FGT-2",
              "total": 396.56
            },
            {
              "code": "FGT-3",
              "label": "Função Gratificada FGT-3",
              "total": 330.47
            },
            {
              "code": "FGT-4",
              "label": "Função Gratificada FGT-4",
              "total": 264.37
            }
          ],
          "caveat": "Valores do Anexo III da Lei nº 14.381/2026 (Tabela SEAD/PB 2026, pág. 22). A Gratificação de Exercício em Órgãos Fazendários (CAD-3 a CAT-3) consta nas págs. 22–23 do PDF oficial."
        }
      ]
    },
    "dpe": {
      "referenceDate": "13/02/2026",
      "vigenciaEfeitos": "01/01/2026",
      "sourceTitle": "Anexo I da Lei nº 14.259/2026 (SAPL 18530 / DOE 13/02/2026, pág. 2)",
      "sourceUrl": "https://sapl.al.pb.leg.br/media/sapl/public/normajuridica/2026/18530/14259.pdf",
      "tables": [
        {
          "id": "dpe-analista",
          "label": "Analista da Defensoria Pública (DP-AN — Nível Superior)",
          "cargos": "Analista da Defensoria Pública (DP-AN — art. 3º, I, LC nº 205/2024)",
          "jornada": "Não informada no Anexo I da Lei nº 14.259/2026 (conferir na LC nº 205/2024)",
          "natureKey": "vencimento_base",
          "natureLabel": "Vencimento básico",
          "layout": "rows",
          "rowLabel": "Classe e Padrão (1 a 10)",
          "parcelColumns": [
            {
              "key": "vencimento",
              "label": "Vencimento básico",
              "isTotal": true
            }
          ],
          "rows": [
            {
              "code": "A-1",
              "label": "Classe A · Padrão 1",
              "vencimento": 5197.5
            },
            {
              "code": "A-2",
              "label": "Classe A · Padrão 2",
              "vencimento": 5399.63
            },
            {
              "code": "A-3",
              "label": "Classe A · Padrão 3",
              "vencimento": 5601.75
            },
            {
              "code": "B-4",
              "label": "Classe B · Padrão 4",
              "vencimento": 6006.0
            },
            {
              "code": "B-5",
              "label": "Classe B · Padrão 5",
              "vencimento": 6208.13
            },
            {
              "code": "B-6",
              "label": "Classe B · Padrão 6",
              "vencimento": 6410.25
            },
            {
              "code": "B-7",
              "label": "Classe B · Padrão 7",
              "vencimento": 6612.38
            },
            {
              "code": "B-8",
              "label": "Classe B · Padrão 8",
              "vencimento": 6814.5
            },
            {
              "code": "C-9",
              "label": "Classe C · Padrão 9",
              "vencimento": 7103.25
            },
            {
              "code": "C-10",
              "label": "Classe C · Padrão 10",
              "vencimento": 7420.88
            }
          ],
          "caveat": "Valores do Anexo I da Lei nº 14.259/2026 (+10% com efeitos a partir de 01/01/2026). Prevalecem sobre tabelas defasadas de 2024 eventualmente exibidas na aba estática do site da DPE-PB."
        },
        {
          "id": "dpe-tecnico",
          "label": "Técnico da Defensoria Pública (DP-TC — Nível Médio)",
          "cargos": "Técnico da Defensoria Pública (DP-TC — art. 3º, II, LC nº 205/2024)",
          "jornada": "Não informada no Anexo I da Lei nº 14.259/2026 (conferir na LC nº 205/2024)",
          "natureKey": "vencimento_base",
          "natureLabel": "Vencimento básico",
          "layout": "rows",
          "rowLabel": "Classe e Padrão (1 a 10)",
          "parcelColumns": [
            {
              "key": "vencimento",
              "label": "Vencimento básico",
              "isTotal": true
            }
          ],
          "rows": [
            {
              "code": "A-1",
              "label": "Classe A · Padrão 1",
              "vencimento": 4042.5
            },
            {
              "code": "A-2",
              "label": "Classe A · Padrão 2",
              "vencimento": 4215.75
            },
            {
              "code": "A-3",
              "label": "Classe A · Padrão 3",
              "vencimento": 4389.0
            },
            {
              "code": "B-4",
              "label": "Classe B · Padrão 4",
              "vencimento": 4735.5
            },
            {
              "code": "B-5",
              "label": "Classe B · Padrão 5",
              "vencimento": 4908.75
            },
            {
              "code": "B-6",
              "label": "Classe B · Padrão 6",
              "vencimento": 5082.0
            },
            {
              "code": "B-7",
              "label": "Classe B · Padrão 7",
              "vencimento": 5255.25
            },
            {
              "code": "B-8",
              "label": "Classe B · Padrão 8",
              "vencimento": 5428.5
            },
            {
              "code": "C-9",
              "label": "Classe C · Padrão 9",
              "vencimento": 5775.0
            },
            {
              "code": "C-10",
              "label": "Classe C · Padrão 10",
              "vencimento": 5948.25
            }
          ],
          "caveat": "Valores do Anexo I da Lei nº 14.259/2026 (+10% com efeitos a partir de 01/01/2026). Cargos redistribuídos (Anexo IV) e Quadro Extraordinário (Anexo III) possuem tabelas próprias no PDF da lei."
        }
      ]
    }
  }
};

  global.PCCR_DATA = PCCR_DATA;
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = PCCR_DATA;
  }
})(typeof window !== 'undefined' ? window : globalThis);
