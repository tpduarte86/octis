export interface CorridorFaq {
  questionPt: string;
  questionEn: string;
  answerPt: string;
  answerEn: string;
}

export interface CorridorMetric {
  labelPt: string;
  labelEn: string;
  valuePt: string;
  valueEn: string;
}

export interface CorridorHub {
  slug: string;
  category: 'office' | 'logistics';
  namePt: string;
  nameEn: string;
  badgePt: string;
  badgeEn: string;
  h1MainPt: string;
  h1HighlightPt: string;
  h1MainEn: string;
  h1HighlightEn: string;
  seoTitlePt: string;
  seoTitleEn: string;
  seoDescriptionPt: string;
  seoDescriptionEn: string;
  introPt: string;
  introEn: string;
  metrics: CorridorMetric[];
  highlightsTitlePt: string;
  highlightsTitleEn: string;
  highlightsPt: string[];
  highlightsEn: string[];
  negotiationNotePt: string;
  negotiationNoteEn: string;
  featuredSlugs: string[];
  matchNeighborhoods?: string[];
  matchCities?: string[];
  faqs: CorridorFaq[];
}

export const corridorsData: CorridorHub[] = [
  {
    slug: 'alugar-escritorio-faria-lima',
    category: 'office',
    namePt: 'Faria Lima & Pinheiros',
    nameEn: 'Faria Lima & Pinheiros',
    badgePt: 'Corredor Corporativo • Faria Lima / SP',
    badgeEn: 'Corporate Corridor • Faria Lima / SP',
    h1MainPt: 'Alugar Escritório na',
    h1HighlightPt: 'Avenida Faria Lima e Pinheiros',
    h1MainEn: 'Rent an Office on',
    h1HighlightEn: 'Faria Lima Avenue & Pinheiros',
    seoTitlePt: 'Alugar Escritório na Faria Lima: Lajes e Prédios AAA | Octis',
    seoTitleEn: 'Rent Office Space on Faria Lima, São Paulo | Octis Real Estate',
    seoDescriptionPt:
      'Alugue lajes corporativas na Faria Lima e Pinheiros (SP). Compare torres Triple A (B32, Eldorado), valores por m² e test-fit gratuito com a Octis.',
    seoDescriptionEn:
      'Lease Triple-A offices on Faria Lima & Pinheiros, São Paulo. Compare flagship towers, rent per sqm benchmarks, and free test-fits with Octis.',
    introPt:
      'A Avenida Brigadeiro Faria Lima e seu prolongamento em Pinheiros formam o principal centro financeiro e de tecnologia da América Latina. Com vacância historicamente baixa e alta disputa por lajes Triple A e edifícios boutique, a assessoria exclusiva de Tenant Representation da Octis mapeia disponibilidades off-market, compara o TCO real em 5 anos e negocia carência e benfeitorias via Carta de Intenção (LOI).',
    introEn:
      'Avenida Brigadeiro Faria Lima and adjacent Pinheiros form Latin America’s premier financial and tech hub. With structurally tight vacancy across Triple-A and boutique towers, Octis Tenant Representation sources off-market suites, models 5-year TCO, and negotiates rent-free and fit-out terms via LOI.',
    metrics: [
      {
        labelPt: 'Faixa de Aluguel (Ref.)',
        labelEn: 'Indicative Rent Range',
        valuePt: 'R$ 150 a R$ 320 / m²',
        valueEn: 'R$ 150 – R$ 320 / sqm',
      },
      {
        labelPt: 'Lajes Típicas',
        labelEn: 'Typical Floorplates',
        valuePt: '350 m² a 2.100 m²',
        valueEn: '350 – 2,100 sqm',
      },
      {
        labelPt: 'Mobilidade',
        labelEn: 'Transit Access',
        valuePt: 'Linha 4-Amarela · CPTM Pinheiros / Hebraica',
        valueEn: 'Line 4 Metro · Pinheiros & Hebraica Rail',
      },
      {
        labelPt: 'Perfil de Ocupantes',
        labelEn: 'Occupier Profile',
        valuePt: 'Bancos, Gestoras, Tech e Advocacia',
        valueEn: 'Banks, Asset Managers, Tech & Law',
      },
    ],
    highlightsTitlePt: 'Por que empresas escolhem o eixo Faria Lima e Pinheiros',
    highlightsTitleEn: 'Why corporate occupiers choose Faria Lima & Pinheiros',
    highlightsPt: [
      'Concentração máxima de bancos de investimento, gestoras de patrimônio, fundos de private equity, big techs e escritórios de advocacia.',
      'Integração multimodal com as estações Faria Lima e Pinheiros (Linha 4-Amarela), CPTM Linha 9-Esmeralda e ciclovia estrutural.',
      'Opções complementares em Pinheiros e Rebouças (Inspira Pinheiros, Niw Rebouças, Birmann 21, Eldorado Business Tower) com aluguel 25% a 40% menor mantendo acesso imediato à Faria Lima.',
      'Infraestrutura completa de alta gastronomia, hotéis executivos, Shopping Iguatemi, Shopping Eldorado e serviços corporativos a pé.',
    ],
    highlightsEn: [
      'Highest concentration of investment banks, asset managers, private equity firms, global tech companies, and top-tier law practices.',
      'Multimodal access via Faria Lima and Pinheiros stations (Line 4-Yellow), CPTM Line 9-Emerald, and dedicated cycling lanes.',
      'Strategic spillover options in Pinheiros & Rebouças delivering 25%–40% lower rent per sqm while staying minutes from Faria Lima.',
      'Walkable access to fine dining, business hotels, Shopping Iguatemi, Shopping Eldorado, and executive amenities.',
    ],
    negotiationNotePt:
      'Na Faria Lima, grande parte das melhores lajes troca de ocupante antes de chegar aos portais públicos. Trabalhamos com pesquisa de fechamentos reais (não apenas preço pedido) para evitar pagar acima da curva e estruturar carências de obra proporcionais ao investimento de fit-out.',
    negotiationNoteEn:
      'On Faria Lima, prime floorplates frequently lease off-market before reaching public portals. We benchmark actual closed comps—not just asking rents—to avoid overpaying and structure fit-out rent-free periods.',
    featuredSlugs: [
      'birmann-32',
      'torre-faria-lima',
      'faria-lima-4440',
      'veracruz-ii',
      'faria-lima-square',
      'fl-office',
      'vista-faria-lima',
      'auri-faria-lima',
      'union-faria-lima',
      'jeronimo-faria-lima',
      'eldorado-business-tower',
      'birmann-21',
      'inspira-pinheiros',
      'niw-reboucas',
      'pinheiros-one',
      'lux-pinheiros',
      'edificio-ahead',
    ],
    matchNeighborhoods: ['Pinheiros', 'Jardim Paulistano'],
    faqs: [
      {
        questionPt: 'Quanto custa alugar um escritório na Avenida Faria Lima em 2026?',
        questionEn: 'How much does office space on Faria Lima cost in 2026?',
        answerPt:
          'Em edifícios Classe A e Triple A na Faria Lima, os pedidos de aluguel variam tipicamente entre R$ 190 e R$ 320/m² (podendo superar R$ 350/m² em torres troféu), além de condomínio e IPTU. Em ruas paralelas de Pinheiros e na Marginal (Eldorado, Birmann 21), é possível encontrar excelentes lajes entre R$ 130 e R$ 190/m².',
        answerEn:
          'Class A and Triple-A asking rents on Faria Lima typically span R$ 190 to R$ 320/sqm (exceeding R$ 350/sqm in trophy towers), plus CAM and IPTU. Adjacent Pinheiros and Marginal corridors often trade between R$ 130 and R$ 190/sqm.',
      },
      {
        questionPt: 'Existem lajes mobiliadas e prontas para ocupação imediata na Faria Lima?',
        questionEn: 'Are furnished turnkey offices available on Faria Lima?',
        answerPt:
          'Sim. Periodicamente surgem conjuntos entregues mobiliados por empresas que expandiram ou migraram de sede, permitindo economizar R$ 3.500 a R$ 6.500/m² em obra civil e mobiliário. Mapeamos tanto ofertas públicas quanto unidades em devolução antecipada.',
        answerEn:
          'Yes. Furnished turnkey suites periodically become available from relocating tenants, saving R$ 3,500–6,500/sqm in fit-out CapEx. We track both listed and early-surrender off-market units.',
      },
      {
        questionPt: 'Como a Octis atua na locação na Faria Lima sem custo extra para o inquilino?',
        questionEn: 'How does Octis advise Faria Lima tenants with no conflict of interest?',
        answerPt:
          'Representamos exclusivamente a empresa ocupante: montamos o comparativo técnico e financeiro (TCO em 5 anos), entregamos test-fit arquitetônico gratuito e conduzimos a competição entre proprietários via Carta de Intenção (LOI).',
        answerEn:
          'We represent only the occupying company: preparing technical and 5-year TCO comparisons, complimentary architectural test-fits, and competitive landlord negotiations via LOI.',
      },
    ],
  },
  {
    slug: 'alugar-escritorio-paulista-jardins',
    category: 'office',
    namePt: 'Avenida Paulista & Jardins',
    nameEn: 'Paulista Avenue & Jardins',
    badgePt: 'Corredor Corporativo • Paulista & Jardins / SP',
    badgeEn: 'Corporate Corridor • Paulista & Jardins / SP',
    h1MainPt: 'Alugar Escritório na',
    h1HighlightPt: 'Avenida Paulista, Alameda Santos e Jardins',
    h1MainEn: 'Rent an Office on',
    h1HighlightEn: 'Paulista Avenue, Alameda Santos & Jardins',
    seoTitlePt: 'Alugar Escritório na Av. Paulista e Jardins: Lajes | Octis',
    seoTitleEn: 'Rent Office Space on Paulista Avenue & Jardins | Octis',
    seoDescriptionPt:
      'Alugue escritórios e lajes corporativas na Av. Paulista, Al. Santos e Jardins (SP). Compare edifícios Triple A, metrô e plantas com a Octis.',
    seoDescriptionEn:
      'Lease corporate offices and floorplates on Paulista Avenue, Alameda Santos, and Jardins in São Paulo. Compare top buildings, subway access, and TCO.',
    introPt:
      'O eixo Avenida Paulista, Alameda Santos e Jardins oferece a melhor conectividade sobre trilhos de São Paulo, ligando as linhas 1-Azul, 2-Verde e 4-Amarela do Metrô. É a escolha ideal para empresas com equipes híbridas que priorizam retenção de talentos, endereço institucional icônico e excelente relação custo-benefício frente à Faria Lima.',
    introEn:
      'Paulista Avenue, Alameda Santos, and Jardins offer São Paulo’s strongest subway connectivity across Lines 1, 2, and 4—ideal for hybrid teams prioritizing talent retention, prestigious institutional addresses, and superior value compared to Faria Lima.',
    metrics: [
      {
        labelPt: 'Faixa de Aluguel (Ref.)',
        labelEn: 'Indicative Rent Range',
        valuePt: 'R$ 95 a R$ 210 / m²',
        valueEn: 'R$ 95 – R$ 210 / sqm',
      },
      {
        labelPt: 'Lajes Típicas',
        labelEn: 'Typical Floorplates',
        valuePt: '300 m² a 1.400 m²',
        valueEn: '300 – 1,400 sqm',
      },
      {
        labelPt: 'Mobilidade',
        labelEn: 'Transit Access',
        valuePt: 'Metrô Linhas 1-Azul, 2-Verde e 4-Amarela',
        valueEn: 'Subway Lines 1-Blue, 2-Green & 4-Yellow',
      },
      {
        labelPt: 'Perfil de Ocupantes',
        labelEn: 'Occupier Profile',
        valuePt: 'Consultorias, Saúde, Bancos, Tech e Serviços',
        valueEn: 'Consulting, Healthcare, Banking, Tech & Legal',
      },
    ],
    highlightsTitlePt: 'Diferenciais do corredor Avenida Paulista e Jardins',
    highlightsTitleEn: 'Key advantages of Paulista Avenue & Jardins',
    highlightsPt: [
      'Acesso direto a pé a múltiplas estações de metrô (Paraíso, Brigadeiro, Trianon-MASP, Consolação e Paulista), reduzindo o tempo de deslocamento da equipe.',
      'Portfólio variado: desde torres Triple A consolidadas (Edifício CYK na Av. Paulista, 901) até edifícios retrofitados LEED Silver (Santos 2101) e projetos boutique autorais nos Jardins (Inspira Pamplona, Gabriel 1825).',
      'Economia relevante no pacote mensal em comparação ao eixo Faria Lima / JK, mantendo endereço nobre e ampla oferta de restaurantes, hospitais e cultura.',
      'Grande oferta de lajes intermediárias (450 m² a 1.000 m²), ideais para empresas de 50 a 200 colaboradores em modelo híbrido.',
    ],
    highlightsEn: [
      'Walkable access to Paraíso, Brigadeiro, Trianon-MASP, Consolação, and Paulista metro stations across three subway lines.',
      'Diverse inventory spanning Triple-A towers (Edifício CYK), retrofitted LEED buildings (Santos 2101), and architectural boutiques in Jardins (Inspira Pamplona, Gabriel 1825).',
      'Meaningful monthly rent savings versus Faria Lima/JK while preserving a prestigious central address.',
      'Abundant mid-size floorplates (450–1,000 sqm) tailored for 50–200 person hybrid organizations.',
    ],
    negotiationNotePt:
      'Na Paulista e nos Jardins há forte diferença de eficiência entre prédios antigos e torres retrofitadas ou Triple A. Analisamos área BOMA real, consumo de ar-condicionado e condomínio por m² para garantir o menor custo efetivo por estação de trabalho.',
    negotiationNoteEn:
      'Across Paulista and Jardins, floorplate efficiency and CAM charges vary sharply between older stock and retrofitted or Triple-A towers. We benchmark true BOMA usable space and HVAC efficiency to minimize net cost per workstation.',
    featuredSlugs: [
      'paulista-j-safra-corporate',
      'franca-303',
      'edificio-cyk',
      'santos-2101',
      'alameda-santos-2477',
      'inspira-pamplona',
      'haddock-santos',
      'passeio-paulista',
      'gabriel-1825',
      'oscar-freire-office',
      'inspira-itaim',
    ],
    matchNeighborhoods: ['Jardim Paulista', 'Bela Vista', 'Cerqueira César', 'Consolação', 'Jardim Europa'],
    faqs: [
      {
        questionPt: 'Qual a vantagem da Alameda Santos em relação à própria Avenida Paulista?',
        questionEn: 'What is the advantage of Alameda Santos compared to Paulista Avenue?',
        answerPt:
          'A Alameda Santos corre paralela à Av. Paulista a apenas uma quadra de distância, mantendo acesso idêntico ao metrô (Trianon-MASP, Consolação e Brigadeiro), porém com trânsito local mais calmo, embarque/desembarque mais fácil e edifícios corporativos modernos como Santos 2101 e Alameda Santos 2477.',
        answerEn:
          'Alameda Santos runs parallel just one block off Paulista Avenue, offering identical subway access with calmer drop-off logistics and quality buildings like Santos 2101 and Alameda Santos 2477.',
      },
      {
        questionPt: 'Quanto custa o m² de escritório na Avenida Paulista e nos Jardins?',
        questionEn: 'What is the rent per sqm on Paulista Avenue and Jardins?',
        answerPt:
          'Conjuntos e lajes Classe A/AA na Paulista e nos Jardins costumam variar entre R$ 95 e R$ 175/m², enquanto torres Triple A e projetos boutique novos nos Jardins podem alcançar R$ 180 a R$ 230/m².',
        answerEn:
          'Class A/AA offices typically range from R$ 95 to R$ 175/sqm, while Triple-A and newer boutique towers in Jardins reach R$ 180 to R$ 230/sqm.',
      },
      {
        questionPt: 'A Octis ajuda a comparar Paulista vs. Faria Lima no orçamento de 5 anos?',
        questionEn: 'Can Octis compare Paulista vs. Faria Lima over a 5-year budget?',
        answerPt:
          'Sim. Além do nosso Simulador de Custo de Escritório online, elaboramos estudos completos de TCO comparando aluguel, condomínio, IPTU, obra e mobilidade da equipe entre os corredores.',
        answerEn:
          'Yes. Alongside our online Office Cost Simulator, we produce full 5-year TCO comparisons covering rent, CAM, taxes, fit-out, and employee commute impact across districts.',
      },
    ],
  },
  {
    slug: 'alugar-escritorio-itaim-bibi',
    category: 'office',
    namePt: 'Itaim Bibi & Eixo JK',
    nameEn: 'Itaim Bibi & JK Corridor',
    badgePt: 'Corredor Corporativo • Itaim Bibi & JK / SP',
    badgeEn: 'Corporate Corridor • Itaim Bibi & JK / SP',
    h1MainPt: 'Alugar Escritório no',
    h1HighlightPt: 'Itaim Bibi e Avenida Juscelino Kubitschek',
    h1MainEn: 'Rent an Office in',
    h1HighlightEn: 'Itaim Bibi & Juscelino Kubitschek Ave',
    seoTitlePt: 'Alugar Escritório no Itaim Bibi e JK: Lajes Triple A | Octis',
    seoTitleEn: 'Rent Office Space in Itaim Bibi & JK, São Paulo | Octis',
    seoDescriptionPt:
      'Alugue lajes Triple A no Itaim Bibi e Av. JK (SP): Infinity Tower, São Paulo Corporate Towers, B32 e JK Square. Consulte plantas com a Octis.',
    seoDescriptionEn:
      'Lease Triple-A offices in Itaim Bibi & JK Avenue, São Paulo: Infinity Tower, SP Corporate Towers, B32 & JK Square. Check availability with Octis.',
    introPt:
      'O Itaim Bibi e a Avenida Presidente Juscelino Kubitschek concentram algumas das torres troféu mais valorizadas do país — como Infinity Tower, São Paulo Corporate Towers, Birmann 32 (B32), JK Square e Condomínio São Luiz. A Octis assessora empresas na busca de lajes e renegociação de contratos nesse eixo de altíssima demanda.',
    introEn:
      'Itaim Bibi and Avenida Presidente Juscelino Kubitschek house Brazil’s most prized trophy towers—including Infinity Tower, São Paulo Corporate Towers, Birmann 32 (B32), JK Square, and Condomínio São Luiz. Octis represents occupiers in sourcing and lease renegotiation across this prime hub.',
    metrics: [
      {
        labelPt: 'Faixa de Aluguel (Ref.)',
        labelEn: 'Indicative Rent Range',
        valuePt: 'R$ 160 a R$ 340 / m²',
        valueEn: 'R$ 160 – R$ 340 / sqm',
      },
      {
        labelPt: 'Lajes Típicas',
        labelEn: 'Typical Floorplates',
        valuePt: '400 m² a 2.200 m²',
        valueEn: '400 – 2,200 sqm',
      },
      {
        labelPt: 'Referências Urbanas',
        labelEn: 'Urban Landmarks',
        valuePt: 'Parque do Povo · Shopping JK · Av. Faria Lima',
        valueEn: 'Parque do Povo · JK Iguatemi · Faria Lima',
      },
      {
        labelPt: 'Perfil de Ocupantes',
        labelEn: 'Occupier Profile',
        valuePt: 'Big Techs, Bancos Globais, Private Equity',
        valueEn: 'Big Tech, Global Banks & Private Equity',
      },
    ],
    highlightsTitlePt: 'Por que o Itaim Bibi e a JK lideram o mercado Triple A',
    highlightsTitleEn: 'Why Itaim Bibi & JK lead São Paulo’s Triple-A market',
    highlightsPt: [
      'Endereço das sedes brasileiras de grandes bancos internacionais, big techs, gestoras de investimentos e consultorias estratégicas.',
      'Qualidade arquitetônica superior com torres certificadas LEED Platinum/Gold, amplas praças urbanas e acesso imediato ao Parque do Povo e Shopping JK Iguatemi.',
      'Combinação entre grandes lajes de ~2.000 m² (Infinity Tower, B32, SP Corporate Towers) e opções de altíssimo padrão entre 450 m² e 1.000 m² (Condomínio São Luiz, Vitrini Itaim, JK Square).',
      'Forte valorização institucional para recepção de clientes, investidores e conselhos.',
    ],
    highlightsEn: [
      'Home to Brazilian headquarters of global banks, major tech platforms, investment managers, and strategy consultancies.',
      'Superior architectural quality featuring LEED Platinum/Gold towers, landscaped plazas, Parque do Povo, and Shopping JK Iguatemi.',
      'Mix of ~2,000 sqm flagship plates (Infinity Tower, B32, SP Corporate Towers) and prime 450–1,000 sqm suites (Condomínio São Luiz, Vitrini Itaim, JK Square).',
      'Strong corporate brand prestige for welcoming clients, boards, and global partners.',
    ],
    negotiationNotePt:
      'Para empresas já instaladas no Itaim Bibi enfrentando pedidos agressivos de reajuste na renovação, estruturamos alternativas competitivas reais em torres vizinhas e na Vila Olímpia para fortalecer o poder de barganha na mesa de negociação.',
    negotiationNoteEn:
      'For incumbent Itaim Bibi tenants facing steep renewal hikes, we benchmark credible competing options nearby and in Vila Olímpia to strengthen leverage at the negotiating table.',
    featuredSlugs: [
      'edificio-quantum',
      'union-faria-lima',
      'infinity-tower',
      'sao-paulo-corporate-towers',
      'birmann-32',
      'jk-square',
      'condominio-sao-luiz',
      'vitrini-itaim-office',
      'jr-589',
      'inspira-itaim',
    ],
    matchNeighborhoods: ['Itaim Bibi', 'Vila Nova Conceição'],
    faqs: [
      {
        questionPt: 'Quais são os principais edifícios Triple A do Itaim Bibi e da Av. JK?',
        questionEn: 'What are the flagship Triple-A buildings in Itaim Bibi and JK?',
        answerPt:
          'Entre os destaques estão o Infinity Tower (Rua Leopoldo Couto de Magalhães Jr., 700), São Paulo Corporate Towers (Av. JK, 1909), Birmann 32 / B32 (Faria Lima, 3732), JK Square e o tradicional Condomínio São Luiz (Av. JK, 1830).',
        answerEn:
          'Flagship assets include Infinity Tower, São Paulo Corporate Towers, Birmann 32 (B32), JK Square, and the iconic Condomínio São Luiz on Avenida JK.',
      },
      {
        questionPt: 'É possível renegociar aluguel no Itaim Bibi mesmo com baixa vacância?',
        questionEn: 'Can tenants renegotiate rent in Itaim Bibi despite low vacancy?',
        answerPt:
          'Sim. A chave é iniciar o processo 12 a 18 meses antes do vencimento (antes da janela da ação renovatória) e trabalhar com dados de contratos efetivamente fechados e comparativo de custo de mudança (TCO).',
        answerEn:
          'Yes. Starting 12–18 months ahead of lease expiry with real closed comparable data and a stay-vs-relocate TCO analysis creates genuine leverage.',
      },
    ],
  },
  {
    slug: 'alugar-escritorio-vila-olimpia',
    category: 'office',
    namePt: 'Vila Olímpia',
    nameEn: 'Vila Olímpia',
    badgePt: 'Corredor Corporativo • Vila Olímpia / SP',
    badgeEn: 'Corporate Corridor • Vila Olímpia / SP',
    h1MainPt: 'Alugar Escritório na',
    h1HighlightPt: 'Vila Olímpia (Eixo JK e Marginal Pinheiros)',
    h1MainEn: 'Rent an Office in',
    h1HighlightEn: 'Vila Olímpia (JK & Marginal Pinheiros)',
    seoTitlePt: 'Alugar Escritório na Vila Olímpia: Lajes e Conjuntos | Octis',
    seoTitleEn: 'Rent Office Space in Vila Olímpia, São Paulo | Octis',
    seoDescriptionPt:
      'Alugue lajes corporativas e conjuntos na Vila Olímpia (SP): Millennium Office Park, Vila Olímpia Corporate e Dynamic. Consulte opções com a Octis.',
    seoDescriptionEn:
      'Lease corporate offices and floorplates in Vila Olímpia, São Paulo: Millennium Office Park, Vila Olímpia Corporate & Dynamic. Ask Octis for options.',
    introPt:
      'A Vila Olímpia combina acesso direto à Marginal Pinheiros, Estação Vila Olímpia da CPTM (Linha 9-Esmeralda), Shopping JK Iguatemi e Shopping Vila Olímpia com uma das maiores ofertas de lajes corporativas eficientes de São Paulo — unindo padrão alto, boa proporção de vagas e valores mais competitivos que o miolo da Faria Lima.',
    introEn:
      'Vila Olímpia pairs immediate access to Marginal Pinheiros, Vila Olímpia Rail Station (Line 9), Shopping JK Iguatemi, and Shopping Vila Olímpia with efficient corporate floorplates, generous parking ratios, and sharper rent economics than core Faria Lima.',
    metrics: [
      {
        labelPt: 'Faixa de Aluguel (Ref.)',
        labelEn: 'Indicative Rent Range',
        valuePt: 'R$ 110 a R$ 210 / m²',
        valueEn: 'R$ 110 – R$ 210 / sqm',
      },
      {
        labelPt: 'Lajes Típicas',
        labelEn: 'Typical Floorplates',
        valuePt: '400 m² a 1.600 m²',
        valueEn: '400 – 1,600 sqm',
      },
      {
        labelPt: 'Mobilidade',
        labelEn: 'Transit Access',
        valuePt: 'CPTM Vila Olímpia · Marginal Pinheiros · Congonhas',
        valueEn: 'Vila Olímpia Rail · Marginal Pinheiros · Congonhas',
      },
      {
        labelPt: 'Perfil de Ocupantes',
        labelEn: 'Occupier Profile',
        valuePt: 'Tecnologia, Bens de Consumo, Indústria e Fintechs',
        valueEn: 'Tech, Consumer Goods, Industrials & Fintechs',
      },
    ],
    highlightsTitlePt: 'Por que escolher a Vila Olímpia para sua sede corporativa',
    highlightsTitleEn: 'Why companies pick Vila Olímpia for corporate headquarters',
    highlightsPt: [
      'Acesso privilegiado para quem precisa estar colado ao Itaim Bibi e à Av. JK com economia expressiva de aluguel por m².',
      'Alta oferta de serviços, gastronomia, academias, hotéis e acesso exclusivo a pé a shoppings (como a passagem direta do Millennium Office Park para o Shopping JK Iguatemi).',
      'Boa relação de vagas de garagem por área locável e deslocamento ágil até o Aeroporto de Congonhas.',
      'Variedade de lajes prontas, mobiliadas ou em vão livre (open space) para ocupação rápida.',
    ],
    highlightsEn: [
      'Immediate proximity to Itaim Bibi and JK Avenue at substantially lower monthly rent per sqm.',
      'Dense ecosystem of dining, gyms, hotels, and direct mall links (such as Millennium Office Park’s private walkway to Shopping JK Iguatemi).',
      'Strong parking allocation per sqm and quick transfers to Congonhas Airport.',
      'Broad inventory of furnished, move-in-ready, and customizable open-plan floorplates.',
    ],
    negotiationNotePt:
      'A Vila Olímpia oferece excelente liquidez para empresas entre 300 m² e 3.000 m². Comparar edifícios do eixo Chedid Jafet, Funchal e Olimpíadas permite obter carências estendidas e congelamento de descontos contratuais.',
    negotiationNoteEn:
      'Vila Olímpia offers strong liquidity for 300–3,000 sqm requirements. Running competitive LOIs across Chedid Jafet, Funchal, and Olimpíadas towers consistently unlocks better rent-free packages.',
    featuredSlugs: [
      'auri-faria-lima',
      'millenium-office-park',
      'vila-olimpia-corporate',
      'dynamic-vila-olimpia',
      'jk-square',
      'sao-paulo-corporate-towers',
      'condominio-sao-luiz',
    ],
    matchNeighborhoods: ['Vila Olímpia'],
    faqs: [
      {
        questionPt: 'Quais são os melhores edifícios corporativos na Vila Olímpia?',
        questionEn: 'What are the leading office buildings in Vila Olímpia?',
        answerPt:
          'Entre os edifícios mais procurados estão o Millennium Office Park (Av. Chedid Jafet, 222, com passagem ao JK Iguatemi), Vila Olímpia Corporate, Dynamic Vila Olímpia e torres na divisa com a JK como São Paulo Corporate Towers e JK Square.',
        answerEn:
          'Top buildings include Millennium Office Park (with direct walkway to JK Iguatemi), Vila Olímpia Corporate, Dynamic Vila Olímpia, and adjacent JK towers.',
      },
      {
        questionPt: 'A Vila Olímpia é uma boa alternativa à Faria Lima?',
        questionEn: 'Is Vila Olímpia a strong alternative to Faria Lima?',
        answerPt:
          'Sim. Está a poucos minutos do eixo Faria Lima/JK, oferece padrão técnico equivalente (piso elevado, ar central, heliponto, auditórios) e permite economizar entre 25% e 45% no valor mensal de locação.',
        answerEn:
          'Yes. Minutes from Faria Lima/JK, it offers comparable technical specs (raised floors, central HVAC, helipads, auditoriums) at 25%–45% lower monthly rent.',
      },
    ],
  },
  {
    slug: 'alugar-escritorio-berrini-chucri-zaidan',
    category: 'office',
    namePt: 'Berrini, Brooklin & Chucri Zaidan',
    nameEn: 'Berrini, Brooklin & Chucri Zaidan',
    badgePt: 'Corredor Corporativo • Berrini & Chucri Zaidan / SP',
    badgeEn: 'Corporate Corridor • Berrini & Chucri Zaidan / SP',
    h1MainPt: 'Alugar Escritório na',
    h1HighlightPt: 'Berrini, Brooklin e Chucri Zaidan',
    h1MainEn: 'Rent an Office in',
    h1HighlightEn: 'Berrini, Brooklin & Chucri Zaidan',
    seoTitlePt: 'Alugar Escritório na Berrini e Chucri Zaidan: Lajes | Octis',
    seoTitleEn: 'Rent Office Space in Berrini & Chucri Zaidan, SP | Octis',
    seoDescriptionPt:
      'Alugue lajes Triple A na Berrini, Brooklin e Chucri Zaidan (SP): Rochaverá, WT Morumbi, CENU, EZ Towers e Parque da Cidade. Fale com a Octis.',
    seoDescriptionEn:
      'Lease Triple-A floorplates in Berrini, Brooklin & Chucri Zaidan, SP: Rochaverá, WT Morumbi, CENU, EZ Towers & Parque da Cidade. Contact Octis.',
    introPt:
      'O corredor Berrini, Brooklin e Avenida Doutor Chucri Zaidan é o maior polo de grandes lajes Triple A modernas de São Paulo — abrigando complexos de classe mundial como Rochaverá Corporate Towers, WT Morumbi, CENU (Torre Norte), EZ Towers, Parque da Cidade e Continental Tower, com forte oferta para médias e grandes corporações e excelente relação custo-benefício.',
    introEn:
      'The Berrini, Brooklin, and Avenida Doutor Chucri Zaidan corridor is São Paulo’s largest cluster of modern large-floorplate Triple-A towers—including Rochaverá Corporate Towers, WT Morumbi, CENU, EZ Towers, Parque da Cidade, and Continental Tower—delivering world-class specs at highly competitive rents.',
    metrics: [
      {
        labelPt: 'Faixa de Aluguel (Ref.)',
        labelEn: 'Indicative Rent Range',
        valuePt: 'R$ 85 a R$ 175 / m²',
        valueEn: 'R$ 85 – R$ 175 / sqm',
      },
      {
        labelPt: 'Lajes Típicas',
        labelEn: 'Typical Floorplates',
        valuePt: '600 m² a 2.500 m²',
        valueEn: '600 – 2,500 sqm',
      },
      {
        labelPt: 'Mobilidade',
        labelEn: 'Transit Access',
        valuePt: 'CPTM Berrini / Morumbi · Marginal Pinheiros · Congonhas',
        valueEn: 'Berrini & Morumbi Rail · Marginal Pinheiros · Congonhas',
      },
      {
        labelPt: 'Perfil de Ocupantes',
        labelEn: 'Occupier Profile',
        valuePt: 'Multinacionais, Farmacêuticas, Tech, Energia e Indústria',
        valueEn: 'Multinationals, Pharma, Tech, Energy & Industrials',
      },
    ],
    highlightsTitlePt: 'Por que multinacionais concentram sedes na Chucri Zaidan e Berrini',
    highlightsTitleEn: 'Why multinationals headquarter in Chucri Zaidan & Berrini',
    highlightsPt: [
      'Maior estoque de torres Triple A com certificação LEED Platinum/Gold, grandes lajes eficientes (1.500 m² a 2.500 m²) e infraestrutura de campus (shoppings, hotéis 5 estrelas, centros de convenções).',
      'Custo de ocupação muito mais competitivo que Faria Lima e Itaim Bibi — permitindo ocupar torres ícones com economia expressiva de TCO em 5 anos.',
      'Acesso direto às estações Berrini e Morumbi da CPTM, Ponte Estaiada, Marginal Pinheiros e proximidade imediata ao Aeroporto de Congonhas.',
      'Ampla oferta de opções adjacentes em Chácara Santo Antônio e Santo Amaro (Alto das Nações Corporate Tower, Birmann 12, EZ Towers, Viva Torre Corporativa, CENESP) para sedes integradas com acesso direto à CPTM.',
    ],
    highlightsEn: [
      'Largest inventory of LEED Platinum/Gold Triple-A towers with 1,500–2,500 sqm floorplates and integrated retail, five-star hotels, and convention centers.',
      'Dramatically lower occupancy cost than Faria Lima/Itaim, enabling trophy-grade headquarters with major 5-year TCO savings.',
      'Direct access to Berrini and Morumbi rail stations, Ponte Estaiada, Marginal Pinheiros, and Congonhas Airport.',
      'Adjacent high-spec options in Chácara Santo Antônio and Santo Amaro (Alto das Nações Corporate Tower, Birmann 12, EZ Towers, Viva Torre, CENESP).',
    ],
    negotiationNotePt:
      'Por contar com grande número de torres Triple A concorrendo diretamente entre si (Rochaverá, WT Morumbi, CENU, Parque da Cidade, EZ Towers), o eixo Berrini / Chucri Zaidan é o melhor mercado de São Paulo para obter descontos agressivos, carência estendida e contribuição de obra (TI allowance) via competição estruturada.',
    negotiationNoteEn:
      'Because numerous Triple-A towers compete directly across Chucri Zaidan and Berrini, this corridor offers São Paulo’s strongest tenant leverage for extended rent-free periods and landlord fit-out contributions.',
    featuredSlugs: [
      'alto-das-nacoes',
      'rochavera-corporate-towers',
      'wt-morumbi',
      'cenu-torre-norte',
      'ez-towers-torre-a',
      'parque-da-cidade-torre-jequitiba',
      'continental-tower-cidade-jardim',
      'berrini-500',
      'o-parque-torre-orvalho',
      'birmann-12',
      'viva-torre-corporativa',
      'cenesp',
    ],
    matchNeighborhoods: ['Brooklin', 'Berrini', 'Chácara Santo Antônio', 'Santo Amaro', 'Vila Gertrudes', 'Cidade Jardim'],
    faqs: [
      {
        questionPt: 'Quais são as principais torres Triple A da Chucri Zaidan e Berrini?',
        questionEn: 'What are the flagship Triple-A towers on Chucri Zaidan and Berrini?',
        answerPt:
          'Os maiores marcos do corredor incluem Alto das Nações Corporate Tower (Av. das Nações Unidas, 15187, torre mais alta de SP com 220 m), Rochaverá Corporate Towers (14171), WT Morumbi (14261), CENU — Centro Empresarial Nações Unidas (12901), Parque da Cidade, EZ Towers (Torre A) e Continental Tower (Cidade Jardim).',
        answerEn:
          'Key landmarks include Alto das Nações Corporate Tower (Av. das Nações Unidas, 15187, São Paulo\'s tallest office tower at 220 m), Rochaverá Corporate Towers, WT Morumbi, CENU, Parque da Cidade, EZ Towers, and Continental Tower (Cidade Jardim).',
      },
      {
        questionPt: 'Qual a diferença de custo entre Berrini/Chucri Zaidan e Faria Lima?',
        questionEn: 'How do Berrini/Chucri Zaidan rents compare to Faria Lima?',
        answerPt:
          'Em média, uma torre Triple A LEED Platinum na Chucri Zaidan ou Berrini custa entre 40% e 55% menos por m² do que uma torre equivalente na Faria Lima, além de oferecer maior flexibilidade de carência e adequação de obra.',
        answerEn:
          'On average, a LEED Platinum Triple-A tower in Chucri Zaidan/Berrini leases for 40%–55% less per sqm than an equivalent Faria Lima tower, with stronger rent-free and fit-out concessions.',
      },
    ],
  },
  {
    slug: 'alugar-galpao-cajamar',
    category: 'logistics',
    namePt: 'Polo Logístico de Cajamar',
    nameEn: 'Cajamar Logistics Hub',
    badgePt: 'Polo Logístico • Cajamar & Anhanguera / SP',
    badgeEn: 'Logistics Hub • Cajamar & Anhanguera / SP',
    h1MainPt: 'Alugar Galpão Logístico em',
    h1HighlightPt: 'Cajamar e Eixo Anhanguera–Bandeirantes',
    h1MainEn: 'Rent a Logistics Warehouse in',
    h1HighlightEn: 'Cajamar & Anhanguera–Bandeirantes',
    seoTitlePt: 'Alugar Galpão Logístico em Cajamar (SP) | Octis',
    seoTitleEn: 'Rent a Logistics Warehouse in Cajamar, SP | Octis',
    seoDescriptionPt:
      'Alugue galpão logístico em Cajamar (R$ 26–36/m², módulos de 1.500 a 50.000 m²) na Anhanguera e Bandeirantes. Condomínios AAA, pé-direito 12 m e Tenant Rep.',
    seoDescriptionEn:
      'Lease Class-A logistics warehouses (1,500–50,000 sqm, R$ 26–36/sqm) in Cajamar on Anhanguera & Bandeirantes highways with occupier-only representation.',
    introPt:
      'Cajamar é o maior polo de centros de distribuição e e-commerce do Brasil, posicionado no raio de 30 km da capital paulista com saída direta para as rodovias Anhanguera (SP-330), Bandeirantes (SP-348) e Rodoanel Mário Covas. A Octis representa exclusivamente o ocupante na busca e negociação de módulos AAA e operações Built-to-Suit na região.',
    introEn:
      'Cajamar is Brazil’s premier e-commerce and distribution warehouse hub, positioned within 30 km of São Paulo with direct access to Anhanguera, Bandeirantes, and the Rodoanel beltway. Octis advises occupiers exclusively across Class-A parks and Built-to-Suit projects.',
    metrics: [
      {
        labelPt: 'Faixa de Aluguel (Ref.)',
        labelEn: 'Indicative Rent Range',
        valuePt: 'R$ 26 a R$ 36 / m²',
        valueEn: 'R$ 26 – R$ 36 / sqm',
      },
      {
        labelPt: 'Especificação Típica',
        labelEn: 'Typical Specs',
        valuePt: 'Pé-direito 12 m · Piso 6 ton/m² · Sprinklers J4',
        valueEn: '12 m clear · 6 t/sqm floor · ESFR/J4 sprinklers',
      },
      {
        labelPt: 'Eixos Rodoviários',
        labelEn: 'Highway Corridors',
        valuePt: 'Rod. Anhanguera · Bandeirantes · Rodoanel',
        valueEn: 'Anhanguera · Bandeirantes · Rodoanel Beltway',
      },
      {
        labelPt: 'Perfil de Operações',
        labelEn: 'Occupier Profile',
        valuePt: 'E-commerce, Varejo, 3PL, Farma e Bens de Consumo',
        valueEn: 'E-commerce, Retail, 3PL, Pharma & FMCG',
      },
    ],
    highlightsTitlePt: 'Vantagens estratégicas de operar em Cajamar e no eixo Anhanguera',
    highlightsTitleEn: 'Strategic advantages of Cajamar & Anhanguera logistics parks',
    highlightsPt: [
      'Acesso rápido à Marginal Tietê, Rodoanel Oeste e interior de São Paulo (Jundiaí, Louveira, Vinhedo, Campinas), reduzindo custo de frete e prazo de entrega same-day/next-day.',
      'Maior concentração de condomínios logísticos AAA do país (incluindo DCC Cajamar e parques institucionais com portaria blindada, pátio de carretas e docas com niveladoras).',
      'Ecosistema maduro de mão de obra logística, transportadoras e incentivos municipais competitivos.',
      'Alternativas imediatas no mesmo corredor em Jundiaí, Louveira, Itupeva e Vinhedo para operações que exigem grandes áreas contíguas com aluguel mais competitivo.',
    ],
    highlightsEn: [
      'Rapid connection to Marginal Tietê, Rodoanel West, and São Paulo’s interior (Jundiaí, Louveira, Vinhedo, Campinas) supporting same-day/next-day fulfillment.',
      'Brazil’s densest cluster of institutional Class-A logistics parks with 12 m clear heights, high floor loads, and gated truck courts.',
      'Deep logistics labor pool, carrier ecosystem, and business-friendly municipal infrastructure.',
      'Immediate adjacent alternatives in Jundiaí, Louveira, Itupeva, and Vinhedo for large-footprint requirements.',
    ],
    negotiationNotePt:
      'Em Cajamar, a vacância em módulos AAA oscila rapidamente conforme entregas de grandes players de e-commerce. Antecipar a prospecção em 6 a 12 meses permite travar módulos em pré-locação ou renegociar contratos vigentes antes de reajustes acima do mercado.',
    negotiationNoteEn:
      'In Cajamar, Class-A vacancy shifts rapidly with large e-commerce absorptions. Starting 6–12 months ahead allows securing pre-lease modules or benchmarking renewals before steep rent escalations.',
    featuredSlugs: [
      'patria-dcc-cajamar',
      'patria-cajamar',
      'fulwood-bandeirantes-business-park',
      'fulwood-jundiai-business-park',
      'fulwood-master-business-park',
      'fulwood-ory-business-park',
      'patria-jundiai-1',
      'patria-jundiai-2',
      'hglg-louveira',
      'hglg-vinhedo',
      'hglg-itupeva-g100',
      'hglg-itupeva-g200',
    ],
    matchCities: ['Cajamar', 'Jundiaí', 'Louveira', 'Vinhedo', 'Itupeva'],
    faqs: [
      {
        questionPt: 'Por que Cajamar concentra os maiores CDs de e-commerce do Brasil?',
        questionEn: 'Why does Cajamar host Brazil’s largest e-commerce fulfillment centers?',
        answerPt:
          'Pela combinação única de proximidade à Região Metropolitana de São Paulo (~30 km), acesso direto às rodovias Anhanguera, Bandeirantes e Rodoanel, além de parques logísticos AAA preparados para operações 24h de alto giro.',
        answerEn:
          'It combines ~30 km proximity to Greater São Paulo with direct Anhanguera, Bandeirantes, and Rodoanel access plus institutional 24/7 Class-A parks.',
      },
      {
        questionPt: 'Qual a metragem mínima para alugar galpão em condomínio AAA em Cajamar?',
        questionEn: 'What is the minimum module size in Cajamar Class-A parks?',
        answerPt:
          'A maioria dos condomínios AAA em Cajamar trabalha com módulos a partir de 1.500 m² a 3.000 m², podendo ser interligados para formar centros de distribuição de 10.000 m² a mais de 50.000 m².',
        answerEn:
          'Most Class-A parks offer modules starting around 1,500–3,000 sqm, combinable into 10,000–50,000+ sqm distribution centers.',
      },
    ],
  },
  {
    slug: 'alugar-galpao-guarulhos',
    category: 'logistics',
    namePt: 'Polo Logístico de Guarulhos',
    nameEn: 'Guarulhos Logistics Hub',
    badgePt: 'Polo Logístico • Guarulhos / Dutra / GRU',
    badgeEn: 'Logistics Hub • Guarulhos / Dutra / GRU Airport',
    h1MainPt: 'Alugar Galpão Logístico em',
    h1HighlightPt: 'Guarulhos (Dutra, Fernão Dias e Aeroporto GRU)',
    h1MainEn: 'Rent a Logistics Warehouse in',
    h1HighlightEn: 'Guarulhos (Dutra, Fernão Dias & GRU Airport)',
    seoTitlePt: 'Alugar Galpão Logístico em Guarulhos (SP) | Octis',
    seoTitleEn: 'Rent a Logistics Warehouse in Guarulhos, SP | Octis',
    seoDescriptionPt:
      'Alugue galpão logístico AAA em Guarulhos (R$ 29–42/m², pé-direito 12 m) junto à Dutra, Fernão Dias e Aeroporto GRU. Consultoria gratuita ao inquilino.',
    seoDescriptionEn:
      'Lease Class-A logistics and last-mile warehouses in Guarulhos (R$ 29–42/sqm, 12 m clear) near Dutra, Fernão Dias, and GRU Airport. Occupier-only advisory.',
    introPt:
      'Guarulhos é o hub estratégico para operações de carga aérea, última milha (last-mile) na Zona Norte/Leste de São Paulo e distribuição no eixo Rio–São Paulo (Rod. Presidente Dutra) e Minas Gerais (Rod. Fernão Dias). A Octis mapeia condomínios AAA e galpões prontos com assessoria exclusiva ao ocupante.',
    introEn:
      'Guarulhos is São Paulo’s strategic hub for air cargo, last-mile urban distribution, and the Rio–São Paulo (Dutra) and Minas Gerais (Fernão Dias) highway corridors. Octis sources Class-A logistics parks exclusively representing occupiers.',
    metrics: [
      {
        labelPt: 'Faixa de Aluguel (Ref.)',
        labelEn: 'Indicative Rent Range',
        valuePt: 'R$ 29 a R$ 42 / m²',
        valueEn: 'R$ 29 – R$ 42 / sqm',
      },
      {
        labelPt: 'Especificação Típica',
        labelEn: 'Typical Specs',
        valuePt: 'Pé-direito 12 m · Cross-docking · Pátio 24h',
        valueEn: '12 m clear · Cross-docking · 24/7 gated yards',
      },
      {
        labelPt: 'Eixos Rodoviários',
        labelEn: 'Highway Corridors',
        valuePt: 'Rod. Dutra · Ayrton Senna · Fernão Dias · GRU',
        valueEn: 'Dutra · Ayrton Senna · Fernão Dias · GRU Airport',
      },
      {
        labelPt: 'Perfil de Operações',
        labelEn: 'Occupier Profile',
        valuePt: 'Last-Mile, Carga Aérea, Farma, Indústria e 3PL',
        valueEn: 'Last-Mile, Air Cargo, Pharma, Industrials & 3PL',
      },
    ],
    highlightsTitlePt: 'Por que escolher Guarulhos para sua operação logística',
    highlightsTitleEn: 'Why logistics operators select Guarulhos',
    highlightsPt: [
      'Acesso imediato ao Aeroporto Internacional de São Paulo (GRU), fundamental para cadeias de alto valor agregado, tecnologia, saúde e comércio exterior.',
      'Conexão direta à Rodovia Presidente Dutra, Rodovia Ayrton Senna, Rodovia Fernão Dias, Marginal Tietê e Rodoanel Trecho Norte/Leste.',
      'Posição imbatível para entrega rápida (same-day / last-mile) dentro da capital paulista e do Alto Tietê.',
      'Condomínios modernos de padrão AAA (como os parques da linha MARQ Guarulhos G5, T300 e T400) com segurança armada 24h e docas elevadas.',
    ],
    highlightsEn: [
      'Immediate proximity to GRU International Airport—critical for air-freight, pharma, electronics, and import/export supply chains.',
      'Direct links to Dutra, Ayrton Senna, Fernão Dias highways, Marginal Tietê, and Rodoanel.',
      'Unmatched position for same-day and last-mile fulfillment into Greater São Paulo.',
      'Modern Class-A gated parks (including MARQ Guarulhos G5, T300, and T400) with 24/7 security and dock levelers.',
    ],
    negotiationNotePt:
      'Guarulhos apresenta uma das menores taxas de vacância logística do país devido à escassez de terrenos industriais próximos à capital. A Octis monitora devoluções futuras e compara Guarulhos com polos alternativos (Pirituba, Taboão, São Bernardo, Itapevi) para entregar a melhor equação de frete + aluguel.',
    negotiationNoteEn:
      'Guarulhos has one of Brazil’s tightest warehouse vacancy rates due to scarce urban industrial land. We track upcoming turnovers and benchmark Guarulhos against nearby last-mile alternatives to optimize freight + rent.',
    featuredSlugs: [
      'fulwood-guarulhos-business-park',
      'marq-guarulhos-g5',
      'marq-guarulhos-t300',
      'marq-guarulhos-t400',
      'patria-pirituba',
      'patria-sbc',
      'patria-maua',
    ],
    matchCities: ['Guarulhos'],
    faqs: [
      {
        questionPt: 'Quanto custa alugar um galpão logístico AAA em Guarulhos?',
        questionEn: 'How much does a Class-A warehouse in Guarulhos cost?',
        answerPt:
          'Galpões em condomínios AAA próximos à Dutra e ao Aeroporto de Guarulhos costumam negociar entre R$ 29 e R$ 42/m², variando conforme distância da Marginal Tietê, padrão construtivo, docas e metragem contratada.',
        answerEn:
          'Class-A warehouses near Dutra and GRU Airport typically trade between R$ 29 and R$ 42/sqm depending on proximity to Marginal Tietê, clear height, dock ratio, and leased area.',
      },
      {
        questionPt: 'Qual a diferença prática entre operar em Guarulhos e em Cajamar?',
        questionEn: 'What is the operational difference between Guarulhos and Cajamar?',
        answerPt:
          'Guarulhos leva vantagem em carga aérea (GRU), última milha na Zona Leste/Norte e corredor Rio–SP (Dutra), enquanto Cajamar oferece maior escala de grandes CDs e acesso direto ao eixo Anhanguera/Bandeirantes e interior paulista.',
        answerEn:
          'Guarulhos excels for air cargo (GRU), East/North last-mile, and the Rio–SP Dutra axis, whereas Cajamar offers larger big-box scale along Anhanguera/Bandeirantes.',
      },
    ],
  },
  {
    slug: 'alugar-galpao-extrema-mg',
    category: 'logistics',
    namePt: 'Polo Logístico de Extrema (MG)',
    nameEn: 'Extrema Logistics Hub (MG)',
    badgePt: 'Polo Logístico • Extrema MG / Rod. Fernão Dias',
    badgeEn: 'Logistics Hub • Extrema MG / Fernão Dias',
    h1MainPt: 'Alugar Galpão Logístico em',
    h1HighlightPt: 'Extrema (MG) — Rodovia Fernão Dias',
    h1MainEn: 'Rent a Logistics Warehouse in',
    h1HighlightEn: 'Extrema (MG) — Fernão Dias Corridor',
    seoTitlePt: 'Alugar Galpão Logístico em Extrema (MG) | Octis',
    seoTitleEn: 'Rent a Logistics Warehouse in Extrema, MG | Octis',
    seoDescriptionPt:
      'Alugue galpão logístico em Extrema (MG) a ~100 km de SP (R$ 22–30/m²): condomínios AAA na Fernão Dias, benefício fiscal de ICMS e assessoria sem conflito.',
    seoDescriptionEn:
      'Lease Class-A logistics warehouses in Extrema (R$ 22–30/sqm) on Fernão Dias ~100 km from São Paulo with ICMS tax efficiency and occupier-only representation.',
    introPt:
      'Localizada na divisa de Minas Gerais com São Paulo, às margens da Rodovia Fernão Dias (BR-381) e a cerca de 100 km da capital paulista, Extrema consolidou-se como o principal polo de distribuição nacional para operações de e-commerce, importadores e indústria que combinam eficiência tributária (ICMS/MG) com entrega ágil para São Paulo e Sudeste.',
    introEn:
      'Sitting on the Minas Gerais–São Paulo border along Fernão Dias Highway ~100 km from São Paulo, Extrema is Brazil’s flagship tax-efficient distribution hub for e-commerce, importers, and industrial operators serving São Paulo and the Southeast.',
    metrics: [
      {
        labelPt: 'Faixa de Aluguel (Ref.)',
        labelEn: 'Indicative Rent Range',
        valuePt: 'R$ 22 a R$ 30 / m²',
        valueEn: 'R$ 22 – R$ 30 / sqm',
      },
      {
        labelPt: 'Distância de São Paulo',
        labelEn: 'Distance to São Paulo',
        valuePt: '~100 km pela Rod. Fernão Dias (BR-381)',
        valueEn: '~100 km via Fernão Dias Highway (BR-381)',
      },
      {
        labelPt: 'Especificação Típica',
        labelEn: 'Typical Specs',
        valuePt: 'Condomínios AAA · Pé-direito 12 m · Sprinklers J4',
        valueEn: 'Class-A Parks · 12 m clear · J4/ESFR Sprinklers',
      },
      {
        labelPt: 'Perfil de Operações',
        labelEn: 'Occupier Profile',
        valuePt: 'E-commerce Nacional, Importadores, Varejo e Farma',
        valueEn: 'National E-commerce, Importers, Retail & Pharma',
      },
    ],
    highlightsTitlePt: 'Por que grandes operações migram centros de distribuição para Extrema (MG)',
    highlightsTitleEn: 'Why major shippers establish distribution hubs in Extrema (MG)',
    highlightsPt: [
      'Combinação estratégica de aluguel por m² mais baixo que a Grande São Paulo com benefícios fiscais estaduais (TTS/ICMS de Minas Gerais) para distribuição interestadual.',
      'Acesso direto e duplicado pela Rodovia Fernão Dias (BR-381), ligando São Paulo, Belo Horizonte, Sul de Minas e o Rodoanel.',
      'Parques logísticos institucionais de altíssimo padrão (como HGLG Extrema e Pátria Extrema) com módulos escaláveis para operações de 3.000 m² a 50.000 m²+.',
      'Complementaridade com outros polos de Minas Gerais (Betim, Contagem, Ribeirão das Neves) para cobertura completa da região Sudeste.',
    ],
    highlightsEn: [
      'Lower warehouse rents than Greater São Paulo combined with Minas Gerais state ICMS tax regimes for interstate distribution.',
      'Direct dual-carriageway access on Fernão Dias (BR-381) linking São Paulo, Belo Horizonte, and Rodoanel.',
      'Institutional Class-A parks (including HGLG Extrema and Pátria Extrema) scalable from 3,000 to 50,000+ sqm.',
      'Seamless synergy with other Minas Gerais hubs (Betim, Ribeirão das Neves) for full Southeast coverage.',
    ],
    negotiationNotePt:
      'Apoiamos a equipe logística e tributária da sua empresa comparando o custo total (aluguel + frete + eficiência fiscal) entre Extrema, Cajamar e Guarulhos, estruturando a negociação de carência, expansões futuras e cláusulas de saída.',
    negotiationNoteEn:
      'We work alongside your supply chain and tax teams to compare total landed cost (rent + freight + tax) across Extrema, Cajamar, and Guarulhos while negotiating rent-free, expansion options, and exit flexibility.',
    featuredSlugs: [
      'hglg-extrema',
      'patria-extrema',
      'fulwood-infinity-business-park',
      'fulwood-extrema-business-park-bloco-1',
      'fulwood-extrema-business-park-bloco-2',
      'fulwood-extrema-business-park-bloco-3',
      'fulwood-fernao-dias-business-park',
      'fulwood-extrema-3',
      'fulwood-unique-business-park',
      'fulwood-pouso-alegre-business-park',
      'fulwood-betim-business-park',
      'patria-betim',
      'hglg-betim',
      'hglg-betim-bts-meli',
      'patria-ribeirao-das-neves',
    ],
    matchCities: ['Extrema', 'Pouso Alegre', 'Betim', 'Ribeirão das Neves'],
    faqs: [
      {
        questionPt: 'A distância de Extrema até São Paulo inviabiliza entregas rápidas?',
        questionEn: 'Does Extrema’s distance to São Paulo hurt delivery speed?',
        answerPt:
          'Não. A cerca de 100 km da capital pela Fernão Dias duplicada (~1h30 de viagem), grandes operações de e-commerce abastecem cross-dockings na Grande SP diariamente com ganho expressivo de margem tributária e imobiliária.',
        answerEn:
          'No. Located ~100 km via dual-lane Fernão Dias (~90 min), major e-commerce networks feed Greater São Paulo cross-docking hubs daily while capturing strong real estate and tax savings.',
      },
      {
        questionPt: 'A Octis assessora também operações Built-to-Suit (BTS) em Extrema?',
        questionEn: 'Does Octis also advise on Built-to-Suit (BTS) projects in Extrema?',
        answerPt:
          'Sim. Além da locação de módulos prontos em condomínios AAA, estruturamos concorrências entre desenvolvedores para galpões sob medida (BTS) e operações de Sale & Leaseback em Minas Gerais e São Paulo.',
        answerEn:
          'Yes. Beyond leasing existing Class-A modules, we run competitive developer RFPs for Built-to-Suit facilities and Sale & Leaseback structures across MG and SP.',
      },
    ],
  },
];

export function getCorridorBySlug(slug: string): CorridorHub | undefined {
  return corridorsData.find((c) => c.slug === slug);
}

const NEIGHBORHOOD_TO_CORRIDOR: Record<string, string> = {
  'faria lima': 'alugar-escritorio-faria-lima',
  pinheiros: 'alugar-escritorio-faria-lima',
  'jardim paulistano': 'alugar-escritorio-faria-lima',
  'butantã': 'alugar-escritorio-faria-lima',
  'vila leopoldina': 'alugar-escritorio-faria-lima',
  'itaim bibi': 'alugar-escritorio-itaim-bibi',
  itaim: 'alugar-escritorio-itaim-bibi',
  'vila olímpia': 'alugar-escritorio-vila-olimpia',
  'vila olimpia': 'alugar-escritorio-vila-olimpia',
  'bela vista': 'alugar-escritorio-paulista-jardins',
  'jardim paulista': 'alugar-escritorio-paulista-jardins',
  'jardim europa': 'alugar-escritorio-paulista-jardins',
  'cerqueira césar': 'alugar-escritorio-paulista-jardins',
  'cerqueira cesar': 'alugar-escritorio-paulista-jardins',
  'consolação': 'alugar-escritorio-paulista-jardins',
  paulista: 'alugar-escritorio-paulista-jardins',
  jardins: 'alugar-escritorio-paulista-jardins',
  berrini: 'alugar-escritorio-berrini-chucri-zaidan',
  'cidade monções': 'alugar-escritorio-berrini-chucri-zaidan',
  brooklin: 'alugar-escritorio-berrini-chucri-zaidan',
  'vila cordeiro': 'alugar-escritorio-berrini-chucri-zaidan',
  'jardim das acácias': 'alugar-escritorio-berrini-chucri-zaidan',
  'chácara santo antônio': 'alugar-escritorio-berrini-chucri-zaidan',
  'santo amaro': 'alugar-escritorio-berrini-chucri-zaidan',
  'campo belo': 'alugar-escritorio-berrini-chucri-zaidan',
  morumbi: 'alugar-escritorio-berrini-chucri-zaidan',
  'cidade jardim': 'alugar-escritorio-berrini-chucri-zaidan',
};

export function getCorridorForBuilding(building: {
  slug: string;
  assetType?: 'office' | 'logistics';
  neighborhood: string;
  city: string;
}): CorridorHub | undefined {
  const category = building.assetType === 'logistics' ? 'logistics' : 'office';
  const sameCategory = corridorsData.filter((c) => c.category === category);

  // 1. Direct featured slug match
  const bySlug = sameCategory.find((c) => c.featuredSlugs.includes(building.slug));
  if (bySlug) return bySlug;

  // 2. Direct matchNeighborhoods / matchCities match (supports compound names like "Consolação / Cerqueira César")
  const nbLower = building.neighborhood.trim().toLowerCase();
  const nbParts = nbLower
    .split(/[\/,]/)
    .map((part) => part.trim())
    .filter(Boolean);
  const cityLower = building.city.trim().toLowerCase();

  const byAttr = sameCategory.find(
    (c) =>
      c.matchNeighborhoods?.some((n) => {
        const target = n.toLowerCase();
        return target === nbLower || nbParts.includes(target);
      }) || c.matchCities?.some((ct) => ct.toLowerCase() === cityLower)
  );
  if (byAttr) return byAttr;

  // 3. Secondary neighborhood-to-corridor mapping for SP office towers
  if (category === 'office') {
    const mappedSlug =
      NEIGHBORHOOD_TO_CORRIDOR[nbLower] ||
      nbParts.map((part) => NEIGHBORHOOD_TO_CORRIDOR[part]).find(Boolean);
    if (mappedSlug) {
      return sameCategory.find((c) => c.slug === mappedSlug);
    }
  }

  return undefined;
}

export interface CorridorBuildingRef {
  slug: string;
  name: string;
  assetType?: 'office' | 'logistics';
  neighborhood: string;
  city: string;
  state: string;
}

export function getBuildingsForCorridor<T extends CorridorBuildingRef>(
  hub: CorridorHub,
  allBuildings: T[]
): T[] {
  const isLogistics = hub.category === 'logistics';
  const featuredSet = new Set(hub.featuredSlugs);

  const featured = hub.featuredSlugs
    .map((s) => allBuildings.find((b) => b.slug === s))
    .filter((b): b is T => Boolean(b));

  const extras = allBuildings.filter((b) => {
    if (featuredSet.has(b.slug)) return false;
    if ((b.assetType === 'logistics') !== isLogistics) return false;
    const nbLower = b.neighborhood.trim().toLowerCase();
    const nbParts = nbLower
      .split(/[\/,]/)
      .map((part) => part.trim())
      .filter(Boolean);
    const cityLower = b.city.trim().toLowerCase();

    if (
      hub.matchNeighborhoods?.some((n) => {
        const target = n.toLowerCase();
        return target === nbLower || nbParts.includes(target);
      })
    ) {
      return true;
    }
    if (hub.matchCities?.some((c) => c.toLowerCase() === cityLower)) {
      return true;
    }
    return getCorridorForBuilding(b)?.slug === hub.slug;
  });

  return [...featured, ...extras];
}

function getPeerClusterKey(b: CorridorBuildingRef): string {
  const corridor = getCorridorForBuilding(b);

  if (b.assetType === 'logistics') {
    if (corridor) return `logistics:${corridor.slug}`;
    if (b.state.toUpperCase() === 'SP') return 'logistics:sp-outros';
    return 'logistics:brasil-outros';
  }

  if (
    corridor?.slug === 'alugar-escritorio-itaim-bibi' ||
    corridor?.slug === 'alugar-escritorio-vila-olimpia'
  ) {
    return 'office:itaim-vila-olimpia';
  }
  if (corridor) return `office:${corridor.slug}`;

  if (b.neighborhood.trim().toLowerCase() === 'indianópolis') {
    return 'office:itaim-vila-olimpia';
  }
  return 'office:alugar-escritorio-faria-lima';
}

export function getNeighborBuildings<T extends CorridorBuildingRef>(
  building: T,
  allBuildings: T[],
  count = 4
): T[] {
  const clusterKey = getPeerClusterKey(building);
  const cluster = allBuildings
    .filter((b) => getPeerClusterKey(b) === clusterKey)
    .sort(
      (a, b) =>
        a.state.localeCompare(b.state, 'pt-BR') ||
        a.city.localeCompare(b.city, 'pt-BR') ||
        a.neighborhood.localeCompare(b.neighborhood, 'pt-BR') ||
        a.name.localeCompare(b.name, 'pt-BR') ||
        a.slug.localeCompare(b.slug, 'pt-BR')
    );

  const n = cluster.length;
  const idx = cluster.findIndex((b) => b.slug === building.slug);
  if (idx === -1 || n <= 1) return [];

  const targetCount = Math.min(count, n - 1);
  const offsets: number[] =
    targetCount === 4
      ? [-2, -1, 1, 2]
      : Array.from({ length: n - 1 }, (_, i) => {
          const step = Math.floor(i / 2) + 1;
          return i % 2 === 0 ? -step : step;
        });

  const neighbors: T[] = [];
  const seen = new Set<string>([building.slug]);
  for (const offset of offsets) {
    if (neighbors.length >= targetCount) break;
    const candidate = cluster[((idx + offset) % n + n) % n];
    if (!seen.has(candidate.slug)) {
      seen.add(candidate.slug);
      neighbors.push(candidate);
    }
  }

  return neighbors;
}
