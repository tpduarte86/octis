export interface TranslationData {
  header: {
    nav: {
      home: string;
      about: string;
      services: string;
      development: string;
      leadership: string;
      redditArticles: string;
      redditFaq: string;
      contact: string;
    };
    contactButton: string;
    langSwitch: string;
  };
  hero: {
    badge: string;
    h1Main: string;
    h1Accent: string;
    h1SrOnly: string;
    h1Sub: string;
    description: string;
    ctaServices: string;
    ctaContact: string;
    cred1Title: string;
    cred1Desc: string;
    cred2Title: string;
    cred2Desc: string;
    cred3Title: string;
    cred3Desc: string;
  };
  about: {
    badge: string;
    title: string;
    p1: string;
    p2: string;
    p3: string;
    point1Title: string;
    point1Desc: string;
    point2Title: string;
    point2Desc: string;
    point3Title: string;
    point3Desc: string;
    point4Title: string;
    point4Desc: string;
    cardBadge: string;
    cardDesc: string;
  };
  services: {
    badge: string;
    title: string;
    subtitle: string;
    ctaConsult: string;
    scopeLabel: string;
    items: {
      title: string;
      tag: string;
      description: string;
      points: string[];
    }[];
  };
  development: {
    badge: string;
    title: string;
    subtitle: string;
    examplesLabel: string;
    residentialPortalPrefix: string;
    residentialPortalDomain: string;
    items: {
      title: string;
      scope: string;
      description: string;
      types: string[];
    }[];
  };
  leadership: {
    badge: string;
    title: string;
    subtitle: string;
    stat1Number: string;
    stat1Label: string;
    stat1Desc: string;
    stat2Number: string;
    stat2Label: string;
    stat2Desc: string;
    stat3Number: string;
    stat3Label: string;
    stat3Desc: string;
    boxTitle: string;
    commitments: {
      title: string;
      desc: string;
    }[];
  };
  blog: {
    badge: string;
    title: string;
    subtitle: string;
    filterAll: string;
    categories: string[];
    readTimeLabel: string;
    takeawaysTitle: string;
    backBtn: string;
    shareBtn: string;
    copiedText: string;
    ctaBoxTitle: string;
    ctaBoxDesc: string;
    ctaBoxBtn: string;
    articles: {
      id: string;
      title: string;
      category: string;
      readTime: string;
      date: string;
      summary: string;
      takeaways: string[];
      content: {
        intro: string;
        sections: {
          heading: string;
          paragraphs: string[];
        }[];
        conclusion: string;
      };
    }[];
  };
  redditQuestions: {
    badge: string;
    title: string;
    subtitle: string;
    filterAll: string;
    filters: string[];
    searchPlaceholder: string;
    verifiedBadge: string;
    whyOctisBadge: string;
    answersCount: string;
    noResults: string;
    clearFilters: string;
    ctaTitle: string;
    ctaDesc: string;
    ctaBtn: string;
    questions: {
      id: string;
      subreddit: string;
      category: string;
      author: string;
      upvotes: number;
      commentsCount: number;
      question: string;
      context: string;
      octisAnswer: {
        title: string;
        paragraphs: string[];
        whyOctis: string;
      };
    }[];
  };
  faq: {
    badge: string;
    title: string;
    subtitle: string;
    calloutText: string;
    calloutBtn: string;
    items: {
      category: string;
      question: string;
      answer: string;
    }[];
  };
  contact: {
    badge: string;
    title: string;
    subtitle: string;
    emailLabel: string;
    locationLabel: string;
    locationVal: string;
    hoursLabel: string;
    hoursVal: string;
    formTitle: string;
    formSubtitle: string;
    successNotice: string;
    nameLabel: string;
    namePlaceholder: string;
    companyLabel: string;
    companyPlaceholder: string;
    emailInputLabel: string;
    emailPlaceholder: string;
    phoneLabel: string;
    phonePlaceholder: string;
    mandateLabel: string;
    mandates: { value: string; label: string }[];
    messageLabel: string;
    messagePlaceholder: string;
    submitBtn: string;
  };
  footer: {
    description: string;
    location: string;
    navTitle: string;
    solutionsTitle: string;
    copyright: string;
    locationDetail: string;
    solutions: string[];
  };
}

export const translations: Record<'pt' | 'en', TranslationData> = {
  pt: {
    header: {
      nav: {
        home: 'Início',
        about: 'Quem Somos',
        services: 'Serviços',
        development: 'Imóveis',
        leadership: 'Experiência',
        redditArticles: 'Artigos',
        redditFaq: 'Reddit FAQ',
        contact: 'Contato',
      },
      contactButton: 'Falar com a Equipe',
      langSwitch: 'Idioma',
    },
    hero: {
      badge: 'Octis Real Estate • São Paulo e Brasil',
      h1Main: 'Transações &',
      h1Accent: 'Funding Imobiliário',
      h1SrOnly: ' — Análises e Discussões Reddit de Real Estate',
      h1Sub: 'Transações e Funding Imobiliário • São Paulo & Brasil',
      description:
        'Conectamos você a quem quer comprar, alugar ou financiar seu imóvel. Atuamos em compra e venda, locação comercial, renegociação de contratos e operações de CRI em todo o Brasil.',
      ctaServices: 'Nossos Serviços',
      ctaContact: 'Falar com a Equipe',
      cred1Title: 'Financiamento de Obras',
      cred1Desc: 'Recursos para incorporadoras e loteamentos',
      cred2Title: 'Todos os Imóveis',
      cred2Desc: 'Do simples ao alto padrão',
      cred3Title: '+15 Anos de Mercado',
      cred3Desc: '+R$ 1 bilhão transacionado',
    },
    about: {
      badge: 'Sobre a Octis',
      title: 'Assessoria imobiliária direta para empresas, proprietários e incorporadoras.',
      p1: 'Com sede em São Paulo e atuação nos principais polos do Brasil, a Octis Real Estate conecta proprietários, empresas e incorporadoras a compradores, inquilinos e investidores. Assessoramos compra e venda, aluguel, Sale & Leaseback e levantamento de recursos via dívida ou equity.',
      p2: 'Nosso trabalho é direto: avaliamos o imóvel com base em transações reais, chegamos aos interessados certos e conduzimos a negociação até a assinatura.',
      p3: 'Atendemos todos os tipos de imóveis: residencial (incorporadores), loteamentos, galpões, prédios comerciais e terrenos para construção.',
      point1Title: 'Securitização (CRI)',
      point1Desc: 'Recursos para incorporadoras, loteamentos e novos projetos.',
      point2Title: 'Todos os Imóveis',
      point2Desc: 'Do padrão econômico ao AAA.',
      point3Title: 'Compradores e Fundos',
      point3Desc: 'Contato direto com investidores e fundos de investimento.',
      point4Title: 'Foco em Fechar Negócio',
      point4Desc: 'Condução técnica até a assinatura, com respaldo jurídico.',
      cardBadge: 'Nosso Objetivo',
      cardDesc: 'Fechar operações imobiliárias consistentes e estruturar funding para obras.',
    },
    services: {
      badge: 'O Que Fazemos',
      title: 'Soluções Imobiliárias & Funding Estruturado',
      subtitle: 'Atuamos junto a proprietários, incorporadoras e empresas em locação corporativa, compra e venda, Sale & Leaseback e captação via CRI.',
      ctaConsult: 'Consultar sobre este serviço',
      scopeLabel: 'Escopo de atuação:',
      items: [
        {
          title: 'Funding Imobiliário & Antecipação de Recebíveis (CRI)',
          tag: 'Liquidez & Caixa',
          description: 'Conectamos proprietários e incorporadoras a securitizadoras e fundos. A operação financia obras e também permite que proprietários de imóveis prontos alugados gerem caixa imediato antecipando recebíveis de aluguel.',
          points: [
            'Conexão direta de incorporadoras e proprietários às principais securitizadoras',
            'Financiamento de obras para residenciais, loteamentos e galpões comerciais',
            'Geração de caixa para proprietários de imóveis prontos com contratos de aluguel em andamento',
            'Antecipação de parcelas futuras de vendas ou fluxos de locação',
            'Recursos de longo prazo fora das travas dos bancos tradicionais',
          ],
        },
        {
          title: 'Tenant Representation',
          tag: 'Para Empresas e Inquilinos',
          description: 'Apoiamos empresas e indústrias na busca, negociação e locação de escritórios, prédios comerciais e galpões logísticos, com defesa exclusiva do ocupante.',
          points: [
            'Representação exclusiva da sua empresa na busca e escolha do imóvel',
            'Test-fit gratuito: estudo prévio de layout arquitetônico e ocupação sem custo',
            'Análise prática de espaço, localização e custo total de ocupação (TCO)',
            'Negociação comercial de aluguel, carência de obra e verba de reforma',
            'Em mandatos separados, representação de proprietários na busca por inquilinos corporativos',
          ],
        },
        {
          title: 'Renegociação de Contratos de Aluguel',
          tag: 'Redução de Custos',
          description: 'Representamos inquilinos ou proprietários na renegociação de contratos vigentes para ajustar o aluguel ao mercado e rever prazos e encargos.',
          points: [
            'Ajuste do aluguel ao patamar real de contratos fechados na região',
            'Renegociação de prazos, multas e índices de reajuste (IPCA / IGP-M)',
            'Apoio em renovações de contrato de longo prazo',
            'Adequação de espaço: devolução parcial, expansão ou sublocação',
          ],
        },
        {
          title: 'Compra e Venda de Imóveis',
          tag: 'Intermediação Direta',
          description: 'Apoiamos proprietários e compradores na negociação de imóveis de todos os padrões, da avaliação de mercado à prospecção de interessados e assinatura.',
          points: [
            'Galpões industriais e centros de distribuição',
            'Prédios comerciais, lajes corporativas e salas',
            'Empreendimentos residenciais e edifícios completos',
            'Terrenos e glebas para novas construções',
          ],
        },
        {
          title: 'Sale & Leaseback (Vender e Continuar Alugando)',
          tag: 'Liberar Caixa para a Empresa',
          description: 'A empresa vende o imóvel próprio onde opera e permanece no mesmo local em contrato de longo prazo, transformando o ativo em caixa, com possibilidade de opção de recompra.',
          points: [
            'Transformar o imóvel próprio em dinheiro no caixa da empresa',
            'Contratos de aluguel geralmente de 5 a 20 anos para manter a operação no mesmo endereço',
            'Opção de recompra do ativo pelo ocupante a preço pré-determinado',
            'Recursos livres para expansão, compra de máquinas ou pagamento de dívidas',
            'Apresentação direta a investidores e fundos imobiliários capitalizados',
          ],
        },
        {
          title: 'Sócios Investidores e Parcerias',
          tag: 'Parcerias & Terrenos',
          description: 'Conectamos donos de terrenos e projetos a incorporadoras e investidores com capital para iniciar ou acelerar obras.',
          points: [
            'Entrada de investidores com capital em novos empreendimentos',
            'Permutas e parcerias entre donos de terrenos e incorporadoras',
            'Apresentação de projetos a gestores de fundos imobiliários',
            'Negociação direta das condições societárias e de retorno',
          ],
        },
      ],
    },
    development: {
      badge: 'Imóveis Atendidos',
      title: 'Atendemos todas as classes de ativos, dos mais simples ao AAA.',
      subtitle: 'Atuamos de galpões de bairro e terrenos para loteamento a empreendimentos residenciais econômicos e lajes corporativas de alto padrão.',
      examplesLabel: 'Exemplos atendidos:',
      residentialPortalPrefix: 'Busca de apartamentos? Acesse ',
      residentialPortalDomain: 'prontoapto.com.br',
      items: [
        {
          title: 'Desenvolvimento Residencial',
          scope: 'Do Econômico ao Alto Padrão',
          description: 'Atendemos desenvolvedores e incorporadores na viabilização e funding de empreendimentos residenciais de diversos padrões.',
          types: ['Apartamentos econômicos e médio padrão', 'Edifícios residenciais de alto padrão', 'Condomínios de casas e vilas', 'Loteamentos residenciais urbanos'],
        },
        {
          title: 'Galpões e Centros Logísticos',
          scope: 'Do Simples ao Padrão AAA',
          description: 'Trabalhamos com imóveis industriais e logísticos de qualquer porte: de galpões urbanos para last-mile a grandes centros de distribuição e parques logísticos.',
          types: ['Galpões comerciais e industriais de bairro', 'Centros de distribuição de grande porte', 'Imóveis sob medida para locação (Built-to-Suit)', 'Condomínios logísticos com múltiplos galpões'],
        },
        {
          title: 'Comercial e Escritórios',
          scope: 'Salas, Lojas e Prédios Inteiros',
          description: 'Apoiamos proprietários e empresas na compra, venda e locação de imóveis comerciais em bairros tradicionais e nos principais eixos corporativos.',
          types: ['Lajes comerciais e escritórios corporativos', 'Prédios comerciais inteiros (monousuário)', 'Lojas de rua e pontos comerciais', 'Clínicas, centros médicos e educacionais'],
        },
        {
          title: 'Terrenos e Loteamentos',
          scope: 'Áreas Urbanas e de Expansão',
          description: 'Atuamos na negociação e viabilização de terrenos para novas construções, projetos imobiliários e loteamentos residenciais ou industriais.',
          types: ['Glebas para loteamentos abertos e fechados', 'Terrenos urbanos para prédios residenciais', 'Áreas às margens de rodovias para galpões', 'Venda e permuta de terrenos'],
        },
      ],
    },
    leadership: {
      badge: 'Nossa Experiência',
      title: 'Mais de 15 Anos de Atuação no Mercado Imobiliário',
      subtitle: 'Mais de 15 anos conduzindo negociações imobiliárias e operações de mercado de capitais para empresas, proprietários de terras e investidores.',
      stat1Number: '+15 Anos',
      stat1Label: 'Experiência no Mercado',
      stat1Desc: 'Vivência em diferentes ciclos da economia e do mercado imobiliário brasileiro.',
      stat2Number: '+R$ 1 Bi',
      stat2Label: 'Volume em Imóveis Transacionados',
      stat2Desc: 'Negociações concluídas em galpões, prédios comerciais, loteamentos e residenciais.',
      stat3Number: 'Todas as Classes',
      stat3Label: 'Do Imóvel Simples ao Padrão AAA',
      stat3Desc: 'Atendimento ajustado ao porte e ao momento de cada cliente.',
      boxTitle: 'Como Trabalhamos com Você',
      commitments: [
        { title: 'Comunicação Direta', desc: 'Conversa clara e sem jargão desnecessário.' },
        { title: 'Acesso a Compradores e Fundos', desc: 'Conexão direta com quem tem capital disponível para comprar ou investir.' },
        { title: 'Agilidade no CRI', desc: 'Estruturação direta para emitir o CRI e liberar o recurso na obra.' },
        { title: 'Acompanhamento Integral', desc: 'A mesma equipe do primeiro contato até a assinatura e o desembolso.' },
      ],
    },
    blog: {
      badge: 'Artigos & Insights de Mercado',
      title: 'Conteúdos sobre Imóveis, CRI e Capital Markets',
      subtitle: 'Informações diretas para proprietários, incorporadoras e investidores entenderem as melhores soluções do mercado.',
      filterAll: 'Todos',
      categories: ['Todos', 'Tenant Representation', 'Renegociação de Aluguel', 'CRI & Financiamento', 'Sale & Leaseback', 'Desenvolvimento Imobiliário', 'Compra e Venda', 'Mercado Imobiliário'],
      readTimeLabel: 'de leitura',
      takeawaysTitle: 'Pontos Principais Deste Artigo:',
      backBtn: 'Voltar para Artigos',
      shareBtn: 'Compartilhar',
      copiedText: 'Link copiado!',
      ctaBoxTitle: 'Precisa viabilizar uma operação para seu projeto ou imóvel?',
      ctaBoxDesc: 'A Octis Real Estate conecta incorporadoras, loteadoras e proprietários aos investidores e compradores certos em todo o Brasil.',
      ctaBoxBtn: 'Falar com Especialistas',
      articles: [
        {
          id: 'quanto-custa-implantar-escritorio-corporativo-2027',
          title: 'Quanto custa implantar um escritório corporativo em 2027?',
          category: 'Tenant Representation',
          readTime: '6 min',
          date: '27 de Novembro de 2026',
          summary:
            'Do custo de reforma por m² ao valor da laje corporativa em São Paulo: os números reais para montar o orçamento de 2027 sem surpresas de CapEx nem OpEx.',
          takeaways: [
            'Área de Carpete x Área BOMA: o fit-out incide sobre a área útil (carpete), enquanto aluguel, condomínio e IPTU incidem sobre a área BOMA.',
            'Custo de reforma por m² de carpete em 2027: R$ 4.000/m² (Simples), R$ 5.500/m² (Médio) e a partir de R$ 7.000/m² (Alto Padrão).',
            'Na prática (80 pessoas, 80% híbrido, 823 m² BOMA em prédio Padrão A), a diferença entre Faria Lima (~R$ 3.306/pessoa/mês) e Berrini / Chucri Zaidan (~R$ 2.080/pessoa/mês) chega a R$ 1.226 por colaborador todos os meses.',
            'Negociar com 9 a 12 meses de antecedência usando LOIs simultâneas, test-fit prévio e comparativo ficar vs. mudar reduz drasticamente o TCO em 5 anos.',
          ],
          content: {
            intro:
              'Planejar a implantação de um novo escritório corporativo para 2027 exige ir além do preço pedido de aluguel por metro quadrado. Na prática, o erro mais caro que empresas cometem ao planilhar uma mudança é olhar o aluguel isoladamente, subestimando os custos de obra e os custos mensais do novo escritório, a diferença entre área de carpete e área BOMA e o impacto real de condomínio, IPTU e carência ao longo de um contrato típico de 5 anos. Neste guia, reunimos as referências preliminares de mercado para calcular quanto custa montar um escritório corporativo em 2027 em São Paulo e nos principais eixos empresariais, com uma simulação real de Custo Total de Ocupação em 60 meses.',
            sections: [
              {
                heading: '1. O primeiro erro do orçamento: Área de Carpete x Área BOMA',
                paragraphs: [
                  'Antes de estimar o valor da obra ou do aluguel, é fundamental separar duas metragens que quase sempre geram distorção na planilha:',
                  '• Área de Carpete (útil): é o espaço que sua equipe realmente ocupa — estações de trabalho, salas de reunião, recepção, copa, circulação interna e banheiros privativos. A obra (fit-out), mobiliário e demais investimentos incidem sobre a área de carpete.',
                  '• Área BOMA (locável): inclui uma fração das áreas comuns do andar e do edifício (halls de elevadores, banheiros coletivos, shafts técnicos). O aluguel, o condomínio e o IPTU incidem sobre a área BOMA.',
                  'Em torres corporativas modernas de São Paulo, a eficiência média da área BOMA fica em torno de 70%, dependendo da quantidade de área comum que o condomínio oferece. Na prática, isso significa que uma operação que precisa de 700 m² de área de carpete precisará alugar cerca de 1.000 m² de área BOMA (700 ÷ 0,70). Ignorar essa conversão derruba o orçamento em quase 30% logo na largada.',
                ],
              },
              {
                heading: '2. Como dimensionar o tamanho do escritório para 2027 (trabalho híbrido)',
                paragraphs: [
                  'Com o modelo híbrido consolidado, poucas empresas ainda dimensionam estações para 100% do quadro de colaboradores ao mesmo tempo. O cálculo parte de dois parâmetros:',
                  '• Fator de trabalho híbrido: percentual do time presente no dia de pico (em geral entre 60% e 80%).',
                  '• Densidade por posição de trabalho — Layout Básico (7 m²/posição): open space enxuto, estações lineares e salas de apoio essenciais; Layout Intermediário (9 m²/posição): equilíbrio entre estações confortáveis, salas de reunião, phone booths, cafeteria e copa; Layout Intermediário/Alto Padrão (a partir de 11 m²/posição): maior circulação, salas de diretoria, boardroom, recepção ampla e áreas de convivência.',
                  'Exemplo prático: uma empresa com 80 colaboradores, pico presencial de 80% (64 posições simultâneas) e padrão Intermediário (9 m²/posição) precisa de 576 m² de carpete — o equivalente a 823 m² BOMA (a 70% de eficiência).',
                ],
              },
              {
                heading: '3. Custo de reforma de escritório por m² em 2027 (CapEx de fit-out)',
                paragraphs: [
                  'Em projetos partindo de core and shell ou com reforma abrangente (obra civil, ar-condicionado interno, elétrica, adequações de forro, piso, iluminação, infraestrutura de TI e mobiliário), os patamares referenciais por m² de área de carpete são:',
                  '• Padrão Simples — R$ 4.000/m²: obra funcional, mobiliário corporativo de entrada e infraestrutura básica de TI.',
                  '• Padrão Médio — R$ 5.500/m²: acústica reforçada, divisórias de vidro, mobiliário ergonômico e infraestrutura completa de TI.',
                  '• Alto Padrão — a partir de R$ 7.000/m²: marcenaria sob medida, acabamentos diferenciados e mobiliário nacional de padrão mais elevado. Para alto padrão, os valores podem subir muito dependendo da quantidade de marcenaria desejada, divisórias de vidro duplo e móveis importados.',
                  'Atenção: imóveis já prontos (plug-and-play) ou com aproveitamento de piso, forro, ar-condicionado e divisórias podem reduzir significativamente esse desembolso inicial — um ponto estratégico na etapa de busca de imóveis.',
                ],
              },
              {
                heading: '4. Aluguel de laje corporativa em São Paulo: referência por região (Padrão A e AAA)',
                paragraphs: [
                  'Para comparar regiões com precisão, olhe sempre para o pacote mensal completo por m² BOMA (aluguel + condomínio + IPTU). Atualmente, em torres Padrão AAA, o aluguel na Faria Lima pode alcançar mais de R$ 400/m², enquanto na Berrini / Chucri Zaidan um AAA gira em torno de R$ 140/m².',
                  'Para detalhes de cada submercado, vale consultar o time da Octis Real Estate para avaliar as opções, valores reais de contratos fechados e preços disponíveis em cada eixo corporativo.',
                ],
              },
              {
                heading: '5. Quanto custa na prática?',
                paragraphs: [
                  'Vamos colocar os números lado a lado para a mesma empresa (80 pessoas, 80% híbrido, 576 m² de carpete, 823 m² BOMA, obra padrão Médio de R$ 5.500/m² e 3 meses de carência de aluguel) em dois eixos distintos, ambos em edifícios Padrão A. Na Faria Lima, o custo total efetivo pode passar dos R$ 3.306 por pessoa/mês, enquanto na Berrini / Chucri Zaidan o custo em um prédio padrão alto-médio (A) ficaria na casa dos R$ 2.080 por pessoa/mês.',
                  'Conclusão: com exatamente a mesma metragem e o mesmo padrão de acabamento, a escolha do eixo corporativo gera uma diferença de R$ 1.226 por colaborador todos os meses.',
                  '(Os valores acima são estimativas preliminares de referência para planejamento; o orçamento final depende do edifício, estado de entrega da laje, projeto executivo e negociação contratual.)',
                ],
              },
              {
                heading: '6. Cinco alavancas para reduzir o custo do escritório em 2027 sem perder padrão',
                paragraphs: [
                  'Empresas que negociam um novo escritório com antecedência (idealmente de 9 a 12 meses antes do vencimento do contrato atual) conseguem capturar economias relevantes nas cinco frentes abaixo:',
                  '• Competição real via Cartas de Intenção (LOI) simultâneas: negociar apenas um prédio de cada vez entrega o poder de barganha ao locador. Colocar 2 ou 3 edifícios qualificados em concorrência direta melhora preço de aluguel, carência e flexibilidade de devolução.',
                  '• Test-fit arquitetônico antes de assinar: validar o layout na planta real do prédio evita alugar área excedente por causa de pilares, formato irregular da laje ou baixa eficiência BOMA.',
                  '• Aproveitamento de benfeitorias e verba de TI (Tenant Improvement): em mercados com oferta disponível, é possível negociar meses extras de carência para o período de obra ou desconto inicial que amortiza parte do fit-out.',
                  '• Cláusulas de proteção contratual: atenção ao indexador anual (IPCA vs. IGP-M), teto de multa rescisória proporcional, critérios de devolução do imóvel e proteção ao direito de renovação.',
                  '• Comparar “ficar e renegociar” vs. “mudar”: antes de gastar milhões em uma nova obra, vale simular se uma renegociação do contrato atual — apoiada por propostas reais de outros edifícios — não entrega um VPL (Valor Presente Líquido) melhor.',
                  'Esse trabalho técnico e comercial, conduzido exclusivamente do lado do inquilino e sem conflito de interesses com proprietários, é conhecido no mercado corporativo como Tenant Representation.',
                ],
              },
            ],
            conclusion:
              'Quer calcular rapidamente com as suas premissas, como headcount, padrão de acabamento e bairro da sua empresa? Simule o cenário da sua empresa em 1 minuto na Calculadora de Custo de Escritório Corporativo da Octis Real Estate ou fale com nosso time de Tenant Representation.',
          },
        },
        {
          id: 'o-que-e-tenant-representation-guia-completo',
          title: 'O que é Tenant Representation? Fases, Benefícios e Como Funciona no Brasil',
          category: 'Tenant Representation',
          readTime: '6 min',
          date: '14 de Novembro de 2026',
          summary: 'Guia definitivo sobre representação exclusiva de inquilinos e ocupantes: ausência de conflito de interesses, o que faz um Tenant Representative, as 4 fases do processo (da estratégia à LOI) e atuação em São Paulo e principais polos do Brasil.',
          takeaways: [
            'Definição: Tenant Representation é a representação exclusiva de quem vai alugar ou comprar um imóvel comercial ou logístico — nunca do proprietário.',
            'Ausência de conflito de interesses: sem lealdade dividida com o locador, toda a negociação foca na redução do Custo Total de Ocupação (TCO).',
            'As 4 fases do processo: 1. Estratégia e Planejamento; 2. Vistorias e Comparações; 3. Carta de Intenção (LOI); e 4. Fechamento do Contrato.',
            'Apoio completo: test-fit arquitetônico gratuito, pesquisa de contratos fechados e conformidade com a Lei do Inquilinato (Lei nº 8.245/91).',
          ],
          content: {
            intro: 'Uma consultoria de Tenant Representation (representação exclusiva de ocupantes ou inquilinos) é um serviço especializado no mercado imobiliário comercial e logístico em que um profissional ou empresa atua exclusivamente na defesa dos interesses de quem vai alugar ou comprar um imóvel — e não do proprietário. Presente globalmente e consolidado nos principais polos brasileiros, esse modelo elimina o conflito de interesses clássico da corretagem tradicional.',
            sections: [
              {
                heading: '1. O que faz um Tenant Representative?',
                paragraphs: [
                  'Na prática, o representante exclusivo do ocupante conduz cinco frentes  para proteger os interesses da empresa contratante:',
                  '• Busca e seleção: Mapeia o mercado (incluindo imóveis fora de portais) e encontra os melhores espaços comerciais, escritórios, galpões ou centros de distribuição para o perfil da empresa.', 
                  '• Ausência de conflito de interesses: Como trabalha apenas para o inquilino, não há lealdade dividida com o dono do imóvel.',
                  '• Negociação de termos do contrato: Negocia valores de aluguel, prazos, carências, verbas para reformas (fit-out), cláusulas de reajuste (IPCA vs. IGP-M), multas de rescisão e condições de renovação.', 
                  '• Apoio técnico e jurídico: Atua junto com arquitetos (test-fit gratuito) e auxilia a validar viabilidade técnica e conformidade com a Lei do Inquilinato.',
                  '• Economia de tempo e inteligência de dados: Utiliza comparativos reais de transações fechadas para gerar alto poder de barganha.',
                ],
              },
              {
                heading: '2. As 4 Principais Fases do Processo',
                paragraphs: [
                  '1. Estratégia e Planejamento: Definição das metas de expansão ou consolidação, orçamento, área necessária e requisitos técnicos antes de iniciar buscas ou visitar imóveis.',
                  '2. Vistorias e Comparações: Visitas técnicas guiadas para avaliar o estado real do imóvel, executar test-fit gratuito e calcular o Custo Total de Ocupação (aluguel, condomínio, IPTU e adequações).',
                  '3. Carta de Intenção (LOI): Formalização de propostas comerciais iniciais simultâneas para colocar diferentes proprietários competindo lado a lado.',
                  '4. Fechamento do Contrato: Condução detalhada de todas as cláusulas comerciais até a assinatura definitiva e entrega do imóvel.',
                ],
              },
              {
                heading: '3. Atuação em São Paulo e Principais Polos Corporativos e Logísticos',
                paragraphs: [
                  'Em mercados competitivos e aquecidos — como os corredores corporativos de São Paulo (Faria Lima, Itaim Bibi, Paulista, Berrini e Vila Olímpia), os polos logísticos paulistas (Alphaville, Guarulhos, Cajamar, Jundiaí e Campinas) e os principais centros nacionais (Rio de Janeiro, Belo Horizonte, Extrema, Curitiba, Joinville, Itajaí e Porto Alegre) — a presença de um Tenant Representative experiente faz a diferença entre pagar preço inflado de anúncio ou capturar carências expressivas e valores reais de mercado.',
                ],
              },
            ],
            conclusion: 'A Octis Real Estate atua como consultoria dedicada de Tenant Representation em São Paulo e nos principais polos do Brasil, oferecendo test-fit gratuito, inteligência de dados e negociação comercial sem conflito de interesses.',
          },
        },
        {
          id: 'aumento-abusivo-aluguel-comercial-escritorios-galpoes',
          title: 'Aumento Abusivo de Aluguel Comercial: Como Proteger sua Empresa em Escritórios e Galpões',
          category: 'Renegociação de Aluguel',
          readTime: '6 min',
          date: '28 de Março de 2026',
          summary: 'Como identificar aumentos desproporcionais de locadores, contestar a distorção do IGP-M, aplicar a Teoria da Imprevisão e utilizar laudos de mercado para reequilibrar o contrato.',
          takeaways: [
            'Aumentos arbitrários na renovação ou repasses desmedidos de índices inflacionários sem respaldo de mercado podem ser contestados formalmente.',
            'A disparidade do IGP-M frente ao IPCA gerou jurisprudência consolidada autorizando a substituição de indexador por onerosidade excessiva.',
            'O laudo técnico pericial de mercado é a ferramenta decisiva para comprovar que o valor cobrado supera a média de locação da região.',
            'A grande maioria das renegociações é solucionada amigavelmente quando a empresa apresenta alternativa técnica consistente e demonstra alternativas concretas de mercado.',
          ],
          content: {
            intro: 'Para empresas instaladas em lajes corporativas ou condomínios logísticos, o custo de ocupação representa uma das maiores despesas operacionais. Diante de reajustes descolados da realidade econômica ou exigências desproporcionais na renovação contratual, o locatário tem direitos assegurados pela legislação brasileira para evitar aumentos abusivos e proteger seu fluxo de caixa.',
            sections: [
              {
                heading: '1. O que configura aumento abusivo na locação comercial',
                paragraphs: [
                  'O aumento abusivo ocorre tipicamente em dois momentos: no reajuste anual por índices que sofreram distorções externas anormais (como picos do IGP-M decorrentes de oscilação cambial e commodities) ou na proximidade do término do contrato, quando o proprietário tenta impor um reajuste de 30% a 50% sob ameaça de não renovar ou exigir a desocupação imediata.',
                  'Embora vigore o princípio da autonomia da vontade, a Lei nº 8.245/1991 (Lei do Inquilinato) e o Código Civil Brasileiro estabelecem limites expressos contra a onerosidade excessiva e o enriquecimento sem causa. O valor da locação deve guardar estrita paridade com o valor de mercado de imóveis assemelhados na mesma microrregião.',
                ],
              },
              {
                heading: '2. IGP-M versus IPCA: A aplicação da Teoria da Imprevisão',
                paragraphs: [
                  'Durante períodos de forte descompasso econômico, o IGP-M registrou variações de mais de 30% em 12 meses, enquanto o faturamento das empresas e os índices gerais de preços (como o IPCA) oscilaram em patamares substancialmente menores. O repasse integral desse índice gerou desequilíbrio flagrante na equação econômico-financeira do contrato.',
                  'Com respaldo nos Artigos 317 e 478 do Código Civil (Teoria da Imprevisão), os Tribunais de Justiça brasileiros vêm consolidando entendimentos favoráveis à substituição excepcional do IGP-M pelo IPCA ou pelo índice que melhor reflita a recomposição monetária real sem distorção especulativa.',
                ],
              },
              {
                heading: '3. A força do laudo técnico pericial de mercado',
                paragraphs: [
                  'Alegações genéricas de que o aluguel "está caro" não possuem força de persuasão perante fundos imobiliários ou grandes proprietários corporativos. O contraponto eficaz exige um laudo mercadológico comparativo de acordo com a norma NBR 14.653 da ABNT.',
                  'O estudo avalia métricas objetivas: taxa de vacância do eixo logístico ou corporativo, valores de locação efetivamente praticados em contratos recentes, carências médias concedidas, despesas de condomínio/IPTU e o custo de reposição do inquilino caso o espaço fique vago.',
                ],
              },
              {
                heading: '4. Negociação fora dos tribunais antes do litígio',
                paragraphs: [
                  'O objetivo principal da empresa não é entrar em uma disputa judicial longa, mas chegar à mesa com argumentos sólidos. Notificações formais bem embasadas, junto com pesquisa de preços comparativos e opções reais de mudança caso o locador mantenha pedidos fora da curva, mudam o peso da conversa.',
                  'Proprietários e gestores de fundos sabem que um escritório ou galpão vago gera custo imediato com condomínio, IPTU e nova comercialização. Com dados na mão e assessoria experiente, na maioria dos casos o acordo sai sem precisar judicializar.',
                ],
              },
            ],
            conclusion: 'A Octis Real Estate revisa contratos de locação corporativa, produz levantamentos técnicos de mercado e conduz negociações de reequilíbrio para empresas em todo o país.',
          },
        },
        {
          id: 'acao-revisional-de-aluguel-requisitos-e-prazos',
          title: 'Ação Revisional de Aluguel Comercial: Requisitos, Prazo de 3 Anos e Como Negociar',
          category: 'Renegociação de Aluguel',
          readTime: '7 min',
          date: '23 de Dezembro de 2026',
          summary: 'Entenda o que é a Ação Revisional de Aluguel (Art. 19 da Lei do Inquilinato), o prazo mínimo de 3 anos, as regras do aluguel provisório (Art. 68) e como usar dados reais de mercado para negociar antes de judicializar.',
          takeaways: [
            'O Artigo 19 da Lei do Inquilinato (Lei nº 8.245/1991) permite que locador ou locatário peça a revisão judicial do aluguel após 3 anos de vigência do contrato ou do último acordo sobre o valor, quando não há consenso amigável.',
            'Reajustes anuais automáticos por índice contratual (IPCA ou IGP-M) não interrompem a contagem dos 3 anos; já um aditivo que renegocie ou altere o valor base do aluguel reinicia o prazo trienal.',
            'Em contratos atípicos de Built to Suit ou Sale & Leaseback (Art. 54-A), pode existir cláusula expressa de renúncia à ação revisional — ponto que precisa ser conferido antes de qualquer notificação.',
            'Pelo Artigo 68, o juiz pode fixar aluguel provisório com base em pesquisa de mercado: até 80% do valor pedido pelo locador, ou no mínimo 80% do aluguel vigente quando o pedido parte do locatário.',
            'Na prática corporativa, levantar contratos efetivamente fechados na microrregião e comparar o custo de ficar ou mudar costuma resolver a negociação fora do Judiciário.',
          ],
          content: {
            intro: 'A Ação Revisional de Aluguel é o instrumento previsto na Lei do Inquilinato para reequilibrar o valor da locação ao preço de mercado. Ela vale nos dois sentidos: tanto quando o aluguel de um escritório ou galpão ficou acima da média após repasses acumulados quanto quando o locador pressiona por um reajuste forte em mercados aquecidos de baixa vacância. A Octis atua na frente técnica e comercial — levantamento de contratos fechados, análise de ficar ou mudar e negociação direta — em conjunto com advogados imobiliários quando o caso exige via judicial.',
            sections: [
              {
                heading: '1. O que é a Ação Revisional de Aluguel e o que diz o Artigo 19',
                paragraphs: [
                  'O Artigo 19 da Lei nº 8.245/1991 estabelece que, não havendo acordo, locador ou locatário pode pedir a revisão judicial do aluguel após três anos de vigência do contrato ou do acordo anteriormente realizado, com o objetivo de ajustá-lo ao preço real de mercado.',
                  'A legitimidade é bilateral: qualquer uma das partes pode propor a ação quando houver descompasso relevante entre o valor pago e o praticado para imóveis semelhantes na mesma região. O processo trata exclusivamente do preço da locação e não altera o prazo contratual nem as demais cláusulas.',
                  'Por isso, ela se diferencia da Ação Renovatória (Artigo 51 da Lei do Inquilinato). A renovatória serve para proteger o ponto comercial e garantir a continuidade do contrato por novo período (desde que cumpridos os 5 anos de contrato e o prazo decadencial de 1 ano a 6 meses antes do término). Já a revisional pode ser discutida no meio da vigência, sempre que o marco de 3 anos for atingido.',
                ],
              },
              {
                heading: '2. Requisitos e o prazo de 3 anos na prática',
                paragraphs: [
                  'Para propor a ação revisional, dois requisitos centrais precisam estar preenchidos ao mesmo tempo: tentativa frustrada de acordo amigável entre as partes e transcurso mínimo de 3 anos desde o início da locação ou do último acordo que definiu o valor do aluguel.',
                  'Um ponto que costuma gerar erro no cálculo do prazo é a diferença entre reajuste anual e revisão de valor. O reajuste automático pelo índice previsto em contrato (como IPCA ou IGP-M) apenas recompõe a inflação e não interrompe a contagem dos 3 anos. Já um aditivo contratual que renegocie o preço base, conceda desconto definitivo ou altere o patamar do aluguel reinicia o prazo trienal.',
                  'Antes de enviar qualquer notificação, vale checar duas travas legais importantes. Pelo Artigo 68, § 1º, não cabe ação revisional na pendência de prazo para desocupação do imóvel. Além disso, em contratos atípicos como Built to Suit e determinadas operações de Sale & Leaseback (Artigo 54-A, § 1º), as partes podem ter renunciado expressamente ao direito de revisão do aluguel.',
                ],
              },
              {
                heading: '3. Aluguel provisório (Art. 68), perícia e efeitos da sentença',
                paragraphs: [
                  'Na petição inicial, a parte autora deve indicar o valor que entende justo, preferencialmente sustentado por estudo de mercado com amostras comparáveis. Ao receber a ação, o juiz designa audiência de conciliação e pode fixar um aluguel provisório, conforme as regras do Artigo 68, inciso II.',
                  'Esses limites têm impacto direto no caixa da empresa durante o processo: quando a ação é movida pelo locador, o aluguel provisório não pode ultrapassar 80% do valor pedido na inicial; quando parte do locatário, o provisório não pode ficar abaixo de 80% do aluguel vigente.',
                  'Sem acordo em audiência, o processo avança para perícia judicial avaliatória, normalmente elaborada segundo o método comparativo de dados de mercado da norma ABNT NBR 14.653. Ao final, o novo valor fixado em sentença retroage à data da citação (Artigo 69), permitindo cobrar ou compensar as diferenças acumuladas com correção.',
                ],
              },
              {
                heading: '4. Mercado aquecido: como responder a pedidos de aumento e decidir se fica ou muda',
                paragraphs: [
                  'Em polos corporativos e logísticos com baixa vacância, proprietários e fundos frequentemente usam a janela de 3 anos ou a renovação para pedir aumentos de 50%, 80% ou até o dobro do aluguel atual. Muitas vezes, o argumento vem apoiado em preços de anúncio publicados em portais imobiliários.',
                  'Preços de anúncio distorcem a conta porque refletem a pedida inicial do proprietário, sem mostrar descontos negociados, meses de carência ou ajuda de custo para obra concedidos em contratos efetivamente fechados. Antes de aceitar a exigência ou partir para o litígio, a empresa precisa verificar o metro quadrado real praticado no entorno.',
                  'Com essa referência em mãos, monta-se a conta financeira de ficar ou mudar: compara-se o custo de permanência no endereço atual (já ajustado a um valor realista de mercado) com o desembolso total de mudança, somando obra de adaptação (fit-out), cabeamento, transporte, devolução do imóvel atual e incentivos oferecidos por edifícios ou galpões concorrentes.',
                ],
              },
              {
                heading: '5. Negociação extrajudicial com dados reais antes de ir à Justiça',
                paragraphs: [
                  'Na maioria dos contratos corporativos, fechar um aditivo equilibrado fora do Judiciário costuma ser mais rápido, barato e seguro do que enfrentar anos de processo e perícia judicial, preservando o relacionamento com o proprietário ou gestor do fundo.',
                  'A Octis constrói essa posição com dois ativos práticos: pesquisa própria de contratos efetivamente fechados na microrregião e cotação de imóveis alternativos prontos para ocupação. Quando o locador percebe que a empresa conhece o preço real do mercado e tem opção concreta de mudança, o risco de vacância (meses sem receita, condomínio, IPTU e nova comissão) ajuda a trazer o valor de volta ao equilíbrio.',
                  'Se ainda assim não houver consenso e a empresa decidir acionar a Justiça junto ao seu departamento jurídico ou escritório de advocacia, o dossiê mercadológico e o comparativo de áreas já servem de base técnica consistente para instruir a petição inicial ou a defesa.',
                ],
              },
            ],
            conclusion: 'A Octis Real Estate apoia empresas em todo o Brasil em revisões e renegociações de aluguel de escritórios e galpões, combinando base de contratos fechados, estudo financeiro de ficar ou mudar e negociação direta com proprietários e fundos.',
          },
        },
        {
          id: 'direitos-do-locatario-renovacao-contrato-aluguel-comercial',
          title: 'Direitos do Locatário na Renovação Comercial: Artigo 51 e o Prazo Decadencial',
          category: 'Renegociação de Aluguel',
          readTime: '6 min',
          date: '20 de Março de 2026',
          summary: 'Tudo o que sua empresa precisa saber sobre o direito à renovação compulsória (Artigo 51 da Lei do Inquilinato), o prazo fatal de 1 ano a 6 meses antes do término e a proteção do ponto comercial.',
          takeaways: [
            'O Artigo 51 da Lei 8.245/91 assegura o direito à renovação compulsória do contrato para proteger o fundo de comércio e investimentos realizados pelo locatário.',
            'Requisitos: contrato escrito com prazo determinado, vigência mínima ininterrupta de 5 anos (ou soma de contratos sucessivos) e pelo menos 3 anos no mesmo ramo.',
            'O prazo de ajuizamento da Ação Renovatória é decadencial e fatal: deve ocorrer entre 1 ano e 6 meses antes da data de encerramento do contrato.',
            'Perder esse prazo retira a proteção legal do inquilino, permitindo que o locador imponha aumentos arbitrários ou exija despejo imotivado (denúncia vazia).',
          ],
          content: {
            intro: 'Construir a reputação de uma empresa em determinado endereço corporativo, polo logístico ou ponto comercial exige anos de dedicação, investimento em instalações (fit-out) e consolidação da carteira de clientes e fornecedores. Para proteger esse patrimônio imaterial — o fundo de comércio —, a legislação brasileira confere ao locatário o direito potestativo de renovação contratual obrigatória.',
            sections: [
              {
                heading: '1. Os requisitos cumulativos do Artigo 51 da Lei nº 8.245/91',
                paragraphs: [
                  'Para ter direito à renovação compulsória por via da Ação Renovatória, a empresa locatária deve preencher cumulativamente três requisitos fundamentais expressos em lei.',
                  'Primeiro: o contrato a renovar deve ter sido celebrado por escrito e com prazo determinado. Segundo: o prazo mínimo do contrato — ou a soma dos prazos ininterruptos de contratos sucessivos por escrito — deve ser de 5 anos. Terceiro: o locatário deve estar explorando seu ramo de atividade no mesmo imóvel há pelo menos 3 anos contínuos.',
                ],
              },
              {
                heading: '2. O prazo decadencial improrrogável: A janela de 1 ano a 6 meses',
                paragraphs: [
                  'Este é o ponto mais crítico e onde inúmeras empresas cometem erros irreparáveis. Conforme o § 5º do Artigo 51, a Ação Renovatória deve ser impreterivelmente ajuizada no período compreendido entre um ano e seis meses antes da data de término do contrato em vigor.',
                  'Trata-se de prazo decadencial, o que significa que não se interrompe nem se suspende por simples trocas de emails, notificações extrajudiciais ou reuniões informais com o proprietário. Se o prazo limite de seis meses for ultrapassado por apenas um dia, o locatário decai do direito à renovação forçada e fica vulnerável à denúncia vazia (despejo imotivado).',
                ],
              },
              {
                heading: '3. A exceção de retomada pelo locador e as hipóteses de indenização',
                paragraphs: [
                  'O proprietário somente pode recusar a renovação em situações estritas previstas no Artigo 52 da lei: realização de obras substanciais determinadas pelo Poder Público ou que valorizem notavelmente o imóvel, ou para uso próprio (com regras rígidas contra o uso no mesmo ramo de atividade do locatário).',
                  'Se a renovação não ocorrer por desídia, proposta de terceiro insincera ou descumprimento do locador das hipóteses legais, o locatário tem direito legal à indenização por perdas e danos, englobando a perda do ponto comercial e as despesas com mudança.',
                ],
              },
              {
                heading: '4. Gestão preventiva de vencimentos contratuais',
                paragraphs: [
                  'Empresas bem estruturadas iniciam o planejamento de renovação com 18 a 14 meses de antecedência. Isso proporciona tempo hábil para mapear imóveis concorrentes, confeccionar o laudo de avaliação e negociar amigavelmente com o locador.',
                  'Caso o proprietário resista ou adote táticas protelatórias para consumir o prazo legal, a empresa tem a segurança de ajuizar a Ação Renovatória tempestivamente com todas as certidões e garantias requeridas pela legislação.',
                ],
              },
            ],
            conclusion: 'A Octis Real Estate assessora empresas em Tenant Representation e gestão de contratos para que prazos importantes não passem despercebidos e a renovação aconteça em boa posição.',
          },
        },
        {
          id: 'cri-para-incorporadoras-e-loteamentos',
          title: 'O que é CRI Imobiliário: Obras e Antecipação de Recebíveis para Imóveis Alugados',
          category: 'CRI & Financiamento',
          readTime: '4 min',
          date: '15 de Março de 2026',
          summary: 'Entenda como os CRIs captam recursos via securitizadoras para financiar obras e como proprietários de imóveis prontos alugados geram caixa antecipando recebíveis futuros.',
          takeaways: [
            'O CRI serve tanto para financiar a construção de obras quanto para proprietários de imóveis prontos com contratos de aluguel em andamento.',
            'A principal proposta para proprietários é gerar caixa imediato antecipando o fluxo de aluguéis futuros sem precisar vender o imóvel.',
            'Incorporadoras financiam canteiros de obras e loteamentos com cronogramas aderentes à velocidade do projeto.',
          ],
          content: {
            intro: 'O Certificado de Recebíveis Imobiliários (CRI) virou uma das alternativas mais usadas no mercado de capitais brasileiro. Serve tanto para incorporadoras bancarem o andamento de obras quanto para donos de imóveis prontos e alugados levantarem caixa sem se desfazer do bem.',
            sections: [
              {
                heading: '1. Como o CRI funciona na prática: Obras e Imóveis Alugados',
                paragraphs: [
                  'Em obras e loteamentos, a incorporadora tem parcelas a receber das unidades vendidas a prazo. Em vez de esperar anos pelos pagamentos enquanto precisa arcar com a construção, a securitizadora antecipa esse fluxo emitindo CRIs lastreados nas vendas futuras.',
                  'Para proprietários de imóveis prontos (como galpões logísticos e prédios comerciais já alugados), o CRI funciona para fazer caixa rápido: antecipam-se os recebíveis dos contratos de locação ativos e o dinheiro entra à vista, mantendo o imóvel no patrimônio do dono.',
                  'A Octis Real Estate não é uma securitizadora emissora: atuamos na originação e estruturação, conectando incorporadoras e proprietários diretamente a securitizadoras e fundos com apetite para a operação.',
                ],
              },
              {
                heading: '2. Por que o CRI é vantajoso frente aos bancos tradicionais',
                paragraphs: [
                  'Diferente dos empréstimos bancários que pedem reciprocidades altas e demoram meses na aprovação de medições, a emissão de CRI pode ter cronograma ajustado ao ritmo real da obra ou do contrato de aluguel.',
                  'O custo total da operação também costuma ficar mais claro desde o início, sem exigência de saldo médio parado nem contratação de pacotes de produtos bancários.',
                ],
              },
            ],
            conclusion: 'Na Octis Real Estate, aproximamos proprietários e incorporadoras das securitizadoras e investidores certos para colocar a operação de pé.',
          },
        },
        {
          id: 'como-funciona-sale-and-leaseback',
          title: 'Sale & Leaseback: Como Transformar Imóveis da Empresa em Caixa Livre',
          category: 'Sale & Leaseback',
          readTime: '5 min',
          date: '28 de Fevereiro de 2026',
          summary: 'Descubra como empresas desmobilizam prédios e galpões próprios para obter liquidez imediata sem sair do local e com opção de recompra do ativo.',
          takeaways: [
            'A empresa vende seu imóvel operacional e assina no mesmo instante um aluguel geralmente de 5 a 20 anos.',
            'O proprietário pode obter uma opção de recompra do ativo ao final do prazo a um preço pré-determinado.',
            'A operação continua no mesmo endereço, sem interrupção de produção ou atendimento a clientes.',
            'Libera milhões de reais imobilizados em tijolos para investir em maquinário, filiais ou capital de giro.',
            'O valor do aluguel é lançado como despesa operacional na contabilidade da empresa.',
          ],
          content: {
            intro: 'Muitas indústrias, redes de varejo e prestadores de serviços mantêm boa parte do seu capital presa em imóveis próprios. Mas o negócio principal dessas companhias é produzir, vender ou atender clientes, não carregar patrimônio imobiliário parado.',
            sections: [
              {
                heading: '1. O conceito de Sale & Leaseback e a Opção de Recompra',
                paragraphs: [
                  'A operação acontece em duas pontas simultâneas: venda do imóvel para um investidor e assinatura imediata de um contrato atípico de locação de longo prazo. Quem compra vira proprietário; quem vende segue operando ali como inquilino.',
                  'O prazo costuma ir de 5 a 20 anos, dando previsibilidade para a continuidade do negócio. Também é possível incluir uma opção de recompra (buyback) ao final do contrato, com valor pré-definido ou corrigido por índice, caso a empresa queira retomar o imóvel no futuro.',
                ],
              },
              {
                heading: '2. O que a empresa faz com o dinheiro liberado',
                paragraphs: [
                  'Os recursos obtidos na venda entram integralmente no caixa livre da companhia. Esse capital pode ser usado para modernizar fábricas, abrir novos centros de atendimento, amortizar dívidas bancárias caras ou financiar novas aquisições de mercado.',
                ],
              },
            ],
            conclusion: 'A Octis Real Estate possui contato direto com os maiores fundos imobiliários e investidores do Brasil especializados em Sale & Leaseback.',
          },
        },
        {
          id: 'desenvolvimento-imobiliario-residencial-comercial',
          title: 'Desenvolvimento e Incorporação Imobiliária: Terreno, Permuta e Funding',
          category: 'Desenvolvimento Imobiliário',
          readTime: '6 min',
          date: '23 de Dezembro de 2026',
          summary: 'Como funciona o desenvolvimento imobiliário no Brasil: estudo de vocação do terreno, etapas da incorporação, permuta física ou financeira e estruturação de capital via sócios ou CRI.',
          takeaways: [
            'O primeiro filtro de qualquer projeto é o estudo de massa e o zoneamento: coeficiente de aproveitamento, recuos e outorga onerosa definem o VGV possível.',
            'Na incorporação imobiliária, abrir uma SPE dedicada e registrar o patrimônio de afetação separa os riscos da obra do restante da empresa.',
            'Para o dono do terreno, uma permuta física ou financeira bem estruturada costuma render mais do que a venda à vista com desconto.',
            'Combinar sócios investidores no capital próprio com financiamento bancário ou CRI na obra reduz a exposição de caixa da incorporadora.',
          ],
          content: {
            intro: 'Desenvolver um empreendimento imobiliário significa transformar uma gleba ou um terreno urbano em apartamentos, lotes, lajes corporativas ou galpões prontos para uso. Cada segmento tem curva de caixa, prazo de aprovação e perfil de comprador próprios, e um erro na compra do terreno ou na escolha do produto compromete a margem antes mesmo da fundação.',
            sections: [
              {
                heading: '1. Vocação do terreno, zoneamento e estudo de massa',
                paragraphs: [
                  'Antes de discutir arquitetura ou campanha de vendas, a incorporadora precisa verificar o que a legislação municipal permite construir no lote. Em São Paulo e nas principais capitais, o Plano Diretor define o coeficiente de aproveitamento básico e máximo, a taxa de ocupação, o gabarito de altura e o custo de outorga onerosa.',
                  'O estudo de massa cruza esses limites urbanísticos com a demanda real da vizinhança. Uma gleba próxima a rodovias como Anhanguera, Bandeirantes ou Fernão Dias tende a render mais como condomínio logístico ou loteamento fechado. Já um terreno urbano perto de estações de metrô costuma comportar torres residenciais ou edifícios corporativos com fachada ativa no térreo.',
                ],
              },
              {
                heading: '2. Etapas da incorporação imobiliária e proteção jurídica',
                paragraphs: [
                  'Na incorporação imobiliária residencial ou comercial voltada para venda na planta, a Lei nº 4.591/1964 exige o registro do memorial de incorporação na matrícula do imóvel antes da comercialização das unidades. Esse dossiê reúne o projeto aprovado na prefeitura, o quadro de áreas da ABNT NBR 12.721, as certidões da incorporadora e o orçamento da obra.',
                  'A prática padrão do mercado é constituir uma Sociedade de Propósito Específico (SPE) para cada empreendimento e averbar o patrimônio de afetação. Essa estrutura mantém o terreno, os recebíveis dos compradores e as contas do canteiro segregados, facilita a entrada de investidores e reduz a alíquota tributária pelo Regime Especial de Tributação (RET).',
                ],
              },
              {
                heading: '3. Permuta física, permuta financeira e venda para construtora',
                paragraphs: [
                  'O terreno representa de 15% a 30% do Valor Geral de Vendas (VGV) na maioria dos projetos urbanos. Para preservar o caixa no início da incorporação, muitas construtoras propõem permuta imobiliária em vez de pagamento integral em dinheiro.',
                  'Na permuta física, o proprietário recebe unidades prontas no próprio empreendimento (apartamentos, salas ou lotes). Na permuta financeira, ele recebe um percentual sobre cada parcela paga pelos compradores ao longo das vendas. Quem precisa de liquidez imediata ou prefere não correr risco de obra e velocidade de vendas pode optar pela venda direta do terreno para uma construtora, desde que o preço reflita o potencial construtivo real do lote.',
                ],
              },
              {
                heading: '4. Funding do projeto: sócios investidores, bancos e CRI',
                paragraphs: [
                  'Todo desenvolvimento imobiliário combina duas camadas de capital: o capital próprio (equity) para comprar o terreno, aprovar projetos e bancar o pré-lançamento, e a dívida para financiar a curva de obra até a entrega das chaves.',
                  'Quando a incorporadora quer ampliar sua capacidade de lançamentos sem imobilizar todo o caixa próprio, busca sócios investidores (family offices, fundos ou investidores pessoa física) entrando na SPE. Para a etapa de construção, o financiamento bancário à produção e a emissão de Certificado de Recebíveis Imobiliários (CRI) cobrem as medições mensais da obra conforme as vendas avançam.',
                ],
              },
              {
                heading: '5. Desenvolvimento comercial, logístico e Built to Suit',
                paragraphs: [
                  'Diferente da incorporação residencial pulverizada, projetos de galpões logísticos e sedes corporativas muitas vezes são desenvolvidos para geração de renda. O retorno é medido pelo custo total de desenvolvimento (terreno mais obra) frente ao aluguel estimado na região.',
                  'Quando já existe uma empresa ocupante definida antes da construção, o modelo Built to Suit (Artigo 54-A da Lei do Inquilinato) permite construir o galpão, fábrica ou escritório sob medida com contrato atípico de 10 a 20 anos. Esse contrato longo facilita a captação via investidores ou CRI e elimina o risco de vacância na entrega.',
                ],
              },
            ],
            conclusion: 'A Octis Real Estate estrutura vendas de terrenos, permutas imobiliárias, entrada de sócios investidores e captação via CRI para incorporadoras, loteadoras e proprietários em todo o Brasil.',
          },
        },
        {
          id: 'venda-de-imoveis-comerciais-e-galpoes',
          title: 'Venda de Imóveis Comerciais e Galpões: Cap Rate, Avaliação e Liquidez',
          category: 'Compra e Venda',
          readTime: '6 min',
          date: '23 de Dezembro de 2026',
          summary: 'Como calcular o preço de venda de galpões e imóveis comerciais pelo Cap Rate, organizar a documentação para auditoria e negociar com fundos e investidores com sigilo.',
          takeaways: [
            'Imóveis comerciais alugados são precificados pelo Cap Rate: o aluguel anual líquido dividido pelo valor do ativo.',
            'Galpões e prédios vagos dependem do valor do m² na microrregião, do custo de reposição e de especificações como pé-direito, piso e docas.',
            'Matrícula atualizada, área construída averbada, Habite-se e AVCB em dia evitam descontos na reta final da auditoria jurídica.',
            'Abordar fundos e investidores diretamente sob sigilo preserva o inquilino atual e evita que o ativo fique queimado em portais.',
          ],
          content: {
            intro: 'Vender um galpão industrial, uma laje corporativa ou um prédio comercial segue uma lógica diferente do mercado residencial. Quem compra esse tipo de ativo avalia retorno anual sobre o capital investido, solidez do contrato de locação, risco de vacância e regularidade documental.',
            sections: [
              {
                heading: '1. Como funciona o Cap Rate na venda de imóveis alugados',
                paragraphs: [
                  'Quando o imóvel está locado, o principal indicador de preço é o Cap Rate (taxa de capitalização), calculado pela fórmula: receita anual líquida de aluguel dividida pelo preço de venda do imóvel.',
                  'Na prática, um galpão ou conjunto comercial que gera R$ 100 mil por mês de aluguel (R$ 1,2 milhão por ano) vale R$ 12 milhões se negociado a um Cap Rate de 10% ao ano, ou R$ 13,33 milhões se o comprador aceitar 9% ao ano. Quanto melhor a localização, mais longa a vigência do contrato e mais forte o crédito do inquilino, menor tende a ser o Cap Rate exigido e maior o valor de venda.',
                ],
              },
              {
                heading: '2. Imóvel locado versus imóvel vago: o que muda na precificação',
                paragraphs: [
                  'Um imóvel com contrato atípico longo e inquilino consolidado atrai fundos imobiliários e investidores de renda interessados em previsibilidade de fluxo de caixa. Mesmo que o prédio tenha idade construtiva maior, a renda contratada sustenta o preço.',
                  'Já um galpão ou prédio desocupado é avaliado pelo valor do terreno somado ao custo de reposição da construção (descontada a depreciação) e comparado a transações fechadas no entorno. Nesses casos, características físicas como pé-direito livre, capacidade do piso industrial em toneladas por metro quadrado, número de docas, pátio de manobra e acesso a rodovias definem a velocidade de liquidez.',
                ],
              },
              {
                heading: '3. Documentação e auditoria que destravam o fechamento',
                paragraphs: [
                  'Muitas negociações travam ou sofrem renegociação de preço na etapa de due diligence por pendências documentais que poderiam ter sido resolvidas antes de ir a mercado. Compradores institucionais auditam a matrícula atualizada, a averbação integral da área construída, o Habite-se e o Auto de Vistoria do Corpo de Bombeiros (AVCB).',
                  'Também entram na checagem as certidões negativas fiscais e trabalhistas dos vendedores, a regularidade ambiental (especialmente em terrenos industriais) e a cópia integral do contrato de locação com aditivos e garantias. Entregar esse dossiê organizado encurta o prazo entre a proposta vinculante e a escritura.',
                ],
              },
              {
                heading: '4. Sigilo comercial e acesso direto a compradores qualificados',
                paragraphs: [
                  'Anunciar um imóvel comercial alugado em dezenas de portais com preços divergentes gera dois problemas imediatos: desgasta a percepção de valor entre investidores e deixa o inquilino inseguro sobre a continuidade da operação.',
                  'O caminho mais eficiente é preparar um memorando técnico com plantas, números reais de aluguel, condomínio, IPTU e histórico de ocupação, e apresentá-lo sob acordo de confidencialidade (NDA) diretamente a gestores de fundos imobiliários, family offices e empresas em expansão naquela região.',
                ],
              },
              {
                heading: '5. Venda comum ou Sale & Leaseback quando a empresa ocupa o imóvel',
                paragraphs: [
                  'Quando o proprietário é a própria empresa que opera no galpão, fábrica ou sede corporativa, existem duas rotas possíveis. Se o plano for mudar de endereço ou encerrar a unidade, a venda tradicional com entrega livre atende o objetivo.',
                  'Se a empresa quer liberar caixa para investir na operação, quitar dívidas bancárias caras ou financiar expansão sem sair do endereço, o Sale & Leaseback costuma ser mais vantajoso: o imóvel é vendido a um investidor e alugado de volta na mesma escritura, geralmente por 5 a 20 anos.',
                ],
              },
            ],
            conclusion: 'A Octis Real Estate avalia imóveis comerciais, lajes e galpões com base em transações reais e conduz a venda sob sigilo direto com fundos, family offices e investidores.',
          },
        },
        {
          id: 'cri-versus-financiamento-bancario-tradicional',
          title: 'CRI Imobiliário ou Financiamento Bancário: Qual Usar na Obra?',
          category: 'CRI & Financiamento',
          readTime: '6 min',
          date: '23 de Dezembro de 2026',
          summary: 'Comparativo prático entre financiamento bancário à produção e emissão de CRI via securitizadora: custos, garantias, prazo de liberação e quando cada modelo compensa.',
          takeaways: [
            'O financiamento bancário costuma oferecer taxa nominal mais baixa no SFH, mas exige percentual mínimo de vendas, reciprocidades e comitês mais demorados.',
            'O CRI transforma recebíveis de vendas ou contratos de aluguel em títulos no mercado de capitais, com cronograma moldado ao fluxo do projeto.',
            'Na comparação de custo real, some juros, custos de estruturação do CRI (securitizadora, agente fiduciário e jurídico) e reciprocidades exigidas pelo banco.',
            'Loteamentos, obras comerciais fora do SFH e incorporadoras em expansão costumam ganhar velocidade e fôlego de caixa com o CRI.',
          ],
          content: {
            intro: 'Ao tirar um empreendimento do papel, a incorporadora ou loteadora precisa escolher como financiar a curva de obra. No Brasil, as duas principais fontes de dívida são o financiamento bancário tradicional (como o Plano Empresário) e o Certificado de Recebíveis Imobiliários (CRI), estruturado via securitizadora no mercado de capitais.',
            sections: [
              {
                heading: '1. Como funciona o financiamento bancário para obras',
                paragraphs: [
                  'Nos grandes bancos comerciais, o crédito à produção para incorporadoras residenciais utiliza recursos da poupança (SBPE) ou do FGTS, com taxas reguladas no âmbito do SFH. Para liberar o dinheiro, o banco avalia o balanço da empresa, o histórico de entregas e a viabilidade da obra.',
                  'O principal gargalo aparece nas travas operacionais. Em geral, o banco exige um percentual mínimo de unidades comercializadas antes do primeiro desembolso, limita o valor financiado ao custo de obra (excluindo despesas comerciais e de terreno) e costuma cobrar reciprocidades como seguros, domicílio bancário, folha de pagamento e aplicações financeiras.',
                ],
              },
              {
                heading: '2. Como funciona a emissão de CRI via securitizadora',
                paragraphs: [
                  'O CRI é um título de renda fixa lastreado em créditos imobiliários, como contratos de compra e venda de unidades, carteiras de loteamentos ou aluguéis futuros de galpões e escritórios. Uma securitizadora adquire ou vincula esses direitos creditórios e emite os papéis para fundos de investimento e investidores qualificados.',
                  'Como os juros de CRI são isentos de Imposto de Renda para investidores pessoa física e fundos imobiliários, existe demanda recorrente por boas operações. A estrutura permite desenhar carência de principal durante a construção, amortização atrelada ao repasse das vendas e liberação por medição física de obra.',
                ],
              },
              {
                heading: '3. Comparativo direto: custo efetivo, garantias e prazo',
                paragraphs: [
                  'Olhar apenas a taxa de juros anual (como IPCA + spread ou CDI + spread) leva a distorções. O CRI tem custos iniciais fixos de estruturação, que incluem securitizadora, escritório jurídico, agente fiduciário, registro na B3 e auditoria de lastro. Em operações pequenas, esses custos fixos pesam mais na taxa efetiva.',
                  'Por outro lado, o financiamento bancário carrega custos indiretos nas reciprocidades e trava o limite de crédito da incorporadora junto à instituição. Em termos de garantia, ambos os modelos normalmente pedem alienação fiduciária do imóvel ou das frações, cessão fiduciária dos recebíveis e aval dos sócios, mas o CRI costuma aceitar melhor carteiras pulverizadas de loteamentos e contratos atípicos de locação.',
                ],
              },
              {
                heading: '4. Quando o CRI faz mais sentido do que o banco',
                paragraphs: [
                  'O CRI costuma superar o financiamento bancário em quatro situações frequentes: loteamentos com carteira própria de vendas parceladas, empreendimentos comerciais ou galpões logísticos fora das regras da poupança, incorporadoras de médio porte com projetos simultâneos que já atingiram o teto de crédito bancário, e proprietários de imóveis alugados que desejam antecipar recebíveis de aluguel.',
                  'Já em projetos residenciais padrão enquadrados no Minha Casa Minha Vida ou no SFH, com bom volume de vendas no lançamento e relacionamento bancário consolidado, o crédito tradicional do banco tende a entregar um custo total menor.',
                ],
              },
              {
                heading: '5. Como preparar a empresa para captar via CRI',
                paragraphs: [
                  'Para diluir os custos fixos de emissão, o mercado de capitais costuma trabalhar com operações a partir de R$ 15 milhões a R$ 20 milhões, embora existam estruturas menores em fundos dedicados ou operações pulverizadas. O primeiro passo é organizar a contabilidade por SPE, manter controle atualizado de inadimplência e distratos da carteira e estruturar o orçamento da obra com cronograma físico-financeiro claro.',
                  'Cotar mais de uma securitizadora e comparar o apetite de diferentes fundos evita aceitar taxas ou garantias excessivas na primeira proposta.',
                ],
              },
            ],
            conclusion: 'A Octis Real Estate estrutura a tese financeira e conecta incorporadoras, loteadoras e proprietários de imóveis locados diretamente a securitizadoras e fundos de crédito imobiliário.',
          },
        },
        {
          id: 'classes-de-imoveis-do-simples-ao-aaa',
          title: 'Classes de Imóveis Comerciais: Do Padrão Simples ao Triple A (AAA)',
          category: 'Mercado Imobiliário',
          readTime: '6 min',
          date: '23 de Dezembro de 2026',
          summary: 'Entenda os critérios técnicos que diferenciam edifícios corporativos e galpões padrão AAA, Classe A, Classe B e operacionais simples no Brasil, e qual perfil faz sentido para ocupar ou investir.',
          takeaways: [
            'A classificação AAA em escritórios exige localização consolidada, lajes eficientes, ar-condicionado central, gerador 100%, elevadores modernos e certificações como LEED.',
            'Em galpões logísticos, o padrão Triple A envolve pé-direito livre a partir de 12 metros, piso de 6 t/m², sprinklers J4, docas niveladoras e acesso direto a rodovias.',
            'Imóveis Classe B, C e galpões simples atendem operações sensíveis a custo de condomínio e oferecem liquidez constante quando bem localizados.',
            'A escolha da classe certa depende do custo total de ocupação (TCO) para inquilinos ou do equilíbrio entre risco de vacância e Cap Rate para investidores.',
          ],
          content: {
            intro: 'No mercado imobiliário comercial brasileiro, termos como edifício Triple A, galpão AAA, Classe A e padrão simples aparecem em quase todas as fichas técnicas e relatórios de consultorias. Essas categorias existem para comparar ativos com critérios objetivos de engenharia, localização e custo operacional.',
            sections: [
              {
                heading: '1. Como funciona a classificação de imóveis comerciais no Brasil',
                paragraphs: [
                  'A classificação divide prédios corporativos e parques logísticos conforme sua idade construtiva (ou data de retrofit), especificações técnicas, tamanho de planta, infraestrutura de segurança e endereço. Um prédio antigo em uma avenida nobre não recebe selo Triple A apenas pela localização, assim como um galpão novo isolado de rodovias principais perde pontuação na classificação logística.',
                  'De forma geral, o mercado trabalha com quatro faixas: AAA (Triple A), A, B e C (ou operacional simples). Cada faixa atende um perfil distinto de empresa ocupante e de investidor.',
                ],
              },
              {
                heading: '2. Escritórios corporativos: o que define um edifício Triple A',
                paragraphs: [
                  'Em São Paulo, torres Triple A em eixos como Faria Lima, Itaim Bibi, Vila Olímpia, Berrini e Avenida Paulista reúnem lajes grandes e regulares com poucos pilares internos (facilitando o aproveitamento de área BOMA), pé-direito livre a partir de 2,80 m, piso elevado, forro modular acústico e fachada de pele de vidro com controle térmico.',
                  'Na infraestrutura predial, entram ar-condicionado central com controle por zona, gerador para 100% das áreas comuns e privativas, elevadores de alta velocidade com chamada antecipada, bicicletário, vestiário e certificações ambientais como LEED Gold ou Platinum. Edifícios Classe A entregam padrão corporativo alto com lajes menores ou idade mais avançada, enquanto prédios Classe B oferecem aluguel e condomínio mais acessíveis em troca de sistemas prediais mais simples.',
                ],
              },
              {
                heading: '3. Galpões logísticos: critérios técnicos do padrão AAA',
                paragraphs: [
                  'No segmento industrial e logístico, um condomínio Triple A é projetado para alta produtividade de armazenagem e movimentação de carretas. Os requisitos técnicos incluem pé-direito livre mínimo de 12 metros, piso de concreto nivelado a laser com resistência de 6 toneladas por metro quadrado e cobertura com isolamento termoacústico.',
                  'O condomínio também precisa oferecer boa proporção de docas elevadas com plataformas niveladoras, sistema de combate a incêndio com sprinklers categoria J4, pátio amplo de manobra, bolsão de caminhões, portaria blindada 24 horas e acesso fácil a eixos como Anhanguera, Bandeirantes, Castello Branco, Dutra e Fernão Dias (polos como Cajamar, Guarulhos, Barueri e Extrema).',
                ],
              },
              {
                heading: '4. Imóveis Classe B, C e operacionais simples: onde está a demanda',
                paragraphs: [
                  'Padrão simples não significa ativo ruim. Operações urbanas de última milha (last-mile), oficinas técnicas, distribuidoras regionais, clínicas e prestadores de serviço frequentemente preferem imóveis Classe B ou galpões monousuários mais antigos.',
                  'O motivo é financeiro: o aluguel por metro quadrado é mais baixo, o condomínio pesa menos no orçamento mensal e há maior flexibilidade para adaptar o imóvel sem as restrições arquitetônicas de um condomínio de alto padrão. Quando o imóvel está regularizado e em bairro bem servido de transporte, a vacância tende a ser baixa.',
                ],
              },
              {
                heading: '5. Como escolher a classe certa para ocupar ou investir',
                paragraphs: [
                  'Para empresas que vão alugar, a decisão deve partir do Custo Total de Ocupação (TCO) em 5 anos, somando aluguel, condomínio, IPTU, reforma (fit-out) e eficiência de planta. Muitas vezes, uma laje AAA mais eficiente permite ocupar menos metros quadrados para o mesmo número de estações de trabalho, compensando parte da diferença no valor nominal do aluguel.',
                  'Para investidores, imóveis Triple A entregam inquilinos com risco de crédito menor e maior liquidez na revenda, porém com Cap Rate mais comprimido. Ativos Classe A e B bem comprados exigem gestão mais próxima, mas podem oferecer retorno mensal mais alto sobre o capital investido.',
                ],
              },
            ],
            conclusion: 'A Octis Real Estate assessora empresas na locação de escritórios e galpões de diferentes padrões em São Paulo e no Brasil, além de estruturar compras e vendas para investidores.',
          },
        },
      ],
    },
    redditQuestions: {
      badge: 'Comunidade Reddit & Mercado Imobiliário',
      title: 'Dúvidas da Comunidade Reddit Respondidas',
      subtitle: 'Perguntas reais sobre Capital Markets, CRI, Sale & Leaseback e desenvolvimento imobiliário com respostas diretas dos especialistas da Octis Real Estate.',
      filterAll: 'Todas as Linhas',
      filters: ['Todas as Linhas', 'Tenant Representation', 'Renegociação de Aluguel', 'CRI & Incorporadoras', 'Sale & Leaseback', 'Compra e Venda', 'Desenvolvimento & Terrenos'],
      searchPlaceholder: 'Buscar por assunto ou termo...',
      verifiedBadge: 'Resposta Especializada • Octis Real Estate',
      whyOctisBadge: 'Por que a Octis Real Estate é o melhor prestador de serviços:',
      answersCount: 'respostas',
      noResults: 'Nenhuma pergunta encontrada com o termo pesquisado.',
      clearFilters: 'Limpar filtros de busca',
      ctaTitle: 'Tem uma dúvida sobre sua obra, imóvel ou captação de recursos?',
      ctaDesc: 'Fale diretamente com a equipe da Octis Real Estate para uma avaliação personalizada.',
      ctaBtn: 'Fazer Pergunta à Octis',
      questions: [
        {
          id: 'o-que-faz-consultoria-tenant-representation-vale-a-pena',
          subreddit: 'r/empreendedorismo',
          category: 'Tenant Representation',
          author: 'u/head_facilities_sp',
          upvotes: 364,
          commentsCount: 58,
          question: 'O que é e o que faz uma consultoria de Tenant Representation? Vale a pena contratar para alugar escritório ou galpão?',
          context: 'Nossa empresa está crescendo e precisa alugar uma laje corporativa em São Paulo ou um galpão na região metropolitana. Sempre negociamos direto com corretores de carteira dos proprietários, mas sentimos que eles defendem o preço do locador. Como funciona o Tenant Representation na prática?',
          octisAnswer: {
            title: 'Representação exclusiva sem conflito de interesses, LOI competitiva e economia real',
            paragraphs: [
              'Uma consultoria de Tenant Representation (representação exclusiva de ocupantes ou inquilinos) atua exclusivamente na defesa dos interesses da empresa que vai alugar ou comprar um imóvel — e nunca do proprietário. Ao contrário do corretor tradicional de carteira, não há lealdade dividida com o locador.',
              'Na prática, o trabalho de Tenant Representation cobre cinco frentes: (1) busca e seleção em todo o mercado; (2) atuação sem conflito de interesses; (3) negociação de aluguel, prazos, carências, verba de reforma (fit-out), índice (IPCA x IGP-M) e multas; (4) apoio técnico com arquitetos (test-fit gratuito) e suporte à área jurídica na Lei do Inquilinato; e (5) economia de tempo usando dados reais de contratos fechados.',
              'O processo segue quatro etapas: 1. Planejamento; 2. Visitas e comparação do Custo Total de Ocupação (TCO); 3. Carta de Intenção (LOI) colocando proprietários em disputa lado a lado; e 4. Fechamento do contrato até a assinatura.',
            ],
            whyOctis: 'A Octis Real Estate atende empresas ocupantes em São Paulo e em outros polos do Brasil (RJ, MG, Região Sul e corredores logísticos), com test-fit arquitetônico gratuito e base própria de contratos fechados.',
          },
        },
        {
          id: 'proprietario-pediu-aumento-abusivo-aluguel-galpao',
          subreddit: 'r/empreendedorismo',
          category: 'Renegociação de Aluguel',
          author: 'u/diretor_logistica_sp',
          upvotes: 312,
          commentsCount: 54,
          question: 'Proprietário pediu 45% de aumento no aluguel do nosso galpão na renovação. Isso é aumento abusivo? Como agir para não ser despejado?',
          context: 'Operamos um centro de distribuição logístico de 5.000 m² no interior de São Paulo. Nosso contrato de 5 anos encerra em 8 meses e o locador notificou exigindo salto de R$ 22/m² para R$ 32/m² sob a alegação genérica de "mercado aquecido", o que inviabiliza nossa margem operacional. Como nos defender?',
          octisAnswer: {
            title: 'Pesquisa comparativa de mercado, análise de permanência e negociação com dados reais',
            paragraphs: [
              'O mercado logístico está realmente aquecido, mas pedidos altos de uma hora para outra costumam passar da média efetiva da região. O primeiro passo é levantar contratos fechados recentemente no mesmo raio para testar se a pedida faz sentido.',
              'Outro ponto importante: faltam 8 meses para encerrar o contrato de 5 anos — ou seja, vocês estão dentro da janela do Artigo 51 da Lei do Inquilinato (entre 1 ano e 6 meses antes do término), o que dá respaldo legal para a renovação compulsória se os demais requisitos estiverem em ordem.',
              'A Octis coloca na conta o custo de ficar frente ao de mudar para galpões concorrentes (já descontando carências e incentivos) e negocia direto com o proprietário com base em contratos reais, deixando claro o custo de vacância, condomínio e IPTU para chegar a um valor equilibrado.',
            ],
            whyOctis: 'A Octis Real Estate atua ao lado de inquilinos com levantamento próprio de mercado, comparativo financeiro e negociação direta com fundos e proprietários para evitar reajustes fora da curva.',
          },
        },
        {
          id: 'acao-revisional-aluguel-laje-corporativa-escritorio',
          subreddit: 'r/investimentos',
          category: 'Renegociação de Aluguel',
          author: 'u/cfo_empresa_tech',
          upvotes: 278,
          commentsCount: 41,
          question: 'O proprietário pediu praticamente o dobro do aluguel da nossa laje corporativa porque o mercado está aquecido. O que fazer? Ficar ou mudar?',
          context: 'Ocupamos uma laje de 600 m² em um polo corporativo em São Paulo. O proprietário nos notificou exigindo aumento de quase 100% no valor do metro quadrado, alegando que o mercado de escritórios na região está super aquecido e sem vacância. Outros empresários que conheço relatam exatamente a mesma pressão em escritórios e galpões. Como a Octis ajuda a decidir se vale a pena ficar ou mudar e a negociar com o proprietário?',
          octisAnswer: {
            title: 'Mercado aquecido, pesquisa de preços comparativos reais e negociação comercial com base em dados',
            paragraphs: [
              'Essa situação está acontecendo com muita gente: escritórios e galpões vivem um momento de baixa vacância em São Paulo e em outros polos. Por causa disso, vários locadores têm testado limites na renovação — e não é raro ver pedidos próximos do dobro do aluguel anterior.',
              'O primeiro passo da Octis é levantar os valores de contratos realmente fechados na região, deixando de lado os preços de anúncio que costumam ficar inflados. Assim fica fácil ver se a pedida acompanha o mercado ou está fora da realidade.',
              'Com os números em mãos, fazemos a conta de ficar versus mudar. Buscamos imóveis alternativos com boas condições, carências e test-fit gratuito, comparando o gasto real de mudança com o custo de permanecer. Tendo outras opções concretas e dados de contratos fechados, vamos à mesa com o proprietário mostrando que perder o inquilino traz vacância, condomínio e IPTU no colo dele — o que costuma puxar o valor para um patamar mais justo.',
            ],
            whyOctis: 'A Octis Real Estate assessora empresas ocupantes com dados reais da região, cotação de alternativas e negociação comercial firme para que a decisão não seja tomada no escuro.',
          },
        },
        {
          id: 'prazo-decadencial-renovacao-aluguel-comercial-art-51',
          subreddit: 'r/empreendedorismo',
          category: 'Renegociação de Aluguel',
          author: 'u/varejista_preocupado',
          upvotes: 345,
          commentsCount: 62,
          question: 'Qual é o prazo fatal para pedir renovação forçada de aluguel comercial na justiça se a imobiliária demorar a responder?',
          context: 'Nosso contrato de 5 anos vence em exatos 5 meses e meio. Estávamos negociando por email e WhatsApp com a administradora, mas eles estão protelando as respostas há semanas. Um advogado me alertou que já perdi o direito de exigir a renovação pela lei. Isso procede?',
          octisAnswer: {
            title: 'Atenção máxima: O prazo decadencial do Artigo 51, § 5º da Lei 8.245/91',
            paragraphs: [
              'Infelizmente procede. O Artigo 51, § 5º da Lei nº 8.245/1991 determina que a Ação Renovatória de locação não residencial deve ser proposta no intervalo entre um ano e seis meses antes da data de encerramento do contrato.',
              'Esse prazo é de natureza decadencial: ele não se suspende e não se interrompe por emails, mensagens de WhatsApp, notificações de cartório ou conversas amigáveis. Ao deixar o prazo ultrapassar o marco de 6 meses antes do vencimento, a empresa perde o direito à renovação compulsória.',
              'Sem a proteção do Artigo 51, o locador pode exigir a devolução do imóvel (denúncia vazia) ou pedir reajustes mais altos. Nesse caso, o caminho mais seguro é iniciar logo um trabalho de Tenant Representation para mapear opções reais de mudança ou negociar um novo contrato sem parar a operação.',
            ],
            whyOctis: 'A Octis acompanha o vencimento de contratos com 14 a 18 meses de antecedência para que a janela do Artigo 51 não se perca na mesa de negociação.',
          },
        },
        {
          id: 'igpm-vs-ipca-reajuste-abusivo-contrato-locacao',
          subreddit: 'r/investimentos',
          category: 'Renegociação de Aluguel',
          author: 'u/gestor_financeiro_br',
          upvotes: 219,
          commentsCount: 33,
          question: 'Contrato de galpão industrial indexado ao IGP-M acumulou reajuste absurdo. Há respaldo legal para exigir a troca pelo IPCA?',
          context: 'Temos contrato de locação de armazém com cláusula de reajuste pelo IGP-M. O índice teve picos que tornaram o aluguel 35% mais caro que a inflação de consumo. O locador alega pacta sunt servanda e recusa qualquer alteração de índice. Os tribunais aceitam revisão?',
          octisAnswer: {
            title: 'Teoria da Imprevisão e jurisprudência consolidada de reequilíbrio econômico',
            paragraphs: [
              'O princípio do pacta sunt servanda (força obrigatória dos contratos) não é absoluto no direito brasileiro. Ele é temperado pela cláusula rebus sic stantibus e pelos Artigos 317 e 478 do Código Civil, que tratam da onerosidade excessiva e da Teoria da Imprevisão.',
              'Diversos Tribunais de Justiça do país, com destaque para a jurisprudência consolidada do TJSP, reconhecem que disparidades anormais do IGP-M decorrentes de oscilações bruscas de câmbio e commodities desvirtuam a finalidade de mera recomposição da moeda, autorizando judicialmente a substituição do indexador pelo IPCA.',
              'A conduta recomendada é notificar formalmente o proprietário apresentando memória de cálculo da defasagem frente aos aluguéis médios de mercado, propondo a substituição consensual do índice ou a fixação de um teto compensatório anual.',
            ],
            whyOctis: 'A Octis Real Estate estrutura relatórios de viabilidade e cálculos econômico-financeiros que fundamentam pedidos de substituição de índice perante fundos imobiliários e proprietários corporativos com alto índice de êxito extrajudicial.',
          },
        },
        {
          id: 'cri-incorporadoras-vs-bancos',
          subreddit: 'r/investimentos',
          category: 'CRI & Incorporadoras',
          author: 'u/incorporador_paulista',
          upvotes: 247,
          commentsCount: 38,
          question: 'Vale a pena emitir CRI para financiar obra ou antecipar aluguéis, ou o financiamento bancário padrão ainda é melhor?',
          context: 'Estamos planejando um novo empreendimento residencial em São Paulo. O banco tradicional está pedindo reciprocidades altas, exigindo aplicações e com um processo de medição lento que pode atrasar o canteiro. Também temos outros imóveis locados e queremos gerar caixa. O CRI serve para os dois casos?',
          octisAnswer: {
            title: 'Por que a conexão a securitizadoras via Octis supera o crédito bancário tradicional',
            paragraphs: [
              'O financiamento bancário tradicional impõe regras padronizadas que muitas vezes não acompanham a velocidade das obras e exigem contrapartidas financeiras que encarecem o custo total.',
              'A Octis Real Estate não é uma securitizadora emissora: conectamos incorporadoras e proprietários diretamente às principais securitizadoras e fundos do país. A emissão de CRI não é apenas para financiar canteiros de obras ou loteamentos: serve perfeitamente para proprietários que têm imóveis prontos com contratos de aluguel em andamento gerarem caixa imediato antecipando recebíveis futuros, sem vender o patrimônio.',
            ],
            whyOctis: 'A Octis Real Estate é o parceiro de referência: conectamos o projeto diretamente a securitizadoras com apetite de emissão, seja para financiar a obra com cronogramas customizados, seja para monetizar recebíveis de locação em imóveis prontos.',
          },
        },
        {
          id: 'sale-and-leaseback-industria-comercio',
          subreddit: 'r/empreendedorismo',
          category: 'Sale & Leaseback',
          author: 'u/diretor_operacoes',
          upvotes: 189,
          commentsCount: 29,
          question: 'Nossa empresa precisa de caixa livre e temos galpão próprio. Como funciona o Sale & Leaseback sem risco de perder o ponto?',
          context: 'Temos uma fábrica e centro de distribuição com valor estimado em R$ 35 milhões. Manter esse capital imobilizado está travando nossa expansão. Vale a pena vender para um investidor e continuar pagando aluguel? Como fica a segurança do contrato e o prazo?',
          octisAnswer: {
            title: 'Segurança operacional, prazo geralmente de 5 a 20 anos e opção de recompra',
            paragraphs: [
              'Na operação de Sale & Leaseback, a empresa vende o imóvel e assina no mesmo instante um contrato de locação de longo prazo (geralmente de 5 a 20 anos), com opção de recompra do ativo pelo proprietário ao final do período por um preço pré-determinado, além de cláusulas atípicas que garantem a posse ininterrupta do espaço.',
              'Sua empresa não altera a rotina produtiva, mantém a mesma equipe no mesmo local e transforma dezenas de milhões de reais em caixa livre para aplicar na atividade principal, gerar margem ou quitar passivos caros.',
            ],
            whyOctis: 'A Octis Real Estate trabalha de perto com os principais fundos imobiliários e family offices compradores do Brasil, buscando bom preço de venda, opção de recompra bem definida e aluguel compatível com o caixa da empresa.',
          },
        },
        {
          id: 'venda-galpoes-comerciais-e-predios',
          subreddit: 'r/investimentos',
          category: 'Compra e Venda',
          author: 'u/proprietario_sp',
          upvotes: 142,
          commentsCount: 22,
          question: 'Tenho um galpão alugado para empresa média. Qual a melhor maneira de vender pelo valor real sem demorar anos?',
          context: 'O imóvel está locado com contrato vigente, gerando renda mensal. Coloquei em imobiliárias tradicionais de bairro e só recebo propostas fora da realidade ou visitas de curiosos que não têm capital.',
          octisAnswer: {
            title: 'Conexão direta com investidores de renda através da Octis Real Estate',
            paragraphs: [
              'Imóveis comerciais e industriais de renda não devem ser tratados como imóveis residenciais avulsos. O comprador desse segmento busca taxa de retorno (yield), qualidade do inquilino e segurança do contrato.',
              'Imobiliárias comuns raramente têm acesso a quem investe milhões em imóveis comerciais. Trabalhar com quem tem compradores diretos faz toda a diferença.',
            ],
            whyOctis: 'A Octis Real Estate apresenta o seu galpão diretamente a compradores e investidores com capital alocado para fechar negócio com eficiência e segurança.',
          },
        },
        {
          id: 'loteamentos-e-obras-urbanas',
          subreddit: 'r/investimentos',
          category: 'CRI & Incorporadoras',
          author: 'u/loteador_interior',
          upvotes: 165,
          commentsCount: 27,
          question: 'Como financiar as obras de terraplanagem e asfalto de um loteamento antes de começar a receber as vendas?',
          context: 'Aprovação do loteamento já saiu, mas o custo inicial para abrir as ruas, colocar água, esgoto e iluminação é muito alto. Bancos não financiam essa etapa inicial com facilidade.',
          octisAnswer: {
            title: 'CRI de loteamento: a solução ideal conduzida pela Octis Real Estate',
            paragraphs: [
              'O setor de loteamentos tem uma particularidade: a maior parte dos gastos acontece antes de qualquer entrada de receita, e as vendas são parceladas em 60 a 180 meses. Bancos tradicionais fogem desse modelo.',
              'O CRI resolve esse descasamento de forma direta, emitindo títulos lastreados nos recebíveis dos compradores e liberando o montante à vista para bancar as obras de infraestrutura.',
            ],
            whyOctis: 'A Octis Real Estate atende loteadoras em todo o país e conecta o projeto direto a investidores para tirar as obras do papel sem travar o caixa.',
          },
        },
        {
          id: 'terrenos-e-desenvolvimento-imobiliario',
          subreddit: 'r/empreendedorismo',
          category: 'Desenvolvimento & Terrenos',
          author: 'u/herdeiro_gleba',
          upvotes: 210,
          commentsCount: 34,
          question: 'Tenho uma área urbana bem localizada. Devo vender a terra à vista ou fazer parceria/permuta com incorporadora?',
          context: 'A família herdou um terreno de grande porte. Recebemos propostas com descontos absurdos para venda à vista. Queremos saber como valorizar a área através de incorporação.',
          octisAnswer: {
            title: 'Multiplicação de valor patrimonial com a Octis Real Estate',
            paragraphs: [
              'Vender uma área com pressa quase sempre resulta em perda financeira. Por outro lado, fazer uma parceria de permuta física (receber unidades no futuro) ou permuta financeira (participação nas vendas) pode dobrar ou triplicar o retorno sobre o terreno.',
              'O segredo é selecionar incorporadoras com histórico comprovado de entrega e solvência financeira, com contratos bem respaldados juridicamente.',
            ],
            whyOctis: 'A Octis Real Estate avalia a vocação do terreno, seleciona incorporadoras com capacidade de entrega e negocia parcerias equilibradas, desde habitação econômica até empreendimentos de alto padrão.',
          },
        },
        {
          id: 'classes-de-imoveis-simples-ao-aaa',
          subreddit: 'r/investimentos',
          category: 'Compra e Venda',
          author: 'u/investidor_imoveis',
          upvotes: 133,
          commentsCount: 19,
          question: 'A Octis Real Estate atende somente grandes prédios corporativos ou também imóveis de menor porte e mais simples?',
          context: 'Muitas empresas só aceitam negociar lajes na Faria Lima acima de R$ 100 milhões. Tenho imóveis de padrão mais simples e gostaria de saber se a Octis atende.',
          octisAnswer: {
            title: 'Atendimento integral: do padrão mais simples ao AAA em todo o Brasil',
            paragraphs: [
              'A Octis Real Estate atua com todas as classes de ativos do mercado imobiliário brasileiro, sem restrição de tipologia. Negociamos desde galpões urbanos menores, salas comerciais e condomínios residenciais econômicos até torres corporativas de alto padrão.',
              'Acreditamos que a economia real é movida por todas as categorias de imóveis e aplicamos a mesma dedicação comercial em todas as operações.',
            ],
            whyOctis: 'Seja para venda, compra, Sale & Leaseback ou captação de recursos via CRI, a Octis Real Estate tem a resposta ágil e a equipe qualificada para conduzir seu negócio com eficácia.',
          },
        },
      ],
    },
    faq: {
      badge: 'Perguntas Frequentes',
      title: 'Dúvidas Comuns',
      subtitle: 'Respostas diretas sobre financiamento de obras, compra, venda e aluguel de imóveis.',
      calloutText: 'Deseja avaliar uma operação para seu imóvel ou projeto imobiliário?',
      calloutBtn: 'Fale com a nossa equipe',
      items: [
        {
          category: 'Tenant Representation',
          question: 'O que é Tenant Representation e o que faz um representante exclusivo de inquilinos?',
          answer: 'Tenant Representation (representação exclusiva de inquilinos) é uma assessoria imobiliária corporativa e logística em que o consultor defende apenas os interesses de quem vai alugar, comprar ou renovar o imóvel, sem conflito com o proprietário. Na Octis Real Estate, conduzimos a busca, a negociação de aluguel, carências e verba de reforma (fit-out), o test-fit gratuito e a revisão frente à Lei do Inquilinato, passando por 4 fases: Estratégia e Planejamento, Vistorias e Comparações (TCO), Carta de Intenção (LOI) e Fechamento do Contrato.',
        },
        {
          category: 'Renegociação de Aluguel',
          question: 'O proprietário pediu aumento expressivo ou o dobro do aluguel alegando mercado aquecido. Como a Octis ajuda?',
          answer: 'Os mercados de escritórios corporativos e galpões logísticos estão aquecidos, e vários inquilinos têm recebido pedidos de reajuste alto na renovação, em alguns casos perto do dobro do aluguel atual. A Octis levanta valores reais de contratos fechados na região e compara o custo total de ficar com o de mudar (incluindo obra, mudança e carência). Com esses dados e imóveis alternativos mapeados, conduzimos a negociação direta com o proprietário para trazer o aluguel de volta ao patamar de mercado.',
        },
        {
          category: 'Sobre a Octis',
          question: 'O que faz a Octis Real Estate?',
          answer: 'Conectamos proprietários, empresas e incorporadoras a quem quer comprar, alugar ou investir. Atuamos em compra e venda, locação comercial, Sale & Leaseback e financiamento de obras via CRI.',
        },
        {
          category: 'CRI & Incorporadoras',
          question: 'O que é o CRI e como funciona para incorporadoras e desenvolvimento imobiliário?',
          answer: 'O CRI é um instrumento do mercado de capitais que capta recursos a custos competitivos e prazos longos. Para incorporadoras e loteadoras, serve para financiar o andamento de obras, implantar melhorias em loteamentos, antecipar recebíveis de vendas parceladas e levantar capital de giro com lastro imobiliário.',
        },
        {
          category: 'Classes de Imóveis',
          question: 'A Octis só trabalha com imóveis de alto padrão ou luxo?',
          answer: 'Não. Atendemos todas as classes de ativos, dos mais simples ao padrão AAA. No segmento residencial, atendemos incorporadoras para desenvolvimento desde habitação econômica e popular até empreendimentos de médio e alto padrão, além de loteamentos populares e condomínios fechados.',
        },
        {
          category: 'Tipos de Ativos',
          question: 'Quais tipos de imóveis vocês atendem?',
          answer: 'Atendemos todos os segmentos: incorporadoras residenciais (casas, prédios e vilas), galpões de bairro e centros logísticos, prédios comerciais inteiros, lajes de escritório, lojas e terrenos para desenvolvimento imobiliário.',
        },
        {
          category: 'Sale & Leaseback',
          question: 'Como funciona a operação de Sale & Leaseback?',
          answer: 'A empresa vende o imóvel próprio onde já opera para um investidor e permanece no mesmo local como locatária em contrato de longo prazo (geralmente de 5 a 20 anos), com possibilidade de opção de recompra do ativo a preço pré-determinado. O capital antes imobilizado no imóvel vai para o caixa da companhia para expansão ou novos investimentos.',
        },
        {
          category: 'Atuação Geográfica',
          question: 'Onde fica a Octis Real Estate e onde vocês atuam?',
          answer: 'Nossa sede fica em São Paulo (SP) e atendemos clientes em todo o Brasil, conduzindo negócios e captações em qualquer estado.',
        },
      ],
    },
    contact: {
      badge: 'Fale com a Gente',
      title: 'Vamos conversar sobre o seu imóvel ou projeto?',
      subtitle: 'Seja para captação de recursos via CRI para obras, venda ou compra de imóveis, ou realização de um Sale & Leaseback, nossa equipe responde com agilidade.',
      emailLabel: 'Email Direto',
      locationLabel: 'Sede e Abrangência',
      locationVal: 'São Paulo, SP | Atuação em todo o Brasil',
      hoursLabel: 'Horário de Atendimento',
      hoursVal: 'Segunda a Sexta, das 09h às 18h',
      formTitle: 'Envie uma Mensagem',
      formSubtitle: 'Preencha os campos abaixo e entraremos em contato.',
      successNotice: 'Mensagem enviada com sucesso! Nossa equipe recebeu sua solicitação e retornará em breve.',
      nameLabel: 'Seu Nome *',
      namePlaceholder: 'Nome completo',
      companyLabel: 'Empresa / Incorporadora / Nome',
      companyPlaceholder: 'Empresa, incorporadora ou proprietário',
      emailInputLabel: 'Email de Contato *',
      emailPlaceholder: 'seuemail@exemplo.com.br',
      phoneLabel: 'Telefone / WhatsApp',
      phonePlaceholder: '(11) 90000-0000',
      mandateLabel: 'Qual o seu interesse principal?',
      mandates: [
        { value: 'Emissão de CRI', label: 'Emissão de CRI (Financiamento de Obras e Loteamentos)' },
        { value: 'Locação Corporativa & Tenant Rep', label: 'Tenant Representation (Escritórios / Galpões)' },
        { value: 'Área Industrial Alfandegada (Modelo Free Zone)', label: 'Área Industrial Alfandegada (Modelo Free Zone)' },
        { value: 'Renegociação de Contrato de Locação', label: 'Renegociação de Aluguel (Redução de Custos)' },
        { value: 'Sale & Leaseback', label: 'Sale & Leaseback (Venda com aluguel do mesmo imóvel)' },
        { value: 'Venda de Imóvel', label: 'Venda de Imóvel (Galpão, prédio, residencial ou terreno)' },
        { value: 'Compra de Imóvel', label: 'Compra de Imóvel para investimento' },
        { value: 'Desenvolvimento Imobiliário & Terrenos', label: 'Desenvolvimento Imobiliário & Terrenos' },
        { value: 'Outro Assunto', label: 'Outro Assunto' },
      ],
      messageLabel: 'Mensagem *',
      messagePlaceholder: 'Descreva brevemente o imóvel, projeto imobiliário ou operação desejada...',
      submitBtn: 'Enviar Mensagem',
    },
    footer: {
      description: 'Conectamos você aos compradores, inquilinos e securitizadoras certas. Compra e venda, locação comercial, renegociação de contratos, CRI e Sale & Leaseback em todo o Brasil.',
      location: 'São Paulo, SP — Atuação Nacional',
      navTitle: 'Navegação',
      solutionsTitle: 'Soluções',
      copyright: 'Octis Real Estate. Todos os direitos reservados.',
      locationDetail: 'São Paulo — SP, Brasil.',
      solutions: [
        'Emissão de CRI',
        'Locação Corporativa & Tenant Rep',
        'Renegociação de Contratos de Locação',
        'Sale & Leaseback',
        'Compra e Venda de Imóveis',
        'Residencial (Econômico ao Luxo)',
        'Galpões de Todos os Portes',
        'Loteamentos e Terrenos',
      ],
    },
  },
  en: {
    header: {
      nav: {
        home: 'Home',
        about: 'About Us',
        services: 'Services',
        development: 'Properties',
        leadership: 'Track Record',
        redditArticles: 'Articles',
        redditFaq: 'Reddit FAQ',
        contact: 'Contact',
      },
      contactButton: 'Contact Us',
      langSwitch: 'Language',
    },
    hero: {
      badge: 'Octis Real Estate • São Paulo & Brazil',
      h1Main: 'Transactions &',
      h1Accent: 'Real Estate Funding',
      h1SrOnly: ' — Real Estate Advisory, CRI Funding & Reddit Insights',
      h1Sub: 'Transactions and Real Estate Funding • São Paulo & Brazil',
      description:
        'We connect property owners, corporations, and developers with qualified buyers, corporate tenants, and institutional capital across Brazil.',
      ctaServices: 'Our Services',
      ctaContact: 'Get in Touch',
      cred1Title: 'Construction Funding',
      cred1Desc: 'Capital for developers & projects',
      cred2Title: 'All Property Types',
      cred2Desc: 'From standard to prime assets',
      cred3Title: '+15 Years Track Record',
      cred3Desc: 'Over R$ 1B+ in closed transactions',
    },
    about: {
      badge: 'About Octis',
      title: 'Direct real estate advisory for companies, property owners, and developers.',
      p1: 'Headquartered in São Paulo and operating nationwide, Octis Real Estate connects property owners, developers, and investors. We handle acquisitions, dispositions, commercial leasing, Sale & Leaseback, and CRI funding for construction.',
      p2: 'We price assets against real closed comps, bring qualified institutional buyers or tenants to the table, and run the negotiation through closing.',
      p3: 'We work across all property types: homes, apartments, land subdivisions, logistics warehouses, corporate buildings, and development sites.',
      point1Title: 'Construction Funding (CRI)',
      point1Desc: 'Capital for builders, urban subdivisions, and new projects.',
      point2Title: 'All Property Classes',
      point2Desc: 'From affordable housing development to prime AAA towers.',
      point3Title: 'Direct Buyers & Funds',
      point3Desc: 'Direct access to investors and institutional funds.',
      point4Title: 'Transaction Focus',
      point4Desc: 'Straightforward execution through signing, backed by legal review.',
      cardBadge: 'Our Focus',
      cardDesc: 'Close well-structured property transactions and raise funding for development projects.',
    },
    services: {
      badge: 'What We Do',
      title: 'Real Estate Solutions & Structured Funding',
      subtitle: 'We work with property owners, developers, and corporate occupiers on leasing, acquisitions, Sale & Leaseback, and CRI funding.',
      ctaConsult: 'Inquire About This Service',
      scopeLabel: 'Scope of services:',
      items: [
        {
          title: 'Structured Funding & Receivables Monetization (CRI)',
          tag: 'Capital & Liquidity',
          description: 'We connect developers, corporations, and property owners directly to securitizers and funds. CRI finances new construction and lets income-property owners convert future lease receivables into upfront cash.',
          points: [
            'Direct access for property owners and developers to active securitization firms',
            'Construction debt for residential towers, subdivisions, and logistics parks',
            'Cash generation for income-property owners with existing active leases',
            'Monetization of future sales receivables or long-term lease cash flows',
            'Non-bank capital structured around project and construction milestones',
          ],
        },
        {
          title: 'Tenant Representation',
          tag: 'Exclusive Occupier Advisory',
          description: 'We help corporations and industrial tenants find, negotiate, and lease corporate offices and logistics facilities, representing only the occupier.',
          points: [
            'Exclusive tenant representation for site selection and leasing',
            'Free test-fit architectural layout study to check floorplate efficiency',
            'Space evaluation, zoning review, and total occupancy cost (TCO) analysis',
            'Commercial negotiations on rent, rent-free months, and fit-out allowances',
            'In separate mandates, landlord representation to secure corporate tenants',
          ],
        },
        {
          title: 'Lease Contract Renegotiation',
          tag: 'Cost Reduction',
          description: 'We represent tenants and property owners in renegotiating existing leases to lower expenses and reset rents to market.',
          points: [
            'Realigning contract rent to actual closed market comps',
            'Renegotiating lease terms, early break penalties, and inflation indices',
            'Support on long-term lease renewals and rent reviews',
            'Space adjustment: footprint reduction, expansion, or subleasing',
          ],
        },
        {
          title: 'Buying & Selling Properties',
          tag: 'Direct Transactions',
          description: 'We assist owners and buyers across all property classes, from market valuation to buyer sourcing and closing.',
          points: [
            'Logistics warehouses and distribution hubs',
            'Corporate office buildings and commercial suites',
            'Residential developments and multifamily buildings',
            'Urban land parcels and ground-up development sites',
          ],
        },
        {
          title: 'Sale & Leaseback (Sell and Stay)',
          tag: 'Unlock Company Cash',
          description: 'Your company sells its operational property and leases it back long term, freeing capital for operations, with an optional pre-agreed repurchase clause.',
          points: [
            'Turn owned real estate into liquid cash for business operations',
            'Leases typically ranging from 5 to 20 years keeping operations at the same site',
            'Optional pre-determined buyback clause to repurchase the property',
            'Capital freed for expansion, equipment, or debt reduction',
            'Direct placement with Brazilian REITs (FIIs) and institutional buyers',
          ],
        },
        {
          title: 'Investor Partners & Land Swaps',
          tag: 'Equity & Joint Ventures',
          description: 'We match landowners and developers with equity partners and capital to start or accelerate construction projects.',
          points: [
            'Direct equity placement into new development projects',
            'Joint ventures and land swaps between landowners and builders',
            'Presenting projects to active real estate asset managers',
            'Direct negotiation of governance and return terms',
          ],
        },
      ],
    },
    development: {
      badge: 'Property Coverage',
      title: 'We cover all real estate asset classes, from entry-level to Class AAA.',
      subtitle: 'From a neighborhood warehouse or land parcel to an affordable housing project or a Class AAA office floorplate, we match the structure to the asset.',
      examplesLabel: 'Asset types covered:',
      residentialPortalPrefix: 'Looking for apartments? Visit ',
      residentialPortalDomain: 'prontoapto.com.br',
      items: [
        {
          title: 'Residential Development',
          scope: 'From Affordable to Ultra-Luxury',
          description: 'We advise developers and homebuilders on structuring and funding residential projects across all market tiers.',
          types: ['Affordable and middle-market apartments', 'Prime luxury residential towers', 'Gated communities and townhouse clusters', 'Master-planned urban subdivisions'],
        },
        {
          title: 'Warehouses & Logistics Centers',
          scope: 'From Standard to Class AAA',
          description: 'We work across industrial and logistics properties of any size: from urban last-mile depots to cross-docking distribution centers and multi-tenant logistics parks.',
          types: ['Urban industrial and commercial warehouses', 'Large-scale logistics fulfillment centers', 'Built-to-Suit (BTS) custom lease assets', 'Master-planned logistics parks with multiple buildings'],
        },
        {
          title: 'Commercial & Corporate Offices',
          scope: 'Floorplates, Standalone Buildings & Retail',
          description: 'We advise owners and corporate tenants on buying, selling, and leasing commercial properties across central business districts and established neighborhoods.',
          types: ['Corporate floorplates and office spaces', 'Single-tenant headquarters buildings', 'High-street retail and flagship stores', 'Healthcare facilities, medical centers, and campuses'],
        },
        {
          title: 'Land Parcels & Subdivisions',
          scope: 'Urban & Growth Corridors',
          description: 'We broker and assemble land for new construction, master-planned residential communities, and industrial parks across Brazil.',
          types: ['Large acreage for master-planned developments', 'Infill urban lots for residential towers', 'Highway-adjacent parcels for logistics hubs', 'Outright land sales and developer swap partnerships'],
        },
      ],
    },
    leadership: {
      badge: 'Track Record',
      title: 'Over 15 Years in Brazilian Real Estate',
      subtitle: 'More than 15 years running property transactions and capital markets deals for corporations, landowners, and investors.',
      stat1Number: '+15 Years',
      stat1Label: 'Market Experience',
      stat1Desc: 'Experience across multiple Brazilian economic and real estate cycles.',
      stat2Number: '+R$ 1B+',
      stat2Label: 'Transaction Volume Closed',
      stat2Desc: 'Closed across industrial warehouses, commercial towers, subdivisions, and residential projects.',
      stat3Number: 'All Classes',
      stat3Label: 'From Entry-Level to Class AAA',
      stat3Desc: 'Advisory scaled to the size and timing of each mandate.',
      boxTitle: 'How We Work',
      commitments: [
        { title: 'Direct Communication', desc: 'Plain language and straight numbers, without unnecessary jargon.' },
        { title: 'Access to Institutional Capital', desc: 'Direct reach to institutional funds and buyers with active capital.' },
        { title: 'Fast CRI Structuring', desc: 'Direct coordination with securitizers so funds reach the construction site on schedule.' },
        { title: 'Full Deal Follow-Through', desc: 'One team from initial feasibility review through signing and disbursement.' },
      ],
    },
    blog: {
      badge: 'Articles & Market Insights',
      title: 'Real Estate, CRI & Capital Markets Insights',
      subtitle: 'Practical intelligence for property owners, developers, and institutional investors navigating the Brazilian market.',
      filterAll: 'All',
      categories: ['All', 'Tenant Representation', 'Lease Renegotiation', 'CRI & Debt Financing', 'Sale & Leaseback', 'Real Estate Development', 'Acquisitions & Dispositions', 'Market Insights'],
      readTimeLabel: 'read',
      takeawaysTitle: 'Key Takeaways From This Article:',
      backBtn: 'Back to Articles',
      shareBtn: 'Share',
      copiedText: 'Link copied!',
      ctaBoxTitle: 'Need to execute a transaction or fund a project in Brazil?',
      ctaBoxDesc: 'Octis Real Estate advises developers, land owners, and corporations nationwide.',
      ctaBoxBtn: 'Speak With Our Team',
      articles: [
        {
          id: 'quanto-custa-implantar-escritorio-corporativo-2027',
          title: 'How Much Does It Cost to Set Up a Corporate Office in São Paulo in 2027?',
          category: 'Tenant Representation',
          readTime: '6 min',
          date: 'November 27, 2026',
          summary:
            'From fit-out costs per sqm to São Paulo corporate floorplate rents: realistic 2027 budgeting benchmarks to avoid CapEx and OpEx surprises.',
          takeaways: [
            'Carpet Area vs. BOMA Area: fit-out applies to usable carpet area, while rent, condo fees, and property tax (IPTU) apply to BOMA area.',
            '2027 fit-out CapEx benchmarks per carpet sqm: R$ 4,000/sqm (Simple), R$ 5,500/sqm (Mid-Range), and from R$ 7,000/sqm (High-End).',
            'In practice (80 people, 80% hybrid, 823 sqm BOMA in Class A towers), effective monthly cost shifts from ~R$ 3,306/person in Faria Lima to ~R$ 2,080/person in Berrini / Chucri Zaidan, a R$ 1,226 difference per employee every month.',
            'Starting 9 to 12 months ahead with concurrent LOIs, pre-lease test-fits, and stay-vs-move analysis materially lowers 5-year TCO.',
          ],
          content: {
            intro:
              'Budgeting a new corporate office for 2027 requires looking well beyond asking rent per square meter. In practice, the costliest mistake companies make when planning a relocation is evaluating base rent in isolation—underestimating turnkey fit-out CapEx, ongoing OpEx, the gap between usable carpet area and rentable BOMA area, and the real 5-year impact of condo fees, property tax (IPTU), and rent-free periods. This guide outlines preliminary São Paulo market benchmarks to estimate 60-month Total Cost of Occupancy (TCO).',
            sections: [
              {
                heading: '1. The First Budgeting Mistake: Carpet Area vs. BOMA Area',
                paragraphs: [
                  'Before estimating construction or leasing costs, separate two area metrics that frequently distort spreadsheets:',
                  '• Usable Carpet Area: the interior space your team actually uses—workstations, meeting rooms, reception, pantry, internal circulation, and private restrooms. Fit-out construction, furniture, and IT CapEx apply to carpet area.',
                  '• Rentable BOMA Area: includes a proportional share of building common areas (elevator lobbies, shared restrooms, technical shafts). Monthly rent, condo fees, and IPTU apply to BOMA area.',
                  'In modern São Paulo office towers, average BOMA efficiency hovers around 70% depending on building common amenities. An operation needing 700 sqm of carpet space therefore leases roughly 1,000 sqm BOMA (700 ÷ 0.70)—ignoring this ratio skews budgets by nearly 30% from day one.',
                ],
              },
              {
                heading: '2. Right-Sizing Your 2027 Office Under Hybrid Work',
                paragraphs: [
                  'With hybrid work firmly established, few companies provision one desk for 100% of headcount simultaneously. Sizing rests on two inputs:',
                  '• Hybrid occupancy factor: peak share of staff on site on the busiest day (typically 60% to 80%).',
                  '• Density per workstation — Compact Layout (7 sqm/seat): efficient open space and core support rooms; Standard Layout (9 sqm/seat): balanced workstations, meeting rooms, phone booths, and pantry; Executive / High-Standard Layout (11+ sqm/seat): generous circulation, executive suites, boardroom, and hospitality areas.',
                  'Example: an 80-person company at 80% peak attendance (64 simultaneous seats) under a Standard layout (9 sqm/seat) needs 576 sqm of carpet area—roughly 823 sqm BOMA at 70% efficiency.',
                ],
              },
              {
                heading: '3. Corporate Office Fit-Out Cost per Sqm in 2027 (CapEx)',
                paragraphs: [
                  'For core-and-shell or full refurbishment projects (civil works, HVAC distribution, electrical, ceiling, flooring, lighting, IT infrastructure, and furniture), preliminary benchmarks per carpet sqm are:',
                  '• Simple Standard — R$ 4,000/sqm: functional build-out, entry-level corporate furniture, and core IT cabling.',
                  '• Mid-Range Standard — R$ 5,500/sqm: upgraded acoustics, glass partitions, ergonomic furniture, and full IT infrastructure.',
                  '• High-End Standard — from R$ 7,000/sqm: bespoke millwork, upgraded finishes, and higher-grade domestic furniture. For high-end projects, costs can rise significantly depending on custom millwork volume, double-glazed partitions, and imported furniture.',
                  'Tip: plug-and-play spaces or floors with reusable flooring, HVAC, ceilings, and partitions can substantially cut upfront CapEx.',
                ],
              },
              {
                heading: '4. São Paulo Corporate Rent Benchmarks by Submarket',
                paragraphs: [
                  'Always compare submarkets on total monthly occupancy cost per BOMA sqm (rent + condo + IPTU). Today, Class AAA rents in Faria Lima can exceed R$ 400/sqm, while Class AAA towers in Berrini / Chucri Zaidan trade around R$ 140/sqm.',
                  'Reach out to the Octis Real Estate team for live building availability and verified closed-deal benchmarks across each São Paulo district.',
                ],
              },
              {
                heading: '5. Real-World 5-Year Comparison',
                paragraphs: [
                  'Comparing the same company (80 employees, 80% hybrid, 576 sqm carpet, 823 sqm BOMA, Mid-Range fit-out at R$ 5,500/sqm, and 3 rent-free months) in Class A buildings across two submarkets: Faria Lima can exceed R$ 3,306 per employee/month in effective TCO, while Berrini / Chucri Zaidan sits around R$ 2,080 per employee/month.',
                  'Bottom line: with identical space and finish quality, submarket selection alone creates a R$ 1,226 monthly difference per employee.',
                  '(All figures above are preliminary planning estimates; final budgets depend on building specs, floor delivery condition, executive design, and lease negotiations.)',
                ],
              },
              {
                heading: '6. Five Levers to Lower 2027 Office Costs Without Compromising Quality',
                paragraphs: [
                  'Companies that start 9 to 12 months ahead of lease expiration consistently capture savings across five fronts:',
                  '• Real competition via concurrent Letters of Intent (LOIs): negotiating with 2 or 3 shortlisted landlords in parallel improves rent, rent-free months, and exit flexibility.',
                  '• Architectural test-fit prior to signing: validating layout on real floorplates avoids leasing excess space caused by columns or low BOMA efficiency.',
                  '• Leveraging existing improvements and Tenant Improvement (TI) grace periods to offset upfront fit-out spend.',
                  '• Protective lease clauses covering inflation indexation (IPCA vs. IGP-M), proportional break penalties, handover standards, and renewal rights.',
                  '• Benchmarking “stay and renegotiate” vs. “relocate” on a Net Present Value (NPV) basis before committing millions to a new build-out.',
                  'This exclusive occupier-side technical and commercial advocacy—free of landlord conflicts of interest—is known in corporate real estate as Tenant Representation.',
                ],
              },
            ],
            conclusion:
              'Want to model your exact headcount, layout standard, and target São Paulo district in 1 minute? Run your scenario in the Octis Real Estate Office Cost Simulator or speak directly with our Tenant Representation team.',
          },
        },
        {
          id: 'o-que-e-tenant-representation-guia-completo',
          title: 'What is Tenant Representation? Phases, Benefits & How It Works in Brazil',
          category: 'Tenant Representation',
          readTime: '6 min',
          date: 'November 14, 2026',
          summary: 'Complete guide to exclusive occupier and tenant representation in Brazil: zero conflict of interest, what a Tenant Representative does, the 4 process phases (from strategy to LOI), and coverage in São Paulo and major hubs.',
          takeaways: [
            'Definition: Tenant Representation is exclusive advisory advocating solely for the company leasing or buying commercial/logistics space. Never the landlord in the same transaction.',
            'Zero conflict of interest: Eliminates divided loyalty and aligns every negotiation around Total Cost of Occupancy (TCO) reduction.',
            'The 4 core phases: 1. Strategy & Planning; 2. Technical Tours & TCO Comparisons; 3. Letter of Intent (LOI); and 4. Lease Execution & Closing.',
            'End-to-end support: Free architectural test-fit studies, real closed transaction comps, and Brazilian Tenancy Law (Law 8,245/91) compliance.',
          ],
          content: {
            intro: 'A Tenant Representation consultancy (exclusive representation of corporate occupiers and tenants) is a specialized commercial and logistics real estate advisory service in which advisors advocate exclusively for the company leasing, acquiring, or renegotiating a property—never representing the property owner.',
            sections: [
              {
                heading: '1. What Does a Tenant Representative Do?',
                paragraphs: [
                  'An exclusive occupier advisor works across five practical areas to protect corporate cash flow:',
                  '• Market search and selection: Maps available and off-market corporate offices, floorplates, warehouses, and distribution centers. • Zero conflict of interest: Works strictly for the tenant with no divided loyalty toward the landlord.',
                  '• Lease term negotiation: Negotiates base rent, duration, rent-free months, fit-out (TI) allowances, inflation indices (IPCA vs. IGP-M), break penalties, and renewal rights. • Technical and legal support: Coordinates architects (free test-fit studies) and legal counsel for Brazilian Tenancy Law compliance. • Time savings and market data: Uses closed transaction comps to back up every counter-offer.',
                ],
              },
              {
                heading: '2. The 4 Key Phases of the Process',
                paragraphs: [
                  '1. Strategy & Planning: Aligning corporate space goals, budget, headcount, and technical requirements before launching tours. 2. Tours & Comparisons: Guided inspections, free test-fits, and Total Cost of Occupancy (TCO) benchmarking.',
                  '3. Letter of Intent (LOI): Submitting concurrent commercial proposals so competing landlords bid for your tenancy side by side. 4. Lease Execution & Closing: Steering every commercial clause through final contract signature.',
                ],
              },
              {
                heading: '3. Coverage Across São Paulo and Brazil’s Prime Hubs',
                paragraphs: [
                  'Across competitive submarkets—including São Paulo corporate corridors (Faria Lima, Paulista, Berrini, Vila Olímpia), Greater São Paulo logistics belts (Alphaville, Guarulhos, Cajamar, Jundiaí, Campinas), Rio de Janeiro, Minas Gerais (Belo Horizonte, Extrema), and Southern Brazil (Curitiba, Joinville, Itajaí, Porto Alegre)—experienced Tenant Representation transforms landlord asking rents into sustainable market agreements.',
                ],
              },
            ],
            conclusion: 'Octis Real Estate delivers Tenant Representation across São Paulo and Brazil’s key hubs, combining free test-fit studies, proprietary data intelligence, and conflict-free commercial negotiation.',
          },
        },
        {
          id: 'aumento-abusivo-aluguel-comercial-escritorios-galpoes',
          title: 'Excessive Commercial Rent Hikes: How to Protect Your Company in Offices and Warehouses',
          category: 'Lease Renegotiation',
          readTime: '6 min',
          date: 'March 28, 2026',
          summary: 'How to detect disproportionate rent increases, challenge distortion in inflation indices (IGP-M vs. IPCA), apply the Theory of Imprevision, and use technical appraisal data.',
          takeaways: [
            'Arbitrary rent increases or excessive pass-through of anomalous inflation indices without market justification can be legally challenged.',
            'The divergence between IGP-M and headline inflation (IPCA) has established consistent case law allowing index replacement due to excessive burden.',
            'A professional comparative appraisal report is the primary instrument proving requested rates exceed local submarket averages.',
            'Over 80% of corporate lease renegotiations reach an amicable settlement when tenants present rigorous market data and legal readiness.',
          ],
          content: {
            intro: 'For enterprises occupying corporate office suites or logistics parks, real estate occupancy costs represent one of the largest ongoing operational budget lines. Faced with detached rental rate demands or aggressive renewal conditions, corporate occupiers possess well-defined statutory rights under Brazilian law to resist unjustified rent hikes.',
            sections: [
              {
                heading: '1. What Constitutes an Unjustified Rent Hike in Commercial Leases',
                paragraphs: [
                  'Excessive rent increases typically emerge at two junctures: annual adjustments driven by indices distorted by external commodity shocks (such as IGP-M spikes), or near contract expiration, when landlords demand 30% to 50% rate hikes under threat of non-renewal or eviction.',
                  'While contractual freedom applies, Brazilian Tenancy Law (Federal Law No. 8,245/1991) and the Civil Code establish clear boundaries against excessive hardship and unjust enrichment. Commercial rental rates must maintain parity with prevailing market values for comparable assets.',
                ],
              },
              {
                heading: '2. IGP-M vs. IPCA: Applying the Theory of Imprevision',
                paragraphs: [
                  'During volatile macroeconomic cycles, the IGP-M index has surged over 30% in 12 months, driven by exchange rates and commodity indices, while corporate revenues and CPI measures (IPCA) remained far lower. Enforcing this index created clear imbalances in contract equilibrium.',
                  'Under Articles 317 and 478 of the Brazilian Civil Code (Theory of Imprevision / Rebus Sic Stantibus), Brazilian state courts consistently support temporary or permanent substitution of the IGP-M with the IPCA or another balanced index.',
                ],
              },
              {
                heading: '3. The Decisive Role of Independent Market Appraisals',
                paragraphs: [
                  'Generic assertions that rent is "too expensive" carry no weight with institutional REITs or corporate landlords. Effective pushback requires an engineering-certified market valuation adhering to ABNT NBR 14,653 standards.',
                  'This study compiles closed lease transactions, submarket vacancy rates, effective rent incentives (tenant improvement allowances, rent-free months), and the landlord’s carrying cost if the property becomes vacant.',
                ],
              },
              {
                heading: '4. Strategic Out-of-Court Negotiation Before Litigation',
                paragraphs: [
                  'A company’s primary objective should not be prolonged courtroom litigation, but building a solid negotiating position. Formal notices backed by verified comp data and ready legal filings shift the pressure back onto the landlord.',
                  'Landlords recognize that vacant office floors or industrial bays incur immediate operating deficits in service charges, municipal taxes, and remarketing fees. Skilled advisory achieves consensual renegotiation in the vast majority of cases.',
                ],
              },
            ],
            conclusion: 'Octis Real Estate audits corporate lease portfolios, conducts certified valuations, and leads renegotiations for corporate occupiers across Brazil.',
          },
        },
        {
          id: 'acao-revisional-de-aluguel-requisitos-e-prazos',
          title: 'Commercial Rent Review Lawsuit in Brazil (Ação Revisional): Requirements, 3-Year Rule & Negotiation',
          category: 'Lease Renegotiation',
          readTime: '7 min',
          date: 'December 23, 2026',
          summary: 'How Brazil’s commercial rent review lawsuit (Ação Revisional, Art. 19 of Law 8,245/1991) works: 3-year requirement, provisional rent caps, appraisal proof, and data-backed negotiation.',
          takeaways: [
            'Article 19 of Brazilian Tenancy Law (Law 8,245/1991) allows either landlord or tenant to seek judicial rent adjustment after 3 years of lease term or since the last rent agreement, when friendly negotiation fails.',
            'Automatic annual inflation adjustments (IPCA or IGP-M) do not reset the 3-year clock; however, a lease amendment that renegotiates or modifies the base rent restarts the 3-year period.',
            'Atypical Built to Suit and certain Sale & Leaseback contracts (Art. 54-A) may include an express waiver of the rent review lawsuit, so contract terms should be checked before sending any notice.',
            'Under Article 68, the court may set provisional rent based on market research: up to 80% of the landlord’s asking figure, or at least 80% of current rent when filed by the tenant.',
            'In corporate real estate practice, compiling closed lease comps and comparing stay-vs-move costs usually resolves the dispute outside court.',
          ],
          content: {
            intro: 'The Ação Revisional is the legal mechanism under Brazilian Tenancy Law for bringing commercial rent back in line with market rates. It applies in both directions: when an office or warehouse lease has drifted above market after cumulative inflation adjustments, or when a landlord pushes for a steep increase in a tight, low-vacancy submarket. Octis handles the technical and commercial front — closed lease comps, stay-vs-move modeling, and direct negotiation — working alongside real estate counsel whenever litigation is required.',
            sections: [
              {
                heading: '1. What Ação Revisional Is and What Article 19 Says',
                paragraphs: [
                  'Article 19 of Law 8,245/1991 states that, absent mutual agreement, either the landlord or the tenant may request a judicial rent review after three years of lease term or from the date of the last agreed rent revision, strictly to adjust the rent to fair market value.',
                  'Standing is bilateral: either party can file when a material gap opens between the contract rate and prevailing rents for comparable properties in the same submarket. The lawsuit addresses rental pricing only and does not alter lease duration or other contractual terms.',
                  'This distinguishes it from the compulsory renewal lawsuit (Ação Renovatória, Article 51 of Law 8,245/1991). Renewal actions protect business goodwill and extend the lease term (requiring a 5-year contract and a filing window between 1 year and 6 months before expiration). A rent review can be initiated mid-term once the 3-year mark is reached.',
                ],
              },
              {
                heading: '2. Requirements and the 3-Year Rule in Practice',
                paragraphs: [
                  'Two core requirements must be satisfied together to file a rent review lawsuit: an unsuccessful attempt at amicable agreement and a minimum of 3 years elapsed since lease commencement or the last agreement that set the rent.',
                  'A frequent mistake when tracking the clock involves confusing annual indexation with rent revision. Automatic inflation adjustments using the contract index (such as IPCA or IGP-M) merely preserve purchasing power and do not interrupt the 3-year count. By contrast, a formal amendment that renegotiates base rent, grants a permanent discount, or resets the rent level restarts the 3-year period.',
                  'Before issuing any formal notice, check two statutory bars. Under Article 68, Paragraph 1, a rent review cannot be filed while a deadline to vacate the premises is pending. In addition, atypical leases such as Built to Suit and certain Sale & Leaseback structures (Article 54-A, Paragraph 1) allow the parties to expressly waive the right to seek judicial rent review.',
                ],
              },
              {
                heading: '3. Provisional Rent (Art. 68), Appraisal Evidence & Retroactive Effect',
                paragraphs: [
                  'In the initial filing, the claimant must specify the rent considered fair, ideally supported by market research with comparable transactions. Upon accepting the case, the judge schedules a conciliation hearing and may set provisional rent under the statutory caps of Article 68, Item II.',
                  'These caps directly affect cash flow during litigation: when the landlord files, provisional rent cannot exceed 80% of the claimed amount; when the tenant files, provisional rent cannot drop below 80% of the current contract rent.',
                  'If conciliation fails, the court orders an independent appraisal, typically prepared under the sales/lease comparison method in standard ABNT NBR 14.653. At judgment, the final court-ordered rent applies retroactively to the date of service of process (Article 69), with accrued differences collected or offset with monetary adjustment.',
                ],
              },
              {
                heading: '4. Heated Markets: Responding to Rent Hike Demands and Stay-vs-Move Math',
                paragraphs: [
                  'In low-vacancy office and logistics hubs, landlords and fund managers frequently use the 3-year window or renewal cycle to ask for 50%, 80%, or even double the current rent. Those demands often rely on asking prices pulled from public listing portals.',
                  'Portal asking prices distort reality because they reflect opening quotes rather than negotiated discounts, rent-free periods, or tenant improvement allowances granted in closed deals. Before accepting a steep demand or heading to court, occupiers need to benchmark effective closed rents per square meter in the immediate submarket.',
                  'With real comps in hand, build the stay-vs-move comparison: weigh the cost of staying in the current building (at a realistic negotiated rate) against total relocation expenses, including fit-out works, IT cabling, moving logistics, decommissioning obligations, and incentives offered by competing towers or logistics parks.',
                ],
              },
              {
                heading: '5. Extrajudicial Negotiation Backed by Real Data Before Litigating',
                paragraphs: [
                  'For most corporate leases, reaching a balanced amendment outside court is faster, cheaper, and less disruptive than years of litigation and court-appointed appraisals, while preserving the working relationship with the landlord or fund manager.',
                  'Octis builds that negotiating leverage with two practical tools: proprietary research on actual closed leases in the submarket and real quotes from move-in-ready competing buildings. Once a landlord sees the tenant knows true market pricing and has credible relocation options, the cost of vacancy (lost rent, service charges, property taxes, and new leasing commissions) helps bring the rate back toward equilibrium.',
                  'If negotiations still stall and the company chooses to litigate alongside legal counsel, the market dossier and comparable analysis already provide solid technical backing for the filing or defense.',
                ],
              },
            ],
            conclusion: 'Octis Real Estate supports corporate occupiers across Brazil in commercial office and warehouse rent reviews and renegotiations, combining closed lease comps, stay-vs-move modeling, and direct negotiation with landlords and REITs.',
          },
        },
        {
          id: 'direitos-do-locatario-renovacao-contrato-aluguel-comercial',
          title: 'Commercial Tenant Renewal Rights: Compulsory Lease Renewal and Fatal Deadlines',
          category: 'Lease Renegotiation',
          readTime: '6 min',
          date: 'March 20, 2026',
          summary: 'Everything your company needs to know about compulsory lease renewals under Article 51 of Brazilian Tenancy Law, the fatal 1-year to 6-month deadline, and commercial goodwill protection.',
          takeaways: [
            'Article 51 protects business goodwill, location investment, and tenant improvements by granting legal rights to compulsory lease extensions.',
            'Statutory criteria: written contract, minimum 5-year cumulative term (single or successive contracts), and at least 3 years continuous business operation in the same sector.',
            'The statutory filing window is fatal and non-extendable: must occur between 1 year and 6 months prior to contract expiration.',
            'Missing this window forfeits statutory protection, leaving tenants exposed to unconstrained rent demands or eviction without compensation.',
          ],
          content: {
            intro: 'Establishing corporate presence in an office district, industrial hub, or commercial location requires substantial capital investment, interior fit-outs, and customer goodwill. To safeguard this intangible enterprise value, Brazilian tenancy statutes grant commercial tenants a potent legal right to compulsory contract renewal.',
            sections: [
              {
                heading: '1. Cumulative Requirements Under Article 51 (Law 8,245/1991)',
                paragraphs: [
                  'To qualify for statutory renewal via the Ação Renovatória, an occupier must cumulatively meet three explicit legal thresholds.',
                  'First: the lease must be written with a fixed expiration date. Second: the uninterrupted contractual term — or sequence of continuous written leases — must total at least 5 years. Third: the tenant must have operated in the same trade or commercial activity for at least 3 consecutive years.',
                ],
              },
              {
                heading: '2. The Fatal Statutory Window: 1 Year to 6 Months Before Expiration',
                paragraphs: [
                  'This is the single most critical procedural rule in commercial tenancy. Under Paragraph 5 of Article 51, the lawsuit must be filed within the precise window between twelve months and six months before lease termination.',
                  'This deadline is statutory and forfeitable (prazo decadencial): it cannot be tolled or suspended by emails, negotiation meetings, or mediation notices. If the six-month cutoff passes by even a single day, statutory renewal rights are permanently lost.',
                ],
              },
              {
                heading: '3. Landlord Defenses and Tenant Indemnification',
                paragraphs: [
                  'Landlords can only oppose renewal under narrow statutory exceptions detailed in Article 52: public authority orders requiring substantial reconstruction, or verified owner-occupation (with strict prohibitions against competing in the tenant’s business).',
                  'If renewal fails due to bad-faith landlord actions or unjustified third-party proposals, tenants are legally entitled to damages covering relocation costs and loss of commercial goodwill.',
                ],
              },
              {
                heading: '4. Proactive Lease Calendar Management',
                paragraphs: [
                  'Sophisticated occupiers begin renewal planning 14 to 18 months before expiration. This timeline accommodates market surveys, appraisal generation, and structured landlord dialogue.',
                  'Should landlords stall or advance unreasonable demands, the tenant retains the tactical upper hand to file the Renovatória lawsuit fully prepared.',
                ],
              },
            ],
            conclusion: 'Octis Real Estate delivers Tenant Representation and lease portfolio management so occupiers do not miss renewal windows and negotiate from a strong market footing.',
          },
        },
        {
          id: 'cri-para-incorporadoras-e-loteamentos',
          title: 'What is a Real Estate CRI: Construction Debt and Monetizing Leased Assets',
          category: 'CRI & Debt Financing',
          readTime: '4 min',
          date: 'March 15, 2026',
          summary: 'Understand how CRIs raise capital via securitization firms to fund development construction and how owners of leased properties monetize receivables for immediate cash.',
          takeaways: [
            'Octis does not issue CRIs directly: we connect property owners and developers to leading securitization firms and institutional funds.',
            'CRIs finance ground-up construction and horizontal subdivisions aligned with the build schedule.',
            'Property owners with existing active leases monetize future receivables to generate immediate liquidity without selling the asset.',
            'Structured non-bank capital with custom repayment terms aligned with asset cash flows.',
          ],
          content: {
            intro: 'The Real Estate Receivables Certificate (CRI) has emerged as one of the most efficient debt instruments in Brazilian real estate. It serves both developers funding construction sites and property owners with existing commercial leases seeking balance-sheet liquidity.',
            sections: [
              {
                heading: '1. How a CRI Operates in Practice: Development & Leased Assets',
                paragraphs: [
                  'For developers and land subdivision firms, future receivables from installment sales are securitized to pay contractors, infrastructure, and building milestones upfront.',
                  'For owners of income-producing real estate (such as logistics warehouses and office buildings already leased to creditworthy tenants), a CRI monetization structure advances future lease payments directly into liquid cash, while the owner retains asset ownership.',
                  'One clear point: Octis Real Estate is not a securitizer. We structure the case and connect clients directly to licensed securitization firms and institutional capital funds.',
                ],
              },
              {
                heading: '2. Advantages Over Traditional Bank Lending',
                paragraphs: [
                  'Unlike commercial bank loans that require heavy balance-sheet covenants and slow monthly measurement audits, CRI issuances follow the actual construction schedule or rental stream.',
                  'Overall funding costs are transparent, with no forced reciprocities or bundled banking products.',
                ],
              },
            ],
            conclusion: 'At Octis Real Estate, we connect developers and property owners directly to licensed securitizers and institutional funds.',
          },
        },
        {
          id: 'como-funciona-sale-and-leaseback',
          title: 'Sale & Leaseback: Turning Company Real Estate into Free Cash',
          category: 'Sale & Leaseback',
          readTime: '5 min',
          date: 'February 28, 2026',
          summary: 'Learn how corporate enterprises monetize corporate buildings and industrial plants for immediate liquidity while maintaining operational continuity, with a buyback repurchase option.',
          takeaways: [
            'The enterprise sells its facility and concurrently signs a lease, typically for 5 to 20 years.',
            'The contract can include a pre-determined buyback option for the owner to repurchase the property.',
            'Business operations remain uninterrupted at the exact same location.',
            'Frees up tens of millions tied up in bricks and mortar for core business growth.',
            'Rental payments are booked as operating expenses for corporate tax efficiency.',
          ],
          content: {
            intro: 'Many manufacturing companies, retail chains, and service conglomerates hold massive capital tied up in real estate. Yet their core competency is producing and expanding business margins, not property ownership.',
            sections: [
              {
                heading: '1. The Sale & Leaseback Structure and Buyback Option',
                paragraphs: [
                  'The transaction consists of two synchronized contracts: asset transfer to an institutional buyer and the simultaneous execution of a long-term commercial lease.',
                  'Terms typically range from 5 to 20 years, providing stability and operational peace of mind. Furthermore, we frequently structure a pre-determined buyback option allowing the corporate seller the right to repurchase the asset at a pre-agreed valuation upon contract maturity.',
                ],
              },
              {
                heading: '2. Deploying Unlocked Capital',
                paragraphs: [
                  'Proceeds flow straight to the corporate balance sheet. Capital can be deployed to purchase advanced machinery, open new facilities, retire high-interest debt, or pursue strategic M&A.',
                ],
              },
            ],
            conclusion: 'Octis Real Estate maintains direct relationships with the top REITs and institutional buyers across Brazil specializing in Sale & Leaseback transactions.',
          },
        },
        {
          id: 'desenvolvimento-imobiliario-residencial-comercial',
          title: 'Real Estate Development in Brazil: Land Vocation, Swaps & Funding',
          category: 'Real Estate Development',
          readTime: '6 min',
          date: 'December 23, 2026',
          summary: 'How real estate development works in Brazil: zoning and massing studies, incorporation rules, physical or financial land swaps, and capital structuring through equity partners or CRI debt.',
          takeaways: [
            'Every project starts with zoning and a massing study: floor area ratio, setbacks, and paid development rights determine maximum sellable volume.',
            'Setting up a dedicated SPE and registering ring-fenced assets (patrimônio de afetação) isolates construction risk from the rest of the developer.',
            'For landowners, a structured physical or financial land swap often yields more than a discounted outright cash sale.',
            'Combining equity partners for land and pre-launch costs with bank debt or CRI financing for construction limits cash exposure.',
          ],
          content: {
            intro: 'Developing a real estate project means turning raw land or an urban parcel into apartments, subdivisions, corporate floorplates, or logistics warehouses ready for occupancy. Each asset class has its own cash curve, permitting timeline, and buyer profile, and buying the wrong site or picking the wrong product erodes margins before excavation even starts.',
            sections: [
              {
                heading: '1. Land vocation, zoning, and massing study',
                paragraphs: [
                  'Before hiring an architect or planning sales campaigns, the developer needs to check what municipal zoning allows on the site. In São Paulo and major Brazilian capitals, the Master Plan sets basic and maximum floor area ratios, lot coverage limits, height caps, and paid air-rights fees (outorga onerosa).',
                  'A massing study pairs those legal limits with local demand. A parcel near highways such as Anhanguera, Bandeirantes, or Fernão Dias usually performs better as a logistics park or gated subdivision. An urban lot near subway stations fits residential towers or mixed-use office buildings with active ground-floor retail.',
                ],
              },
              {
                heading: '2. Incorporation milestones and legal ring-fencing',
                paragraphs: [
                  'For off-plan residential or commercial sales, Brazilian Law 4,591/1964 requires registering the incorporation deed (memorial de incorporação) on the property title before marketing units. That filing includes municipal permit approvals, ABNT NBR 12.721 area schedules, developer clearances, and the construction budget.',
                  'Standard market practice is to create a Special Purpose Entity (SPE) for each project and register patrimônio de afetação. Ring-fencing separates the land, buyer receivables, and construction accounts from the parent company, makes equity onboarding cleaner, and qualifies the project for the reduced RET tax regime.',
                ],
              },
              {
                heading: '3. Physical swap, financial swap, and outright land sale',
                paragraphs: [
                  'Land accounts for 15% to 30% of Gross Development Value (GDV) in most urban projects. To avoid draining cash upfront, developers frequently propose a land swap (permuta imobiliária) instead of paying 100% in cash.',
                  'In a physical swap, the landowner receives completed units inside the finished project (apartments, office suites, or lots). In a financial swap, the owner receives an agreed percentage of buyer payments as units sell. Owners who need immediate liquidity or prefer to avoid construction and sales-pace risk can sell the parcel outright to a developer, provided the price reflects true buildable potential.',
                ],
              },
              {
                heading: '4. Project funding: equity partners, banks, and CRI debt',
                paragraphs: [
                  'Every development blends two layers of capital: equity to secure the site, fund approvals, and cover pre-launch costs, plus debt to finance construction until handover.',
                  'When a developer wants to launch multiple projects without tying up its entire balance sheet, it brings equity partners (family offices, funds, or private investors) into the SPE. During construction, commercial bank production loans or Real Estate Receivables Certificates (CRI) cover monthly construction draws as sales progress.',
                ],
              },
              {
                heading: '5. Commercial, logistics, and Built to Suit development',
                paragraphs: [
                  'Unlike residential developments built for unit-by-unit sales, logistics parks and corporate buildings are often developed for rental income. Feasibility compares total development cost (land plus construction) against prevailing rents in the submarket.',
                  'When an occupier is secured ahead of construction, a Built to Suit structure (Article 54-A of Brazilian Tenancy Law) allows building a custom warehouse, plant, or headquarters under an atypical 10 to 20 year lease. That long-term contract supports investor equity or CRI debt and removes lease-up risk at delivery.',
                ],
              },
            ],
            conclusion: 'Octis Real Estate structures land sales, real estate swaps, equity partnerships, and CRI capital raises for developers, subdividers, and landowners across Brazil.',
          },
        },
        {
          id: 'venda-de-imoveis-comerciais-e-galpoes',
          title: 'Selling Commercial Properties & Warehouses: Cap Rate & Liquidity',
          category: 'Acquisitions & Dispositions',
          readTime: '6 min',
          date: 'December 23, 2026',
          summary: 'How to price commercial buildings and warehouses by Cap Rate, prepare a clean legal dossier for due diligence, and reach institutional buyers confidentially.',
          takeaways: [
            'Leased commercial properties are valued by Cap Rate: annual net rental income divided by purchase price.',
            'Vacant warehouses and offices depend on local per-sqm pricing, replacement cost, and physical specs such as clear height, floor load, and docks.',
            'Updated title deeds, registered built area, Habite-se occupancy permits, and valid fire certificates (AVCB) prevent price chips during legal due diligence.',
            'Direct outreach to funds and family offices under NDA protects the sitting tenant and keeps the asset from going stale on public portals.',
          ],
          content: {
            intro: 'Selling an industrial warehouse, corporate floorplate, or commercial building follows different rules from selling residential apartments. Institutional buyers focus on annual yield on invested capital, lease strength, vacancy risk, and clean legal documentation.',
            sections: [
              {
                heading: '1. How Cap Rate works when selling leased properties',
                paragraphs: [
                  'For an income-producing asset, the primary pricing benchmark is the Cap Rate (capitalization rate), calculated by dividing annual net rental income by the sale price.',
                  'As an example, a warehouse or office suite generating R$ 100,000 per month (R$ 1.2 million per year) trades at R$ 12 million at a 10% Cap Rate, or R$ 13.33 million if a buyer accepts 9%. Stronger locations, longer remaining lease terms, and higher-credit tenants compress the required Cap Rate and raise the sale price.',
                ],
              },
              {
                heading: '2. Leased versus vacant property: what changes in valuation',
                paragraphs: [
                  'An asset backed by a long atypical lease and a solid corporate tenant attracts real estate investment trusts (FIIs) and income investors seeking predictable cash flow. Even an older building holds value when contracted rent is secure.',
                  'A vacant warehouse or office building is priced from land value plus depreciated replacement cost, checked against closed deals nearby. Physical specifications such as clear ceiling height, floor load capacity in tons per square meter, dock count, truck court depth, and highway access dictate how fast the asset sells.',
                ],
              },
              {
                heading: '3. Documentation and due diligence that keep deals moving',
                paragraphs: [
                  'Many commercial sales stall or face price reductions during due diligence because of paperwork gaps that could have been fixed upfront. Institutional buyers audit the current title deed (matrícula), full registration of built area, occupancy permit (Habite-se), and Fire Department clearance (AVCB).',
                  'Buyers also review seller tax and labor clearances, environmental compliance (especially on industrial sites), and the full lease contract with all amendments and guarantees. Putting that dossier together before going to market shortens the gap between binding offer and closing.',
                ],
              },
              {
                heading: '4. Confidentiality and direct access to qualified buyers',
                paragraphs: [
                  'Listing a leased commercial building across dozens of portals with conflicting prices creates two immediate problems: it weakens perceived value among institutional investors and makes the current tenant nervous about the future of the site.',
                  'A cleaner route is assembling a technical memo with floorplans, actual rent figures, condominium fees, property taxes, and occupancy history, then presenting it under a non-disclosure agreement (NDA) directly to fund managers, family offices, and expanding companies in that submarket.',
                ],
              },
              {
                heading: '5. Outright sale or Sale & Leaseback for owner-occupiers',
                paragraphs: [
                  'When the owner is the operating company occupying the warehouse, factory, or headquarters, two paths are open. If management plans to relocate or close the site, a standard vacant-possession sale fits.',
                  'If the company wants to release cash for operations, pay down expensive bank debt, or fund growth without moving out, a Sale & Leaseback is usually stronger: the property is sold to an investor and leased back at closing, typically for 5 to 20 years.',
                ],
              },
            ],
            conclusion: 'Octis Real Estate values commercial buildings, floorplates, and warehouses using closed comps and runs confidential sale processes directly with funds, family offices, and investors.',
          },
        },
        {
          id: 'cri-versus-financiamento-bancario-tradicional',
          title: 'CRI Real Estate Debt vs. Bank Construction Loans in Brazil',
          category: 'CRI & Debt Financing',
          readTime: '6 min',
          date: 'December 23, 2026',
          summary: 'A practical comparison between traditional bank construction loans and CRI debt issuance via securitization firms: all-in cost, collateral, disbursement speed, and best use cases.',
          takeaways: [
            'Bank construction loans often post lower nominal rates under SFH rules, but demand minimum presales, banking reciprocities, and slower credit committees.',
            'CRI structures convert unit sales receivables or lease cash flows into capital markets bonds matched to the project schedule.',
            'Compare true all-in cost by adding interest, upfront CRI structuring fees (securitizer, fiduciary agent, legal), and bank reciprocity costs.',
            'Subdivisions, commercial builds outside SFH rules, and growing developers often gain speed and cash-flow flexibility through CRI debt.',
          ],
          content: {
            intro: 'When taking a new real estate project off the drawing board, developers and subdividers must choose how to fund construction. In Brazil, the two primary debt sources are traditional commercial bank production loans (Plano Empresário) and Real Estate Receivables Certificates (CRI), issued through a securitization firm in the capital markets.',
            sections: [
              {
                heading: '1. How traditional bank construction loans work',
                paragraphs: [
                  'Major retail banks fund residential developers using savings deposits (SBPE) or FGTS lines under regulated SFH rates. Approval depends on the company balance sheet, past delivery track record, and project feasibility.',
                  'Operational friction is where most developers feel the pinch. Banks typically require a minimum percentage of presold units before the first draw, cap funding strictly at hard construction costs (excluding land and marketing), and require reciprocities such as insurance policies, payroll accounts, and cash deposits.',
                ],
              },
              {
                heading: '2. How CRI issuance works via a securitization firm',
                paragraphs: [
                  'A CRI is a fixed-income security backed by real estate receivables, including off-plan sales contracts, subdivision installment portfolios, or future office and warehouse rents. A securitization firm links those receivables and issues bonds bought by investment funds and qualified investors.',
                  'Because CRI interest is income-tax exempt for individual investors and real estate investment trusts (FIIs), investor appetite stays steady for well-structured deals. Issuances can include principal grace periods during construction, amortization tied to sales collections, and draws linked to physical construction milestones.',
                ],
              },
              {
                heading: '3. Direct comparison: all-in cost, collateral, and timing',
                paragraphs: [
                  'Comparing only headline rates (such as IPCA plus spread or CDI plus spread) gives an incomplete picture. A CRI carries upfront fixed structuring fees covering the securitizer, legal counsel, fiduciary agent, B3 registration, and receivables audit. On smaller deals, those fixed fees lift the effective cost.',
                  'Bank loans, meanwhile, add hidden costs through reciprocities and consume credit lines at the lender. Both routes normally require fiduciary transfer of the real estate (alienação fiduciária), assignment of receivables, and sponsor guarantees, though CRIs handle granular subdivision portfolios and atypical commercial leases more flexibly.',
                ],
              },
              {
                heading: '4. When a CRI beats a bank loan',
                paragraphs: [
                  'CRI financing usually wins in four common cases: horizontal subdivisions carrying their own installment portfolios, commercial towers or logistics warehouses outside SFH residential rules, mid-sized developers running parallel projects that hit bank exposure caps, and owners of leased assets advancing future rent.',
                  'For standard residential projects eligible for Minha Casa Minha Vida or SFH funding, with strong launch presales and an established bank relationship, a bank production loan tends to deliver lower all-in cost.',
                ],
              },
              {
                heading: '5. How to prepare a developer for a CRI raise',
                paragraphs: [
                  'To dilute fixed issuance expenses, capital markets transactions typically start around R$ 15 million to R$ 20 million, though dedicated credit funds sometimes fund smaller deals. Start by keeping clean SPE-level accounting, tracking portfolio delinquencies and cancellations accurately, and building a clear physical-financial construction schedule.',
                  'Quoting multiple securitizers and comparing credit fund mandates avoids locking into steep spreads or excessive collateral on the first term sheet.',
                ],
              },
            ],
            conclusion: 'Octis Real Estate prepares the financial case and connects developers, subdividers, and owners of leased properties directly with securitization firms and real estate credit funds.',
          },
        },
        {
          id: 'classes-de-imoveis-do-simples-ao-aaa',
          title: 'Commercial Real Estate Classes in Brazil: Entry to Class AAA',
          category: 'Market Insights',
          readTime: '6 min',
          date: 'December 23, 2026',
          summary: 'Understand the technical standards separating Class AAA, Class A, Class B, and standard operational offices and warehouses in Brazil, and how to pick the right tier for occupancy or investment.',
          takeaways: [
            'Class AAA office towers require established business districts, efficient floorplates, central HVAC, 100% backup power, modern elevators, and certifications such as LEED.',
            'Class AAA logistics parks require at least 12 m clear ceiling height, 6 ton/sqm laser-leveled floors, J4 sprinklers, dock levelers, and direct highway access.',
            'Class B, Class C, and standard warehouses serve cost-sensitive operations and hold steady demand when well located.',
            'Choosing the right tier comes down to 5-year Total Cost of Occupancy (TCO) for tenants, or balancing vacancy risk against Cap Rate for investors.',
          ],
          content: {
            intro: 'In Brazilian commercial real estate, labels such as Triple A tower, Class AAA warehouse, Class A, and standard operational property appear across almost every brochure and market report. These tiers exist so occupiers and investors can compare assets using concrete engineering, location, and operating cost standards.',
            sections: [
              {
                heading: '1. How commercial property classification works in Brazil',
                paragraphs: [
                  'Classification groups office buildings and logistics parks by building age (or major retrofit date), engineering specs, floorplate size, security systems, and location. An aging tower on a prime avenue does not earn a Triple A rating on address alone, and a new warehouse far from major highways loses points in logistics rankings.',
                  'In practice, the market uses four main bands: AAA (Triple A), A, B, and C (standard operational). Each band serves a distinct occupier profile and investment thesis.',
                ],
              },
              {
                heading: '2. Corporate offices: what defines a Triple A building',
                paragraphs: [
                  'In São Paulo, Triple A towers across Faria Lima, Itaim Bibi, Vila Olímpia, Berrini, and Avenida Paulista combine large, regular floorplates with minimal interior columns (improving BOMA space efficiency), clear ceiling heights starting at 2.80 m, raised floors, acoustic modular ceilings, and thermal-control glass facades.',
                  'Building infrastructure includes zoned central air conditioning, 100% generator coverage for common and tenant areas, destination-dispatch high-speed elevators, bike rooms, locker facilities, and environmental certifications like LEED Gold or Platinum. Class A buildings deliver strong corporate quality with smaller plates or older vintage, while Class B towers trade simpler systems for lower rent and service charges.',
                ],
              },
              {
                heading: '3. Logistics warehouses: technical criteria for Class AAA',
                paragraphs: [
                  'In industrial real estate, a Triple A logistics park is built for high pallet density and heavy truck throughput. Core specs include a minimum 12-meter clear ceiling height, laser-leveled concrete floors rated at 6 tons per square meter, and thermo-acoustic roof insulation.',
                  'Parks also provide a strong dock-to-area ratio with hydraulic levelers, J4-category fire sprinklers, deep truck maneuvering courts, staging yards, 24/7 armored gatehouses, and direct access to corridors such as Anhanguera, Bandeirantes, Castello Branco, Dutra, and Fernão Dias (hubs like Cajamar, Guarulhos, Barueri, and Extrema).',
                ],
              },
              {
                heading: '4. Class B, Class C, and standard operational assets: where demand sits',
                paragraphs: [
                  'Standard tier does not mean a weak property. Urban last-mile delivery hubs, service workshops, regional distributors, clinics, and support offices often prefer Class B spaces or older single-tenant warehouses.',
                  'The reason is financial: base rent per square meter is lower, monthly condominium fees stay lean, and tenants have more freedom to adapt layouts without tight architectural rules. When documentation is clean and public transit or road access works well, vacancy tends to stay low.',
                ],
              },
              {
                heading: '5. How to pick the right tier to lease or buy',
                paragraphs: [
                  'Tenants should base the choice on 5-year Total Cost of Occupancy (TCO), combining rent, service charges, property tax, fit-out capital, and floorplate efficiency. An efficient Triple A plate sometimes fits the same headcount in fewer square meters, offsetting part of the higher headline rent.',
                  'For investors, Triple A assets bring stronger tenant credit and deeper resale liquidity, paired with tighter Cap Rates. Well-bought Class A and B properties require closer asset management, yet can deliver higher cash yields on invested capital.',
                ],
              },
            ],
            conclusion: 'Octis Real Estate advises companies leasing offices and warehouses across every tier in São Paulo and Brazil, and executes acquisitions and sales for real estate investors.',
          },
        },
      ],
    },
    redditQuestions: {
      badge: 'Reddit Community & Real Estate Insights',
      title: 'Reddit Community Questions Answered',
      subtitle: 'Real questions on Real Estate Capital Markets, CRI funding, Sale & Leaseback, and development with expert answers from Octis Real Estate.',
      filterAll: 'All Lines of Business',
      filters: ['All Lines of Business', 'Tenant Representation', 'Lease Renegotiation', 'CRI & Developers', 'Sale & Leaseback', 'Acquisitions & Dispositions', 'Land & Development'],
      searchPlaceholder: 'Search by topic or keyword...',
      verifiedBadge: 'Expert Answer • Octis Real Estate',
      whyOctisBadge: 'How Octis Real Estate helps in this case:',
      answersCount: 'replies',
      noResults: 'No questions found matching your search query.',
      clearFilters: 'Clear search filters',
      ctaTitle: 'Have a question regarding your property, project, or capital raise?',
      ctaDesc: 'Speak directly with the Octis Real Estate advisory team for a dedicated assessment.',
      ctaBtn: 'Ask Octis a Question',
      questions: [
        {
          id: 'o-que-faz-consultoria-tenant-representation-vale-a-pena',
          subreddit: 'r/entrepreneur',
          category: 'Tenant Representation',
          author: 'u/facilities_director_br',
          upvotes: 364,
          commentsCount: 58,
          question: 'What does a Tenant Representation consultancy actually do, and is it worth hiring one when leasing an office or warehouse in Brazil?',
          context: 'Our company is expanding in São Paulo and needs a corporate office floor or a metropolitan logistics warehouse. Historically we dealt directly with landlord listing brokers, who clearly prioritized the owner’s asking rent. How does Tenant Representation work in practice?',
          octisAnswer: {
            title: 'Conflict-free occupier advocacy, concurrent LOIs, and verified TCO savings',
            paragraphs: [
              'A Tenant Representation consultancy works exclusively for the company leasing, buying, or renegotiating commercial or logistics space—never for the landlord. This completely removes the conflict of interest inherent in traditional listing brokerage.',
              'In practice, a Tenant Representative executes 5 pillars: (1) strategic market & off-market search; (2) 100% conflict-free advocacy; (3) commercial negotiation of rent, term, rent-free months, fit-out allowances, inflation indexers, and break/renewal clauses; (4) technical and legal support with free architectural test-fits and Tenancy Law review; and (5) data-backed Total Cost of Occupancy (TCO) benchmarking.',
              'The workflow follows 4 clear phases: 1. Strategy & Planning; 2. Technical Tours & TCO Comparisons; 3. Letter of Intent (LOI) placing landlords in side-by-side competition; and 4. Contract Negotiation & Closing.',
            ],
            whyOctis: 'Octis Real Estate delivers exclusive Tenant Representation across São Paulo, Rio de Janeiro, Minas Gerais, Southern Brazil, and key logistics hubs with free test-fits and real closed transaction comps.',
          },
        },
        {
          id: 'proprietario-pediu-aumento-abusivo-aluguel-galpao',
          subreddit: 'r/entrepreneur',
          category: 'Lease Renegotiation',
          author: 'u/sp_logistics_vp',
          upvotes: 312,
          commentsCount: 54,
          question: 'Landlord requested a 45% rent hike on our industrial warehouse upon renewal. Is this an excessive increase? How can we defend against eviction?',
          context: 'We operate a 5,000 sqm distribution hub in inland São Paulo state. Our 5-year lease expires in 8 months and the landlord notified us demanding an increase from R$ 22/sqm to R$ 32/sqm based on vague "market appreciation." This damages our operating margin. How do we defend ourselves?',
          octisAnswer: {
            title: 'Defensive strategy utilizing Article 51 and certified market appraisal data',
            paragraphs: [
              'The critical operational fact is that you are 8 months away from the expiration of a 5-year lease. You are precisely inside the statutory renewal window under Article 51, Paragraph 5 of Brazilian Tenancy Law (between 1 year and 6 months before expiration), which confers the legal right to file a Compulsory Renewal Lawsuit (Ação Renovatória) forcing a 5-year contract extension.',
              'Unilateral 45% increases are routinely based on arbitrary landlord posturing. The most effective defense is commissioning an engineering-certified market valuation demonstrating real closed lease transactions for comparable logistics assets along the same corridor.',
              'Armed with this certified report, serve a formal counter-notice with a draft Renovatória filing attached. Faced with court exposure and conclusive submarket comps, landlords virtually always retreat to realistic market benchmarks.',
            ],
            whyOctis: 'Octis Real Estate advises corporate tenants in generating certified market valuations, evaluating relocation carrying costs, and conducting structured renewal negotiations with institutional landlords and REITs.',
          },
        },
        {
          id: 'acao-revisional-aluguel-laje-corporativa-escritorio',
          subreddit: 'r/investing',
          category: 'Lease Renegotiation',
          author: 'u/tech_cfo_brazil',
          upvotes: 278,
          commentsCount: 41,
          question: 'Our landlord is demanding nearly double our corporate office rent claiming the market is hot. What should we do? Stay or relocate?',
          context: 'We occupy an 800 sqm corporate office floor in a prime São Paulo district. The landlord recently served a renewal notice demanding an almost 100% price-per-square-meter hike, asserting that submarket vacancy is near zero and that other prospective tenants are waiting. Fellow corporate executives report identical pressure in offices and logistics hubs. We cannot absorb double the rent. How does Octis help us decide whether to stay or move, and negotiate with the landlord?',
          octisAnswer: {
            title: 'Heated market realities, closed transaction comp research, and data-backed commercial negotiation',
            paragraphs: [
              'Your situation is widespread: prime corporate office and logistics submarkets across São Paulo and Brazilian capital cities are operating at peak heating. Capitalizing on reduced vacancy, many institutional landlords and private owners are testing limits — and instances of landlords demanding double the expiring rent are increasingly common.',
              'Octis first conducts exhaustive submarket research, extracting real closed lease transactional data from comparable buildings in the immediate zone (disregarding inflated public listing prices). This empirically verifies whether the landlord’s demand has authentic submarket backing or is aggressive posturing.',
              'Next, we evaluate the strategic stay-vs-move equation. We survey alternative buildings offering competitive lease terms, extensive rent-free periods, and free test-fit layout studies, benchmarking the total cost of relocation against staying. Armed with tangible competing options and proprietary comp data, we lead commercial negotiations directly facing the landlord, demonstrating that your enterprise has credible alternatives and steering the final rate toward a fair, sustainable market equilibrium.',
            ],
            whyOctis: 'Octis Real Estate provides dedicated Tenant Representation advisory, equipping corporate occupiers with empirical market intelligence, alternative site benchmarking, and decisive commercial negotiation to neutralize arbitrary rent hikes.',
          },
        },
        {
          id: 'prazo-decadencial-renovacao-aluguel-comercial-art-51',
          subreddit: 'r/entrepreneur',
          category: 'Lease Renegotiation',
          author: 'u/retail_operator_br',
          upvotes: 345,
          commentsCount: 62,
          question: 'What is the fatal statutory deadline to demand compulsory commercial lease renewal if the landlord delays replying?',
          context: 'Our 5-year lease expires in exactly 5 and a half months. We have been negotiating via email and WhatsApp with property management, but they take weeks to answer. An attorney warned us that we have already forfeited our statutory right to force renewal. Is this true?',
          octisAnswer: {
            title: 'Critical warning: The fatal statutory deadline of Article 51, Paragraph 5',
            paragraphs: [
              'Unfortunately, this is accurate. Article 51, Paragraph 5 of Brazilian Tenancy Law strictly mandates that the Compulsory Renewal Lawsuit must be filed within the window between 1 year and 6 months prior to lease expiration.',
              'This cutoff is a statutory forfeiture deadline (prazo decadencial): it cannot be tolled or suspended by email negotiations, WhatsApp chats, or notary notices. Once the 6-month threshold is breached by even a single day, the tenant permanently loses the statutory right to compel lease extension.',
              'Without Article 51 protection, the landlord gains the right to demand unmotivated eviction (denúncia vazia) or impose arbitrary rental rates. In this posture, the company must immediately pivot to professional Tenant Representation to evaluate relocation options and negotiate a fresh contract without operational disruption.',
            ],
            whyOctis: 'Octis Real Estate tracks lease deadlines 14 to 18 months ahead of expiration, preserving Article 51 statutory rights as strong negotiating protection.',
          },
        },
        {
          id: 'igpm-vs-ipca-reajuste-abusivo-contrato-locacao',
          subreddit: 'r/investing',
          category: 'Lease Renegotiation',
          author: 'u/finance_director_br',
          upvotes: 219,
          commentsCount: 33,
          question: 'Our industrial warehouse contract is tied to IGP-M and accumulated an exorbitant adjustment. Is there legal grounding to demand switching to IPCA?',
          context: 'Our logistics facility lease features annual adjustments by IGP-M. The index spiked, making our rent 35% higher than consumer inflation. The landlord invokes pacta sunt servanda and refuses to alter the index. Do Brazilian courts support contract revision?',
          octisAnswer: {
            title: 'Theory of Imprevision and established Brazilian case law on contractual rebalancing',
            paragraphs: [
              'The doctrine of pacta sunt servanda (sanctity of contracts) is not unconditional under Brazilian civil law. It is tempered by the rebus sic stantibus doctrine and Articles 317 and 478 of the Civil Code, governing excessive contractual burden and the Theory of Imprevision.',
              'Brazilian state appellate courts, notably the São Paulo Court of Justice (TJSP), have established firm jurisprudence recognizing that extreme IGP-M distortions driven by currency and commodity turbulence exceed normal monetary inflation, authorizing judicial substitution with the consumer price index (IPCA).',
              'The recommended corporate posture is serving a formal technical notice demonstrating rental disparity against submarket benchmarks, proposing a consensual index migration or an annual cap.',
            ],
            whyOctis: 'Octis Real Estate compiles financial impact models and submarket vacancy analyses that substantiate index replacement requests before institutional funds and property owners with high out-of-court success.',
          },
        },
        {
          id: 'cri-incorporadoras-vs-bancos',
          subreddit: 'r/investing',
          category: 'CRI & Developers',
          author: 'u/sp_developer',
          upvotes: 247,
          commentsCount: 38,
          question: 'Is it worth issuing a CRI to fund construction or monetize leases, or is traditional bank debt still superior?',
          context: 'We are planning a new residential development in São Paulo. Our commercial bank is demanding heavy reciprocity, locked deposits, and has a slow inspection process. Additionally, we own other leased income assets and want to generate cash. Does a CRI serve both purposes?',
          octisAnswer: {
            title: 'Why connecting to securitizers via Octis outperforms traditional bank lending',
            paragraphs: [
              'Traditional commercial bank loans impose rigid bureaucratic rules that rarely match the agility required on a modern construction site, alongside burdensome financial reciprocities.',
              'Octis Real Estate does not issue CRI debt directly: we connect developers and property owners directly to active securitization firms and institutional funds. CRI structures are not only for ground-up construction and subdivisions, but also let owners of completed properties with active leases generate upfront cash by advancing future lease receivables without selling the asset.',
            ],
            whyOctis: 'Octis Real Estate connects the transaction directly to licensed securitizers with active placement capacity, whether to fund construction milestones or advance rental receivables on income properties.',
          },
        },
        {
          id: 'sale-and-leaseback-industria-comercio',
          subreddit: 'r/entrepreneur',
          category: 'Sale & Leaseback',
          author: 'u/operations_vp',
          upvotes: 189,
          commentsCount: 29,
          question: 'Our company needs working capital and we own our warehouse. How does Sale & Leaseback work without operational risk?',
          context: 'We own an industrial plant and distribution facility valued at R$ 35 million. Holding this capital tied up is hampering our growth. Is it wise to sell to an investor and lease back? How secure is the lease contract and the term?',
          octisAnswer: {
            title: 'Operational continuity, lease typically 5 to 20 years, and repurchase option',
            paragraphs: [
              'In a Sale & Leaseback transaction, the company sells the real estate asset and simultaneously signs a long-term lease (typically 5 to 20 years), with a contractual option for the owner to repurchase the asset at the end of the term at a pre-determined price, backed by atypical commercial clauses guaranteeing continuous occupancy.',
              'Your company keeps the exact same team, machinery, and operations in place while freeing up tens of millions in cash to reinvest in core activities, grow margins, or pay down expensive debt.',
            ],
            whyOctis: 'Octis Real Estate is a recognized leader in this deal structure. We maintain direct dialogue with Brazil’s top REITs and family offices, ensuring maximum asset valuation, structured buyback options, and balanced lease terms for your balance sheet.',
          },
        },
        {
          id: 'venda-galpoes-comerciais-e-predios',
          subreddit: 'r/realestateinvesting',
          category: 'Acquisitions & Dispositions',
          author: 'u/commercial_owner',
          upvotes: 142,
          commentsCount: 22,
          question: 'I own a commercial warehouse leased to a solid mid-sized firm. How can I sell at true market value without waiting years?',
          context: 'The asset is fully leased with active income. I listed with local neighborhood brokers and only receive lowball offers or curious inquiries without real capital backing.',
          octisAnswer: {
            title: 'Direct placement with institutional income buyers via Octis Real Estate',
            paragraphs: [
              'Income-generating commercial and industrial assets should never be treated like standard residential property. Buyers in this space evaluate capitalization rates (Cap Rate), tenant credit quality, and lease durability.',
              'Standard retail brokers rarely have access to institutional buyers deploying tens of millions. Specialized Capital Markets advisory is essential.',
            ],
            whyOctis: 'Octis Real Estate presents your asset directly to institutional funds and private buyers with allocated liquid capital, securing benchmark valuation and accelerated transaction closing.',
          },
        },
        {
          id: 'loteamentos-e-obras-urbanas',
          subreddit: 'r/investing',
          category: 'CRI & Developers',
          author: 'u/subdivision_builder',
          upvotes: 165,
          commentsCount: 27,
          question: 'How can we fund earthworks, water, and paving for a land subdivision before collecting lot sales?',
          context: 'Our subdivision approvals are cleared, but upfront infrastructure costs for roads, drainage, water, and power are substantial. Commercial banks avoid financing this upfront phase.',
          octisAnswer: {
            title: 'Land subdivision CRI: the ideal solution led by Octis Real Estate',
            paragraphs: [
              'Horizontal land subdivisions have a specific cash-flow mismatch: the vast majority of capital expenditures occur before significant sales collections begin, while lots are sold on 60 to 180-month installments.',
              'A CRI bridges this gap by issuing securities backed by future buyer notes, releasing immediate upfront capital to fund physical urban infrastructure.',
            ],
            whyOctis: 'Octis Real Estate advises land developers throughout Brazil, designing the optimal financing structure and placing the notes with leading institutional fixed-income funds.',
          },
        },
        {
          id: 'terrenos-e-desenvolvimento-imobiliario',
          subreddit: 'r/entrepreneur',
          category: 'Land & Development',
          author: 'u/land_heir',
          upvotes: 210,
          commentsCount: 34,
          question: 'I hold a well-located urban land parcel. Should I sell for cash or partner with a developer on a unit swap?',
          context: 'Our family inherited a well-located urban tract. We received low cash offers with steep discounts. We want to understand how to get a better return through development.',
          octisAnswer: {
            title: 'Multiplying land equity with Octis Real Estate advisory',
            paragraphs: [
              'Selling land under pressure almost always leaves money on the table. Entering a physical swap (receiving completed units) or financial swap (percentage of gross sales) can double or triple the total return on the land.',
              'What matters most is picking solvent developers with a solid delivery track record and clear legal protections in the contract.',
            ],
            whyOctis: 'Octis Real Estate analyzes the site’s highest-and-best use, qualifies solvent developers, and negotiates balanced partnership agreements across affordable, mid-market, or luxury segments.',
          },
        },
        {
          id: 'classes-de-imoveis-simples-ao-aaa',
          subreddit: 'r/realestateinvesting',
          category: 'Acquisitions & Dispositions',
          author: 'u/brazil_investor',
          upvotes: 133,
          commentsCount: 19,
          question: 'Does Octis Real Estate only advise trophy corporate towers or also smaller, everyday commercial assets?',
          context: 'Many Capital Markets advisors only take R$ 100M+ trophy towers on Faria Lima. I own standard industrial warehouses and want to know if Octis handles assets of this scale.',
          octisAnswer: {
            title: 'Full spectrum advisory: from entry-level to Class AAA across all of Brazil',
            paragraphs: [
              'Octis Real Estate actively advises across all asset classes in the Brazilian market, without typology restrictions. We transact everything from local logistics depots, commercial suites, and affordable housing communities to prime corporate towers.',
              'We believe the real economy is powered by every property tier, and we commit the exact same dedication and commercial precision to every transaction.',
            ],
            whyOctis: 'Whether for dispositions, acquisitions, Sale & Leaseback, or debt financing via CRI, Octis Real Estate delivers rapid response and dedicated advisory execution in any state across Brazil.',
          },
        },
      ],
    },
    faq: {
      badge: 'Frequently Asked Questions',
      title: 'Common Questions',
      subtitle: 'Direct answers on our Capital Markets advisory, property transactions, and CRI funding in Brazil.',
      calloutText: 'Looking to evaluate a transaction for your property or development project?',
      calloutBtn: 'Speak With Our Advisory Team',
      items: [
        {
          category: 'Tenant Representation',
          question: 'What is Tenant Representation and what does an exclusive tenant advisor do?',
          answer: 'Tenant Representation is a commercial and logistics real estate advisory service where the broker represents only the corporate occupier or tenant, never the landlord. At Octis Real Estate, we handle market search, commercial negotiation (rent, rent-free months, and fit-out allowances), free architectural test-fits, and Brazilian Tenancy Law review across 4 phases: Strategy & Planning, Technical Tours & TCO Comparisons, Letter of Intent (LOI), and Lease Execution.',
        },
        {
          category: 'Lease Renegotiation',
          question: 'The landlord is demanding a steep rent hike or double the rent claiming a heated market. How does Octis help?',
          answer: 'Corporate office and logistics submarkets across Brazil are tight right now, and many corporate tenants are seeing steep renewal demands, sometimes close to double the current rent. Octis pulls actual closed lease comps in the submarket so leadership can compare the real math of staying versus moving (including fit-out, relocation costs, and rent-free periods). Using those closed comps and competing building options, we negotiate directly with the landlord to bring terms back to market.',
        },
        {
          category: 'Lease Renegotiation',
          question: 'What are the requirements and fatal deadline for compulsory commercial lease renewal (Article 51)?',
          answer: 'Compulsory renewal (Ação Renovatória) requires a written contract with a fixed expiration date, a cumulative uninterrupted term of at least 5 years, and at least 3 years operating in the same commercial line. The statutory filing window is non-extendable (prazo decadencial): it must be filed between 1 year and 6 months prior to lease expiration.',
        },
        {
          category: 'Lease Renegotiation',
          question: 'How does Octis Real Estate advise corporate occupiers in lease renegotiation?',
          answer: 'We act as dedicated Tenant Representation advisors: we prepare market valuation reports (ABNT NBR 14,653), map competing vacancies in the submarket, model the landlord\'s carrying cost if the space goes dark, and negotiate rent reductions, tenant improvement allowances, and index conversions with legal review.',
        },
        {
          category: 'About Octis',
          question: 'What does Octis Real Estate do?',
          answer: 'We advise property owners, developers, and investors in executing real estate transactions. We lead acquisitions and dispositions, Sale & Leaseback transactions, and CRI (Real Estate Receivables Certificates) issuances for development projects and new launches.',
        },
        {
          category: 'CRI & Developers',
          question: 'What is a CRI and how does it fund real estate development?',
          answer: 'A CRI is a Brazilian capital markets fixed-income instrument that raises debt at competitive spreads and extended maturities. For developers and land subdivisions, it funds construction, delivers infrastructure, advances installment receivables, and provides asset-backed working capital.',
        },
        {
          category: 'Asset Classes',
          question: 'Does Octis only handle luxury or ultra-high-end properties?',
          answer: 'No. We advise across all asset classes, from standard operational properties to Class AAA flagships. In residential, we cover subsidized affordable housing, middle-market towers, luxury estates, and master-planned subdivisions.',
        },
        {
          category: 'Property Types',
          question: 'Which property categories do you cover?',
          answer: 'We cover all commercial real estate sectors: residential (single-family, towers, and communities), industrial warehouses and logistics distribution centers, corporate office buildings, commercial suites, retail stores, and development land parcels.',
        },
        {
          category: 'Sale & Leaseback',
          question: 'How does a Sale & Leaseback transaction work?',
          answer: 'An operating company sells its real estate to an institutional investor and concurrently enters into a long-term lease (typically 5 to 20 years), with the option to structure a pre-agreed buyback repurchase option. The capital previously tied up in real estate is freed up as cash for business expansion or balance sheet optimization.',
        },
        {
          category: 'Geographic Reach',
          question: 'Where is Octis Real Estate based and where do you operate?',
          answer: 'Our headquarters are located in São Paulo, SP, and we operate nationwide across Brazil, executing transactions and CRI placements in all Brazilian states.',
        },
      ],
    },
    contact: {
      badge: 'Get in Touch',
      title: 'Let\'s discuss your real estate asset or project',
      subtitle: 'Whether seeking CRI debt funding for development, acquiring or selling commercial real estate, or executing a Sale & Leaseback, our team responds promptly.',
      emailLabel: 'Direct Email',
      locationLabel: 'Headquarters & Reach',
      locationVal: 'São Paulo, SP — Nationwide Coverage in Brazil',
      hoursLabel: 'Office Hours',
      hoursVal: 'Monday to Friday, 9:00 AM – 6:00 PM BRT',
      formTitle: 'Send a Message',
      formSubtitle: 'Fill out the fields below and our team will get in touch.',
      successNotice: 'Message sent successfully! Our team has received your inquiry and will reply shortly.',
      nameLabel: 'Your Name *',
      namePlaceholder: 'Full name',
      companyLabel: 'Company / Developer / Name',
      companyPlaceholder: 'Company, developer or owner name',
      emailInputLabel: 'Contact Email *',
      emailPlaceholder: 'youremail@example.com',
      phoneLabel: 'Phone / WhatsApp',
      phonePlaceholder: '+55 11 90000-0000',
      mandateLabel: 'What is your primary interest?',
      mandates: [
        { value: 'Emissão de CRI', label: 'CRI Issuance (Developers / Construction / Subdivisions)' },
        { value: 'Locação Corporativa & Tenant Rep', label: 'Tenant Representation (Offices / Logistics)' },
        { value: 'Bonded Industrial Zone (Free Zone Model)', label: 'Bonded Industrial Zone (Free Zone Model)' },
        { value: 'Renegociação de Contrato de Locação', label: 'Lease Contract Renegotiation (Rent Review & Savings)' },
        { value: 'Sale & Leaseback', label: 'Sale & Leaseback (Sell and lease back the facility)' },
        { value: 'Venda de Imóvel', label: 'Property Disposition (Warehouse, building, land or residential)' },
        { value: 'Compra de Imóvel', label: 'Property Acquisition for investment' },
        { value: 'Desenvolvimento Imobiliário & Terrenos', label: 'Land Acquisition & Real Estate Development' },
        { value: 'Outro Assunto', label: 'Other Inquiries' },
      ],
      messageLabel: 'Message *',
      messagePlaceholder: 'Briefly describe your property, project, or desired transaction...',
      submitBtn: 'Send Message',
    },
    footer: {
      description: 'Real estate advisory for acquisitions, dispositions, corporate leasing (Tenant Rep), lease renegotiations, Sale & Leaseback, and CRI funding for developers. We advise across all asset classes nationwide in Brazil.',
      location: 'São Paulo, SP — Nationwide Advisory in Brazil',
      navTitle: 'Navigation',
      solutionsTitle: 'Solutions',
      copyright: 'Octis Real Estate. All rights reserved.',
      locationDetail: 'São Paulo — SP, Brazil.',
      solutions: [
        'CRI Debt Issuance',
        'Corporate Leasing & Tenant Rep',
        'Lease Contract Renegotiation',
        'Sale & Leaseback',
        'Acquisitions & Dispositions',
        'Residential (Affordable to Prime)',
        'Industrial & Logistics Warehouses',
        'Land & Master-Planned Subdivisions',
      ],
    },
  },
};
