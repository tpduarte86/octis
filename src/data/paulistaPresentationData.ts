export type PresentationBuildingClass = 'AAA' | 'A' | 'BB' | 'B';

export interface PresentationMediaItem {
  src: string;
  caption: string;
}

export interface ImplantationFloorEntry {
  floor: number; // 1-based floor number inside the tower elevation
  areaM2: number;
  floorplateM2?: number; // Full typical floor area when partially occupied (e.g. 250 of 500 m2)
  note?: string;
}

export interface ImplantationScenario {
  id: string;
  label: string;
  summaryLine: string; // Compact text for comparative table & KPIs
  contiguityLabel: string;
  flexibleBlock?: boolean; // True when exact floors are tenant-selectable in a 100% vacant tower
  floors: ImplantationFloorEntry[];
  footnote?: string;
}

export interface ImplantationPlan {
  totalBuildingFloors: number;
  shortLabel: string; // Concise line shown in comparative table
  scenarios: ImplantationScenario[];
}

export interface PresentationBuilding {
  index: number;
  slug: string;
  name: string;
  street: string;
  number: string;
  neighborhood: string;
  buildingClass: PresentationBuildingClass;
  availableAreaM2: number;
  vacantAreaM2: number;
  offeredAreaM2: number;
  vacancyRatePct: number;
  askingRentM2: number | null; // null when 0 in spreadsheet (sob consulta)
  condoM2: number | null; // null when 0 in spreadsheet (nao informado / monousuario)
  iptuM2: number | null; // null when 0 in spreadsheet (nao informado)
  totalM2: number; // exact value from spreadsheet
  totalNote?: string;
  // Architectural & technical context
  floors: string;
  typicalFloorplate: string;
  divisibility: string;
  deliveryOrRetrofit: string;
  metroAccess: string;
  certification?: string;
  highlights: string[];
  summary: string;
  // Local verified media
  photos: PresentationMediaItem[];
  floorplans: PresentationMediaItem[];
  // Optional existing Octis detail route
  octisDetailSlug?: string;
  // Schematic proportions for buildings without public floorplan image
  schematicLayout?: {
    shape: 'rect' | 'l-shape' | 'twin-wing';
    modules: number;
    corePosition: 'center' | 'side';
    typicalSqm: string;
    note: string;
  };
  // Confirmed floor-by-floor implantation / stacking plan
  implantationPlan?: ImplantationPlan;
}

export const PAULISTA_STUDY_META = {
  route: '/estudos/paulista-2000m2',
  title: 'Pesquisa de Mercado · Região Paulista (acima de 2.000 m²)',
  subtitle:
    'Levantamento de edifícios corporativos com disponibilidade próxima ou superior a 2.000 m² no eixo Avenida Paulista, Jardins, Consolação e Bela Vista.',
  regionLabel: 'Região Paulista · São Paulo (SP)',
  targetAreaM2: 2000,
  updatedLabel: 'Dezembro de 2026',
  advisorName: 'Thiago Duarte · Octis Real Estate',
  advisorPhone: '+55 (11) 99541-8189',
  advisorEmail: 'contato@octis.com.br',
  whatsappNumber: '5511995418189',
};

export const PAULISTA_PRESENTATION_BUILDINGS: PresentationBuilding[] = [
  {
    index: 1,
    slug: 'passeio-paulista',
    name: 'Passeio Paulista',
    street: 'Rua da Consolação',
    number: '1601',
    neighborhood: 'Consolação',
    buildingClass: 'AAA',
    availableAreaM2: 1958,
    vacantAreaM2: 1958,
    offeredAreaM2: 0,
    vacancyRatePct: 4.21,
    askingRentM2: 160,
    condoM2: 32.06,
    iptuM2: 13.97,
    totalM2: 206.03,
    floors: '21 pavimentos',
    typicalFloorplate: '1.876 m² (torre) a 3.751 m² (embasamento)',
    divisibility: 'Laje única contínua ou módulos amplos',
    deliveryOrRetrofit: 'Entrega 2022',
    metroAccess: 'Metrô Paulista (L4-Amarela) e Consolação (L2-Verde)',
    certification: 'LEED Gold & Fitwel',
    highlights: [
      'Único ativo Classe AAA da seleção, com baixa vacância (4,21%)',
      'Lajes horizontais amplas que permitem consolidar cerca de 2.000 m² em um único pavimento',
      'Projeto Aflalo/Gasperini com certificação LEED Gold e Fitwel',
    ],
    summary:
      'Referência contemporânea do eixo Paulista e Consolação, combinando lajes amplas sem barreiras internas, terraços nas extremidades e acesso imediato às linhas Verde e Amarela do metrô.',
    photos: [
      {
        src: '/images/edificios/passeio-paulista/passeio-paulista-consolacao-fachada-edificio-corporativo-sao-paulo.jpg',
        caption: 'Fachada corporativa na Rua da Consolação, 1601',
      },
      {
        src: '/images/edificios/passeio-paulista/passeio-paulista-consolacao-perspectiva-torre-corporativa-sao-paulo.jpg',
        caption: 'Perspectiva da torre corporativa',
      },
      {
        src: '/images/edificios/passeio-paulista/passeio-paulista-consolacao-arquitetura-lajes-corporativas-sao-paulo.jpg',
        caption: 'Arquitetura e iluminação natural das lajes',
      },
      {
        src: '/images/edificios/passeio-paulista/passeio-paulista-consolacao-areas-comuns-escritorio-sao-paulo.jpg',
        caption: 'Áreas comuns e fachada ativa no térreo',
      },
    ],
    floorplans: [
      {
        src: '/images/pesquisas/paulista-2000/passeio-paulista/planta-1.png',
        caption: 'Planta Zona Alta (15º ao 21º pavimento) com núcleo excêntrico e terraços',
      },
      {
        src: '/images/pesquisas/paulista-2000/passeio-paulista/planta-2.png',
        caption: 'Planta Zona Baixa (1º e 2º pavimentos) com átrio central',
      },
    ],
    octisDetailSlug: 'passeio-paulista',
    implantationPlan: {
      totalBuildingFloors: 21,
      shortLabel: '11º andar (1.957 m²)',
      scenarios: [
        {
          id: 'single-floor',
          label: '11º andar (laje única)',
          summaryLine: '11º andar · 1.957 m² em pavimento único',
          contiguityLabel: 'Laje única contínua',
          floors: [
            { floor: 11, areaM2: 1957, floorplateM2: 1957, note: 'Laje inteira exclusiva' },
          ],
          footnote:
            'Única alternativa do levantamento que concentra praticamente 2.000 m² em um único pavimento sem deslocamento vertical interno.',
        },
      ],
    },
  },
  {
    index: 2,
    slug: 'inspira-pamplona',
    name: 'Inspira Pamplona',
    street: 'Rua Pamplona',
    number: '793',
    neighborhood: 'Jardim Paulista',
    buildingClass: 'A',
    availableAreaM2: 5626,
    vacantAreaM2: 5626,
    offeredAreaM2: 0,
    vacancyRatePct: 55.1,
    askingRentM2: 185,
    condoM2: 21.0,
    iptuM2: 11.0,
    totalM2: 217.0,
    floors: '16 pavimentos',
    typicalFloorplate: '456 m² a 742 m² por andar',
    divisibility: '1 conjunto por andar (ocupação multiandar contígua)',
    deliveryOrRetrofit: 'Entrega 2025',
    metroAccess: 'Metrô Trianon-MASP e Brigadeiro (L2-Verde)',
    certification: 'LEED Silver · Projeto Triptyque',
    highlights: [
      'Prédio recém-entregue nos Jardins com arquitetura autoral da Triptyque',
      'Disponibilidade de 5.626 m² permite ocupar múltiplos andares contíguos',
      'Ar-condicionado central VRF, gerador 100% da carga e terraços verdes',
    ],
    summary:
      'Torre boutique nova na esquina da Rua Pamplona com a Alameda Santos. Combina imagem corporativa contemporânea nos Jardins, condomínio competitivo (R$ 21/m²) e alta flexibilidade para compor 3 a 4 pavimentos contíguos.',
    photos: [
      {
        src: '/images/edificios/inspira-pamplona/inspira-pamplona-jardim-paulista-fachada-edificio-corporativo-sao-paulo.jpg',
        caption: 'Fachada Triptyque na Rua Pamplona, 793',
      },
      {
        src: '/images/edificios/inspira-pamplona/inspira-pamplona-jardim-paulista-perspectiva-torre-corporativa-sao-paulo.jpg',
        caption: 'Perspectiva da torre com varandas arborizadas',
      },
      {
        src: '/images/edificios/inspira-pamplona/inspira-pamplona-jardim-paulista-arquitetura-lajes-corporativas-sao-paulo.jpg',
        caption: 'Integração com os Jardins e acesso principal',
      },
      {
        src: '/images/edificios/inspira-pamplona/inspira-pamplona-jardim-paulista-areas-comuns-escritorio-sao-paulo.jpg',
        caption: 'Áreas comuns e especificações corporativas',
      },
    ],
    floorplans: [],
    octisDetailSlug: 'inspira-pamplona',
    schematicLayout: {
      shape: 'rect',
      modules: 1,
      corePosition: 'side',
      typicalSqm: '456 a 742 m² / andar',
      note: 'Laje boutique contínua com terraços perimetrais. Planta técnica em DWG disponível sob solicitação para estudo de test-fit.',
    },
    implantationPlan: {
      totalBuildingFloors: 16,
      shortLabel: '2º ao 5º (700 m²) ou 5º ao 9º (500 m²)',
      scenarios: [
        {
          id: 'band-2-5',
          label: '2º ao 5º andar (700 m²/andar)',
          summaryLine: '2º ao 5º andar · 4 andares de 700 m² (2.800 m²)',
          contiguityLabel: 'Andares contíguos · Embasamento',
          floors: [
            { floor: 5, areaM2: 700, floorplateM2: 700, note: 'Laje inteira' },
            { floor: 4, areaM2: 700, floorplateM2: 700, note: 'Laje inteira' },
            { floor: 3, areaM2: 700, floorplateM2: 700, note: 'Laje inteira' },
            { floor: 2, areaM2: 700, floorplateM2: 700, note: 'Laje inteira' },
          ],
          footnote:
            'Faixa de lajes maiores (700 m² por andar): 3 andares já somam 2.100 m² e o bloco completo do 2º ao 5º totaliza 2.800 m². Também disponível faixa do 5º ao 9º andar com 500 m² cada.',
        },
        {
          id: 'band-5-9',
          label: '5º ao 9º andar (500 m²/andar)',
          summaryLine: '5º ao 9º andar · 5 andares de 500 m² (2.500 m²)',
          contiguityLabel: 'Andares contíguos · Torre',
          floors: [
            { floor: 9, areaM2: 500, floorplateM2: 500, note: 'Laje inteira' },
            { floor: 8, areaM2: 500, floorplateM2: 500, note: 'Laje inteira' },
            { floor: 7, areaM2: 500, floorplateM2: 500, note: 'Laje inteira' },
            { floor: 6, areaM2: 500, floorplateM2: 500, note: 'Laje inteira' },
            { floor: 5, areaM2: 500, floorplateM2: 500, note: 'Laje inteira' },
          ],
          footnote:
            'Faixa de pavimentos mais altos (500 m² por andar): 4 andares entregam exatos 2.000 m² e o bloco completo do 5º ao 9º soma 2.500 m². Também disponível faixa do 2º ao 5º andar com 700 m² cada.',
        },
      ],
    },
  },
  {
    index: 3,
    slug: 'sao-luis-gonzaga',
    name: 'São Luís Gonzaga',
    street: 'Avenida Paulista',
    number: '2300',
    neighborhood: 'Consolação',
    buildingClass: 'A',
    availableAreaM2: 2416,
    vacantAreaM2: 2416,
    offeredAreaM2: 0,
    vacancyRatePct: 5.1,
    askingRentM2: 135,
    condoM2: 27.58,
    iptuM2: null,
    totalM2: 162.76,
    totalNote: 'IPTU não discriminado na base (verificar incidência na proposta)',
    floors: '24 pavimentos',
    typicalFloorplate: '1.973 m² (84,5 m x 24,6 m)',
    divisibility: 'Até 4 salões autônomos por pavimento (~450 a 500 m²)',
    deliveryOrRetrofit: 'Entrega 2000',
    metroAccess: 'Ao lado do Metrô Consolação (L2) e Paulista (L4)',
    highlights: [
      'Endereço de prestígio direto na Avenida Paulista, esquina com Haddock Lobo',
      'Laje ampla de ~1.973 m² com pilares perimetrais, 17 elevadores sociais e heliponto',
      'Vacância reduzida (5,10%) e aluguel pedido competitivo (R$ 135/m²) para a Paulista',
    ],
    summary:
      'Um dos edifícios mais consolidados da Avenida Paulista. Oferece uma das maiores lajes contínuas da avenida (84,5 m de frente), permitindo instalar uma operação de 2.000 m² em um único andar.',
    photos: [
      {
        src: '/images/pesquisas/paulista-2000/sao-luis-gonzaga/foto-1.webp',
        caption: 'Fachada na Avenida Paulista, 2300',
      },
      {
        src: '/images/pesquisas/paulista-2000/sao-luis-gonzaga/foto-2.webp',
        caption: 'Pórtico de acesso e fachada em aço e vidro',
      },
      {
        src: '/images/pesquisas/paulista-2000/sao-luis-gonzaga/foto-3.webp',
        caption: 'Vista interna da laje corporativa',
      },
      {
        src: '/images/pesquisas/paulista-2000/sao-luis-gonzaga/foto-4.webp',
        caption: 'Amplitude do pavimento tipo',
      },
    ],
    floorplans: [
      {
        src: '/images/pesquisas/paulista-2000/sao-luis-gonzaga/planta-1.jpg',
        caption: 'Planta do pavimento tipo (84,5 m x 24,6 m · Salões 1 a 4 · Frente Av. Paulista)',
      },
    ],
    implantationPlan: {
      totalBuildingFloors: 24,
      shortLabel: '2º (1.024 m²), 17º e 18º (464 m²)',
      scenarios: [
        {
          id: 'default',
          label: '2º, 17º e 18º andares',
          summaryLine: '2º (1.024 m²) + 17º (464 m²) + 18º (464 m²)',
          contiguityLabel: '2 blocos (2º andar + duplex 17º/18º)',
          floors: [
            { floor: 18, areaM2: 464, floorplateM2: 1973, note: '1 salão corporativo' },
            { floor: 17, areaM2: 464, floorplateM2: 1973, note: '1 salão corporativo' },
            { floor: 2, areaM2: 1024, floorplateM2: 1973, note: 'Meia laje ampla' },
          ],
          footnote:
            'Composição de 1.952 m² divididos entre o 2º andar (1.024 m²) e os salões contíguos nos 17º e 18º andares (464 m² cada).',
        },
      ],
    },
  },
  {
    index: 4,
    slug: 'paulista-1650',
    name: 'Paulista 1650',
    street: 'Avenida Paulista',
    number: '1650',
    neighborhood: 'Bela Vista',
    buildingClass: 'A',
    availableAreaM2: 5543,
    vacantAreaM2: 5543,
    offeredAreaM2: 0,
    vacancyRatePct: 71.57,
    askingRentM2: 140,
    condoM2: 27.0,
    iptuM2: 15.0,
    totalM2: 182.0,
    floors: '16 pavimentos',
    typicalFloorplate: '416 m² a 552 m² por andar',
    divisibility: 'Laje open space contínua com opção de múltiplos andares',
    deliveryOrRetrofit: 'Retrofit corporativo · LEED Gold',
    metroAccess: 'Em frente ao Parque Trianon e Metrô Trianon-MASP (L2-Verde)',
    certification: 'LEED Gold',
    highlights: [
      'Localização frontal na Avenida Paulista, em frente ao Parque Trianon e ao lado do MASP',
      'Disponibilidade de 5.543 m² (71,57% vago), ampliando margem de negociação',
      'Certificação LEED Gold, piso elevado, ar-condicionado VRF e andares com terraço',
    ],
    summary:
      'Edifício Classe A certificado LEED Gold em ponto icônico da Avenida Paulista. A alta vacância atual abre espaço para negociação estruturada de carência e pacote de ocupação em 4 a 5 andares contíguos.',
    photos: [
      {
        src: '/images/pesquisas/paulista-2000/paulista-1650/foto-1.png',
        caption: 'Fachada na Avenida Paulista, 1650',
      },
      {
        src: '/images/pesquisas/paulista-2000/paulista-1650/foto-2.png',
        caption: 'Perspectiva institucional na Av. Paulista',
      },
      {
        src: '/images/pesquisas/paulista-2000/paulista-1650/foto-3.jpeg',
        caption: 'Interior e acabamento corporativo',
      },
    ],
    floorplans: [],
    schematicLayout: {
      shape: 'rect',
      modules: 1,
      corePosition: 'side',
      typicalSqm: '416 a 552 m² / andar',
      note: 'Laje open space com piso elevado e forro modular. Planta baixa oficial e DWG solicitados junto à administração para test-fit.',
    },
    implantationPlan: {
      totalBuildingFloors: 16,
      shortLabel: '1º ao 4º andar (552 m² cada)',
      scenarios: [
        {
          id: 'default',
          label: '1º ao 4º andar',
          summaryLine: '1º ao 4º andar · 4 andares contíguos de 552 m²',
          contiguityLabel: '4 andares contíguos',
          floors: [
            { floor: 4, areaM2: 552, floorplateM2: 552, note: 'Laje inteira' },
            { floor: 3, areaM2: 552, floorplateM2: 552, note: 'Laje inteira' },
            { floor: 2, areaM2: 552, floorplateM2: 552, note: 'Laje inteira' },
            { floor: 1, areaM2: 552, floorplateM2: 552, note: 'Laje inteira' },
          ],
          footnote:
            'Bloco sequencial do 1º ao 4º pavimento somando 2.208 m² com circulação vertical concentrada e fácil acesso pelo térreo.',
        },
      ],
    },
  },
  {
    index: 5,
    slug: 'citadel',
    name: 'Citadel',
    street: 'Rua Bela Cintra',
    number: '986',
    neighborhood: 'Consolação',
    buildingClass: 'A',
    availableAreaM2: 3621,
    vacantAreaM2: 2769,
    offeredAreaM2: 852,
    vacancyRatePct: 21.67,
    askingRentM2: null,
    condoM2: 26.0,
    iptuM2: 9.68,
    totalM2: 35.68,
    totalNote: 'Valor de aluguel sob consulta; total informado corresponde apenas a Condomínio + IPTU',
    floors: '15 pavimentos',
    typicalFloorplate: '852 m² por andar',
    divisibility: 'Laje única de 852 m² ou até 4 conjuntos',
    deliveryOrRetrofit: 'Retrofit integral Barzel Properties (2026)',
    metroAccess: 'A 2 quadras da Av. Paulista e Metrô Consolação / Paulista',
    highlights: [
      'Retrofit completo da Barzel Properties com nova fachada em pele de vidro e lobby renovado',
      'Lajes open space de 852 m² permitem atender 2.000 m² em 3 pavimentos contíguos',
      'Combina 2.769 m² vagos imediatos e 852 m² em oferta',
    ],
    summary:
      'Antigo Rachid Saliba totalmente modernizado pela Barzel Properties. Entrega especificações técnicas renovadas (pele de vidro, drop-off com paisagismo, VRF e elevadores novos) em travessa nobre da Paulista.',
    photos: [
      {
        src: '/images/pesquisas/paulista-2000/citadel/foto-1.webp',
        caption: 'Fachada modernizada na Rua Bela Cintra, 986',
      },
      {
        src: '/images/pesquisas/paulista-2000/citadel/foto-2.webp',
        caption: 'Hall de entrada e área de desembarque',
      },
      {
        src: '/images/pesquisas/paulista-2000/citadel/foto-5.jpg',
        caption: 'Lobby renovado com controle de acesso',
      },
      {
        src: '/images/pesquisas/paulista-2000/citadel/foto-3.webp',
        caption: 'Perspectiva dos pavimentos corporativos',
      },
    ],
    floorplans: [],
    schematicLayout: {
      shape: 'rect',
      modules: 4,
      corePosition: 'center',
      typicalSqm: '852 m² / andar',
      note: 'Pavimento open space divisível em até 4 módulos (~213 m² ou 426 m²). Planta em DWG disponível mediante consulta com o proprietário.',
    },
    implantationPlan: {
      totalBuildingFloors: 15,
      shortLabel: '10º (639 m²), 11º e 14º (852 m²)',
      scenarios: [
        {
          id: 'default',
          label: '10º, 11º e 14º andares',
          summaryLine: '10º (639 m²) + 11º (852 m²) + 14º (852 m²)',
          contiguityLabel: '2 andares contíguos + 1 andar alto',
          floors: [
            { floor: 14, areaM2: 852, floorplateM2: 852, note: 'Laje inteira' },
            { floor: 11, areaM2: 852, floorplateM2: 852, note: 'Laje inteira' },
            { floor: 10, areaM2: 639, floorplateM2: 852, note: '3/4 de laje (3 módulos)' },
          ],
          footnote:
            'Total de 2.343 m² combinando o bloco contíguo de 10º e 11º andares (1.491 m²) com a laje inteira no 14º andar (852 m²).',
        },
      ],
    },
  },
  {
    index: 6,
    slug: 'franca-303',
    name: 'Franca 303',
    street: 'Alameda Franca',
    number: '303/313',
    neighborhood: 'Jardim Paulista',
    buildingClass: 'A',
    availableAreaM2: 6064,
    vacantAreaM2: 6064,
    offeredAreaM2: 0,
    vacancyRatePct: 100.0,
    askingRentM2: 190,
    condoM2: 29.92,
    iptuM2: null,
    totalM2: 219.92,
    totalNote: 'IPTU não discriminado na base (empreendimento em fase inicial de ocupação)',
    floors: '20 pavimentos (uso misto, lajes corporativas do 2º ao 13º)',
    typicalFloorplate: '786 m² a 970 m² (lajes corporativas duplex)',
    divisibility: 'Módulos corporativos duplex com mezanino e pé-direito duplo',
    deliveryOrRetrofit: 'Projeto Jacobsen Arquitetura + Idea!Zarvos',
    metroAccess: 'Jardins · Próximo à Av. Nove de Julho e Metrô Trianon-MASP',
    highlights: [
      'Projeto assinado pela Jacobsen Arquitetura e Idea!Zarvos nos Jardins',
      'Lajes duplex com pé-direito duplo, jardins integrados e 6.064 m² disponíveis',
      'Edifício 100% disponível para sede de marca ou ocupação multiandar exclusiva',
    ],
    summary:
      'Empreendimento autoral na esquina da Alameda Franca com a Av. Nove de Julho. Destaca-se pelos pavimentos corporativos duplex com pé-direito duplo, varandas ajardinadas e fachada em grid metálico.',
    photos: [
      {
        src: '/images/pesquisas/paulista-2000/franca-303/foto-1.jpg',
        caption: 'Perspectiva da torre Franca 303 (Jacobsen Arquitetura)',
      },
      {
        src: '/images/pesquisas/paulista-2000/franca-303/foto-2.jpg',
        caption: 'Fachada em pele de vidro e estrutura metálica',
      },
      {
        src: '/images/pesquisas/paulista-2000/franca-303/foto-3.jpg',
        caption: 'Detalhe arquitetônico e terraços verdes',
      },
      {
        src: '/images/pesquisas/paulista-2000/franca-303/foto-4.jpg',
        caption: 'Embasamento e fachada ativa na Av. Nove de Julho',
      },
    ],
    floorplans: [
      {
        src: '/images/pesquisas/paulista-2000/franca-303/planta-1.jpg',
        caption: 'Planta do 4º andar (Laje corporativa com jardim de pé-direito duplo)',
      },
      {
        src: '/images/pesquisas/paulista-2000/franca-303/planta-2.jpg',
        caption: 'Planta do Pavimento Térreo (acesso pedestres, recepção e varanda)',
      },
      {
        src: '/images/pesquisas/paulista-2000/franca-303/planta-3.jpg',
        caption: 'Corte arquitetônico longitudinal (pavimentos duplex e subsolos)',
      },
    ],
  },
  {
    index: 7,
    slug: 'hassib-mofarrej-torre-a',
    name: 'Hassib Mofarrej - Torre A',
    street: 'Avenida Brigadeiro Luís Antônio',
    number: '1813',
    neighborhood: 'Bela Vista',
    buildingClass: 'A',
    availableAreaM2: 10243,
    vacantAreaM2: 10243,
    offeredAreaM2: 0,
    vacancyRatePct: 100.0,
    askingRentM2: 140,
    condoM2: null,
    iptuM2: 7.32,
    totalM2: 147.32,
    totalNote: 'Condomínio não informado na base (edifício 100% vago / potencial monousuário)',
    floors: '20 pavimentos',
    typicalFloorplate: 'Aprox. 1.200 m² por andar',
    divisibility: 'Lajes amplas ou ocupação integral da torre',
    deliveryOrRetrofit: 'Complexo corporativo em reposicionamento',
    metroAccess: 'Próximo ao Metrô Brigadeiro (L2-Verde) e eixo Paulista',
    highlights: [
      'Grande disponibilidade (10.243 m² vagos) permitindo expansão futura no mesmo endereço',
      'Aluguel pedido de R$ 140/m² e IPTU reduzido (R$ 7,32/m²)',
      'Opção de consolidação de 2.000 m² em 2 pavimentos contíguos',
    ],
    summary:
      'Torre corporativa de grande porte na Avenida Brigadeiro Luís Antônio, a poucos minutos da Avenida Paulista. Os 10.243 m² disponíveis oferecem escala para operações que preveem crescimento ou sede dedicada.',
    photos: [
      {
        src: '/images/pesquisas/paulista-2000/hassib-torre-a/foto-1.png',
        caption: 'Fachada do Complexo Hassib Mofarrej - Torre A',
      },
      {
        src: '/images/pesquisas/paulista-2000/hassib-torre-a/foto-2.jpg',
        caption: 'Vista da torre na Av. Brigadeiro Luís Antônio, 1813',
      },
      {
        src: '/images/pesquisas/paulista-2000/hassib-torre-a/foto-3.jpg',
        caption: 'Embasamento e acesso corporativo',
      },
      {
        src: '/images/pesquisas/paulista-2000/hassib-torre-a/foto-4.jpg',
        caption: 'Entorno imediato na Bela Vista',
      },
    ],
    floorplans: [],
    schematicLayout: {
      shape: 'rect',
      modules: 2,
      corePosition: 'center',
      typicalSqm: '~1.200 m² / andar',
      note: 'Laje ampla com núcleo central de elevadores. Planta detalhada e condições de condomínio sob confirmação direta com o proprietário.',
    },
  },
  {
    index: 8,
    slug: 'hassib-mofarrej-torre-b',
    name: 'Hassib Mofarrej - Torre B',
    street: 'Avenida Brigadeiro Luís Antônio',
    number: '1827',
    neighborhood: 'Bela Vista',
    buildingClass: 'A',
    availableAreaM2: 14804,
    vacantAreaM2: 14804,
    offeredAreaM2: 0,
    vacancyRatePct: 100.0,
    askingRentM2: 140,
    condoM2: null,
    iptuM2: 7.32,
    totalM2: 147.32,
    totalNote: 'Condomínio não informado na base (edifício 100% vago / potencial monousuário)',
    floors: '21 pavimentos',
    typicalFloorplate: 'Aprox. 718 m² por andar',
    divisibility: 'Andares inteiros contíguos ou locação de bloco corporativo',
    deliveryOrRetrofit: 'Retrofit / Entrega 2026',
    metroAccess: 'Próximo ao Metrô Brigadeiro (L2-Verde) e Av. Paulista',
    highlights: [
      'Maior volume de área disponível do estudo (14.804 m² vagos)',
      'Condições equivalentes à Torre A (aluguel pedido R$ 140/m² e IPTU R$ 7,32/m²)',
      'Permite compor 2.000 m² em 3 pavimentos inteiros com sobra de expansão',
    ],
    summary:
      'Torre B do complexo Hassib Mofarrej na Av. Brigadeiro Luís Antônio, 1827. Reúne quase 15 mil m² de estoque novo/modernizado, sendo alternativa relevante para negociações de médio e longo prazo.',
    photos: [
      {
        src: '/images/pesquisas/paulista-2000/hassib-torre-b/foto-1.webp',
        caption: 'Fachada do Hassib Mofarrej - Torre B (Av. Brigadeiro, 1827)',
      },
      {
        src: '/images/pesquisas/paulista-2000/hassib-torre-b/foto-2.webp',
        caption: 'Perspectiva da Torre B',
      },
      {
        src: '/images/pesquisas/paulista-2000/hassib-torre-b/foto-3.webp',
        caption: 'Áreas internas e infraestrutura',
      },
      {
        src: '/images/pesquisas/paulista-2000/hassib-torre-b/foto-4.webp',
        caption: 'Vista da fachada e entorno',
      },
    ],
    floorplans: [],
    schematicLayout: {
      shape: 'rect',
      modules: 1,
      corePosition: 'side',
      typicalSqm: '~718 m² / andar',
      note: 'Pavimento corporativo de 718 m² com 21 andares disponíveis. Planta técnica em DWG sob solicitação para test-fit.',
    },
  },
  {
    index: 9,
    slug: 'bela-cintra-445',
    name: 'Bela Cintra',
    street: 'Rua Bela Cintra',
    number: '445',
    neighborhood: 'Consolação',
    buildingClass: 'B',
    availableAreaM2: 3961,
    vacantAreaM2: 3961,
    offeredAreaM2: 0,
    vacancyRatePct: 100.0,
    askingRentM2: 76,
    condoM2: null,
    iptuM2: 10.28,
    totalM2: 86.02,
    totalNote: 'Condomínio não informado na base (perfil monousuário / gestão direta)',
    floors: '13 pavimentos',
    typicalFloorplate: '268 m² a 284 m² por andar',
    divisibility: 'Prédio inteiro monousuário ou conjunto de pavimentos',
    deliveryOrRetrofit: 'Retrofit integral 2015',
    metroAccess: 'Próximo ao Metrô Higienópolis-Mackenzie (L4-Amarela) e Rua da Consolação',
    highlights: [
      'Aluguel pedido bastante competitivo (R$ 76/m²) em edifício retrofitado',
      'Perfil monousuário (3.961 m² vagos) com cobertura utilizável e estacionamento próprio',
      'Planta técnica completa disponível (térreo, pavimento tipo e cobertura)',
    ],
    summary:
      'Edifício corporativo retrofitado na Rua Bela Cintra, 445, com ar-condicionado central e piso elevado. Funciona bem para empresas que priorizam custo baixo de ocupação e exclusividade de prédio inteiro.',
    photos: [
      {
        src: '/images/pesquisas/paulista-2000/bela-cintra-445/foto-1.webp',
        caption: 'Fachada do Edifício Bela Cintra, 445',
      },
      {
        src: '/images/pesquisas/paulista-2000/bela-cintra-445/foto-2.webp',
        caption: 'Vista da fachada e acesso pela Rua Bela Cintra',
      },
      {
        src: '/images/pesquisas/paulista-2000/bela-cintra-445/foto-3.webp',
        caption: 'Pavimento corporativo interno',
      },
      {
        src: '/images/pesquisas/paulista-2000/bela-cintra-445/foto-4.webp',
        caption: 'Acabamentos e circulação interna',
      },
    ],
    floorplans: [
      {
        src: '/images/pesquisas/paulista-2000/bela-cintra-445/planta-1.webp',
        caption: 'Planta arquitetônica completa (Térreo, Pavimento Tipo 1/11 e Cobertura)',
      },
    ],
    implantationPlan: {
      totalBuildingFloors: 13,
      shortLabel: '9 andares × 284 m² (2.556 m²)',
      scenarios: [
        {
          id: 'default',
          label: '9 andares contíguos (284 m² cada)',
          summaryLine: '9 andares × 284 m² = 2.556 m²',
          contiguityLabel: 'Bloco contíguo · Andares a definir',
          flexibleBlock: true,
          floors: [
            { floor: 11, areaM2: 284, floorplateM2: 284, note: 'Laje tipo (sugestão de bloco)' },
            { floor: 10, areaM2: 284, floorplateM2: 284, note: 'Laje tipo' },
            { floor: 9, areaM2: 284, floorplateM2: 284, note: 'Laje tipo' },
            { floor: 8, areaM2: 284, floorplateM2: 284, note: 'Laje tipo' },
            { floor: 7, areaM2: 284, floorplateM2: 284, note: 'Laje tipo' },
            { floor: 6, areaM2: 284, floorplateM2: 284, note: 'Laje tipo' },
            { floor: 5, areaM2: 284, floorplateM2: 284, note: 'Laje tipo' },
            { floor: 4, areaM2: 284, floorplateM2: 284, note: 'Laje tipo' },
            { floor: 3, areaM2: 284, floorplateM2: 284, note: 'Laje tipo' },
          ],
          footnote:
            'Edifício 100% vago permitindo escolher a faixa de 9 andares contíguos (284 m² cada, total de 2.556 m²) ou negociar a ocupação integral do prédio.',
        },
      ],
    },
  },
  {
    index: 10,
    slug: 'maksoud-office',
    name: 'Maksoud Office',
    street: 'Rua Manuel Dutra',
    number: '225',
    neighborhood: 'Bela Vista',
    buildingClass: 'B',
    availableAreaM2: 4368,
    vacantAreaM2: 4368,
    offeredAreaM2: 0,
    vacancyRatePct: 100.0,
    askingRentM2: 80,
    condoM2: null,
    iptuM2: 8.82,
    totalM2: 88.82,
    totalNote: 'Condomínio não informado na base (edifício 100% vago / perfil monousuário)',
    floors: '9 pavimentos',
    typicalFloorplate: '498 m² por andar',
    divisibility: '1 conjunto por andar (9 andares disponíveis)',
    deliveryOrRetrofit: 'Entrega 1996',
    metroAccess: 'Bela Vista · Acesso rápido à Av. Brigadeiro Luís Antônio e Av. 9 de Julho',
    highlights: [
      'Edifício de 4.368 m² 100% vago, com aluguel pedido de R$ 80/m²',
      'Lajes de ~498 m² permitem estruturar 2.000 m² em 4 pavimentos contíguos',
      'Conta com piso elevado, gerador e fachada em pele de vidro',
    ],
    summary:
      'Prédio corporativo Classe B na Bela Vista com bom custo-benefício para operações administrativas, back-office ou sedes que buscam exclusividade vertical com aluguel abaixo de R$ 90/m².',
    photos: [
      {
        src: '/images/pesquisas/paulista-2000/maksoud-office/foto-1.webp',
        caption: 'Fachada do Maksoud Office na Rua Manuel Dutra, 225',
      },
      {
        src: '/images/pesquisas/paulista-2000/maksoud-office/foto-2.webp',
        caption: 'Perspectiva da fachada em pele de vidro',
      },
      {
        src: '/images/pesquisas/paulista-2000/maksoud-office/foto-3.webp',
        caption: 'Acesso principal e térreo',
      },
      {
        src: '/images/pesquisas/paulista-2000/maksoud-office/foto-4.webp',
        caption: 'Detalhes estruturais do empreendimento',
      },
    ],
    floorplans: [],
    schematicLayout: {
      shape: 'rect',
      modules: 1,
      corePosition: 'side',
      typicalSqm: '497 m² / andar',
      note: '1 conjunto exclusivo por pavimento (9 andares). Planta em DWG disponível sob solicitação.',
    },
    implantationPlan: {
      totalBuildingFloors: 9,
      shortLabel: '4 andares × 497 m² (1.988 m²)',
      scenarios: [
        {
          id: 'default',
          label: '4 andares contíguos (497 m² cada)',
          summaryLine: '4 andares × 497 m² = 1.988 m²',
          contiguityLabel: 'Bloco contíguo · Andares a definir',
          flexibleBlock: true,
          floors: [
            { floor: 9, areaM2: 497, floorplateM2: 497, note: 'Laje inteira (sugestão)' },
            { floor: 8, areaM2: 497, floorplateM2: 497, note: 'Laje inteira' },
            { floor: 7, areaM2: 497, floorplateM2: 497, note: 'Laje inteira' },
            { floor: 6, areaM2: 497, floorplateM2: 497, note: 'Laje inteira' },
          ],
          footnote:
            'Edifício 100% vago (9 pavimentos no total): 4 andares contíguos de 497 m² totalizam 1.988 m², com liberdade para definir os pavimentos superiores ou inferiores.',
        },
      ],
    },
  },
  {
    index: 11,
    slug: 'martinucci',
    name: 'Martinucci',
    street: 'Rua Frei Caneca',
    number: '1332',
    neighborhood: 'Consolação',
    buildingClass: 'B',
    availableAreaM2: 2310,
    vacantAreaM2: 2310,
    offeredAreaM2: 0,
    vacancyRatePct: 63.64,
    askingRentM2: 90,
    condoM2: null,
    iptuM2: 8.38,
    totalM2: 98.38,
    totalNote: 'Condomínio não informado na base (confirmar valor mensal na consulta)',
    floors: '11 pavimentos',
    typicalFloorplate: '330 m² por andar',
    divisibility: 'Até 2 conjuntos por andar (148 m² a 165 m² cada)',
    deliveryOrRetrofit: 'Entrega 1999',
    metroAccess: 'A 2 quadras da Av. Paulista e Metrô Consolação / Paulista',
    highlights: [
      'A poucos metros da Avenida Paulista e do Shopping Frei Caneca',
      'Disponibilidade de 2.310 m² (7 pavimentos) com aluguel pedido de R$ 90/m²',
      '4 elevadores sociais, ar-condicionado split individualizado e manobrista',
    ],
    summary:
      'Localização muito próxima à Avenida Paulista na Rua Frei Caneca, 1332. Indicado para empresas que precisam estar ao lado do metrô com orçamento contido, aceitando distribuição vertical em múltiplos andares de 330 m².',
    photos: [
      {
        src: '/images/pesquisas/paulista-2000/martinucci/foto-1.webp',
        caption: 'Fachada do Edifício Martinucci na Rua Frei Caneca, 1332',
      },
      {
        src: '/images/pesquisas/paulista-2000/martinucci/foto-2.png',
        caption: 'Perspectiva da torre corporativa',
      },
      {
        src: '/images/pesquisas/paulista-2000/martinucci/foto-3.png',
        caption: 'Acesso e fachada frontal',
      },
      {
        src: '/images/pesquisas/paulista-2000/martinucci/foto-4.png',
        caption: 'Vista interna e áreas de atendimento',
      },
    ],
    floorplans: [],
    schematicLayout: {
      shape: 'rect',
      modules: 2,
      corePosition: 'center',
      typicalSqm: '330 m² / andar',
      note: 'Andar divisível em 2 conjuntos (~165 m² cada). Planta técnica solicitada para estudo de ocupação multiandar.',
    },
  },
  {
    index: 12,
    slug: 'of-585',
    name: 'OF 585',
    street: 'Rua Oscar Freire',
    number: '585',
    neighborhood: 'Jardim Paulista',
    buildingClass: 'B',
    availableAreaM2: 3298,
    vacantAreaM2: 3298,
    offeredAreaM2: 0,
    vacancyRatePct: 85.69,
    askingRentM2: 130,
    condoM2: 31.5,
    iptuM2: 23.07,
    totalM2: 184.57,
    floors: '6 pavimentos',
    typicalFloorplate: 'Até 1.275 m² por andar (planta em L)',
    divisibility: 'Grandes lajes horizontais em formato L com alta incidência de luz natural',
    deliveryOrRetrofit: 'Retrofit / Entrega 2019',
    metroAccess: 'Jardins · Próximo ao Metrô Oscar Freire (L4-Amarela) e Rua Augusta',
    highlights: [
      'Endereço premium na Rua Oscar Freire, esquina com a Rua Augusta (Jardins)',
      'Lajes amplas em L permitem alocar 2.000 m² em apenas 2 pavimentos',
      'Edifício de baixa verticalização (6 andares) com planta humanizada disponível',
    ],
    summary:
      'Ativo diferenciado nos Jardins (Rua Oscar Freire, 585). Apesar da classificação B na base, entrega arquitetura contemporânea, lajes horizontais amplas e forte apelo de localização para equipes de criação, tecnologia ou varejo.',
    photos: [
      {
        src: '/images/pesquisas/paulista-2000/of-585/foto-1.webp',
        caption: 'Fachada do OF 585 na Rua Oscar Freire, 585',
      },
      {
        src: '/images/pesquisas/paulista-2000/of-585/foto-2.webp',
        caption: 'Perspectiva da esquina nos Jardins',
      },
      {
        src: '/images/pesquisas/paulista-2000/of-585/foto-3.webp',
        caption: 'Hall de entrada modernizado',
      },
      {
        src: '/images/pesquisas/paulista-2000/of-585/foto-4.webp',
        caption: 'Interior do edifício corporativo',
      },
    ],
    floorplans: [
      {
        src: '/images/pesquisas/paulista-2000/of-585/planta-1.webp',
        caption: 'Planta ilustrativa do pavimento tipo em L com sugestão de layout',
      },
    ],
  },
  {
    index: 13,
    slug: 'ouro-negro',
    name: 'Ouro Negro',
    street: 'Rua Bela Cintra',
    number: '24',
    neighborhood: 'Consolação',
    buildingClass: 'B',
    availableAreaM2: 4295,
    vacantAreaM2: 4295,
    offeredAreaM2: 0,
    vacancyRatePct: 100.0,
    askingRentM2: null,
    condoM2: null,
    iptuM2: 12.11,
    totalM2: 12.11,
    totalNote: 'Aluguel e condomínio sob consulta; total informado corresponde apenas ao IPTU',
    floors: '11 pavimentos',
    typicalFloorplate: '341 m² a 440 m² por andar',
    divisibility: 'Prédio inteiro (4.295 m²) ou blocos de andares',
    deliveryOrRetrofit: 'Entrega 1992',
    metroAccess: 'Consolação · Próximo ao Metrô Higienópolis-Mackenzie e Av. Paulista',
    highlights: [
      'Prédio corporativo integralmente disponível (4.295 m²) na Rua Bela Cintra, 24',
      'Conta com ar-condicionado central, gerador para áreas comuns e heliponto',
      'Condições comerciais abertas para negociação de pacote fechado',
    ],
    summary:
      'Edifício tradicional na Rua Bela Cintra com 11 andares e disponibilidade total. Alternativa para negociação direta de prédio inteiro ou fração relevante mediante consulta de preço e necessidade de adequação.',
    photos: [
      {
        src: '/images/pesquisas/paulista-2000/ouro-negro/foto-1.webp',
        caption: 'Fachada do Edifício Ouro Negro na Rua Bela Cintra, 24',
      },
      {
        src: '/images/pesquisas/paulista-2000/ouro-negro/foto-2.webp',
        caption: 'Vista da torre e acesso frontal',
      },
      {
        src: '/images/pesquisas/paulista-2000/ouro-negro/foto-3.jpg',
        caption: 'Acesso corporativo na Consolação',
      },
      {
        src: '/images/pesquisas/paulista-2000/ouro-negro/foto-4.jpg',
        caption: 'Detalhes das áreas comuns',
      },
    ],
    floorplans: [],
    schematicLayout: {
      shape: 'rect',
      modules: 1,
      corePosition: 'side',
      typicalSqm: '341 a 440 m² / andar',
      note: '11 pavimentos corporativos com potencial de locação integral. Planta baixa sob solicitação ao proprietário.',
    },
  },
  {
    index: 14,
    slug: 'sharp-consorcio',
    name: 'Sharp Consórcio',
    street: 'Rua Bela Cintra',
    number: '151',
    neighborhood: 'Consolação',
    buildingClass: 'B',
    availableAreaM2: 4089,
    vacantAreaM2: 4089,
    offeredAreaM2: 0,
    vacancyRatePct: 100.0,
    askingRentM2: 39,
    condoM2: null,
    iptuM2: 6.85,
    totalM2: 45.98,
    totalNote: 'Condomínio não informado na base (edifício 100% vago / monousuário)',
    floors: '15 pavimentos',
    typicalFloorplate: '195 m² a 258 m² por andar',
    divisibility: 'Prédio inteiro monousuário ou conjunto de pavimentos',
    deliveryOrRetrofit: 'Entrega 1986',
    metroAccess: 'Próximo ao Metrô Higienópolis-Mackenzie (L4) e Rua da Consolação',
    highlights: [
      'Menor valor pedido por m² de toda a pesquisa (R$ 39/m² + IPTU de R$ 6,85/m²)',
      'Edifício 100% disponível (4.089 m²) na Rua Bela Cintra, 151',
      'Recomendado apenas se o projeto comportar retrofit interno e operação distribuída em andares compactos',
    ],
    summary:
      'Opção de menor custo nominal de locação da região da Paulista/Consolação. Pela idade construtiva (1986) e lajes de ~258 m², deve ser avaliado considerando o CapEx de atualização interna.',
    photos: [
      {
        src: '/images/pesquisas/paulista-2000/sharp-consorcio/foto-1.webp',
        caption: 'Fachada do Edifício Sharp Consórcio na Rua Bela Cintra, 151',
      },
      {
        src: '/images/pesquisas/paulista-2000/sharp-consorcio/foto-2.webp',
        caption: 'Perspectiva da torre na Consolação',
      },
      {
        src: '/images/pesquisas/paulista-2000/sharp-consorcio/foto-3.webp',
        caption: 'Vista do térreo e acesso',
      },
      {
        src: '/images/pesquisas/paulista-2000/sharp-consorcio/foto-4.webp',
        caption: 'Detalhes construtivos do edifício',
      },
    ],
    floorplans: [],
    schematicLayout: {
      shape: 'rect',
      modules: 1,
      corePosition: 'side',
      typicalSqm: '195 a 258 m² / andar',
      note: '15 andares compactos com 3 elevadores sociais. Planta técnica disponível sob consulta.',
    },
    implantationPlan: {
      totalBuildingFloors: 15,
      shortLabel: '8 andares × 258 m² (2.064 m²)',
      scenarios: [
        {
          id: 'default',
          label: '8 andares contíguos (258 m² cada)',
          summaryLine: '8 andares × 258 m² = 2.064 m²',
          contiguityLabel: 'Bloco contíguo · Andares a definir',
          flexibleBlock: true,
          floors: [
            { floor: 15, areaM2: 258, floorplateM2: 258, note: 'Laje inteira (sugestão)' },
            { floor: 14, areaM2: 258, floorplateM2: 258, note: 'Laje inteira' },
            { floor: 13, areaM2: 258, floorplateM2: 258, note: 'Laje inteira' },
            { floor: 12, areaM2: 258, floorplateM2: 258, note: 'Laje inteira' },
            { floor: 11, areaM2: 258, floorplateM2: 258, note: 'Laje inteira' },
            { floor: 10, areaM2: 258, floorplateM2: 258, note: 'Laje inteira' },
            { floor: 9, areaM2: 258, floorplateM2: 258, note: 'Laje inteira' },
            { floor: 8, areaM2: 258, floorplateM2: 258, note: 'Laje inteira' },
          ],
          footnote:
            'Edifício 100% vago: bloco de 8 andares contíguos de 258 m² cada entrega 2.064 m², com faixas de pavimentos a escolher na negociação.',
        },
      ],
    },
  },
  {
    index: 15,
    slug: 'transatlantico-office-center',
    name: 'Transatlântico Office Center',
    street: 'Rua Treze de Maio',
    number: '1266',
    neighborhood: 'Bela Vista',
    buildingClass: 'B',
    availableAreaM2: 8268,
    vacantAreaM2: 8268,
    offeredAreaM2: 0,
    vacancyRatePct: 100.0,
    askingRentM2: null,
    condoM2: null,
    iptuM2: 16.94,
    totalM2: 16.94,
    totalNote: 'Aluguel e condomínio sob consulta; total informado corresponde apenas ao IPTU',
    floors: '17 pavimentos',
    typicalFloorplate: '488 m² por andar',
    divisibility: 'Andar inteiro de 488 m² ou módulos (243 vagas totais)',
    deliveryOrRetrofit: 'Modernizado 2014',
    metroAccess: 'Bela Vista · Acesso rápido à Av. Paulista, Metrô Brigadeiro e Paraíso',
    highlights: [
      'Grande estoque disponível (8.268 m²) com 4 elevadores sociais e ~243 vagas de garagem',
      'Lajes regulares de 488 m² permitem compor 2.000 m² em 4 a 5 andares',
      'Planta ilustrativa do pavimento disponível para visualização imediata',
    ],
    summary:
      'Torre corporativa de 17 pavimentos na Rua Treze de Maio, 1266, com boa proporção de vagas para a região da Paulista/Bela Vista e grande disponibilidade imediata.',
    photos: [
      {
        src: '/images/pesquisas/paulista-2000/transatlantico/foto-1.webp',
        caption: 'Fachada do Transatlântico Office Center (Rua Treze de Maio, 1266)',
      },
      {
        src: '/images/pesquisas/paulista-2000/transatlantico/foto-2.webp',
        caption: 'Hall de entrada e recepção',
      },
      {
        src: '/images/pesquisas/paulista-2000/transatlantico/foto-3.webp',
        caption: 'Vista interna de pavimento corporativo',
      },
      {
        src: '/images/pesquisas/paulista-2000/transatlantico/foto-4.webp',
        caption: 'Amplitude e iluminação dos andares',
      },
    ],
    floorplans: [
      {
        src: '/images/pesquisas/paulista-2000/transatlantico/planta-1.webp',
        caption: 'Planta ilustrativa com layout corporativo (estações, diretoria e reuniões)',
      },
    ],
  },
  {
    index: 16,
    slug: 'fujitsu',
    name: 'Fujitsu',
    street: 'Rua Treze de Maio',
    number: '1633',
    neighborhood: 'Bela Vista',
    buildingClass: 'BB',
    availableAreaM2: 4872,
    vacantAreaM2: 2913,
    offeredAreaM2: 1960,
    vacancyRatePct: 30.48,
    askingRentM2: 88,
    condoM2: 25.22,
    iptuM2: 14.36,
    totalM2: 127.33,
    floors: '14 pavimentos',
    typicalFloorplate: '681 m² a 925 m² por andar',
    divisibility: 'Laje ampla com núcleo deslocado aos fundos e 3 pilares internos',
    deliveryOrRetrofit: 'Entrega 1994 · Sistemas atualizados',
    metroAccess: 'Bela Vista · A 2 quadras da Av. Paulista e Metrô Brigadeiro (L2)',
    highlights: [
      'Excelente relação custo-benefício em Classe BB: pacote completo de R$ 127,33/m²',
      'Lajes amplas (até 925 m²) com 2.913 m² vagos imediatos + 1.960 m² em oferta',
      'Planta arquitetônica do 11º andar disponível com grande vão livre em formato chanfrado',
    ],
    summary:
      'Um dos melhores equilíbrios entre custo total (R$ 127,33/m² com condomínio e IPTU inclusos), tamanho de laje e proximidade da Avenida Paulista. Permite instalar 2.000 m² em 3 pavimentos.',
    photos: [
      {
        src: '/images/pesquisas/paulista-2000/fujitsu/foto-1.webp',
        caption: 'Fachada do Edifício Fujitsu na Rua Treze de Maio, 1633',
      },
      {
        src: '/images/pesquisas/paulista-2000/fujitsu/foto-2.webp',
        caption: 'Perspectiva da torre corporativa',
      },
      {
        src: '/images/pesquisas/paulista-2000/fujitsu/foto-3.webp',
        caption: 'Hall de entrada e controle de acesso',
      },
      {
        src: '/images/pesquisas/paulista-2000/fujitsu/foto-4.webp',
        caption: 'Pavimento corporativo interno',
      },
    ],
    floorplans: [
      {
        src: '/images/pesquisas/paulista-2000/fujitsu/planta-1.webp',
        caption: 'Planta arquitetônica do 11º andar (escala 1:125 · núcleo posterior e 4 elevadores)',
      },
    ],
  },
  {
    index: 17,
    slug: 'haddock-347',
    name: 'Haddock 347',
    street: 'Rua Haddock Lobo',
    number: '347',
    neighborhood: 'Consolação / Cerqueira César',
    buildingClass: 'BB',
    availableAreaM2: 2066,
    vacantAreaM2: 2066,
    offeredAreaM2: 0,
    vacancyRatePct: 28.81,
    askingRentM2: 100,
    condoM2: 19.0,
    iptuM2: 10.0,
    totalM2: 129.0,
    floors: '14 pavimentos',
    typicalFloorplate: '480 m² a 527 m² por andar',
    divisibility: 'Laje livre divisível em 2 conjuntos (~260 m²)',
    deliveryOrRetrofit: 'Retrofit integral 2022',
    metroAccess: 'A 1 quadra da Av. Paulista e Metrô Consolação / Paulista',
    highlights: [
      'Retrofit recente (2022) com piso elevado, ar-condicionado central e rooftop de convivência',
      'Condomínio enxuto (R$ 19/m²) e pacote completo de R$ 129/m² ao lado do metrô',
      'Disponibilidade exata para a demanda (2.066 m² vagos em ~4 pavimentos)',
    ],
    summary:
      'Edifício Classe BB totalmente retrofitado na Rua Haddock Lobo, 347. Entrega pacote completo abaixo de R$ 130/m² em uma das localizações mais valorizadas do quadrante Paulista/Consolação.',
    photos: [
      {
        src: '/images/pesquisas/paulista-2000/haddock-347/foto-1.webp',
        caption: 'Fachada retrofitada do Haddock 347 (Rua Haddock Lobo, 347)',
      },
      {
        src: '/images/pesquisas/paulista-2000/haddock-347/foto-2.webp',
        caption: 'Acesso principal em Cerqueira César',
      },
      {
        src: '/images/pesquisas/paulista-2000/haddock-347/foto-3.webp',
        caption: 'Pavimento corporativo open space',
      },
      {
        src: '/images/pesquisas/paulista-2000/haddock-347/foto-4.webp',
        caption: 'Vista interna dos andares reformados',
      },
    ],
    floorplans: [],
    schematicLayout: {
      shape: 'rect',
      modules: 2,
      corePosition: 'center',
      typicalSqm: '480 a 527 m² / andar',
      note: 'Laje livre retrofitada com piso elevado, divisível em 2 módulos (~260 m²). Planta em DWG disponível para test-fit.',
    },
    implantationPlan: {
      totalBuildingFloors: 14,
      shortLabel: '1º, 3º, 7º (500 m²) · 2º e 14º (250 m²)',
      scenarios: [
        {
          id: 'default',
          label: '1º, 2º, 3º, 7º e 14º andares',
          summaryLine: '1º, 3º e 7º (500 m²) + 2º e 14º (250 m²)',
          contiguityLabel: 'Sequência 1º ao 3º + 7º e 14º',
          floors: [
            { floor: 14, areaM2: 250, floorplateM2: 500, note: 'Meia laje (cobertura/topo)' },
            { floor: 7, areaM2: 500, floorplateM2: 500, note: 'Laje inteira' },
            { floor: 3, areaM2: 500, floorplateM2: 500, note: 'Laje inteira' },
            { floor: 2, areaM2: 250, floorplateM2: 500, note: 'Meia laje' },
            { floor: 1, areaM2: 500, floorplateM2: 500, note: 'Laje inteira' },
          ],
          footnote:
            'Soma exata de 2.000 m² em 5 pavimentos, com concentração principal no bloco contínuo de 1º, 2º e 3º andares (1.250 m²) complementado pelo 7º (500 m²) e 14º andar (250 m²).',
        },
      ],
    },
  },
];
