import type {
  Deal,
  DealInvestorMatch,
  EmailItem,
  Investor,
  TaskItem,
} from '../types/crm';

function daysAgoIso(days: number, hoursOffset = 0): string {
  const d = new Date(Date.now() - days * 86400_000 - hoursOffset * 3600_000);
  return d.toISOString();
}

function dateOffset(daysFromToday: number): string {
  const d = new Date(Date.now() + daysFromToday * 86400_000);
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

export const SEED_INVESTORS: Investor[] = [
  {
    id: 'inv-kinea-credito',
    name: 'Kinea Crédito Imobiliário (KNCR / KNIP)',
    investorType: 'fii',
    contactName: 'Rafael Nogueira',
    contactRole: 'Head de Originação CRI',
    contactEmail: 'rafael.nogueira@kinea-exemplo.com.br',
    contactPhone: '(11) 99120-4410',
    minTicket: 25_000_000,
    maxTicket: 250_000_000,
    operationTypes: ['cri_obras', 'cri_recebiveis', 'sale_leaseback'],
    assetClasses: ['residencial', 'galpao_logistico', 'escritorio_corporativo', 'varejo_renda'],
    targetRegions: ['SP Capital', 'Interior SP', 'RJ', 'MG', 'Sul'],
    maxLtvPct: 65,
    minRateDesc: 'IPCA + 8,0% a.a. ou CDI + 2,8% a.a.',
    guaranteeRequirements: 'Alienação Fiduciária do imóvel + Cessão Fiduciária de recebíveis + Fundo de Reserva',
    thesisNotes: 'Foco em crédito High Grade / Mid Grade com incorporadoras listadas ou de sólido track record e ativos performados com contratos atípicos.',
    status: 'ativo',
    lastInteractionAt: daysAgoIso(3),
    createdAt: daysAgoIso(60),
    updatedAt: daysAgoIso(3),
  },
  {
    id: 'inv-habitasec',
    name: 'Habitasec / Virgo Securitizadora',
    investorType: 'securitizadora',
    contactName: 'Camila Vasconcelos',
    contactRole: 'Diretora de Estruturação',
    contactEmail: 'camila.v@securitizadora-exemplo.com.br',
    contactPhone: '(11) 98841-2209',
    minTicket: 8_000_000,
    maxTicket: 120_000_000,
    operationTypes: ['cri_obras', 'cri_recebiveis'],
    assetClasses: ['residencial', 'loteamento', 'galpao_logistico', 'varejo_renda', 'misto'],
    targetRegions: ['Brasil'],
    maxLtvPct: 70,
    minRateDesc: 'IPCA + 9,5% a 12,0% a.a. (conforme risco)',
    guaranteeRequirements: 'AF de terreno/unidades ou carteira pulverizada com razão mínima de garantia 130%',
    thesisNotes: 'Excelente apetite para loteamentos no interior de SP, MG e Sul, além de antecipação de aluguéis para proprietários de imóveis prontos.',
    status: 'ativo',
    lastInteractionAt: daysAgoIso(5),
    createdAt: daysAgoIso(45),
    updatedAt: daysAgoIso(5),
  },
  {
    id: 'inv-patria-log',
    name: 'Pátria Real Estate — Logística & Renda',
    investorType: 'fii',
    contactName: 'Henrique Almeida',
    contactRole: 'Associate Director — M&A',
    contactEmail: 'h.almeida@patria-exemplo.com.br',
    contactPhone: '(11) 99450-1182',
    minTicket: 35_000_000,
    maxTicket: 300_000_000,
    operationTypes: ['sale_leaseback', 'built_to_suit', 'compra_venda'],
    assetClasses: ['galpao_logistico', 'industrial', 'varejo_renda'],
    targetRegions: ['SP Capital', 'Interior SP', 'MG', 'RJ', 'Sul'],
    maxLtvPct: 100,
    minRateDesc: 'Cap Rate alvo 9,2% – 10,5% a.a. (contrato atípico 10+ anos)',
    guaranteeRequirements: 'Contrato atípico de 10 a 15 anos, locatário com balanço auditado e imóvel líquido em eixo logístico',
    thesisNotes: 'Prioriza raio 30–60km de SP (Cajamar, Jundiaí, Guarulhos, Campinas) e Extrema-MG. Aberto a SLB industrial se o ativo for reconvertível.',
    status: 'ativo',
    lastInteractionAt: daysAgoIso(2),
    createdAt: daysAgoIso(50),
    updatedAt: daysAgoIso(2),
  },
  {
    id: 'inv-capitania-highyield',
    name: 'Capitânia / Riza Crédito Estruturado',
    investorType: 'fundo_credito',
    contactName: 'Bruno Lacerda',
    contactRole: 'Gestor de Crédito Imobiliário',
    contactEmail: 'bruno.lacerda@gestora-exemplo.com.br',
    contactPhone: '(11) 99702-8831',
    minTicket: 10_000_000,
    maxTicket: 80_000_000,
    operationTypes: ['cri_obras', 'cri_recebiveis', 'sale_leaseback', 'equity_permuta'],
    assetClasses: ['residencial', 'loteamento', 'industrial', 'hospital_educacao', 'varejo_renda'],
    targetRegions: ['SP Capital', 'Interior SP', 'MG', 'Sul', 'Centro-Oeste'],
    maxLtvPct: 60,
    minRateDesc: 'IPCA + 10,5% a 12,5% a.a. ou CDI + 4,5%',
    guaranteeRequirements: 'LTV conservador (<60%), AF de imóvel performado ou estoque pronto como reforço de garantia',
    thesisNotes: 'Decisão rápida de comitê (2 semanas). Aceita operações mais complexas de proprietários buscando liquidez rápida se o lastro real for forte.',
    status: 'ativo',
    lastInteractionAt: daysAgoIso(7),
    createdAt: daysAgoIso(40),
    updatedAt: daysAgoIso(7),
  },
  {
    id: 'inv-fo-paulista',
    name: 'Bandeirantes Family Office',
    investorType: 'family_office',
    contactName: 'Eduardo Monteiro',
    contactRole: 'CIO — Real Estate',
    contactEmail: 'eduardo@bandeirantesfo-exemplo.com.br',
    contactPhone: '(11) 98211-5590',
    minTicket: 5_000_000,
    maxTicket: 35_000_000,
    operationTypes: ['equity_permuta', 'compra_venda', 'sale_leaseback', 'cri_recebiveis'],
    assetClasses: ['residencial', 'terreno_gleba', 'escritorio_corporativo', 'varejo_renda'],
    targetRegions: ['SP Capital', 'Interior SP'],
    maxLtvPct: 55,
    minRateDesc: 'TIR alvo 22% a.a. (Equity) / Cap 9,5% (Renda)',
    guaranteeRequirements: 'Participação em SPE com governança compartilhada ou aquisição direta de ativo com matrícula limpa',
    thesisNotes: 'Busca terrenos em bairros nobres de SP para incorporação boutique (VGV R$ 60M–150M) e imóveis alugados para renda vitalícia.',
    status: 'ativo',
    lastInteractionAt: daysAgoIso(10),
    createdAt: daysAgoIso(30),
    updatedAt: daysAgoIso(10),
  },
  {
    id: 'inv-vbi-equity',
    name: 'VBI / SPX Real Estate Equity',
    investorType: 'private_equity',
    contactName: 'Mariana Furtado',
    contactRole: 'VP de Investimentos',
    contactEmail: 'mariana.f@spx-exemplo.com.br',
    contactPhone: '(11) 99310-7744',
    minTicket: 20_000_000,
    maxTicket: 150_000_000,
    operationTypes: ['equity_permuta', 'built_to_suit', 'compra_venda'],
    assetClasses: ['residencial', 'galpao_logistico', 'terreno_gleba', 'escritorio_corporativo'],
    targetRegions: ['SP Capital', 'Interior SP', 'RJ'],
    maxLtvPct: 70,
    minRateDesc: 'TIR real 18%+ a.a. em desenvolvimento',
    guaranteeRequirements: 'Co-investimento mínimo de 20% do incorporador na SPE + histórico de entregas',
    thesisNotes: 'Entra como sócio investidor em projetos residenciais médio/alto padrão em SP e galpões BTS.',
    status: 'em_captacao',
    lastInteractionAt: daysAgoIso(14),
    createdAt: daysAgoIso(25),
    updatedAt: daysAgoIso(14),
  },
];

export const SEED_DEALS: Deal[] = [
  {
    id: 'deal-slb-jundiai',
    title: 'Sale & Leaseback — Planta Industrial Jundiaí (Grupo Metalúrgico)',
    contactName: 'Carlos Eduardo Mendonça',
    contactEmail: 'carlos.mendonca@grupovaleind.com.br',
    contactPhone: '(11) 98455-3120',
    company: 'Grupo Vale Industrial S.A.',
    originType: 'proprietario',
    operationType: 'sale_leaseback',
    assetClass: 'industrial',
    stage: 'matching_roadshow',
    ticketValue: 48_000_000,
    vgvOrAssetValue: 62_000_000,
    ltvPct: 77,
    city: 'Jundiaí',
    state: 'SP',
    region: 'Interior SP',
    guaranteeType: 'Contrato Atípico 15 anos + Opção de Recompra ano 10',
    targetRate: 'Cap Rate 9,5% a.a. (IPCA)',
    priority: 'alta',
    nextAction: 'Enviar Blind Teaser para Pátria e Kinea até hoje 16h',
    nextActionDate: dateOffset(0),
    lastContactAt: daysAgoIso(1),
    awaitingReply: false,
    summary:
      'Proprietário industrial com 24.000 m² de ABL às margens da Anhanguera busca R$ 48M via Sale & Leaseback para reduzir dívida bancária cara (CDI + 5,5%). Balanço auditado com EBITDA de R$ 34M/ano.',
    teaserMarkdown: '',
    notes: 'Ativo possui pé-direito de 12m e docas — altamente reconvertível para galpão logístico. Sócio controlador aceita contrato atípico de 15 anos.',
    createdAt: daysAgoIso(12),
    updatedAt: daysAgoIso(1),
  },
  {
    id: 'deal-cri-campinas',
    title: 'CRI Obras — Loteamento Reserva das Palmeiras (Campinas)',
    contactName: 'Rodrigo Tavares',
    contactEmail: 'rtavares@tavaresurbanismo.com.br',
    contactPhone: '(19) 99210-8840',
    company: 'Tavares Urbanismo & Incorporações',
    originType: 'incorporador',
    operationType: 'cri_obras',
    assetClass: 'loteamento',
    stage: 'documentacao_teaser',
    ticketValue: 22_000_000,
    vgvOrAssetValue: 78_000_000,
    ltvPct: 52,
    city: 'Campinas',
    state: 'SP',
    region: 'Interior SP',
    guaranteeType: 'AF das glebas/lotes + Cessão Fiduciária de 62% já vendidos',
    targetRate: 'IPCA + 10,5% a.a.',
    priority: 'alta',
    nextAction: 'Cobrar planilha de carteira de recebíveis e RI atualizado',
    nextActionDate: dateOffset(0),
    lastContactAt: daysAgoIso(3),
    awaitingReply: true,
    summary:
      'Loteadora com 420 lotes em Campinas (62% vendidos, obras de infraestrutura em 40%) busca R$ 22M via CRI para finalizar pavimentação e drenagem em 14 meses.',
    teaserMarkdown: '',
    notes: 'Inadimplência da carteira abaixo de 2,8%. Incorporadora já entregou 6 loteamentos na RMC.',
    createdAt: daysAgoIso(9),
    updatedAt: daysAgoIso(3),
  },
  {
    id: 'deal-cri-galpao-guarulhos',
    title: 'CRI Antecipação de Aluguéis — Galpão Alugado para 3PL',
    contactName: 'Marcelo Silveira',
    contactEmail: 'marcelo@silveirapatrimonial.com.br',
    contactPhone: '(11) 99612-0041',
    company: 'Silveira Participações Patrimoniais',
    originType: 'proprietario',
    operationType: 'cri_recebiveis',
    assetClass: 'galpao_logistico',
    stage: 'term_sheet_dd',
    ticketValue: 18_500_000,
    vgvOrAssetValue: 38_000_000,
    ltvPct: 49,
    city: 'Guarulhos',
    state: 'SP',
    region: 'SP Capital',
    guaranteeType: 'Cessão Fiduciária de aluguéis (contrato 8 anos) + AF do galpão',
    targetRate: 'IPCA + 8,8% a.a.',
    priority: 'media',
    nextAction: 'Reunião de revisão da minuta de Term Sheet com Habitasec',
    nextActionDate: dateOffset(1),
    lastContactAt: daysAgoIso(1),
    awaitingReply: false,
    summary:
      'Proprietário familiar de galpão 11.500 m² em Guarulhos (locado para operador logístico multinacional por 8 anos) deseja antecipar R$ 18,5M para adquirir outro terreno.',
    teaserMarkdown: '',
    notes: 'LTV muito confortável (49%). Jurídico do proprietário já aprovou estrutura de cessão.',
    createdAt: daysAgoIso(21),
    updatedAt: daysAgoIso(1),
  },
  {
    id: 'deal-equity-pinheiros',
    title: 'Sócio Investidor / Equity — Residencial Alto Padrão Pinheiros',
    contactName: 'Fernanda Queiroz',
    contactEmail: 'fernanda@queirozincorporadora.com.br',
    contactPhone: '(11) 98109-7723',
    company: 'Queiroz Incorporadora Boutique',
    originType: 'incorporador',
    operationType: 'equity_permuta',
    assetClass: 'residencial',
    stage: 'triagem',
    ticketValue: 15_000_000,
    vgvOrAssetValue: 110_000_000,
    ltvPct: 45,
    city: 'São Paulo',
    state: 'SP',
    region: 'SP Capital',
    guaranteeType: 'SPE dedicada com 35% de participação + co-investimento da incorporadora',
    targetRate: 'TIR projetada 24% a.a.',
    priority: 'media',
    nextAction: 'Validar estudo de viabilidade e quadro de áreas do terreno',
    nextActionDate: dateOffset(2),
    lastContactAt: daysAgoIso(2),
    awaitingReply: false,
    summary:
      'Terreno de 1.400 m² em Pinheiros (a 350m do metrô) já permutado parcialmente; incorporadora busca R$ 15M de equity para despesas de lançamento e aprovação.',
    teaserMarkdown: '',
    notes: 'Projeto aprovado na prefeitura previsto para Q3. Excelente aderência para Family Offices de SP.',
    createdAt: daysAgoIso(5),
    updatedAt: daysAgoIso(2),
  },
  {
    id: 'deal-site-faria-lima',
    title: 'Lead Site (Simulador) — Busca Laje Corporativa 850 m² Faria Lima',
    contactName: 'Thiago Bastos',
    contactEmail: 'thiago.bastos@nexafintech.com.br',
    contactPhone: '(11) 97321-4408',
    company: 'Nexa Fintech Pagamentos',
    originType: 'lead_site',
    operationType: 'locacao_corporativa',
    assetClass: 'escritorio_corporativo',
    stage: 'novo_lead',
    ticketValue: 3_600_000,
    city: 'São Paulo',
    state: 'SP',
    region: 'SP Capital',
    guaranteeType: 'Seguro Fiança Corporativo',
    targetRate: 'Budget R$ 210–250/m² (Triple A)',
    priority: 'alta',
    nextAction: 'Ligar para Thiago e enviar shortlist de 4 edifícios Triple A na Faria Lima/Itaim',
    nextActionDate: dateOffset(-1),
    lastContactAt: daysAgoIso(2),
    awaitingReply: true,
    summary:
      'Lead captado pelo Simulador de Escritórios no site octis.com.br. Empresa em expansão (85 colaboradores) quer migrar para laje mobiliada de 800–950 m² em até 90 dias.',
    teaserMarkdown: '',
    notes: 'Orçamento anual estimado ~R$ 3,6M (aluguel + condo + IPTU).',
    createdAt: daysAgoIso(2),
    updatedAt: daysAgoIso(2),
  },
];

export const SEED_MATCHES: DealInvestorMatch[] = [
  {
    id: 'match-1',
    dealId: 'deal-slb-jundiai',
    investorId: 'inv-patria-log',
    status: 'em_analise',
    feedback: 'Henrique pediu planta baixa, pé-direito detalhado e últimos 3 balanços da locatária.',
    sentAt: daysAgoIso(2),
    updatedAt: daysAgoIso(1),
  },
  {
    id: 'match-2',
    dealId: 'deal-cri-galpao-guarulhos',
    investorId: 'inv-habitasec',
    status: 'term_sheet',
    feedback: 'Term Sheet indicativo emitido a IPCA + 8,85% a.a., prazo 8 anos.',
    sentAt: daysAgoIso(10),
    updatedAt: daysAgoIso(1),
  },
];

export const SEED_EMAILS: EmailItem[] = [
  {
    id: 'email-demo-1',
    microsoftMessageId: 'demo-msg-101',
    subject: 'Solicitação de crédito / CRI de R$ 32 milhões — Residencial Vila Mariana',
    fromName: 'André Albuquerque',
    fromEmail: 'andre@albuquerqueconstrutora.com.br',
    receivedAt: daysAgoIso(0, 2),
    bodyPreview:
      'Olá equipe Octis, somos uma construtora de São Paulo com obra iniciada na Vila Mariana (VGV R$ 95M)...',
    bodyText: `Olá equipe Octis,

Encontrei vocês pelo site e gostaria de avaliar uma operação de financiamento de obra via CRI no valor de R$ 32 milhões.

Temos um empreendimento residencial de médio-alto padrão na Vila Mariana (São Paulo/SP), com VGV total de R$ 95 milhões. A obra já está 28% executada com recursos próprios e estamos com 54% das unidades comercializadas.

Nosso objetivo é estruturar o funding sem as travas de banco comercial e liberar a primeira tranche em 60 dias. Podemos oferecer alienação fiduciária do terreno/unidades e cessão dos recebíveis já vendidos.

Podemos conversar esta semana? Meu WhatsApp é (11) 99412-8870.

Abraço,
André Albuquerque
Diretor Financeiro — Albuquerque Construtora`,
    hasAttachments: true,
    isRead: false,
    aiClassification: 'incorporador',
    aiUrgency: 'alta',
    aiSummary:
      'Albuquerque Construtora busca CRI Obras de R$ 32M para residencial na Vila Mariana (SP) com VGV R$ 95M, 28% obra executada e 54% vendido.',
    aiExtractedData: {
      ticketValue: 32_000_000,
      vgvOrAssetValue: 95_000_000,
      operationType: 'cri_obras',
      assetClass: 'residencial',
      city: 'São Paulo',
      state: 'SP',
      region: 'SP Capital',
      company: 'Albuquerque Construtora',
      phone: '(11) 99412-8870',
      guaranteeType: 'AF do terreno/unidades + Cessão Fiduciária de recebíveis (54% vendido)',
      missingInfo: [
        'Cronograma físico-financeiro de obra restante',
        'Tabela de fluxo de recebíveis / carteira de clientes (inadimplência)',
        'Balanço / histórico de obras entregues pela construtora',
      ],
    },
    aiSuggestedAction:
      'Converter em operação no pipeline (CRI Obras R$ 32M) — dá match forte com Kinea, Habitasec e Capitânia!',
    aiDraftReply: `Olá André,

Muito obrigado pelo contato com a Octis Real Estate.

O perfil do empreendimento na Vila Mariana (VGV de R$ 95M, 54% vendido e obra já em 28%) tem excelente aderência às securitizadoras e fundos de crédito imobiliário com os quais operamos diretamente — conseguimos estruturar o CRI de R$ 32M dentro da sua janela de 60 dias.

Para prepararmos o diagnóstico inicial e já mapeamos as melhores indicações de taxa, você conseguiria nos enviar:
• Cronograma físico-financeiro restante da obra;
• Posição atual da carteira de recebíveis (espelho de vendas e inadimplência);
• Breve institucional com o histórico de entregas da Albuquerque Construtora.

Você tem disponibilidade amanhã às 10h ou 15h para uma call rápida de 20 minutos?

Atenciosamente,
Equipe Octis Real Estate`,
    triageStatus: 'pendente',
  },
  {
    id: 'email-demo-2',
    microsoftMessageId: 'demo-msg-102',
    subject: 'Proprietário buscando liquidez sobre 3 lojas alugadas para drogaria (R$ 14M)',
    fromName: 'Paulo Henrique Duarte',
    fromEmail: 'phduarte@duarteholding.com.br',
    receivedAt: daysAgoIso(0, 5),
    bodyPreview:
      'Bom dia, sou proprietário de 3 imóveis comerciais alugados para grande rede de farmácias com contratos de 10 anos...',
    bodyText: `Bom dia,

Sou proprietário de 3 imóveis de esquina em Campinas e Sorocaba, todos alugados com contratos atípicos de 10 anos para uma grande rede de farmácias listada em bolsa. A renda mensal total é de R$ 148 mil.

Não quero vender os imóveis definitivamente, mas preciso levantar cerca de R$ 14 milhões de caixa para investir em outro negócio da família. Vi no site da Octis que vocês fazem antecipação de recebíveis de aluguel via CRI.

Como funcionam as taxas e prazos?

Obrigado,
Paulo Henrique Duarte
(11) 98772-1904`,
    hasAttachments: false,
    isRead: false,
    aiClassification: 'proprietario_credito',
    aiUrgency: 'alta',
    aiSummary:
      'Proprietário de 3 lojas com contratos atípicos de 10 anos para rede de farmácias listada (aluguel R$ 148k/mês) busca CRI de Antecipação de Recebíveis de R$ 14M.',
    aiExtractedData: {
      ticketValue: 14_000_000,
      vgvOrAssetValue: 22_000_000,
      operationType: 'cri_recebiveis',
      assetClass: 'varejo_renda',
      city: 'Campinas / Sorocaba',
      state: 'SP',
      region: 'Interior SP',
      company: 'Duarte Holding Patrimonial',
      phone: '(11) 98772-1904',
      guaranteeType: 'Cessão Fiduciária de contratos atípicos 10 anos (rede listada) + AF dos 3 imóveis',
      missingInfo: [
        'Cópia dos 3 contratos de locação (data de vencimento e índice de reajuste)',
        'Matrículas atualizadas dos imóveis para verificar ausência de ônus',
      ],
    },
    aiSuggestedAction:
      'Operação redonda para CRI de Recebíveis (risco corporativo listado) — criar deal e acionar Habitasec / Capitânia.',
    aiDraftReply: `Olá Paulo Henrique,

Obrigado pelo contato com a Octis Real Estate.

A sua operação tem um perfil muito atrativo para o mercado de capitais: contratos atípicos de 10 anos com uma rede farmacêutica listada permitem estruturar uma antecipação de recebíveis via CRI preservando a propriedade dos seus imóveis, normalmente com taxas bem mais competitivas que o crédito bancário tradicional e prazos alinhados ao contrato de locação.

Com uma renda mensal de R$ 148 mil, a estruturação na faixa de R$ 12M a R$ 14M é plenamente viável dependendo do prazo remanescente dos contratos.

Para fazermos uma simulação exata de taxa e liberação líquida, poderia nos informar o prazo restante de cada contrato e se os imóveis estão livres de ônus? Se preferir, podemos conversar por telefone hoje à tarde.

Atenciosamente,
Equipe Octis Real Estate`,
    triageStatus: 'pendente',
  },
  {
    id: 'email-demo-3',
    microsoftMessageId: 'demo-msg-103',
    subject: '[Lead Site Octis] Construtora Horizonte (contact_form)',
    fromName: 'Octis Real Estate • Site',
    fromEmail: 'contato@octis.com.br',
    receivedAt: daysAgoIso(1, 3),
    bodyPreview:
      'Nome: Juliana Mendes | Empresa: Construtora Horizonte | Interesse: Sale & Leaseback ou BTS | Mensagem: Temos um galpão...',
    bodyText: `Lead recebido pelo formulário de contato oficial (octis.com.br/contato)

Nome: Juliana Mendes
E-mail: juliana.mendes@horizonte-log.com.br
Telefone: (31) 99831-5520
Empresa: Horizonte Logística & Armazenagem
Serviço de interesse: Built to Suit / Galpão Logístico
Cidade: Extrema - MG
Mensagem: Estamos buscando um investidor para desenvolver um galpão refrigerado Built to Suit de 18.000 m² em Extrema (MG), investimento estimado de R$ 65 milhões, com contrato atípico de 15 anos. Já temos o terreno em negociação.`,
    hasAttachments: false,
    isRead: false,
    aiClassification: 'lead_site',
    aiUrgency: 'alta',
    aiSummary:
      'Lead do site (Horizonte Logística) buscando investidor para Built to Suit refrigerado de 18.000 m² em Extrema/MG (R$ 65M, contrato 15 anos).',
    aiExtractedData: {
      ticketValue: 65_000_000,
      operationType: 'built_to_suit',
      assetClass: 'galpao_logistico',
      city: 'Extrema',
      state: 'MG',
      region: 'MG',
      company: 'Horizonte Logística & Armazenagem',
      phone: '(31) 99831-5520',
      guaranteeType: 'Contrato atípico BTS 15 anos',
      missingInfo: [
        'Balanços auditados dos últimos 3 anos da Horizonte Logística',
        'Especificações técnicas da câmara fria e status do terreno em Extrema',
      ],
    },
    aiSuggestedAction:
      'Criar operação BTS R$ 65M — match direto com Pátria Real Estate!',
    aiDraftReply: `Olá Juliana,

Recebemos sua solicitação pelo site da Octis Real Estate sobre o projeto Built to Suit de 18.000 m² em Extrema (MG).

Atuamos fortemente no corredor Fernão Dias / Extrema e trabalhamos diretamente com fundos logísticos institucionais que têm apetite exatamente para projetos BTS na faixa de R$ 65M com contratos atípicos de 15 anos.

Para já iniciarmos a modelagem do cap rate e validarmos a aderência com os fundos parceiros, podemos agendar uma reunião rápida para alinhar as especificações da operação refrigerada, o status do terreno e o perfil financeiro da Horizonte?

Atenciosamente,
Equipe Octis Real Estate`,
    triageStatus: 'pendente',
  },
  {
    id: 'email-demo-4',
    microsoftMessageId: 'demo-msg-104',
    subject: 'Atualização de Mandato Q4 — Apetite para CRI Pulverizado e SLB',
    fromName: 'Bruno Lacerda (Capitânia)',
    fromEmail: 'bruno.lacerda@gestora-exemplo.com.br',
    receivedAt: daysAgoIso(1, 8),
    bodyPreview:
      'Fala pessoal da Octis! Estamos com R$ 180M em caixa para alocar até o fim do trimestre em CRIs de R$ 10M a R$ 80M...',
    bodyText: `Fala pessoal da Octis, tudo bem?

Passando para atualizar nosso radar para este trimestre: estamos com R$ 180 milhões disponíveis para alocação imediata em:
- CRIs de obras ou recebíveis (ticket de R$ 10M a R$ 80M), foco SP, MG e Sul;
- Sale & Leaseback industrial/varejo com LTV até 60% e taxa alvo a partir de IPCA + 10,5%.

Se tiverem boas operações originadas direto com proprietários ou incorporadores, pode mandar o blind teaser por aqui que rodamos comitê em 10 dias úteis.

Abs,
Bruno Lacerda`,
    hasAttachments: false,
    isRead: true,
    aiClassification: 'investidor',
    aiUrgency: 'media',
    aiSummary:
      'Bruno Lacerda (Capitânia) informa R$ 180M em caixa para alocar em CRIs (R$ 10M–80M) e SLB (IPCA + 10,5%, LTV ≤60%).',
    aiExtractedData: {
      ticketValue: 80_000_000,
      operationType: 'cri_obras',
      assetClass: 'misto',
      region: 'SP Capital',
      company: 'Capitânia / Riza Crédito Estruturado',
      missingInfo: [],
    },
    aiSuggestedAction:
      'Responder enviando Blind Teaser do CRI Campinas (R$ 22M) e do CRI Vila Mariana assim que qualificado.',
    aiDraftReply: `Olá Bruno,

Excelente saber que vocês estão com caixa forte para alocação neste trimestre!

Já atualizei os parâmetros no nosso CRM aqui na Octis. Inclusive temos duas operações muito aderentes ao mandato de vocês (um CRI de loteamento em Campinas de R$ 22M com LTV de 52% e um CRI de antecipação de aluguéis em SP com contrato atípico).

Vou finalizar o blind teaser e te envio até o final do dia para avaliarem!

Grande abraço,
Equipe Octis Real Estate`,
    triageStatus: 'pendente',
  },
];

export const SEED_TASKS: TaskItem[] = [
  {
    id: 'task-1',
    title: 'Enviar Blind Teaser do SLB Jundiaí (R$ 48M) para Pátria e Kinea',
    description: 'Usar gerador de Blind Teaser e salvar rascunho no Outlook para Henrique e Rafael.',
    dueDate: dateOffset(0),
    priority: 'alta',
    status: 'pendente',
    taskType: 'enviar_teaser',
    dealId: 'deal-slb-jundiai',
    createdAt: daysAgoIso(1),
  },
  {
    id: 'task-2',
    title: 'Retornar lead do Simulador (Nexa Fintech — 850 m² Faria Lima)',
    description: 'Lead sem resposta há 48h. Ligar para Thiago Bastos e apresentar 4 opções Triple A.',
    dueDate: dateOffset(-1),
    priority: 'alta',
    status: 'pendente',
    taskType: 'follow_up',
    dealId: 'deal-site-faria-lima',
    createdAt: daysAgoIso(2),
  },
  {
    id: 'task-3',
    title: 'Cobrar carteira de recebíveis da Tavares Urbanismo (CRI Campinas)',
    description: 'Pendente desde terça-feira para fecharmos o Teaser e mandar para Habitasec e Capitânia.',
    dueDate: dateOffset(0),
    priority: 'alta',
    status: 'pendente',
    taskType: 'analise_doc',
    dealId: 'deal-cri-campinas',
    createdAt: daysAgoIso(2),
  },
  {
    id: 'task-4',
    title: 'Responder André Albuquerque (CRI R$ 32M Vila Mariana)',
    description: 'Rascunho IA pronto na Inbox — revisar e salvar no Outlook.',
    dueDate: dateOffset(0),
    priority: 'alta',
    status: 'pendente',
    taskType: 'responder_email',
    emailId: 'email-demo-1',
    createdAt: daysAgoIso(0, 2),
  },
  {
    id: 'task-5',
    title: 'Revisar minuta de Term Sheet do CRI Galpão Guarulhos',
    description: 'Confirmar covenants de fundo de reserva com Camila (Habitasec).',
    dueDate: dateOffset(1),
    priority: 'media',
    status: 'pendente',
    taskType: 'reuniao',
    dealId: 'deal-cri-galpao-guarulhos',
    investorId: 'inv-habitasec',
    createdAt: daysAgoIso(1),
  },
];
