import type { BuildingDetail, BuildingImage, BuildingSpec } from './buildingsData';

export interface BuildingEnrichment {
  extraImage: BuildingImage;
  extraSpecs?: BuildingSpec[];
  extraHighlightsPt?: string[];
  extraHighlightsEn?: string[];
}

export const buildingEnrichments: Record<string, BuildingEnrichment> = {
  'torre-faria-lima': {
    extraImage: {
      src: '/images/edificios/torre-faria-lima/torre-faria-lima-arquitetura-entorno-faria-lima-sao-paulo.jpg',
      altPt: 'Fachada e entorno corporativo do Edifício Torre Faria Lima em Pinheiros, São Paulo',
      altEn: 'Architectural elevation and exterior view of Torre Faria Lima corporate building in Pinheiros, São Paulo',
      captionPt: 'Torre Faria Lima — Registro complementar da arquitetura e entorno na Av. Brigadeiro Faria Lima',
      captionEn: 'Torre Faria Lima — Additional architectural and streetscape view on Av. Brigadeiro Faria Lima',
      category: 'photo',
    },
    extraSpecs: [
      {
        labelPt: 'Heliponto & Acessos',
        labelEn: 'Helipad & Access',
        valuePt: 'Heliponto (4 t) · Duas entradas de veículos e pedestres',
        valueEn: 'Helipad (4 tons) · Dual pedestrian & vehicle entrances',
      },
      {
        labelPt: 'Sustentabilidade & Apoio',
        labelEn: 'Sustainability & Support',
        valuePt: 'Processo LEED · Depósito e bicicletário',
        valueEn: 'LEED process · Storage rooms & bike rack',
      },
    ],
    extraHighlightsPt: [
      'Heliponto homologado com capacidade para aeronaves de até 4 toneladas',
      'Dois acessos independentes de pedestres e veículos, agilizando entrada e saída em horários de pico',
    ],
    extraHighlightsEn: [
      'Certified rooftop helipad rated for aircraft up to 4 metric tons',
      'Dual independent pedestrian and vehicular entrances easing peak-hour circulation',
    ],
  },

  'millenium-office-park': {
    extraImage: {
      src: '/images/edificios/millenium-office-park/millenium-office-park-vila-olimpia-complexo-corporativo-sao-paulo.jpg',
      altPt: 'Perspectiva arquitetônica do escritório corporativo complexo Millenium Office Park na Vila Olímpia',
      altEn: 'Corporate architecture and exterior view of Millenium Office Park corporate complex in Vila Olímpia',
      captionPt: 'Millenium Office Park — Registro complementar das áreas corporativas e infraestrutura do complexo',
      captionEn: 'Millenium Office Park — Additional view of corporate areas and complex infrastructure',
      category: 'photo',
    },
    extraSpecs: [
      {
        labelPt: 'Estacionamento & Serviços',
        labelEn: 'Parking & Valet',
        valuePt: 'Vagas privativas + rotativas com serviço de manobrista',
        valueEn: 'Assigned spaces + visitor valet parking',
      },
      {
        labelPt: 'Segurança Predial',
        labelEn: 'Building Security',
        valuePt: 'Monitoramento CFTV e vigilância 24 horas',
        valueEn: '24/7 CCTV monitoring and on-site security',
      },
    ],
    extraHighlightsPt: [
      'Salas de treinamento integradas ao auditório para convenções, onboarding e encontros corporativos',
      'Operação com manobrista para visitantes e vigilância monitorada por CFTV em regime 24h',
    ],
    extraHighlightsEn: [
      'Dedicated training rooms paired with the auditorium for corporate meetings and onboarding',
      'Visitor valet operation backed by 24/7 CCTV-monitored security',
    ],
  },

  'birmann-12': {
    extraImage: {
      src: '/images/edificios/birmann-12/birmann-12-chacara-santo-antonio-torre-corporativa-sao-paulo.jpg',
      altPt: 'Perspectiva arquitetônica do escritório corporativo Edifício Birmann 12 na Chácara Santo Antônio',
      altEn: 'Corporate architecture and exterior view of Birmann 12 corporate building in Chácara Santo Antônio',
      captionPt: 'Birmann 12 — Perspectiva complementar da torre e infraestrutura na Rua Alexandre Dumas',
      captionEn: 'Birmann 12 — Additional view of the tower and infrastructure on Rua Alexandre Dumas',
      category: 'photo',
    },
    extraSpecs: [
      {
        labelPt: 'Configuração Turnkey',
        labelEn: 'Turnkey Layout Capacity',
        valuePt: 'Opções mobiliadas com até ~170 estações de trabalho',
        valueEn: 'Furnished options configured for up to ~170 workstations',
      },
      {
        labelPt: 'Mobilidade Ativa',
        labelEn: 'Active Mobility',
        valuePt: 'Bicicletário para ocupantes e visitantes + vestiários',
        valueEn: 'Tenant & visitor bike parking + locker rooms',
      },
    ],
    extraHighlightsPt: [
      'Opções prontas mobiliadas dimensionadas para cerca de 170 posições de trabalho, acelerando o prazo de ocupação',
      'Bicicletário dedicado para colaboradores e visitantes integrado a vestiários completos',
    ],
    extraHighlightsEn: [
      'Turnkey furnished suites configured for roughly 170 workstations to shorten occupancy lead time',
      'Dedicated tenant and visitor bike racks paired with full locker rooms',
    ],
  },

  'river-south-1492': {
    extraImage: {
      src: '/images/edificios/river-south-1492/river-south-butanta-torre-corporativa-perkins-will-sao-paulo.jpg',
      altPt: 'Fachada e entorno corporativo do Edifício River South no Butantã',
      altEn: 'Architectural elevation and exterior view of River South corporate building in Butantã',
      captionPt: 'River South — Vista complementar da torre projetada pela Perkins & Will',
      captionEn: 'River South — Additional view of the tower designed by Perkins & Will',
      category: 'photo',
    },
    extraSpecs: [
      {
        labelPt: 'Escala de Ocupação',
        labelEn: 'Occupancy Scale',
        valuePt: 'De 741 m² até ~21.150 m² em múltiplos andares',
        valueEn: 'From 741 sqm up to ~21,150 sqm across multiple floors',
      },
      {
        labelPt: 'Versatilidade de Uso',
        labelEn: 'Usage Versatility',
        valuePt: 'Preparado para uso corporativo, educacional ou saúde',
        valueEn: 'Suited for corporate, educational, or healthcare operations',
      },
    ],
    extraHighlightsPt: [
      'Elevadores dimensionados com portas de 1,10 m × 2,20 m (sociais) e 1,20 m × 2,20 m (serviço/maca), compatíveis com operações de saúde e escritórios de grande porte',
    ],
    extraHighlightsEn: [
      'Oversized elevator doors (1.10 m × 2.20 m passenger and 1.20 m × 2.20 m service/stretcher), supporting both corporate headquarters and healthcare uses',
    ],
  },

  'viva-torre-corporativa': {
    extraImage: {
      src: '/images/edificios/viva-torre-corporativa/viva-torre-corporativa-santo-amaro-escritorio-aaa-sao-paulo.jpg',
      altPt: 'Perspectiva arquitetônica do escritório corporativo Viva Torre Corporativa na Av. Vereador José Diniz',
      altEn: 'Corporate architecture and exterior view of Viva Torre Corporativa on Av. Vereador José Diniz',
      captionPt: 'Viva Torre Corporativa — Perspectiva complementar do empreendimento Triple A em Santo Amaro',
      captionEn: 'Viva Torre Corporativa — Additional view of the Triple-A development in Santo Amaro',
      category: 'photo',
    },
    extraSpecs: [
      {
        labelPt: 'Transporte Vertical',
        labelEn: 'Vertical Transport',
        valuePt: '8 elevadores sociais com chamada antecipada + serviço e transbordo',
        valueEn: '8 destination-control passenger elevators + service & transfer lifts',
      },
      {
        labelPt: 'Piso Elevado & Logística',
        labelEn: 'Raised Floor & Loading',
        valuePt: 'Piso elevado 15 cm · Docas operacionais dedicadas',
        valueEn: '15 cm raised floor · Dedicated loading docks',
      },
    ],
    extraHighlightsPt: [
      'Sistema de 8 elevadores sociais com antecipação de chamada, complementado por elevadores de serviço e transbordo',
      'Piso elevado técnico de 15 cm com ar-condicionado VRF individualizável por conjunto e docas de carga',
    ],
    extraHighlightsEn: [
      '8 destination-dispatch passenger elevators complemented by dedicated service and transfer lifts',
      '15 cm raised access floor with individually zoned VRF air conditioning and dedicated loading docks',
    ],
  },

  'jk-square': {
    extraImage: {
      src: '/images/edificios/jk-square/jk-square-itaim-bibi-perspectiva-torre-corporativa-sao-paulo.jpg',
      altPt: 'Perspectiva arquitetônica do escritório corporativo edifício JK Square no Itaim Bibi',
      altEn: 'Corporate architecture and exterior view of JK Square corporate tower in Itaim Bibi',
      captionPt: 'JK Square — Registro complementar das áreas comuns e implantação no Itaim Bibi',
      captionEn: 'JK Square — Additional view of common areas and site integration in Itaim Bibi',
      category: 'photo',
    },
    extraSpecs: [
      {
        labelPt: 'Pé-Direito Livre / Estrutural',
        labelEn: 'Clear / Slab-to-Slab Height',
        valuePt: '2,90 m livres · 4,38 m piso a piso (lobby 11,58 m)',
        valueEn: '2.90 m clear · 4.38 m slab-to-slab (11.58 m lobby)',
      },
      {
        labelPt: 'Elevadores & Heliponto',
        labelEn: 'Elevators & Helipad',
        valuePt: '14 elevadores Atlas Schindler de alta velocidade · Heliponto',
        valueEn: '14 high-speed Atlas Schindler elevators · Helipad',
      },
      {
        labelPt: 'Garagem & Mobilidade',
        labelEn: 'Parking & Mobility',
        valuePt: '529 vagas auto · 132 bike · 43 motos · Gerador 100%',
        valueEn: '529 car spaces · 132 bike · 43 moto · 100% backup power',
      },
    ],
    extraHighlightsPt: [
      'Lobby monumental com 11,58 m de pé-direito e 14 elevadores Atlas Schindler setorizados (zonas baixa, alta, garagem, serviço e heliponto)',
      'Pé-direito livre de 2,90 m (4,38 m piso a piso), gerador pleno para 100% das áreas privativas e comuns e 529 vagas de automóveis',
    ],
    extraHighlightsEn: [
      'Monumental 11.58 m high lobby served by 14 zoned Atlas Schindler elevators (low/high rise, garage, service, and helipad)',
      '2.90 m clear ceiling height (4.38 m slab-to-slab), 100% full-building backup generation, and 529 car parking spaces',
    ],
  },

  'o-parque-torre-orvalho': {
    extraImage: {
      src: '/images/edificios/o-parque-torre-orvalho/o-parque-torre-orvalho-jardim-das-acacias-perspectiva-torre-corporativa-sao-paulo.jpg',
      altPt: 'Perspectiva arquitetônica da torre corporativa Torre Orvalho no complexo O Parque em São Paulo',
      altEn: 'Corporate architecture and exterior view of Torre Orvalho at O Parque complex in São Paulo',
      captionPt: 'O Parque — Torre Orvalho — Registro complementar do parque privativo e torre corporativa',
      captionEn: 'O Parque — Torre Orvalho — Additional view of the private park and corporate tower',
      category: 'photo',
    },
    extraSpecs: [
      {
        labelPt: 'Pé-Direito & Climatização',
        labelEn: 'Ceiling Height & HVAC',
        valuePt: '2,76 m livres · Vão livre sem pilares · Ar-condicionado VRF',
        valueEn: '2.76 m clear · Column-free plates · VRF air conditioning',
      },
      {
        labelPt: 'Energia & Parque Privativo',
        labelEn: 'Backup Power & Park',
        valuePt: 'Gerador full (comum/privativa) · Parque de 25.000 m² + 13 lojas',
        valueEn: 'Full backup power · 25,000 sqm private park + 13-store mall',
      },
    ],
    extraHighlightsPt: [
      'Integrado a um parque privativo de 25.000 m² com mais de 80 espécies da Mata Atlântica, lago ornamental, open mall e restaurante panorâmico',
      'Lajes livres de pilares internos com 2,76 m de pé-direito livre, ar-condicionado VRF e geradores para áreas comuns e privativas',
    ],
    extraHighlightsEn: [
      'Set within a 25,000 sqm private park featuring over 80 Atlantic Forest species, ornamental lake, open-air mall, and panoramic restaurant',
      'Column-free plates with 2.76 m clear height, VRF HVAC, and backup power covering both common and tenant spaces',
    ],
  },

  'rm-square': {
    extraImage: {
      src: '/images/edificios/rm-square/rm-square-vila-cordeiro-perspectiva-torre-corporativa-sao-paulo.jpg',
      altPt: 'Perspectiva arquitetônica do escritório corporativo edifício RM Square na Vila Cordeiro',
      altEn: 'Corporate architecture and exterior view of RM Square corporate tower in Vila Cordeiro',
      captionPt: 'RM Square — Perspectiva complementar do empreendimento corporativo na região Chucri Zaidan',
      captionEn: 'RM Square — Additional view of the corporate tower in the Chucri Zaidan district',
      category: 'photo',
    },
    extraSpecs: [
      {
        labelPt: 'Área Locável & Entrega',
        labelEn: 'Leasable Area & Delivery',
        valuePt: '26.046 m² totais · Lajes de 1.307 m² a 1.920 m² · Entregue em 2016',
        valueEn: '26,046 sqm total · 1,307–1,920 sqm plates · Delivered 2016',
      },
      {
        labelPt: 'Sistemas & Elevadores',
        labelEn: 'Systems & Elevators',
        valuePt: '9 elevadores sociais · Pé-direito 2,70 m · BMS e AC central',
        valueEn: '9 passenger elevators · 2.70 m clear height · BMS & central AC',
      },
    ],
    extraHighlightsPt: [
      '26.046 m² de área locável com lajes entre 1.307 m² e 1.920 m², piso elevado metálico, forro modular e pé-direito de 2,70 m',
      'Equipado com 9 elevadores sociais, automação predial BMS, ar-condicionado central, sprinklers e gerador para áreas comuns',
    ],
    extraHighlightsEn: [
      '26,046 sqm total leasable area with 1,307–1,920 sqm plates, metallic raised flooring, modular ceilings, and 2.70 m clear height',
      'Equipped with 9 passenger elevators, BMS building automation, central air conditioning, sprinklers, and common-area backup power',
    ],
  },

  'niw-reboucas': {
    extraImage: {
      src: '/images/edificios/niw-reboucas/niw-reboucas-pinheiros-perspectiva-torre-corporativa-sao-paulo.jpg',
      altPt: 'Perspectiva arquitetônica do escritório corporativo edifício Niw Rebouças em Pinheiros',
      altEn: 'Corporate architecture and exterior view of Niw Rebouças corporate tower in Pinheiros',
      captionPt: 'Niw Rebouças — Registro complementar da arquitetura boutique na Av. Rebouças',
      captionEn: 'Niw Rebouças — Additional view of the boutique architecture on Av. Rebouças',
      category: 'photo',
    },
    extraSpecs: [
      {
        labelPt: 'Climatização & Energia',
        labelEn: 'HVAC & Backup Power',
        valuePt: 'Ar-condicionado central VRF · Gerador full · Carregador EV',
        valueEn: 'Central VRF HVAC · Full backup generator · EV charger',
      },
      {
        labelPt: 'Elevadores & Garagem',
        labelEn: 'Elevators & Garage',
        valuePt: '3 elevadores sociais · 3 subsolos com valet e bicicletário',
        valueEn: '3 passenger elevators · 3 basement levels with valet & bike room',
      },
    ],
    extraHighlightsPt: [
      'Infraestrutura técnica completa com ar-condicionado central VRF, piso elevado metálico, forro modular e gerador full',
      'Três subsolos de garagem com valet, pontos de recarga para veículos elétricos e bicicletário com vestiário',
    ],
    extraHighlightsEn: [
      'Complete technical specification featuring central VRF HVAC, metallic raised flooring, modular ceilings, and full backup generation',
      'Three basement parking levels with valet service, EV charging stations, and bike room with locker facilities',
    ],
  },

  arquipeo: {
    extraImage: {
      src: '/images/edificios/arquipeo/arquipeo-vila-leopoldina-perspectiva-torre-corporativa-sao-paulo.jpg',
      altPt: 'Perspectiva arquitetônica do escritório corporativo campus corporativo Arquipeo na Vila Leopoldina',
      altEn: 'Corporate architecture and exterior view of Arquipeo corporate campus in Vila Leopoldina',
      captionPt: 'Arquipeo — Registro complementar do campus horizontal na Av. Mofarrej',
      captionEn: 'Arquipeo — Additional view of the horizontal corporate campus on Av. Mofarrej',
      category: 'photo',
    },
    extraSpecs: [
      {
        labelPt: 'Entrega & Climatização',
        labelEn: 'Delivery & HVAC',
        valuePt: 'Inaugurado em 2024 · Ar-condicionado VRF · Gerador full',
        valueEn: 'Inaugurated 2024 · VRF air conditioning · Full backup power',
      },
      {
        labelPt: 'Segurança & Mobilidade',
        labelEn: 'Security & Mobility',
        valuePt: 'Sprinklers, CFTV 24h, bicicletário e vestiários completos',
        valueEn: 'Sprinklers, 24/7 CCTV, bike room, and full locker rooms',
      },
    ],
    extraHighlightsPt: [
      'Entregue em 2024 com módulos locáveis a partir de ~1.100 m² até grandes lajes horizontais integradas, climatização VRF e gerador para áreas comuns e privativas',
    ],
    extraHighlightsEn: [
      'Inaugurated in 2024 with flexible modules starting around 1,100 sqm up to full horizontal plates, VRF HVAC, and full common/tenant backup power',
    ],
  },

  'edificio-cyk': {
    extraImage: {
      src: '/images/edificios/edificio-cyk/edificio-cyk-bela-vista-perspectiva-torre-corporativa-sao-paulo.jpg',
      altPt: 'Perspectiva arquitetônica do escritório corporativo Edifício CYK na Avenida Paulista',
      altEn: 'Corporate architecture and exterior view of CYK corporate tower on Avenida Paulista',
      captionPt: 'Edifício CYK — Perspectiva complementar do ícone corporativo na Av. Paulista, 901',
      captionEn: 'CYK Building — Additional view of the corporate landmark at Av. Paulista, 901',
      category: 'photo',
    },
    extraSpecs: [
      {
        labelPt: 'Certificação ESG',
        labelEn: 'ESG Certification',
        valuePt: 'LEED EB O&M Platinum (referência nacional em operação)',
        valueEn: 'LEED EB O&M Platinum (top national operational score)',
      },
      {
        labelPt: 'Garagem & Apoio',
        labelEn: 'Parking & Amenities',
        valuePt: '473 vagas em 3 subsolos · Centro cultural, depósitos e bicicletário',
        valueEn: '473 spaces across 3 basements · Cultural center, storage & bike room',
      },
    ],
    extraHighlightsPt: [
      'Certificação LEED EB O&M Platinum — referência nacional em desempenho operacional — com ar-condicionado central e 473 vagas de garagem',
      'Conjuntos moduláveis a partir de ~347 m² até lajes inteiras, com centro cultural, depósitos e bicicletário com vestiários',
    ],
    extraHighlightsEn: [
      'LEED EB O&M Platinum certified — a national benchmark for operational efficiency — featuring central HVAC and 473 garage spaces',
      'Modular suites starting from ~347 sqm up to full floorplates, complemented by an on-site cultural venue, storage rooms, and bike lockers',
    ],
  },

  'eucaliptos-office': {
    extraImage: {
      src: '/images/edificios/eucaliptos-office/eucaliptos-office-indianopolis-perspectiva-torre-corporativa-sao-paulo.jpg',
      altPt: 'Perspectiva arquitetônica do escritório corporativo edifício Eucaliptos Office em Moema',
      altEn: 'Corporate architecture and exterior view of Eucaliptos Office building in Moema',
      captionPt: 'Eucaliptos Office — Registro complementar da fachada e padrão corporativo em Moema',
      captionEn: 'Eucaliptos Office — Additional view of the facade and corporate standard in Moema',
      category: 'photo',
    },
    extraSpecs: [
      {
        labelPt: 'Classificação & Acesso',
        labelEn: 'Grade & Access',
        valuePt: 'Classe A · Portaria controlada e monitoramento 24h',
        valueEn: 'Class A · Controlled reception & 24/7 monitoring',
      },
      {
        labelPt: 'Conectividade Urbana',
        labelEn: 'Urban Connectivity',
        valuePt: 'Metrô Eucaliptos e Moema (Linha 5-Lilás) · Próximo a Congonhas',
        valueEn: 'Eucaliptos & Moema Metro (Line 5-Lilac) · Near Congonhas Airport',
      },
    ],
    extraHighlightsPt: [
      'Acesso facilitado pelas estações Eucaliptos e Moema da Linha 5-Lilás do Metrô e rápida conexão ao Aeroporto de Congonhas e Shopping Ibirapuera',
    ],
    extraHighlightsEn: [
      'Easy access via Eucaliptos and Moema Metro stations (Line 5-Lilac) with fast connections to Congonhas Airport and Shopping Ibirapuera',
    ],
  },

  'dynamic-vila-olimpia': {
    extraImage: {
      src: '/images/edificios/dynamic-vila-olimpia/dynamic-vila-olimpia-perspectiva-torre-corporativa-sao-paulo.jpg',
      altPt: 'Perspectiva arquitetônica do escritório corporativo edifício Dynamic Vila Olímpia em São Paulo',
      altEn: 'Corporate architecture and exterior view of Dynamic Vila Olímpia corporate building in São Paulo',
      captionPt: 'Dynamic Vila Olímpia — Perspectiva complementar do projeto corporativo na Rua Quatá',
      captionEn: 'Dynamic Vila Olímpia — Additional architectural perspective on Rua Quatá',
      category: 'photo',
    },
    extraSpecs: [
      {
        labelPt: 'Área BOMA & Pé-Direito',
        labelEn: 'BOMA Area & Height',
        valuePt: '8.662 m² BOMA · 2,70 m a 3,00 m livres (4,14 m piso a piso)',
        valueEn: '8,662 sqm BOMA · 2.70–3.00 m clear (4.14 m slab-to-slab)',
      },
      {
        labelPt: 'Sistemas & Certificação',
        labelEn: 'Systems & Certification',
        valuePt: 'LEED · Gerador full · 3 elevadores antecipação + previsão maca',
        valueEn: 'LEED · Full backup power · 3 dispatch lifts + stretcher lift provision',
      },
    ],
    extraHighlightsPt: [
      '8.662 m² de área BOMA total com lajes divisíveis em meias-lajes de ~651 m², lobby com pé-direito duplo de 6,80 m e projeto com certificação LEED',
      'Gerador full para áreas comuns e privativas, previsão de ar-condicionado VRF em área técnica dedicada e elevadores com chamada antecipada',
    ],
    extraHighlightsEn: [
      '8,662 sqm total BOMA area with floorplates divisible into ~651 sqm half-floors, 6.80 m double-height lobby, and LEED-certified design',
      'Full backup power covering common and tenant loads, dedicated technical balconies for VRF HVAC, and destination-control elevators',
    ],
  },

  'inspira-pinheiros': {
    extraImage: {
      src: '/images/edificios/inspira-pinheiros/inspira-pinheiros-perspectiva-torre-corporativa-sao-paulo.jpg',
      altPt: 'Perspectiva arquitetônica do escritório corporativo edifício Inspira Pinheiros em São Paulo',
      altEn: 'Corporate architecture and exterior view of Inspira Pinheiros boutique corporate building in São Paulo',
      captionPt: 'Inspira Pinheiros — Registro complementar da fachada com vegetação integrada em Pinheiros',
      captionEn: 'Inspira Pinheiros — Additional view of the green-integrated facade in Pinheiros',
      category: 'photo',
    },
    extraSpecs: [
      {
        labelPt: 'Acabamento & Garagem',
        labelEn: 'Finishes & Garage',
        valuePt: 'Piso elevado e forro modular · 108 vagas em subsolos',
        valueEn: 'Raised floor & modular ceiling · 108 basement parking spaces',
      },
      {
        labelPt: 'Segurança & Apoio',
        labelEn: 'Security & Support',
        valuePt: 'Portaria controlada, CFTV e vagas para motos e utilitários',
        valueEn: 'Controlled lobby, CCTV, and motorcycle/utility vehicle bays',
      },
    ],
    extraHighlightsPt: [
      'Entregue com piso elevado e forro modular, controle de acesso com CFTV e 108 vagas de estacionamento distribuídas nos subsolos',
    ],
    extraHighlightsEn: [
      'Equipped with raised access flooring, modular ceilings, CCTV access control, and 108 basement parking spaces',
    ],
  },

  'inspira-itaim': {
    extraImage: {
      src: '/images/edificios/inspira-itaim/inspira-itaim-jardim-paulista-perspectiva-torre-corporativa-sao-paulo.jpg',
      altPt: 'Perspectiva arquitetônica do escritório corporativo edifício Inspira Itaim na Av. Brigadeiro Luís Antônio',
      altEn: 'Corporate architecture and exterior view of Inspira Itaim corporate building on Av. Brigadeiro Luís Antônio',
      captionPt: 'Inspira Itaim — Registro complementar da fachada verde e áreas privativas',
      captionEn: 'Inspira Itaim — Additional view of the living facade and corporate suites',
      category: 'photo',
    },
    extraSpecs: [
      {
        labelPt: 'Certificação & Estrutura',
        labelEn: 'Certification & Structure',
        valuePt: 'LEED Silver Core & Shell · Sobrecarga 300 kg/m² · Piso elevado 15 cm',
        valueEn: 'LEED Silver Core & Shell · 300 kg/sqm load · 15 cm raised floor',
      },
      {
        labelPt: 'Climatização & Energia',
        labelEn: 'HVAC & Backup Power',
        valuePt: 'VRV/VRF instalado · Gerador full (inclui HVAC) · Água de reúso',
        valueEn: 'Installed VRV/VRF · Full generator (incl. HVAC) · Graywater reuse',
      },
    ],
    extraHighlightsPt: [
      'Certificação LEED Silver Core & Shell, sistema de ar-condicionado VRV/VRF entregue instalado e gerador full cobrindo inclusive climatização',
      'Lajes preparadas para 300 kg/m², piso elevado de 15 cm, reúso de água para irrigação e elevador de serviço dimensionado para maca',
    ],
    extraHighlightsEn: [
      'LEED Silver Core & Shell certification with installed VRV/VRF HVAC and full-building backup power covering air conditioning loads',
      '300 kg/sqm floor loading, 15 cm raised floor, rainwater reuse for landscaping irrigation, and stretcher-sized service elevator',
    ],
  },

  'gabriel-1825': {
    extraImage: {
      src: '/images/edificios/gabriel-1825/gabriel-1825-jardim-europa-perspectiva-torre-corporativa-sao-paulo.jpg',
      altPt: 'Perspectiva arquitetônica do escritório corporativo empreendimento Gabriel 1825 nos Jardins',
      altEn: 'Corporate architecture and exterior view of Gabriel 1825 corporate building in Jardins',
      captionPt: 'Gabriel 1825 — Registro complementar do complexo corporativo na Al. Gabriel Monteiro da Silva',
      captionEn: 'Gabriel 1825 — Additional view of the corporate complex on Al. Gabriel Monteiro da Silva',
      category: 'photo',
    },
    extraSpecs: [
      {
        labelPt: 'Conjuntos & Garagem',
        labelEn: 'Suites & Parking',
        valuePt: '7 conjuntos corporativos · 128 vagas de estacionamento',
        valueEn: '7 corporate suites · 128 parking spaces',
      },
      {
        labelPt: 'Áreas Externas',
        labelEn: 'Outdoor Spaces',
        valuePt: 'Praça central de 1.500 m² · Cobertura com estar compartilhado',
        valueEn: '1,500 sqm central plaza · Shared rooftop lounge',
      },
    ],
    extraHighlightsPt: [
      'Praça central arborizada de 1.500 m², cobertura com espaço de convivência compartilhado e 128 vagas de garagem para os 7 conjuntos corporativos',
    ],
    extraHighlightsEn: [
      '1,500 sqm landscaped central plaza, shared rooftop lounge, and 128 garage spaces serving 7 exclusive corporate suites',
    ],
  },

  'inspira-pamplona': {
    extraImage: {
      src: '/images/edificios/inspira-pamplona/inspira-pamplona-jardim-paulista-perspectiva-torre-corporativa-sao-paulo.jpg',
      altPt: 'Perspectiva arquitetônica do escritório corporativo edifício Inspira Pamplona na região da Paulista',
      altEn: 'Corporate architecture and exterior view of Inspira Pamplona corporate building near Avenida Paulista',
      captionPt: 'Inspira Pamplona — Perspectiva complementar da torre assinada pela Triptyque na Rua Pamplona',
      captionEn: 'Inspira Pamplona — Additional view of the Triptyque-designed tower on Rua Pamplona',
      category: 'photo',
    },
    extraSpecs: [
      {
        labelPt: 'Pé-Direito & Sobrecarga',
        labelEn: 'Ceiling Height & Load',
        valuePt: '3,26 m livres · Sobrecarga 300 kg/m² · Piso elevado 15 cm',
        valueEn: '3.26 m clear height · 300 kg/sqm load · 15 cm raised floor',
      },
      {
        labelPt: 'Certificação & Elevadores',
        labelEn: 'Certification & Lifts',
        valuePt: 'LEED Gold Core & Shell · 3 elevadores (1 com cabine maca) · Bicicletário',
        valueEn: 'LEED Gold Core & Shell · 3 elevators (1 stretcher cab) · Bike room',
      },
    ],
    extraHighlightsPt: [
      'Pé-direito livre diferenciado de 3,26 m, sobrecarga estrutural de 300 kg/m² e previsão para piso elevado de até 15 cm',
      'Certificação LEED Gold Core & Shell, condensadoras VRF em terraços técnicos dedicados, água de reúso e bicicletário com vestiário',
    ],
    extraHighlightsEn: [
      'Generous 3.26 m clear ceiling height, 300 kg/sqm floor loading capacity, and provision for 15 cm raised flooring',
      'LEED Gold Core & Shell certified with VRF condensers housed in technical terraces, water reuse, and bike lockers with showers',
    ],
  },

  'alameda-santos-2477': {
    extraImage: {
      src: '/images/edificios/alameda-santos-2477/alameda-santos-2477-jardim-paulista-perspectiva-torre-corporativa-sao-paulo.jpg',
      altPt: 'Perspectiva arquitetônica do escritório corporativo edifício Alameda Santos 2477 no Jardim Paulista',
      altEn: 'Corporate architecture and exterior view of Alameda Santos 2477 corporate building in Jardim Paulista',
      captionPt: 'Alameda Santos 2477 — Registro complementar da fachada e áreas renovadas próximo à Paulista',
      captionEn: 'Alameda Santos 2477 — Additional view of the facade and upgraded areas near Paulista',
      category: 'photo',
    },
    extraSpecs: [
      {
        labelPt: 'Fracionamento de Laje',
        labelEn: 'Suite Divisibility',
        valuePt: 'Possibilidade de meios-andares (~308 m²) ou laje inteira',
        valueEn: 'Half-floor suites (~308 sqm) or full-floor occupancy',
      },
    ],
    extraHighlightsPt: [
      'Flexibilidade para ocupação de meios-andares (em torno de 308 m²) até lajes inteiras de 617 m², a poucos passos do Metrô Consolação/Paulista',
    ],
    extraHighlightsEn: [
      'Flexible occupancy ranging from ~308 sqm half-floors up to 617 sqm full floorplates, steps from Consolação/Paulista Metro',
    ],
  },

  'fl-office': {
    extraImage: {
      src: '/images/edificios/fl-office/fl-office-itaim-bibi-perspectiva-torre-corporativa-sao-paulo.jpg',
      altPt: 'Perspectiva arquitetônica do escritório corporativo FL Office no complexo F.L 4300',
      altEn: 'Corporate architecture and exterior view of FL Office inside the F.L 4300 complex',
      captionPt: 'FL Office — Registro complementar dos espaços corporativos e terraços integrados ao complexo',
      captionEn: 'FL Office — Additional view of office spaces and integrated complex terraces',
      category: 'photo',
    },
    extraSpecs: [
      {
        labelPt: 'Pé-Direito & Envoltória',
        labelEn: 'Ceiling & Facade',
        valuePt: '2,80 m livres · Fachada envidraçada piso-teto · Terraços privativos',
        valueEn: '2.80 m clear · Floor-to-ceiling glazing · Private terraces',
      },
      {
        labelPt: 'Acesso & Elevadores',
        labelEn: 'Access & Elevators',
        valuePt: '4 elevadores sociais · Catracas QR Code · Acesso pela R. Elvira Ferraz, 250',
        valueEn: '4 passenger elevators · QR Code turnstiles · Rua Elvira Ferraz, 250 access',
      },
    ],
    extraHighlightsPt: [
      'Pé-direito de 2,80 m com fachada envidraçada piso-teto, piso elevado, catracas com QR Code e conjuntos com terraços privativos',
      'Conectado diretamente à gastronomia do complexo (incluindo restaurante Maremonti) e a 150 metros da Av. Brigadeiro Faria Lima',
    ],
    extraHighlightsEn: [
      '2.80 m ceiling height with floor-to-ceiling glazing, raised flooring, QR Code access control, and suites with private terraces',
      'Directly linked to on-site dining within the complex and positioned 150 meters from Av. Brigadeiro Faria Lima',
    ],
  },

  'passeio-paulista': {
    extraImage: {
      src: '/images/edificios/passeio-paulista/passeio-paulista-consolacao-perspectiva-torre-corporativa-sao-paulo.jpg',
      altPt: 'Perspectiva arquitetônica do escritório corporativo complexo Passeio Paulista na Rua da Consolação',
      altEn: 'Corporate architecture and exterior view of Passeio Paulista corporate complex on Rua da Consolação',
      captionPt: 'Passeio Paulista — Perspectiva complementar da torre corporativa certificada LEED Gold e Fitwel',
      captionEn: 'Passeio Paulista — Additional view of the LEED Gold & Fitwel certified corporate tower',
      category: 'photo',
    },
    extraSpecs: [
      {
        labelPt: 'Pé-Direito & Climatização',
        labelEn: 'Height & HVAC',
        valuePt: '2,90 m livres · Ar-condicionado central (ACC)',
        valueEn: '2.90 m clear height · Central air conditioning',
      },
      {
        labelPt: 'Energia & Segurança',
        labelEn: 'Power & Security',
        valuePt: 'Geradores para áreas comuns e privativas · CFTV 24h',
        valueEn: 'Common & tenant backup generators · 24/7 CCTV security',
      },
    ],
    extraHighlightsPt: [
      'Pé-direito livre de 2,90 m, sistema de ar-condicionado central e geradores dimensionados para áreas comuns e privativas',
      'Controle de acesso completo com catracas, cancelas, CFTV 24 horas e estrutura projetada para heliponto',
    ],
    extraHighlightsEn: [
      '2.90 m clear ceiling height, central air conditioning, and backup generators supporting both common and tenant loads',
      '24/7 CCTV security with electronic turnstiles, vehicular gates, and rooftop helipad infrastructure',
    ],
  },

  'birmann-32': {
    extraImage: {
      src: '/images/edificios/birmann-32/birmann-32-itaim-bibi-perspectiva-torre-corporativa-sao-paulo.jpg',
      altPt: 'Perspectiva arquitetônica do escritório corporativo Birmann 32 na Avenida Brigadeiro Faria Lima',
      altEn: 'Corporate architecture and exterior view of Birmann 32 tower on Avenida Brigadeiro Faria Lima',
      captionPt: 'Birmann 32 — Registro complementar do complexo multiuso, praça pública e Teatro B32',
      captionEn: 'Birmann 32 — Additional view of the mixed-use complex, public plaza, and B32 Theater',
      category: 'photo',
    },
    extraSpecs: [
      {
        labelPt: 'Entrega & Estacionamento',
        labelEn: 'Delivery & Parking',
        valuePt: 'Inaugurado em 2020 · ~1.800 vagas de garagem no complexo',
        valueEn: 'Opened in 2020 · ~1,800 parking spaces in the complex',
      },
      {
        labelPt: 'Amenidades & Cultura',
        labelEn: 'Amenities & Culture',
        valuePt: 'Teatro B32, praça aberta, rooftop com jardim e gastronomia',
        valueEn: 'B32 Theater, public plaza, landscaped rooftop & dining',
      },
    ],
    extraHighlightsPt: [
      'Inaugurado em 2020 com cerca de 1.800 vagas de garagem, automação predial, elevadores inteligentes e acessibilidade plena',
      'Complexo multiuso completo com Teatro B32, centro de convenções, rooftop com jardim panorâmico e gastronomia no térreo',
    ],
    extraHighlightsEn: [
      'Delivered in 2020 with ~1,800 garage spaces, full BMS building automation, smart elevators, and universal accessibility',
      'Full mixed-use ecosystem featuring the B32 Theater, convention center, panoramic garden rooftop, and ground-floor dining',
    ],
  },

  'berrini-500': {
    extraImage: {
      src: '/images/edificios/berrini-500/berrini-500-perspectiva-torre-corporativa-sao-paulo.jpg',
      altPt: 'Perspectiva arquitetônica do escritório corporativo edifício Berrini 500 projetado por Ruy Ohtake',
      altEn: 'Corporate architecture and exterior view of Berrini 500 building designed by Ruy Ohtake',
      captionPt: 'Berrini 500 — Perspectiva complementar após retrofit do edifício na Praça Prof. José Lannes',
      captionEn: 'Berrini 500 — Additional view of the retrofitted tower at Praça Prof. José Lannes',
      category: 'photo',
    },
    extraSpecs: [
      {
        labelPt: 'Piso & Pé-Direito',
        labelEn: 'Flooring & Height',
        valuePt: '2,60 m livres · Piso elevado metálico 15 cm · Forro modular',
        valueEn: '2.60 m clear · 15 cm metallic raised floor · Modular ceiling',
      },
      {
        labelPt: 'Elevadores & Lobby',
        labelEn: 'Elevators & Lobby',
        valuePt: '5 sociais + 1 serviço + 2 garagem · Lobby em Neolith com valet',
        valueEn: '5 passenger + 1 service + 2 garage lifts · Neolith lobby with valet',
      },
    ],
    extraHighlightsPt: [
      'Retrofit completo com lobby em Neolith, serviço de valet, piso elevado metálico de 15 cm e salas técnicas de elétrica e dados em todos os andares',
      'Circulação vertical com 5 elevadores sociais, 1 de serviço e 2 de baldeação para garagens, além de sanitários PCD por pavimento',
    ],
    extraHighlightsEn: [
      'Comprehensive retrofit featuring a Neolith-finished lobby, valet service, 15 cm metallic raised floors, and dedicated power/data rooms per floor',
      'Served by 5 passenger elevators, 1 service lift, and 2 garage transfer elevators, plus accessible restrooms on every floor',
    ],
  },

  'ez-towers-torre-a': {
    extraImage: {
      src: '/images/edificios/ez-towers-torre-a/ez-towers-torre-a-chacara-santo-antonio-perspectiva-torre-corporativa-sao-paulo.jpg',
      altPt: 'Perspectiva arquitetônica do escritório corporativo EZ Towers Torre A na Chucri Zaidan',
      altEn: 'Corporate architecture and exterior view of EZ Towers Tower A in Chucri Zaidan',
      captionPt: 'EZ Towers — Torre A — Registro complementar da arquitetura de Carlos Ott na Chucri Zaidan',
      captionEn: 'EZ Towers — Tower A — Additional view of Carlos Ott architecture in Chucri Zaidan',
      category: 'photo',
    },
    extraSpecs: [
      {
        labelPt: 'Certificações ESG & Bem-Estar',
        labelEn: 'ESG & Wellness Certs',
        valuePt: 'LEED Platinum (O+M), LEED Gold (C&S), Fitwel e Guia de Rodas',
        valueEn: 'LEED Platinum (O+M), LEED Gold (C&S), Fitwel & Guia de Rodas',
      },
      {
        labelPt: 'Sistemas & Infraestrutura',
        labelEn: 'Systems & Infrastructure',
        valuePt: 'Ar-condicionado VRF · Gerador 100% · Auditório e heliponto',
        valueEn: 'VRF HVAC · 100% backup power · Auditorium & helipad',
      },
    ],
    extraHighlightsPt: [
      'Quádrupla validação ESG e inclusão: LEED Platinum (O+M), LEED Gold (Core & Shell), Fitwel e selo Guia de Rodas',
      'Infraestrutura completa com ar-condicionado VRF, gerador para 100% da torre, auditório, heliponto, cafeteria e bicicletário com vestiário',
    ],
    extraHighlightsEn: [
      'Four-tier ESG and accessibility credentials: LEED Platinum (O+M), LEED Gold (Core & Shell), Fitwel, and Guia de Rodas certification',
      'Full technical package with VRF HVAC, 100% building backup power, auditorium, helipad, café, and bike lockers',
    ],
  },

  'santos-2101': {
    extraImage: {
      src: '/images/edificios/santos-2101/santos-2101-jardim-paulista-perspectiva-torre-corporativa-sao-paulo.jpg',
      altPt: 'Perspectiva arquitetônica do escritório corporativo Edifício Jorge Salomão (Santos 2101) na Alameda Santos',
      altEn: 'Corporate architecture and exterior view of Jorge Salomão Building (Santos 2101) on Alameda Santos',
      captionPt: 'Santos 2101 (Jorge Salomão) — Registro complementar do retrofit do marco modernista de Rino Levi',
      captionEn: 'Santos 2101 (Jorge Salomão) — Additional view of the retrofitted Rino Levi modernist landmark',
      category: 'photo',
    },
    extraSpecs: [
      {
        labelPt: 'Histórico & Arquitetura',
        labelEn: 'Heritage & Architecture',
        valuePt: 'Projeto original Rino Levi (1963) · Retrofit completo em 2021',
        valueEn: 'Original Rino Levi design (1963) · Full retrofit in 2021',
      },
      {
        labelPt: 'Sistemas Modernizados',
        labelEn: 'Upgraded Systems',
        valuePt: 'VRF alta eficiência · 3 elevadores chamada antecipada · Pé-direito 2,50 m',
        valueEn: 'High-efficiency VRF · 3 destination lifts · 2.50 m clear height',
      },
    ],
    extraHighlightsPt: [
      'Projeto original de 1963 assinado por Rino Levi, integralmente retrofitado em 2021 preservando a identidade modernista com tecnologia atual',
      'Ar-condicionado VRF, piso elevado, forro modular, 3 elevadores com chamada antecipada, bicicletário com vestiários e grupo gerador',
    ],
    extraHighlightsEn: [
      'Original 1963 modernist design by Rino Levi, thoroughly retrofitted in 2021 to pair architectural heritage with modern building systems',
      'High-efficiency VRF HVAC, raised flooring, modular ceilings, 3 destination-dispatch elevators, bike locker rooms, and backup generation',
    ],
  },

  'infinity-tower': {
    extraImage: {
      src: '/images/edificios/infinity-tower/infinity-tower-itaim-bibi-perspectiva-torre-corporativa-sao-paulo.jpg',
      altPt: 'Perspectiva arquitetônica do escritório corporativo Infinity Tower no Itaim Bibi',
      altEn: 'Corporate architecture and exterior view of Infinity Tower in Itaim Bibi',
      captionPt: 'Infinity Tower — Perspectiva complementar da torre Triple A na Rua Leopoldo Couto de Magalhães Jr.',
      captionEn: 'Infinity Tower — Additional view of the Triple-A tower on Rua Leopoldo Couto de Magalhães Jr.',
      category: 'photo',
    },
    extraSpecs: [
      {
        labelPt: 'Pé-Direito & Vagas',
        labelEn: 'Ceiling Height & Parking',
        valuePt: '3,20 m nos pavimentos tipo · ~56 vagas de garagem por andar',
        valueEn: '3.20 m typical ceiling height · ~56 parking spaces per floor',
      },
      {
        labelPt: 'Elevadores & Sistemas',
        labelEn: 'Elevators & Systems',
        valuePt: '8 elevadores sociais · AC central VRF · Gerador comum/privativo',
        valueEn: '8 passenger elevators · Central VRF HVAC · Full backup power',
      },
    ],
    extraHighlightsPt: [
      'Pé-direito elevado de 3,20 m nos andares tipo e alta densidade de garagem com média de 56 vagas por laje',
      'Oito elevadores sociais, ar-condicionado central VRF, piso elevado metálico, forro modular e gerador para áreas comuns e privativas',
    ],
    extraHighlightsEn: [
      'Generous 3.20 m ceiling height on typical floors paired with high garage capacity averaging 56 spaces per floorplate',
      'Eight passenger elevators, central VRF air conditioning, metallic raised flooring, modular ceilings, and common/tenant backup power',
    ],
  },

  'pinheiros-one': {
    extraImage: {
      src: '/images/edificios/pinheiros-one/pinheiros-one-perspectiva-torre-corporativa-sao-paulo.jpg',
      altPt: 'Perspectiva arquitetônica do escritório corporativo edifício Pinheiros One em São Paulo',
      altEn: 'Corporate architecture and exterior view of Pinheiros One corporate building in São Paulo',
      captionPt: 'Pinheiros One — Registro complementar da fachada com parede verde e áreas comuns',
      captionEn: 'Pinheiros One — Additional view of the green-wall facade and corporate common areas',
      category: 'photo',
    },
    extraSpecs: [
      {
        labelPt: 'Certificações ESG',
        labelEn: 'ESG Certifications',
        valuePt: 'LEED Gold, LEED Platinum e LEED Zero (Carbono, Energia e Água)',
        valueEn: 'LEED Gold, LEED Platinum & LEED Zero (Carbon, Energy & Water)',
      },
      {
        labelPt: 'Entrega & Sistemas',
        labelEn: 'Delivery & Systems',
        valuePt: 'Entregue em 2013 · VRF central · Gerador 100% · Piso elevado 15 cm',
        valueEn: 'Delivered 2013 · Central VRF · 100% backup · 15 cm raised floor',
      },
    ],
    extraHighlightsPt: [
      'Referência máxima em sustentabilidade com certificações LEED Platinum e LEED Zero (Carbono, Energia e Água), além de uma das maiores paredes verdes do país',
      'Lobby com pé-direito duplo e manobrista, piso elevado metálico de 15 cm, ar-condicionado central VRF e gerador 100% para áreas comuns e privativas',
    ],
    extraHighlightsEn: [
      'Top-tier sustainability credentials including LEED Platinum and LEED Zero (Carbon, Energy, and Water) alongside one of Brazil’s largest green walls',
      'Double-height lobby with visitor valet, 15 cm metallic raised flooring, central VRF HVAC, and 100% common/tenant backup generation',
    ],
  },

  'faria-lima-4440': {
    extraImage: {
      src: '/images/edificios/faria-lima-4440/faria-lima-4440-itaim-bibi-perspectiva-torre-corporativa-sao-paulo.jpg',
      altPt: 'Perspectiva arquitetônica do escritório corporativo edifício Faria Lima 4.440 no Itaim Bibi',
      altEn: 'Corporate architecture and exterior view of Faria Lima 4,440 corporate tower in Itaim Bibi',
      captionPt: 'Faria Lima 4.440 — Perspectiva complementar da torre e praça de conexão com a Rua Elvira Ferraz',
      captionEn: 'Faria Lima 4,440 — Additional view of the tower and connecting plaza to Rua Elvira Ferraz',
      category: 'photo',
    },
    extraSpecs: [
      {
        labelPt: 'Área Construída & Garagem',
        labelEn: 'Built Area & Garage',
        valuePt: '22.111 m² construídos · 567 vagas de estacionamento',
        valueEn: '22,111 sqm gross built area · 567 parking spaces',
      },
      {
        labelPt: 'Sistemas & Praça Pública',
        labelEn: 'Systems & Public Plaza',
        valuePt: 'AC central · 4 elevadores sociais · Café em praça de passagem',
        valueEn: 'Central HVAC · 4 passenger lifts · Plaza café linking Elvira Ferraz',
      },
    ],
    extraHighlightsPt: [
      '22.111 m² de área construída com 567 vagas de estacionamento e ar-condicionado central de alta eficiência',
      'Praça pública arborizada com cafeteria que interliga a Avenida Faria Lima diretamente à Rua Elvira Ferraz',
    ],
    extraHighlightsEn: [
      '22,111 sqm gross built area supported by 567 garage spaces and high-efficiency central air conditioning',
      'Landscaped public plaza with café seamlessly connecting Avenida Faria Lima to Rua Elvira Ferraz',
    ],
  },

  'eldorado-business-tower': {
    extraImage: {
      src: '/images/edificios/eldorado-business-tower/eldorado-business-tower-pinheiros-perspectiva-torre-corporativa-sao-paulo.jpg',
      altPt: 'Perspectiva arquitetônica do escritório corporativo Eldorado Business Tower em Pinheiros',
      altEn: 'Corporate architecture and exterior view of Eldorado Business Tower in Pinheiros',
      captionPt: 'Eldorado Business Tower — Perspectiva complementar da primeira torre LEED Platinum da América Latina',
      captionEn: 'Eldorado Business Tower — Additional view of Latin America’s first LEED Platinum tower',
      category: 'photo',
    },
    extraSpecs: [
      {
        labelPt: 'Certificação & Transporte',
        labelEn: 'Certification & Lifts',
        valuePt: 'LEED Platinum (pioneiro na AL) · 29 elevadores sociais · Heliponto',
        valueEn: 'LEED Platinum (LatAm pioneer) · 29 passenger elevators · Helipad',
      },
      {
        labelPt: 'Sistemas & Acabamento',
        labelEn: 'Systems & Finishes',
        valuePt: 'AC VRF · Gerador full · Fachada vidro serigrafado e granito',
        valueEn: 'VRF HVAC · Full backup power · Ceramic-frit glass & granite facade',
      },
    ],
    extraHighlightsPt: [
      'Primeiro edifício corporativo da América Latina a obter certificação LEED Platinum, equipado com 29 elevadores sociais e heliponto homologado',
      'Climatização VRF, geradores para áreas comuns e privativas, piso elevado, forro modular e estacionamento integrado ao Shopping Eldorado',
    ],
    extraHighlightsEn: [
      'First corporate tower in Latin America to earn LEED Platinum certification, equipped with 29 passenger elevators and a certified helipad',
      'VRF HVAC, common and tenant backup generators, raised floors, modular ceilings, and parking integrated with Shopping Eldorado',
    ],
  },

  'vista-nacoes-unidas': {
    extraImage: {
      src: '/images/edificios/vista-nacoes-unidas/vista-nacoes-unidas-berrini-perspectiva-torre-corporativa-sao-paulo.jpg',
      altPt: 'Perspectiva arquitetônica do escritório corporativo edifício Vista Nações Unidas no Brooklin / Berrini',
      altEn: 'Corporate architecture and exterior view of Vista Nações Unidas corporate tower in Brooklin / Berrini',
      captionPt: 'Vista Nações Unidas — Registro complementar do edifício na Rua Surubim, 550',
      captionEn: 'Vista Nações Unidas — Additional view of the tower at Rua Surubim, 550',
      category: 'photo',
    },
    extraSpecs: [
      {
        labelPt: 'Fracionamento & Segurança',
        labelEn: 'Divisibility & Security',
        valuePt: 'Meias-lajes (~385 m² a 398 m²) · Portaria controlada e CFTV',
        valueEn: 'Half-floor suites (~385–398 sqm) · Controlled lobby & CCTV',
      },
    ],
    extraHighlightsPt: [
      'Flexibilidade para meias-lajes em torno de 385 m² a 398 m² ou pavimentos inteiros, com estacionamento para ocupantes e visitantes e controle de acesso 24h',
    ],
    extraHighlightsEn: [
      'Supports ~385–398 sqm half-floor suites as well as full plates, backed by tenant/visitor parking and 24/7 access control',
    ],
  },

  'vila-olimpia-corporate': {
    extraImage: {
      src: '/images/edificios/vila-olimpia-corporate/vila-olimpia-corporate-areas-comuns-escritorio-sao-paulo.jpg',
      altPt: 'Perspectiva arquitetônica do escritório corporativo complexo Vila Olímpia Corporate na Rua Fidêncio Ramos',
      altEn: 'Corporate architecture and exterior view of Vila Olímpia Corporate complex on Rua Fidêncio Ramos',
      captionPt: 'Vila Olímpia Corporate — Registro complementar das torres e praça central na Vila Olímpia',
      captionEn: 'Vila Olímpia Corporate — Additional view of the twin towers and central plaza in Vila Olímpia',
      category: 'photo',
    },
    extraSpecs: [
      {
        labelPt: 'Sistemas & Infraestrutura',
        labelEn: 'Systems & Infrastructure',
        valuePt: 'AC central VRF · Piso elevado · Forro modular · Gerador full',
        valueEn: 'Central VRF HVAC · Raised floor · Modular ceiling · Full backup',
      },
      {
        labelPt: 'Modulação & Varandas',
        labelEn: 'Modulation & Balconies',
        valuePt: 'Até 4 conjuntos/andar (~375 m²+) · Varanda de descompressão · Vaga VIP',
        valueEn: 'Up to 4 suites/floor (~375 sqm+) · Breakout balcony · VIP parking',
      },
    ],
    extraHighlightsPt: [
      'Segmentação flexível em até 4 conjuntos por laje (a partir de ~375 m²), com varandas de descompressão, piso elevado, forro modular e ar-condicionado VRF',
      'Gerador atendendo áreas comuns e privativas, sprinklers e vagas VIP com acesso direto aos pavimentos',
    ],
    extraHighlightsEn: [
      'Divisible into up to 4 suites per floor (from ~375 sqm), featuring breakout balconies, raised flooring, modular ceilings, and VRF HVAC',
      'Backup power covering common and tenant spaces, fire sprinklers, and VIP garage bays with direct floor access',
    ],
  },

  'haddock-santos': {
    extraImage: {
      src: '/images/edificios/haddock-santos/haddock-santos-cerqueira-cesar-perspectiva-torre-corporativa-sao-paulo.jpg',
      altPt: 'Perspectiva arquitetônica do escritório corporativo edifício Haddock Santos na Alameda Santos',
      altEn: 'Corporate architecture and exterior view of Haddock Santos corporate building on Alameda Santos',
      captionPt: 'Haddock Santos — Perspectiva complementar da fachada em pele de vidro na região da Paulista',
      captionEn: 'Haddock Santos — Additional view of the curtain-wall facade in the Paulista district',
      category: 'photo',
    },
    extraSpecs: [
      {
        labelPt: 'Elevadores & Garagem',
        labelEn: 'Elevators & Garage',
        valuePt: '3 elevadores sociais · 130 vagas de estacionamento no edifício',
        valueEn: '3 passenger elevators · 130 parking spaces on site',
      },
      {
        labelPt: 'Especificação Interna',
        labelEn: 'Interior Specs',
        valuePt: 'AC central · Piso elevado · Forro modular · Pele de vidro',
        valueEn: 'Central AC · Raised floor · Modular ceiling · Curtain wall',
      },
    ],
    extraHighlightsPt: [
      'Fachada em pele de vidro com caixilhos de alumínio, ar-condicionado central, piso elevado, forro modular e 3 elevadores sociais',
      'Total de 130 vagas de garagem atendendo os 11 pavimentos corporativos na esquina estratégica da Alameda Santos',
    ],
    extraHighlightsEn: [
      'Aluminum-framed glass curtain wall paired with central air conditioning, raised access floors, modular ceilings, and 3 passenger lifts',
      '130 total on-site parking spaces serving the 11 boutique office floors on Alameda Santos',
    ],
  },

  'quota-corporate': {
    extraImage: {
      src: '/images/edificios/quota-corporate/quota-corporate-chacara-santo-antonio-perspectiva-torre-corporativa-sao-paulo.jpg',
      altPt: 'Perspectiva arquitetônica do escritório corporativo edifício Quota Corporate no complexo Praça São Paulo',
      altEn: 'Corporate architecture and exterior view of Quota Corporate tower inside Praça São Paulo complex',
      captionPt: 'Quota Corporate — Registro complementar da torre inserida no complexo Praça São Paulo',
      captionEn: 'Quota Corporate — Additional view of the tower within the Praça São Paulo mixed-use complex',
      category: 'photo',
    },
    extraSpecs: [
      {
        labelPt: 'Complexo & Acesso',
        labelEn: 'Complex & Access',
        valuePt: 'Complexo Praça São Paulo (mall e hotel) com acesso corporativo exclusivo',
        valueEn: 'Praça São Paulo complex (mall & hotel) with dedicated corporate lobby',
      },
      {
        labelPt: 'Estacionamento',
        labelEn: 'Parking Capacity',
        valuePt: '315 vagas totais (média de ~31 vagas por pavimento)',
        valueEn: '315 total parking spaces (~31 spaces per floor)',
      },
    ],
    extraHighlightsPt: [
      'Inserido no complexo multiuso Praça São Paulo (com mall de serviços e hotel), mantendo acesso corporativo segregado e exclusivo',
      'Total de 315 vagas de estacionamento, proporcionando cerca de 31 vagas por pavimento tipo de 1.160 m²',
    ],
    extraHighlightsEn: [
      'Part of the Praça São Paulo mixed-use complex (retail mall and hotel) while maintaining a dedicated, separate corporate entrance',
      '315 total parking spaces providing an average of ~31 bays per 1,160 sqm typical floorplate',
    ],
  },

  'sao-paulo-corporate-towers': {
    extraImage: {
      src: '/images/edificios/sao-paulo-corporate-towers/sao-paulo-corporate-towers-itaim-bibi-areas-comuns-escritorio-sao-paulo.jpg',
      altPt: 'Perspectiva arquitetônica do escritório corporativo São Paulo Corporate Towers na Av. Juscelino Kubitschek',
      altEn: 'Corporate architecture and exterior view of São Paulo Corporate Towers on Av. Juscelino Kubitschek',
      captionPt: 'São Paulo Corporate Towers — Perspectiva complementar do complexo de torres troféu no Itaim Bibi',
      captionEn: 'São Paulo Corporate Towers — Additional view of the trophy twin-tower complex in Itaim Bibi',
      category: 'photo',
    },
    extraSpecs: [
      {
        labelPt: 'Transporte Vertical',
        labelEn: 'Vertical Transport',
        valuePt: 'Torre Norte: 22 elevadores + Sky Lobby · Torre Sul: 21 elevadores',
        valueEn: 'North Tower: 22 lifts + Sky Lobby · South Tower: 21 lifts',
      },
      {
        labelPt: 'Amenities & Heliponto',
        labelEn: 'Amenities & Helipad',
        valuePt: 'Edifício de amenities (centro de convenções e restaurantes) · Heliponto 18 t',
        valueEn: 'Dedicated amenities building (convention center & dining) · 18-ton helipad',
      },
    ],
    extraHighlightsPt: [
      'Torre Norte com 22 elevadores, Sky Lobby exclusivo e heliponto de alta capacidade (18 toneladas); Torre Sul com 21 elevadores',
      'Edifício independente de amenities com centro de convenções, restaurantes, cafeteria e 16 elevadores conectados diretamente à garagem',
    ],
    extraHighlightsEn: [
      'North Tower features 22 elevators, an exclusive Sky Lobby, and an 18-ton heavy-lift helipad; South Tower features 21 elevators',
      'Standalone amenities building housing a convention center, restaurants, café, and 16 elevators linked directly to the garage',
    ],
  },

  'veracruz-ii': {
    extraImage: {
      src: '/images/edificios/veracruz-ii/veracruz-ii-itaim-bibi-perspectiva-torre-corporativa-sao-paulo.jpg',
      altPt: 'Perspectiva arquitetônica do escritório corporativo edifício Veracruz II na Nova Faria Lima',
      altEn: 'Corporate architecture and exterior view of Veracruz II corporate tower on Nova Faria Lima',
      captionPt: 'Veracruz II — Registro complementar da arquitetura LEED Platinum na Av. Faria Lima, 4285',
      captionEn: 'Veracruz II — Additional view of the LEED Platinum tower at Av. Faria Lima, 4285',
      category: 'photo',
    },
    extraSpecs: [
      {
        labelPt: 'Certificação ESG',
        labelEn: 'ESG Certification',
        valuePt: 'LEED Platinum (referência de pontuação na América Latina) · Placas solares',
        valueEn: 'LEED Platinum (top LatAm score) · Rooftop solar panels',
      },
      {
        labelPt: 'Sistemas & Mobilidade',
        labelEn: 'Systems & Mobility',
        valuePt: 'AC central VRV · Varandas em todos os andares · Bicicletário (60 vagas)',
        valueEn: 'Central VRV HVAC · Balconies on every floor · 60-bike locker room',
      },
    ],
    extraHighlightsPt: [
      'Certificação LEED Platinum com placas fotovoltaicas, captação e reúso de águas pluviais e geradores com reservatório dedicado',
      'Varandas em todos os pavimentos, ar-condicionado central VRV, piso elevado, forro modular, elevadores de docas e bicicletário para 60 bicicletas',
    ],
    extraHighlightsEn: [
      'LEED Platinum certified with photovoltaic solar generation, rainwater harvesting, and dedicated fuel-backed standby generators',
      'Balconies on every floor, central VRV HVAC, raised floors, modular ceilings, loading-dock lifts, and a 60-bike locker room',
    ],
  },

  'edificio-jma': {
    extraImage: {
      src: '/images/edificios/edificio-jma/edificio-jma-pinheiros-perspectiva-torre-corporativa-sao-paulo.jpg',
      altPt: 'Perspectiva arquitetônica do escritório corporativo Edifício JMA Corporate Boutique em Pinheiros',
      altEn: 'Corporate architecture and exterior view of JMA Corporate Boutique building in Pinheiros',
      captionPt: 'Edifício JMA — Perspectiva complementar do corporativo boutique na Rua Henrique Monteiro',
      captionEn: 'JMA Building — Additional view of the boutique office tower on Rua Henrique Monteiro',
      category: 'photo',
    },
    extraSpecs: [
      {
        labelPt: 'Pé-Direito & Piso',
        labelEn: 'Height & Flooring',
        valuePt: '2,80 m livres (3,96 m piso a piso) · Preparado para piso elevado 15 cm',
        valueEn: '2.80 m clear (3.96 m slab-to-slab) · Ready for 15 cm raised floor',
      },
      {
        labelPt: 'Climatização & Forro',
        labelEn: 'HVAC & Ceiling',
        valuePt: 'Ar-condicionado central VRF · Forro modular',
        valueEn: 'Central VRF air conditioning · Modular ceiling',
      },
    ],
    extraHighlightsPt: [
      'Pé-direito estrutural de 3,96 m (aproximadamente 2,80 m livres), lajes preparadas para piso elevado de 15 cm, forro modular e climatização central VRF',
    ],
    extraHighlightsEn: [
      '3.96 m slab-to-slab height (~2.80 m clear), floorplates prepared for 15 cm raised flooring, modular ceilings, and central VRF HVAC',
    ],
  },

  'parque-da-cidade-torre-jequitiba': {
    extraImage: {
      src: '/images/edificios/parque-da-cidade-torre-jequitiba/parque-da-cidade-torre-jequitiba-chacara-santo-antonio-perspectiva-torre-corporativa-sao-paulo.jpg',
      altPt: 'Perspectiva arquitetônica da torre corporativa Torre Jequitibá no complexo Parque da Cidade',
      altEn: 'Corporate architecture and exterior view of Jequitibá Tower inside Parque da Cidade complex',
      captionPt: 'Parque da Cidade — Torre Jequitibá — Registro complementar do complexo multiuso na Chucri Zaidan',
      captionEn: 'Parque da Cidade — Jequitibá Tower — Additional view of the Chucri Zaidan mixed-use complex',
      category: 'photo',
    },
    extraSpecs: [
      {
        labelPt: 'Lobby & Transporte',
        labelEn: 'Lobby & Vertical Access',
        valuePt: 'Lobby 6,5 m (vidro e mármore) · Heliponto com elevador exclusivo',
        valueEn: '6.5 m glass & marble lobby · Helipad with dedicated elevator',
      },
      {
        labelPt: 'Climatização & Conveniência',
        labelEn: 'HVAC & Amenities',
        valuePt: 'VRF sem CFC · Centro de convenções, ambulatório e vestiários',
        valueEn: 'CFC-free VRF HVAC · Convention center, medical room & lockers',
      },
    ],
    extraHighlightsPt: [
      'Lobby com 6,5 m de pé-direito em vidro e mármore, heliponto dedicado com elevador exclusivo e elevadores inteligentes para fluxos social, VIP e garagem',
      'Climatização VRF a ar sem CFC, centro de convenções equipado, ambulatório, bicicletário e integração com shopping, hotel 5 estrelas e parque',
    ],
    extraHighlightsEn: [
      '6.5 m glass-and-marble lobby, dedicated tower helipad with private lift, and smart elevators segmenting social, VIP, and garage flows',
      'CFC-free VRF HVAC, equipped convention center, on-site medical room, bike facilities, and direct links to shopping, 5-star hotel, and park',
    ],
  },

  'faria-lima-square': {
    extraImage: {
      src: '/images/edificios/faria-lima-square/faria-lima-square-itaim-bibi-perspectiva-torre-corporativa-sao-paulo.jpg',
      altPt: 'Perspectiva arquitetônica do escritório corporativo Faria Lima Square na Av. Brigadeiro Faria Lima, 3600',
      altEn: 'Corporate architecture and exterior view of Faria Lima Square at Av. Brigadeiro Faria Lima, 3600',
      captionPt: 'Faria Lima Square — Perspectiva complementar da torre corporativa Triple A no Itaim Bibi',
      captionEn: 'Faria Lima Square — Additional view of the Triple-A corporate tower in Itaim Bibi',
      category: 'photo',
    },
    extraSpecs: [
      {
        labelPt: 'Elevadores & Energia',
        labelEn: 'Elevators & Power',
        valuePt: '12 elevadores sociais · Gerador para áreas comuns e privativas',
        valueEn: '12 passenger elevators · Common & tenant backup power',
      },
      {
        labelPt: 'Sustentabilidade',
        labelEn: 'Sustainability',
        valuePt: 'Certificação Green Building · Automação predial integrada',
        valueEn: 'Green Building certified · Integrated building automation',
      },
    ],
    extraHighlightsPt: [
      'Alta capacidade de transporte vertical com 12 elevadores sociais para apenas 11 pavimentos corporativos, garantindo tempos reduzidos de espera',
      'Certificação ambiental Green Building, automação predial e geradores de energia cobrindo áreas comuns e privativas',
    ],
    extraHighlightsEn: [
      'Exceptional elevator-to-floor ratio with 12 passenger lifts serving just 11 office floors for minimal wait times',
      'Green Building certified with integrated BMS automation and backup power covering both common and tenant loads',
    ],
  },

  'edificio-riverside': {
    extraImage: {
      src: '/images/edificios/edificio-riverside/edificio-riverside-pinheiros-perspectiva-torre-corporativa-sao-paulo.jpg',
      altPt: 'Perspectiva arquitetônica do escritório corporativo Edifício Riverside na Rua Hungria, 1240',
      altEn: 'Corporate architecture and exterior view of Riverside corporate building at Rua Hungria, 1240',
      captionPt: 'Edifício Riverside — Registro complementar do empreendimento corporativo no Jardim Europa / Pinheiros',
      captionEn: 'Riverside Building — Additional view of the corporate building in Jardim Europa / Pinheiros',
      category: 'photo',
    },
    extraSpecs: [
      {
        labelPt: 'Garagem & Elevadores',
        labelEn: 'Parking & Elevators',
        valuePt: '193 vagas de estacionamento no edifício · 3 elevadores sociais',
        valueEn: '193 total parking spaces · 3 passenger elevators',
      },
    ],
    extraHighlightsPt: [
      '193 vagas de estacionamento distribuídas para os 9 pavimentos e 3 elevadores sociais atendendo conjuntos moduláveis a partir de meia-laje (~394 m²)',
    ],
    extraHighlightsEn: [
      '193 on-site parking spaces serving 9 office floors with 3 passenger elevators and flexible divisibility starting from ~394 sqm half-floors',
    ],
  },

  'wt-morumbi': {
    extraImage: {
      src: '/images/edificios/wt-morumbi/wt-morumbi-brooklin-perspectiva-torre-corporativa-sao-paulo.jpg',
      altPt: 'Perspectiva arquitetônica do escritório corporativo complexo WT Morumbi na Av. das Nações Unidas, 14261',
      altEn: 'Corporate architecture and exterior view of WT Morumbi complex at Av. das Nações Unidas, 14261',
      captionPt: 'WT Morumbi — Perspectiva complementar das duas alas Triple A no eixo Chucri Zaidan',
      captionEn: 'WT Morumbi — Additional view of the twin Triple-A wings on the Chucri Zaidan corridor',
      category: 'photo',
    },
    extraSpecs: [
      {
        labelPt: 'Entrega & Transporte',
        labelEn: 'Delivery & Elevators',
        valuePt: 'Entregue em 2015 · 34 elevadores sociais (17 por ala)',
        valueEn: 'Delivered 2015 · 34 passenger elevators (17 per wing)',
      },
      {
        labelPt: 'Estacionamento & Apoio',
        labelEn: 'Parking & Support',
        valuePt: '2.392 vagas (1.202 Ala A / 1.190 Ala B) · Bicicletário e vestiário',
        valueEn: '2,392 spaces (1,202 Wing A / 1,190 Wing B) · Bike room & lockers',
      },
    ],
    extraHighlightsPt: [
      'Entregue em 2015 com 34 elevadores sociais (17 em cada ala) e megagaragem de 2.392 vagas (1.202 na Ala A e 1.190 na Ala B)',
      'Certificação Green Building, ar-condicionado central, geradores para áreas comuns, segurança 24h com CFTV e bicicletário com vestiários',
    ],
    extraHighlightsEn: [
      'Delivered in 2015 featuring 34 passenger elevators (17 per wing) and 2,392 total parking spaces (1,202 in Wing A and 1,190 in Wing B)',
      'Green Building certified with central air conditioning, common-area backup power, 24/7 CCTV security, and bike locker rooms',
    ],
  },

  'time-corporate': {
    extraImage: {
      src: '/images/edificios/time-corporate/time-corporate-jardim-das-perdizes-perspectiva-torre-corporativa-sao-paulo.jpg',
      altPt: 'Perspectiva arquitetônica do escritório corporativo Time Corporate no bairro planejado Jardim das Perdizes',
      altEn: 'Corporate architecture and exterior view of Time Corporate in the Jardim das Perdizes master-planned district',
      captionPt: 'Time Corporate — Registro complementar da torre Triple A no Jardim das Perdizes',
      captionEn: 'Time Corporate — Additional view of the Triple-A tower in Jardim das Perdizes',
      category: 'photo',
    },
    extraSpecs: [
      {
        labelPt: 'Certificação & Estrutura',
        labelEn: 'Certification & Structure',
        valuePt: 'LEED Gold Core & Shell · 4,14 m piso a piso · Piso elevado 15 cm',
        valueEn: 'LEED Gold Core & Shell · 4.14 m slab-to-slab · 15 cm raised floor',
      },
      {
        labelPt: 'Elevadores & Heliponto',
        labelEn: 'Elevators & Helipad',
        valuePt: '12 sociais (3 zonas) + 1 segurança + 3 transbordo · Heliponto',
        valueEn: '12 passenger (3 zones) + 1 safety + 3 transfer lifts · Helipad',
      },
    ],
    extraHighlightsPt: [
      'Certificação LEED Gold Core & Shell, heliponto homologado, pé-direito estrutural de 4,14 m e piso elevado de 15 cm',
      'Bateria de 12 elevadores sociais em 3 zonas, 1 elevador de segurança e 3 de transferência garagem-térreo, com sanitários (inclusive PcD) na área comum do andar',
    ],
    extraHighlightsEn: [
      'LEED Gold Core & Shell certification, certified helipad, 4.14 m slab-to-slab height, and 15 cm raised access floors',
      '12 zoned passenger elevators plus 1 safety and 3 garage transfer lifts, with shared floor restrooms including accessible stalls',
    ],
  },

  'jeronimo-faria-lima': {
    extraImage: {
      src: '/images/edificios/jeronimo-faria-lima/jeronimo-faria-lima-itaim-bibi-perspectiva-torre-corporativa-sao-paulo.jpg',
      altPt: 'Perspectiva arquitetônica do escritório corporativo edifício Jerônimo Faria Lima no Itaim Bibi',
      altEn: 'Corporate architecture and exterior view of Jerônimo Faria Lima building in Itaim Bibi',
      captionPt: 'Jerônimo Faria Lima — Perspectiva complementar da fachada ativa na Rua Jerônimo da Veiga',
      captionEn: 'Jerônimo Faria Lima — Additional view of the active-facade tower on Rua Jerônimo da Veiga',
      category: 'photo',
    },
    extraSpecs: [
      {
        labelPt: 'Elevadores & Climatização',
        labelEn: 'Elevators & HVAC',
        valuePt: '5 elevadores sociais · Ar-condicionado central',
        valueEn: '5 passenger elevators · Central air conditioning',
      },
      {
        labelPt: 'Segurança & Térreo',
        labelEn: 'Security & Ground Floor',
        valuePt: 'Fachada ativa · Vigilância 24h e monitoramento CFTV remoto',
        valueEn: 'Active street facade · 24/7 security & remote CCTV monitoring',
      },
    ],
    extraHighlightsPt: [
      'Equipado com 5 elevadores sociais, ar-condicionado central, fachada ativa de alta visibilidade no Itaim Bibi e segurança 24h com CFTV',
    ],
    extraHighlightsEn: [
      'Equipped with 5 passenger elevators, central air conditioning, high-visibility active street frontage in Itaim Bibi, and 24/7 CCTV security',
    ],
  },

  'plaza-iguatemi-business': {
    extraImage: {
      src: '/images/edificios/plaza-iguatemi-business/plaza-iguatemi-business-pinheiros-perspectiva-torre-corporativa-sao-paulo.jpg',
      altPt: 'Perspectiva arquitetônica do escritório corporativo Plaza Iguatemi Business na Av. Brigadeiro Faria Lima, 2277',
      altEn: 'Corporate architecture and exterior view of Plaza Iguatemi Business at Av. Brigadeiro Faria Lima, 2277',
      captionPt: 'Plaza Iguatemi Business — Registro complementar do edifício em frente ao Shopping Iguatemi',
      captionEn: 'Plaza Iguatemi Business — Additional view of the building across from Shopping Iguatemi',
      category: 'photo',
    },
    extraSpecs: [
      {
        labelPt: 'Elevadores & Garagem',
        labelEn: 'Elevators & Garage',
        valuePt: '11 elevadores sociais · 600 vagas de estacionamento no edifício',
        valueEn: '11 passenger elevators · 600 total on-site parking spaces',
      },
      {
        labelPt: 'Climatização & Lajes',
        labelEn: 'HVAC & Floorplates',
        valuePt: 'Ar-condicionado central · Lajes amplas acima de 1.200 m²',
        valueEn: 'Central air conditioning · Full plates over 1,200 sqm',
      },
    ],
    extraHighlightsPt: [
      'Onze elevadores sociais, ar-condicionado central e 600 vagas de garagem atendendo desde conjuntos boutique até lajes inteiras acima de 1.200 m²',
    ],
    extraHighlightsEn: [
      'Eleven passenger elevators, central air conditioning, and 600 garage spaces supporting boutique suites through 1,200+ sqm full floors',
    ],
  },

  'torre-alpha-17007-nacoes': {
    extraImage: {
      src: '/images/edificios/torre-alpha-17007-nacoes/torre-alpha-17007-nacoes-santo-amaro-perspectiva-torre-corporativa-sao-paulo.jpg',
      altPt: 'Perspectiva arquitetônica da torre corporativa Torre Alpha no complexo 17007 Nações',
      altEn: 'Corporate architecture and exterior view of Alpha Tower at the 17007 Nações corporate complex',
      captionPt: 'Torre Alpha — 17007 Nações — Perspectiva complementar na Marginal Pinheiros',
      captionEn: 'Alpha Tower — 17007 Nações — Additional view along Marginal Pinheiros',
      category: 'photo',
    },
    extraSpecs: [
      {
        labelPt: 'Certificações ESG & Saúde',
        labelEn: 'ESG & Health Certs',
        valuePt: 'LEED Gold (C&S), LEED Zero Carbon e WELL Health-Safety',
        valueEn: 'LEED Gold (C&S), LEED Zero Carbon & WELL Health-Safety',
      },
      {
        labelPt: 'Climatização & Recursos',
        labelEn: 'HVAC & Resources',
        valuePt: 'VRV Daikin individualizável · Piso elevado · Reúso de águas pluviais',
        valueEn: 'Zoned Daikin VRV HVAC · Raised floor · Rainwater harvesting',
      },
    ],
    extraHighlightsPt: [
      'Pacote de certificações internacionais combinando LEED Gold (Core & Shell), LEED Zero Carbon (via RECs) e selo WELL Health-Safety',
      'Ar-condicionado VRV Daikin com controle individualizado, piso elevado, forro modular, elevadores inteligentes e reúso de águas pluviais e de condensação',
    ],
    extraHighlightsEn: [
      'Triple international sustainability recognition combining LEED Gold (Core & Shell), LEED Zero Carbon, and WELL Health-Safety rating',
      'Individually zoned Daikin VRV HVAC, raised floors, modular ceilings, smart elevators, and rainwater/condensate reuse for irrigation',
    ],
  },

  'oscar-freire-office': {
    extraImage: {
      src: '/images/edificios/oscar-freire-office/oscar-freire-office-cerqueira-cesar-perspectiva-torre-corporativa-sao-paulo.jpg',
      altPt: 'Perspectiva arquitetônica do escritório corporativo Oscar Freire Office na Av. Rebouças, 1111',
      altEn: 'Corporate architecture and exterior view of Oscar Freire Office at Av. Rebouças, 1111',
      captionPt: 'Oscar Freire Office — Registro complementar da torre boutique desenvolvida pela Tishman Speyer',
      captionEn: 'Oscar Freire Office — Additional view of the boutique tower developed by Tishman Speyer',
      category: 'photo',
    },
    extraSpecs: [
      {
        labelPt: 'Desenvolvimento & Pé-Direito',
        labelEn: 'Developer & Height',
        valuePt: 'Tishman Speyer · 2,80 m livres (3,95 m piso a piso)',
        valueEn: 'Tishman Speyer · 2.80 m clear (3.95 m slab-to-slab)',
      },
      {
        labelPt: 'Sistemas & Rooftop',
        labelEn: 'Systems & Rooftop',
        valuePt: 'AC central VRF · Gerador áreas comuns · Rooftop 360° e café no térreo',
        valueEn: 'Central VRF HVAC · Common-area generator · 360° rooftop & lobby café',
      },
    ],
    extraHighlightsPt: [
      'Desenvolvido pela Tishman Speyer com pé-direito livre de 2,80 m (3,95 m piso a piso), piso elevado, forro modular e climatização central VRF',
      'Rooftop exclusivo com vista 360° de São Paulo, terraços sociais em todos os pavimentos, café-lounge no térreo e bicicletário com vestiário',
    ],
    extraHighlightsEn: [
      'Developed by Tishman Speyer with 2.80 m clear height (3.95 m slab-to-slab), raised flooring, modular ceilings, and central VRF HVAC',
      'Exclusive 360° skyline rooftop, social terraces on every floor, ground-floor café lounge, and bike locker facilities',
    ],
  },

  'ceab-agua-branca-torre-new-york': {
    extraImage: {
      src: '/images/edificios/ceab-agua-branca-torre-new-york/ceab-agua-branca-torre-new-york-barra-funda-perspectiva-torre-corporativa-sao-paulo.jpg',
      altPt: 'Perspectiva arquitetônica da torre corporativa Torre New York no CEAB Água Branca',
      altEn: 'Corporate architecture and exterior view of New York Tower at CEAB Água Branca',
      captionPt: 'CEAB Água Branca — Torre New York — Perspectiva complementar na Av. Francisco Matarazzo',
      captionEn: 'CEAB Água Branca — New York Tower — Additional view on Av. Francisco Matarazzo',
      category: 'photo',
    },
    extraSpecs: [
      {
        labelPt: 'Flexibilidade & Controle',
        labelEn: 'Flexibility & Security',
        valuePt: 'Conjuntos a partir de ~507 m² · Portaria controlada e monitoramento',
        valueEn: 'Suites from ~507 sqm · Controlled reception & 24/7 monitoring',
      },
    ],
    extraHighlightsPt: [
      'Plantas racionais a partir de ~507 m² adaptáveis a open space ou salas privativas, com estacionamento para ocupantes e visitantes e controle de acesso 24h',
    ],
    extraHighlightsEn: [
      'Efficient floorplates starting around ~507 sqm suited to open-plan or cellular layouts, with tenant/visitor parking and 24/7 access control',
    ],
  },

  'vista-faria-lima': {
    extraImage: {
      src: '/images/edificios/vista-faria-lima/vista-faria-lima-itaim-bibi-perspectiva-torre-corporativa-sao-paulo.jpg',
      altPt: 'Perspectiva arquitetônica do escritório corporativo edifício Vista Faria Lima na Rua Professor Atílio Innocenti',
      altEn: 'Corporate architecture and exterior view of Vista Faria Lima tower on Rua Professor Atílio Innocenti',
      captionPt: 'Vista Faria Lima — Registro complementar da torre assinada por Botti Rubin no Itaim Bibi',
      captionEn: 'Vista Faria Lima — Additional view of the Botti Rubin tower in Itaim Bibi',
      category: 'photo',
    },
    extraSpecs: [
      {
        labelPt: 'Escala & Sustentabilidade',
        labelEn: 'Scale & Sustainability',
        valuePt: '~42.000 m² construídos · 23 pavimentos totais · Painéis solares e reúso',
        valueEn: '~42,000 sqm gross built area · 23 total floors · Solar & water reuse',
      },
      {
        labelPt: 'Automação & Serviços',
        labelEn: 'Automation & Amenities',
        valuePt: 'Geração própria · Automação predial · Valet, academia e salas de reunião',
        valueEn: 'On-site generation · BMS automation · Valet, gym & meeting rooms',
      },
    ],
    extraHighlightsPt: [
      'Cerca de 42.000 m² de área construída em 23 pavimentos totais (17 de escritórios), com painéis solares, reúso de água e iluminação LED',
      'Automação e supervisão predial avançadas, geração própria de energia, serviço de valet, academia e salas de reunião compartilhadas',
    ],
    extraHighlightsEn: [
      'Approximately 42,000 sqm gross built area across 23 total floors (17 office floors), equipped with solar panels, water recycling, and LED lighting',
      'Advanced BMS building automation, on-site backup generation, valet parking, fitness center, and shared meeting rooms',
    ],
  },
};

function normalizeBuildingSeoTitle(
  raw: string,
  b: BuildingDetail,
  lang: 'pt' | 'en'
): string {
  const MAX_LEN = 60;
  let title = raw.replace(/\s+/g, ' ').trim();
  if (title.length <= MAX_LEN) return title;

  // 1. Replace verbose brand suffix with compact "| Octis"
  title = title.replace(/\s*\|\s*Octis Real Estate$/i, ' | Octis');
  if (title.length <= MAX_LEN) return title;

  // 2. Remove redundant developer/parenthetical tags if still over 60
  title = title
    .replace(/\s*\(Fulwood\)/gi, '')
    .replace(/\s*—\s*Alugar Lajes e Plantas/i, ': Lajes')
    .replace(/\s*—\s*Alugar Salas e Lajes/i, ': Lajes')
    .replace(/\s*—\s*Alugar Lajes Triple A/i, ': Lajes AAA')
    .replace(/\s*—\s*Alugar Lajes AAA/i, ': Lajes AAA')
    .replace(/\s*—\s*Alugar Lajes/i, ': Lajes')
    .replace(/\s+/g, ' ')
    .trim();
  if (title.length <= MAX_LEN) return title;

  // 3. Clean front-loaded fallback built from building name + primary location + "| Octis"
  const primaryArea =
    b.assetType === 'logistics'
      ? `${b.city}/${b.state}`
      : (b.neighborhood || b.city).split('/')[0].trim();

  const cleanName = b.name.replace(/\s*—\s*.*$/, '').trim();
  const withLoc = `${cleanName} (${primaryArea}) | Octis`;
  if (withLoc.length <= MAX_LEN) return withLoc;

  const nameOnly = `${cleanName} | Octis`;
  if (nameOnly.length <= MAX_LEN) return nameOnly;

  const fallbackPrefix = lang === 'pt' ? ' | Octis' : ' | Octis';
  return `${cleanName.slice(0, MAX_LEN - fallbackPrefix.length).trim()}${fallbackPrefix}`;
}

function normalizeBuildingSeoDescription(
  raw: string,
  b: BuildingDetail,
  lang: 'pt' | 'en'
): string {
  const MAX_LEN = 158;
  let text = raw.replace(/\s+/g, ' ').trim();
  if (text.length <= MAX_LEN) return text;

  // 1. Tighten recurring verbose boilerplate cleanly while keeping full meaning and CTA
  if (lang === 'pt') {
    text = text
      .replace(/\s*Assessoria Octis Real Estate\.?$/i, ' Consulte a Octis.')
      .replace(/^Ficha técnica, (\d+ )?fotos e planta do /i, 'Galpão ')
      .replace(/^Ficha técnica e planta do /i, 'Galpão ')
      .replace(/^Ficha técnica do /i, '')
      .replace(/, classificação /gi, ', Classe ')
      .replace(/ de área bruta locável/gi, ' ABL')
      .replace(/ de ABL/gi, ' ABL')
      .replace(/pé-direito /gi, 'PD ')
      .replace(/\s*\(Fulwood\)/g, '')
      .replace(/\s*\(fração [^)]+\)\s*\/\s*/gi, ' / ')
      .replace(/\s+—\s+/g, ' - ')
      .replace(/\s+/g, ' ')
      .trim();
  } else {
    text = text
      .replace(/\s*Octis Real Estate advisory\.?$/i, ' Contact Octis.')
      .replace(/^Technical profile, (\d+ )?photos, and site plan of /i, '')
      .replace(/^Technical profile and site plan of /i, '')
      .replace(/^Technical profile of /i, '')
      .replace(/ clear ceiling height/gi, ' clear height')
      .replace(/ clear height/gi, ' clear')
      .replace(/ slab load/gi, ' floor')
      .replace(/\s*\(Fulwood\)/g, '')
      .replace(/\s*\(fund share\)\s*\/\s*/gi, ' / ')
      .replace(/\s+—\s+/g, ' - ')
      .replace(/\s+/g, ' ')
      .trim();
  }

  if (text.length <= MAX_LEN) return text;

  // 2. Structured fallback built directly from the building's core specs + CTA (never mid-word cut)
  const isLogistics = b.assetType === 'logistics';
  const loc =
    b.neighborhood && b.neighborhood.toLowerCase() !== b.city.toLowerCase()
      ? `${b.neighborhood}, ${b.city}/${b.state}`
      : `${b.city}/${b.state}`;
  const area = (lang === 'pt' ? b.areaRangeSummaryPt : b.areaRangeSummaryEn)
    .replace(/\s*\([^)]*\)/g, '')
    .trim();

  const candidate =
    lang === 'pt'
      ? isLogistics
        ? `Galpão logístico ${b.name} (${loc}): ${area}. Consulte ficha técnica, módulos e disponibilidade com a Octis.`
        : `Alugar escritório no ${b.name} (${loc}): ${area}. Consulte ficha técnica, plantas e disponibilidade com a Octis.`
      : isLogistics
        ? `${b.name} logistics park (${loc}): ${area}. Check specs, available modules, and lease terms with Octis.`
        : `Lease office space at ${b.name} (${loc}): ${area}. Check specs, floorplans, and availability with Octis.`;

  if (candidate.length <= MAX_LEN) return candidate;

  const shortCandidate =
    lang === 'pt'
      ? isLogistics
        ? `${b.name} (${b.city}/${b.state}): ficha técnica, módulos e disponibilidade de locação. Consulte a Octis.`
        : `${b.name} (${b.neighborhood}, ${b.city}): ficha técnica, plantas e disponibilidade. Consulte a Octis.`
      : isLogistics
        ? `${b.name} (${b.city}/${b.state}): logistics specs, modules, and leasing availability. Contact Octis.`
        : `${b.name} (${b.neighborhood}, ${b.city}): office specs, floorplans, and leasing terms. Contact Octis.`;

  return shortCandidate.length <= MAX_LEN
    ? shortCandidate
    : `${shortCandidate.slice(0, MAX_LEN - 1).trim()}.`;
}

export function applyBuildingEnrichments(buildings: BuildingDetail[]): BuildingDetail[] {
  return buildings.map((b) => {
    const enrichment = buildingEnrichments[b.slug];

    let nextImages = b.images;
    let nextSpecs = b.specs;
    let nextHighlightsPt = b.highlightsPt;
    let nextHighlightsEn = b.highlightsEn;

    if (enrichment) {
      // Insert the new photo right before the first floorplan image (or at the end if all are photos)
      const alreadyHasImage = b.images.some((img) => img.src === enrichment.extraImage.src);
      if (!alreadyHasImage) {
        const firstFloorplanIdx = b.images.findIndex((img) => img.category === 'floorplan');
        if (firstFloorplanIdx >= 0) {
          nextImages = [
            ...b.images.slice(0, firstFloorplanIdx),
            enrichment.extraImage,
            ...b.images.slice(firstFloorplanIdx),
          ];
        } else {
          nextImages = [...b.images, enrichment.extraImage];
        }
      }

      if (enrichment.extraSpecs) {
        nextSpecs = [...b.specs, ...enrichment.extraSpecs];
      }
      if (enrichment.extraHighlightsPt) {
        nextHighlightsPt = [...b.highlightsPt, ...enrichment.extraHighlightsPt];
      }
      if (enrichment.extraHighlightsEn) {
        nextHighlightsEn = [...b.highlightsEn, ...enrichment.extraHighlightsEn];
      }
    }

    return {
      ...b,
      seoTitlePt: normalizeBuildingSeoTitle(b.seoTitlePt, b, 'pt'),
      seoTitleEn: normalizeBuildingSeoTitle(b.seoTitleEn, b, 'en'),
      seoDescriptionPt: normalizeBuildingSeoDescription(b.seoDescriptionPt, b, 'pt'),
      seoDescriptionEn: normalizeBuildingSeoDescription(b.seoDescriptionEn, b, 'en'),
      images: nextImages,
      specs: nextSpecs,
      highlightsPt: nextHighlightsPt,
      highlightsEn: nextHighlightsEn,
    };
  });
}
