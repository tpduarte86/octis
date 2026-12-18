import { importedBuildingsData } from './importedBuildingsData';
import { importedBuildingsBatch2 } from './importedBuildingsBatch2';
import { sprint2BuildingsData } from './sprint2BuildingsData';
import { paulistaStudyBuildingsData } from './paulistaStudyBuildingsData';
import { marqLogisticsData } from './marqLogisticsData';
import { patriaLogisticsData } from './patriaLogisticsData';
import { fulwoodLogisticsData } from './fulwoodLogisticsData';
import { applyBuildingEnrichments } from './buildingEnrichments';

export interface BuildingImage {
  src: string;
  altPt: string;
  altEn: string;
  captionPt: string;
  captionEn: string;
  category: 'photo' | 'floorplan';
}

export interface BuildingCommercialRange {
  labelPt: string;
  labelEn: string;
  rangePt: string;
  rangeEn: string;
  notePt: string;
  noteEn: string;
}

export interface BuildingSpec {
  labelPt: string;
  labelEn: string;
  valuePt: string;
  valueEn: string;
}

export interface BuildingSuiteOption {
  namePt: string;
  nameEn: string;
  area: string;
  parking: string;
  fitoutPt: string;
  fitoutEn: string;
  availabilityPt: string;
  availabilityEn: string;
}

export interface BuildingFaq {
  questionPt: string;
  questionEn: string;
  answerPt: string;
  answerEn: string;
}

export interface BuildingDetail {
  slug: string;
  name: string;
  alternateNames?: string[];
  assetType?: 'office' | 'logistics';
  listingMode?: 'commercial' | 'profile';
  profileMetricLabelPt?: string;
  profileMetricLabelEn?: string;
  profileMetricValuePt?: string;
  profileMetricValueEn?: string;
  subtitlePt: string;
  subtitleEn: string;
  regionPt: string;
  regionEn: string;
  address: string;
  neighborhood: string;
  city: string;
  state: string;
  postalCode: string;
  architect?: string;
  classificationPt: string;
  classificationEn: string;
  areaRangeSummaryPt: string;
  areaRangeSummaryEn: string;
  packageRangeSummaryPt: string;
  packageRangeSummaryEn: string;
  seoTitlePt: string;
  seoTitleEn: string;
  seoDescriptionPt: string;
  seoDescriptionEn: string;
  overviewPt: string[];
  overviewEn: string[];
  highlightsPt: string[];
  highlightsEn: string[];
  locationHighlightsPt: string[];
  locationHighlightsEn: string[];
  specs: BuildingSpec[];
  suiteOptions: BuildingSuiteOption[];
  commercialRanges: BuildingCommercialRange[];
  commercialDisclaimerPt: string;
  commercialDisclaimerEn: string;
  images: BuildingImage[];
  faqs: BuildingFaq[];
  schemaPriceLow: number;
  schemaPriceHigh: number;
}

export const buildingsData: BuildingDetail[] = applyBuildingEnrichments([
  {
    slug: 'paulista-j-safra-corporate',
    name: 'Paulista J. Safra Corporate',
    alternateNames: [
      'J. Safra Corporate Paulista',
      'JSafra Paulista',
      'Edifício J. Safra Paulista',
      'Safra Paulista',
      'Avenida Paulista, 1063',
    ],
    assetType: 'office',
    listingMode: 'profile',
    profileMetricLabelPt: 'Padrão & Arquitetura',
    profileMetricLabelEn: 'Class & Architecture',
    profileMetricValuePt: 'Triple A · LEED Gold · Aflalo/Gasperini',
    profileMetricValueEn: 'Triple-A · LEED Gold · Aflalo/Gasperini',
    subtitlePt:
      'Torre corporativa Triple A na Av. Paulista, 1063 (esquina com Al. Campinas), com certificação LEED Gold, lajes de 856 a 925 m² em vão livre de 20 m e arquitetura Aflalo/Gasperini',
    subtitleEn:
      'Triple-A corporate tower at Av. Paulista, 1063 (corner of Al. Campinas) with LEED Gold certification, 856–925 sqm column-free plates (20 m span), and Aflalo/Gasperini architecture',
    regionPt: 'Avenida Paulista · Bela Vista · Jardins',
    regionEn: 'Paulista Avenue · Bela Vista · Jardins',
    address: 'Avenida Paulista, 1063',
    neighborhood: 'Bela Vista',
    city: 'São Paulo',
    state: 'SP',
    postalCode: '01311-200',
    architect: 'aflalo/gasperini arquitetos',
    classificationPt: 'Triple A (AAA) · LEED Gold · J. Safra Properties',
    classificationEn: 'Triple-A (AAA) · LEED Gold · J. Safra Properties',
    areaRangeSummaryPt: 'Lajes tipo de 856 a 925 m² BOMA (~783 m² privativos)',
    areaRangeSummaryEn: '856 to 925 sqm BOMA floorplates (~783 sqm net)',
    packageRangeSummaryPt: '8.656 m² ABL · Vão livre >20 m · Pé-direito 3,05 m · 181 vagas',
    packageRangeSummaryEn: '8,656 sqm GLA · >20 m clear span · 3.05 m ceiling · 181 stalls',
    seoTitlePt: 'Paulista J. Safra Corporate (Av. Paulista, 1063) — Lajes Triple A | Octis',
    seoTitleEn: 'Paulista J. Safra Corporate (Av. Paulista, 1063) — Triple-A Offices | Octis',
    seoDescriptionPt:
      'Alugar laje no Paulista J. Safra Corporate (Av. Paulista, 1063, esquina Al. Campinas): Triple A LEED Gold da J. Safra Properties, lajes de 856 a 925 m², vão livre de 20 m, heliponto e plantas.',
    seoDescriptionEn:
      'Lease Triple-A offices at Paulista J. Safra Corporate (Av. Paulista, 1063): LEED Gold tower by J. Safra Properties & Aflalo/Gasperini, 856–925 sqm plates, 20 m clear span, helipad & floorplans.',
    overviewPt: [
      'Localizado na esquina icônica da Avenida Paulista, 1063 com a Alameda Campinas (Bela Vista / eixo Paulista-Jardins), o Paulista J. Safra Corporate é um dos edifícios corporativos Triple A mais exclusivos da Avenida Paulista. Desenvolvido pela J. Safra Properties e assinado pelo escritório aflalo/gasperini arquitetos (entregue em 2019), o projeto combina uma fachada curva em pele de vidro de alta performance solar com volume em pedra natural, esplanada integrada à calçada da Paulista e lobby monumental de pé-direito triplo (~11,5 a 12 metros).',
      'Com cerca de 8.560 a 8.656 m² de área locável total (15.556 m² de área construída e 74 m de altura), a torre oferece pavimentos corporativos de altíssima eficiência: lajes de 856 m² a 925 m² BOMA (aproximadamente 782 m² privativos), pé-direito livre de 3,05 metros e vão livre estrutural superior a 20 metros, sem pilares internos obstruindo a planta. A cobertura ainda conta com rooftop arborizado, pé-direito especial de 7,20 m e infraestrutura de heliponto.',
      'Certificado LEED Gold (Green Building), o edifício reúne ar-condicionado central VRF, piso elevado com estrutura metálica, forro modular, 7 elevadores (4 sociais, 1 de serviço e 2 de transição para os subsolos), 4 subsolos com 181 vagas de garagem (média de 17 a 18 vagas por laje) com manobrista, bicicletário, vestiários, geradores, automação predial (BMS) e segurança 24 horas. Pela consultoria de Tenant Representation da Octis Real Estate, sua empresa consulta disponibilidade atualizada, compara o TCO em 5 anos na Avenida Paulista e recebe estudo gratuito de test-fit.',
    ],
    overviewEn: [
      'Positioned on the landmark corner of Avenida Paulista, 1063 and Alameda Campinas in São Paulo, Paulista J. Safra Corporate is one of Paulista Avenue’s most refined Triple-A boutique towers. Developed by J. Safra Properties and designed by aflalo/gasperini arquitetos (completed in 2019), the building pairs a curved solar-control glass volume with natural stone cladding, an urban esplanade, and a dramatic ~11.5–12 m triple-height lobby.',
      'Spanning approximately 8,560 to 8,656 sqm of total leasable area (15,556 sqm built area, 74 m height), the tower delivers highly efficient corporate floorplates of 856 to 925 sqm BOMA (~782 sqm net usable), 3.05 m clear ceiling height, and a structural column-free span exceeding 20 meters. The crown features a landscaped rooftop terrace, a 7.20 m top-floor volume, and helipad infrastructure.',
      'LEED Gold certified, the asset integrates central VRF air conditioning, steel-structure raised flooring, modular ceilings, 7 elevators (4 passenger, 1 service, and 2 garage shuttle lifts), 4 basement levels totaling 181 parking spaces (~17–18 stalls per floor) with valet service, bike storage, locker rooms, backup generators, BMS automation, and 24/7 security. Octis Real Estate advises occupiers on live availability, 5-year TCO benchmarking, and complimentary test-fits.',
    ],
    highlightsPt: [
      'Endereço troféu na esquina da Av. Paulista, 1063 com a Alameda Campinas, ao lado da Estação Trianon-MASP (Linha 2-Verde)',
      'Desenvolvimento J. Safra Properties com arquitetura autoral aflalo/gasperini (entregue em 2019) e fachada curva em pele de vidro',
      'Certificação ambiental LEED Gold (Green Building) com vidros de alto desempenho térmico e acústico',
      'Lajes corporativas Triple A de 856 a 925 m² BOMA com vão livre estrutural superior a 20 metros e pé-direito livre de 3,05 m',
      'Lobby monumental com pé-direito triplo (~11,5 a 12 m), esplanada aberta para a Paulista e preservação da calçada Burle Marx na Al. Campinas',
      '7 elevadores no total (4 sociais, 1 de serviço e 2 de transição para garagem) e 4 subsolos com 181 vagas (17 a 18 vagas/laje) com manobrista',
      'Ar-condicionado central VRF, piso elevado metálico, geradores, automação BMS, bicicletário, vestiários, rooftop arborizado e heliponto',
    ],
    highlightsEn: [
      'Trophy corner at Av. Paulista, 1063 and Alameda Campinas, steps from Trianon-MASP Metro Station (Line 2-Green)',
      'Developed by J. Safra Properties with signature architecture by aflalo/gasperini (2019) and curved solar-control glazing',
      'LEED Gold Green Building certification with high-performance thermal and acoustic facade engineering',
      'Triple-A floorplates from 856 to 925 sqm BOMA featuring a >20 m column-free span and 3.05 m clear ceiling height',
      'Monumental ~11.5–12 m triple-height corner lobby, landscaped urban esplanade, and preserved Burle Marx sidewalk on Al. Campinas',
      '7 elevators (4 passenger, 1 service, 2 basement transfer lifts) and 4 underground parking levels with 181 spaces (~17–18/floor) and valet',
      'Central VRF HVAC, steel raised flooring, backup generators, BMS automation, bike storage, locker rooms, rooftop terrace, and helipad',
    ],
    locationHighlightsPt: [
      'Avenida Paulista, 1063 — esquina com a Alameda Campinas, no quadrilátero nobre entre Trianon-MASP e Brigadeiro',
      'A cerca de 2 minutos a pé da Estação Trianon-MASP (Metrô Linha 2-Verde) e próximo à ciclovia central da Av. Paulista',
      'Vizinho ao Shopping Cidade São Paulo, Parque Trianon, MASP, hotéis executivos dos Jardins e principais sedes bancárias',
      'Conexão viária imediata com a Alameda Campinas, Rua Pamplona, Av. Brigadeiro Luís Antônio, Av. 9 de Julho e Av. Rebouças',
    ],
    locationHighlightsEn: [
      'Avenida Paulista, 1063 — corner of Alameda Campinas in the prime Trianon-MASP to Brigadeiro stretch',
      'Approx. 2-minute walk to Trianon-MASP Subway Station (Line 2-Green) and right on the Paulista Avenue cycling corridor',
      'Adjacent to Shopping Cidade São Paulo, Parque Trianon, MASP museum, Jardins executive hotels, and major banking headquarters',
      'Immediate arterial links via Alameda Campinas, Rua Pamplona, Av. Brigadeiro Luís Antônio, Av. 9 de Julho, and Av. Rebouças',
    ],
    specs: [
      {
        labelPt: 'Endereço',
        labelEn: 'Address',
        valuePt: 'Av. Paulista, 1063 (esquina Al. Campinas) — Bela Vista / SP',
        valueEn: 'Av. Paulista, 1063 (corner Al. Campinas) — Bela Vista / SP',
      },
      {
        labelPt: 'Classificação & Certificação',
        labelEn: 'Class & Certification',
        valuePt: 'Triple A (AAA) · LEED Gold · Entregue em 2019',
        valueEn: 'Triple-A (AAA) · LEED Gold · Delivered in 2019',
      },
      {
        labelPt: 'Área Locável & Porte',
        labelEn: 'Total GLA & Scale',
        valuePt: '~8.656 m² ABL · 15.556 m² construídos · 74 m de altura',
        valueEn: '~8,656 sqm GLA · 15,556 sqm built · 74 m height',
      },
      {
        labelPt: 'Laje Corporativa & Vão Livre',
        labelEn: 'Floorplate & Clear Span',
        valuePt: '856 a 925 m² BOMA (~783 m² privativos) · Vão livre >20 m',
        valueEn: '856–925 sqm BOMA (~783 sqm net) · >20 m clear span',
      },
      {
        labelPt: 'Pé-Direito & Acabamentos',
        labelEn: 'Ceiling Height & Finishes',
        valuePt: '3,05 m livre (lobby ~12 m · cobertura 7,20 m) · Piso elevado metálico · Forro modular',
        valueEn: '3.05 m clear (lobby ~12 m · crown 7.20 m) · Metal raised floor · Modular ceiling',
      },
      {
        labelPt: 'Climatização & Energia',
        labelEn: 'HVAC & Backup Power',
        valuePt: 'Ar-condicionado Central VRF · Geradores · Automação BMS',
        valueEn: 'Central VRF HVAC · Backup generators · BMS automation',
      },
      {
        labelPt: 'Elevadores',
        labelEn: 'Elevators',
        valuePt: '7 elevadores (4 sociais, 1 serviço e 2 de transição)',
        valueEn: '7 elevators (4 passenger, 1 service, 2 shuttle lifts)',
      },
      {
        labelPt: 'Estacionamento & Mobilidade',
        labelEn: 'Parking & Active Mobility',
        valuePt: '4 subsolos · 181 vagas (~17–18/laje) com valet · Bicicletário e vestiários',
        valueEn: '4 basements · 181 stalls (~17–18/floor) with valet · Bike rack & locker rooms',
      },
      {
        labelPt: 'Diferenciais & Segurança',
        labelEn: 'Amenities & Security',
        valuePt: 'Heliponto · Rooftop arborizado · Catracas eletrônicas, CFTV e segurança 24h',
        valueEn: 'Helipad · Landscaped rooftop · Turnstiles, CCTV & 24/7 security',
      },
      {
        labelPt: 'Propriedade & Arquitetura',
        labelEn: 'Ownership & Architecture',
        valuePt: 'J. Safra Properties · Projeto aflalo/gasperini arquitetos',
        valueEn: 'J. Safra Properties · Architecture by aflalo/gasperini',
      },
    ],
    suiteOptions: [
      {
        namePt: 'Laje Corporativa Triple A Inteira',
        nameEn: 'Full Triple-A Floorplate',
        area: '856 m² a 925 m² BOMA (~783 m² privativos)',
        parking: '17 a 18 vagas por andar (com manobrista)',
        fitoutPt: 'Vão livre >20 m, pé-direito 3,05 m, piso elevado, VRF e test-fit gratuito Octis',
        fitoutEn: '>20 m clear span, 3.05 m ceiling, raised floor, VRF & free Octis test-fit',
        availabilityPt: 'Disponibilidade sob consulta',
        availabilityEn: 'Availability upon inquiry',
      },
      {
        namePt: 'Ocupação de Múltiplas Lajes / Sede Corporativa',
        nameEn: 'Multi-Floor Corporate Headquarters',
        area: '1.712 m² a 3.600+ m²',
        parking: '34 a 72+ vagas privativas no subsolo',
        fitoutPt: 'Andares contíguos Triple A na Av. Paulista com alta eficiência de layout',
        fitoutEn: 'Contiguous Triple-A floors on Paulista Avenue with ultra-efficient layouts',
        availabilityPt: 'Sob consulta junto à gestão do ativo',
        availabilityEn: 'Upon inquiry with asset management',
      },
    ],
    commercialRanges: [],
    commercialDisclaimerPt:
      'Disponibilidade de lajes, condições comerciais de locação, condomínio e IPTU no Paulista J. Safra Corporate são confirmados pela Octis Real Estate junto à J. Safra Properties antes de cada visita.',
    commercialDisclaimerEn:
      'Floorplate availability, asking rent, CAM, and IPTU at Paulista J. Safra Corporate are verified by Octis Real Estate with J. Safra Properties prior to every visit.',
    images: [
      {
        src: '/images/edificios/paulista-j-safra-corporate/paulista-j-safra-corporate-fachada-entardecer-avenida-paulista.jpg',
        altPt: 'Fachada curva envidraçada do Paulista J. Safra Corporate iluminada ao entardecer na Avenida Paulista, 1063 em São Paulo',
        altEn: 'Curved glass facade of Paulista J. Safra Corporate illuminated at dusk on Avenida Paulista, 1063 in São Paulo',
        captionPt: 'Paulista J. Safra Corporate (Av. Paulista, 1063) — Fachada curva envidraçada ao entardecer (Arquitetura: aflalo/gasperini)',
        captionEn: 'Paulista J. Safra Corporate (Av. Paulista, 1063) — Curved glass facade at dusk (Architecture: aflalo/gasperini)',
        category: 'photo',
      },
      {
        src: '/images/edificios/paulista-j-safra-corporate/paulista-j-safra-corporate-avenida-paulista-esquina-alameda-campinas.jpg',
        altPt: 'Vista diurna do Paulista J. Safra Corporate na esquina da Avenida Paulista com Alameda Campinas',
        altEn: 'Daylight view of Paulista J. Safra Corporate at the corner of Avenida Paulista and Alameda Campinas',
        captionPt: 'Esquina da Av. Paulista com a Alameda Campinas, destacando a ciclovia, a esplanada e a volumetria curva',
        captionEn: 'Corner of Paulista Avenue and Alameda Campinas showing the bike lane, urban esplanade, and curved facade',
        category: 'photo',
      },
      {
        src: '/images/edificios/paulista-j-safra-corporate/paulista-j-safra-corporate-fachada-noturna-esplanada.jpg',
        altPt: 'Perspectiva noturna do Paulista J. Safra Corporate destacando o lobby de pé-direito triplo e a esplanada iluminada',
        altEn: 'Evening view of Paulista J. Safra Corporate highlighting the triple-height lobby and illuminated esplanade',
        captionPt: 'Vista noturna da torre, lobby de pé-direito triplo (~12 m) e esplanada na esquina da Av. Paulista',
        captionEn: 'Nighttime view of the tower, ~12 m triple-height lobby, and Paulista Avenue corner plaza',
        category: 'photo',
      },
      {
        src: '/images/edificios/paulista-j-safra-corporate/paulista-j-safra-corporate-lobby-pe-direito-triplo-alameda-campinas.jpg',
        altPt: 'Embasamento, pilares monumentais do lobby e calçada histórica na Alameda Campinas do Paulista J. Safra Corporate',
        altEn: 'Monumental lobby columns, street-level plaza, and historic sidewalk on Alameda Campinas at Paulista J. Safra Corporate',
        captionPt: 'Acesso pela Alameda Campinas com pilares monumentais do lobby e preservação da calçada de Burle Marx',
        captionEn: 'Alameda Campinas frontage with monumental lobby columns and preserved Burle Marx sidewalk',
        category: 'photo',
      },
      {
        src: '/images/edificios/paulista-j-safra-corporate/paulista-j-safra-corporate-vista-aerea-esquina-paulista.jpg',
        altPt: 'Vista aérea da torre Paulista J. Safra Corporate destacando o contraste entre o volume de vidro e o volume em pedra',
        altEn: 'Aerial view of Paulista J. Safra Corporate showing the glass and natural stone architectural volumes',
        captionPt: 'Composição arquitetônica em dois volumes principais: vidro de alta performance e revestimento em pedra natural',
        captionEn: 'Dual-volume architecture combining high-performance glazing with natural stone cladding',
        category: 'photo',
      },
      {
        src: '/images/edificios/paulista-j-safra-corporate/paulista-j-safra-corporate-fachada-pedra-e-vidro.jpg',
        altPt: 'Fachada lateral e terraços técnicos em pedra natural do Paulista J. Safra Corporate voltados para a Alameda Campinas',
        altEn: 'Side facade in natural stone and glass of Paulista J. Safra Corporate overlooking Alameda Campinas',
        captionPt: 'Fachada lateral em pedra natural e vidro voltada para a arborização da Alameda Campinas',
        captionEn: 'Natural stone and glazed lateral facade facing tree-lined Alameda Campinas',
        category: 'photo',
      },
      {
        src: '/images/edificios/paulista-j-safra-corporate/paulista-j-safra-corporate-planta-laje-tipo-corporativa.jpg',
        altPt: 'Planta da laje tipo corporativa do Paulista J. Safra Corporate com vão livre superior a 20 metros e core nos fundos',
        altEn: 'Typical corporate floorplan of Paulista J. Safra Corporate showing >20 m column-free span and rear service core',
        captionPt: 'Planta da Laje Tipo (856 a 925 m² BOMA): vão livre >20 m sem pilares internos, core nos fundos e esquina curva envidraçada',
        captionEn: 'Typical Floorplate Plan (856–925 sqm BOMA): >20 m column-free span, rear core, and curved glazed corner',
        category: 'floorplan',
      },
      {
        src: '/images/edificios/paulista-j-safra-corporate/paulista-j-safra-corporate-planta-terreo-esplanada.jpg',
        altPt: 'Planta do pavimento térreo, lobby e esplanada integrada do Paulista J. Safra Corporate na Avenida Paulista, 1063',
        altEn: 'Ground floor, lobby, and urban esplanade plan of Paulista J. Safra Corporate at Avenida Paulista, 1063',
        captionPt: 'Planta do Térreo: esplanada integrada à Av. Paulista, lobby de pé-direito triplo e bateria de elevadores',
        captionEn: 'Ground Floor Plan: Paulista Avenue esplanade, triple-height lobby, and elevator bank',
        category: 'floorplan',
      },
      {
        src: '/images/edificios/paulista-j-safra-corporate/paulista-j-safra-corporate-corte-longitudinal-pavimentos.jpg',
        altPt: 'Corte longitudinal arquitetônico do Paulista J. Safra Corporate exibindo 4 subsolos, lobby triplo, andares corporativos e rooftop',
        altEn: 'Architectural longitudinal section of Paulista J. Safra Corporate showing 4 basements, triple-height lobby, office floors, and rooftop',
        captionPt: 'Corte Longitudinal: 4 subsolos (181 vagas), lobby de pé-direito triplo (~12 m), pavimentos tipo e cobertura com pé-direito de 7,20 m',
        captionEn: 'Longitudinal Section: 4 basements (181 stalls), ~12 m lobby, typical corporate floors, and 7.20 m rooftop crown',
        category: 'floorplan',
      },
    ],
    faqs: [
      {
        questionPt: 'Onde fica o Paulista J. Safra Corporate e qual metrô fica mais próximo?',
        questionEn: 'Where is Paulista J. Safra Corporate located and which metro station is closest?',
        answerPt:
          'O Paulista J. Safra Corporate está localizado na Avenida Paulista, 1063, esquina com a Alameda Campinas (Bela Vista, São Paulo), a cerca de 2 minutos a pé da Estação Trianon-MASP do Metrô (Linha 2-Verde) e vizinho ao Shopping Cidade São Paulo e ao Parque Trianon.',
        answerEn:
          'Paulista J. Safra Corporate is at Avenida Paulista, 1063, corner of Alameda Campinas in São Paulo, about a 2-minute walk from Trianon-MASP Subway Station (Line 2-Green) and right beside Shopping Cidade São Paulo and Parque Trianon.',
      },
      {
        questionPt: 'Qual é o tamanho da laje, pé-direito e número de vagas do Paulista J. Safra Corporate?',
        questionEn: 'What are the floorplate size, ceiling height, and parking count at Paulista J. Safra Corporate?',
        answerPt:
          'O edifício possui cerca de 8.656 m² de área locável total com lajes corporativas de 856 m² a 925 m² BOMA (~783 m² privativos), vão livre estrutural superior a 20 metros e pé-direito livre de 3,05 metros. São 4 subsolos com 181 vagas de estacionamento (média de 17 a 18 vagas por laje) com serviço de manobrista.',
        answerEn:
          'The tower offers ~8,656 sqm of total GLA with 856 to 925 sqm BOMA floorplates (~783 sqm net), a >20 m column-free span, and 3.05 m clear ceiling height. Four underground levels hold 181 parking spaces (~17–18 per floor) with valet service.',
      },
      {
        questionPt: 'O Paulista J. Safra Corporate tem certificação LEED, VRF e heliponto?',
        questionEn: 'Does Paulista J. Safra Corporate have LEED certification, VRF HVAC, and a helipad?',
        answerPt:
          'Sim. É um edifício Triple A certificado LEED Gold, equipado com ar-condicionado central VRF, piso elevado com estrutura metálica, forro modular, 7 elevadores, geradores, automação predial (BMS), bicicletário, vestiários, rooftop arborizado e infraestrutura de heliponto na cobertura.',
        answerEn:
          'Yes. It is a LEED Gold certified Triple-A tower featuring central VRF HVAC, steel-structure raised flooring, modular ceilings, 7 elevators, backup generators, BMS automation, bike storage, locker rooms, a landscaped rooftop, and rooftop helipad infrastructure.',
      },
    ],
    schemaPriceLow: 0,
    schemaPriceHigh: 0,
  },
  {
    slug: 'franca-303',
    name: 'Franca 303',
    alternateNames: [
      'Edifício Franca 303',
      'Franca 303 Idea Zarvos',
      'Alameda Franca, 303',
      'Alameda Franca, 303/313',
      'Franca 303 Jacobsen Arquitetura',
    ],
    assetType: 'office',
    listingMode: 'profile',
    profileMetricLabelPt: 'Entrega & Arquitetura',
    profileMetricLabelEn: 'Delivery & Architecture',
    profileMetricValuePt: '2026 · Classe A · Jacobsen / Idea!Zarvos',
    profileMetricValueEn: '2026 · Class A · Jacobsen / Idea!Zarvos',
    subtitlePt:
      'Edifício corporativo Classe A na Alameda Franca, 303/313 (Jardim Paulista), com entrega em 2026, arquitetura Jacobsen, lajes de 1.125 m² e conjuntos de 441 a 563 m²',
    subtitleEn:
      'Class A corporate building at Alameda Franca, 303/313 (Jardim Paulista), delivered in 2026 by Idea!Zarvos & Jacobsen Arquitetura, with 1,125 sqm floorplates and 441–563 sqm suites',
    regionPt: 'Jardim Paulista · Jardins · Paulista / Sul',
    regionEn: 'Jardim Paulista · Jardins · Paulista / South',
    address: 'Alameda Franca, 303/313',
    neighborhood: 'Jardim Paulista',
    city: 'São Paulo',
    state: 'SP',
    postalCode: '01422-000',
    architect: 'Jacobsen Arquitetura',
    classificationPt: 'Corporativo Classe A · Entrega 2026 · Multiusuário',
    classificationEn: 'Class A Corporate · 2026 Delivery · Multi-Tenant',
    areaRangeSummaryPt: 'Conjuntos de 441 a 563 m² · Laje tipo de 1.125 m²',
    areaRangeSummaryEn: '441 to 563 sqm suites · 1,125 sqm typical floorplate',
    packageRangeSummaryPt: '6.064 m² ABL · VRF · Piso elevado · BMS · 24h',
    packageRangeSummaryEn: '6,064 sqm GLA · VRF · Raised floor · BMS · 24/7',
    seoTitlePt: 'Franca 303 (Alameda Franca, 303/313) — Alugar Conjuntos e Lajes | Octis',
    seoTitleEn: 'Franca 303 (Alameda Franca, 303/313, Jardins) — Offices & Specs | Octis',
    seoDescriptionPt:
      'Alugar escritório no Franca 303 (Alameda Franca, 303/313, Jardim Paulista): Classe A entregue em 2026 pela Idea!Zarvos e Jacobsen, laje de 1.125 m², conjuntos de 441 a 563 m² e plantas.',
    seoDescriptionEn:
      'Lease Class A office space at Franca 303 (Alameda Franca, 303/313, Jardim Paulista): 2026 delivery by Idea!Zarvos & Jacobsen Arquitetura, 1,125 sqm plates and 441–563 sqm suites.',
    overviewPt: [
      'O Franca 303 é um edifício corporativo Classe A localizado na Alameda Franca, 303/313, esquina com a Avenida Nove de Julho, no coração do Jardim Paulista (região Jardim Paulista / Sul). Entregue em 2026 com incorporação e administração da Idea!Zarvos, projeto autoral da Jacobsen Arquitetura e construção da Rocontec (Rocha Construção e Tecnologia), o empreendimento combina arquitetura contemporânea, fachada com painéis metálicos e terraços ajardinados em um dos endereços mais valorizados dos Jardins.',
      'Sua ala corporativa multiusuário reúne 6.064 m² de área locável total distribuídos em 6 andares corporativos, com laje tipo de 1.125 m² e 9 vagas de garagem. Para dimensionamento de equipe, uma laje tipo de 1.125 m² comporta entre 112 e 140 postos de trabalho na régua de 8 a 10 m² por pessoa, atendendo também operações em conjuntos duplex com mezanino de 441 m² a 563 m².',
      'A infraestrutura técnica inclui ar-condicionado central VRF, piso elevado com estrutura metálica, forro modular, pé-direito de 2,70 m, 4 elevadores sociais, gerador de emergência, sprinklers, circuito fechado de TV (CFTV), controle de acesso, automação predial (BMS), bicicletário, vestiário, acessibilidade plena e funcionamento 24 horas. Atualmente há 12 opções disponíveis para locação de 441 m² a 563 m², com disponibilidade confirmada pela Octis Real Estate junto à administração antes de cada visita.',
    ],
    overviewEn: [
      'Franca 303 is a Class A corporate office building at Alameda Franca, 303/313, on the corner of Avenida Nove de Julho in Jardim Paulista (Jardins, São Paulo). Delivered in 2026 and developed/managed by Idea!Zarvos with signature architecture by Jacobsen Arquitetura and construction by Rocontec (Rocha Construção e Tecnologia), it pairs contemporary glazed facades and landscaped pocket terraces with a prime Jardins address.',
      'The multi-tenant corporate component spans 6,064 sqm of total leasable area across 6 office floors with 1,125 sqm typical floorplates and 9 parking spaces. At a planning ratio of 8 to 10 sqm per workstation, a full 1,125 sqm floorplate accommodates approximately 112 to 140 workstations, alongside flexible duplex/mezzanine suites ranging from 441 to 563 sqm.',
      'Technical systems include central VRF air conditioning, steel-structure raised flooring, modular ceiling, 2.70 m clear ceiling height, 4 passenger elevators, emergency backup generator, sprinklers, CCTV, access control, Building Management System (BMS), bike storage, locker rooms, full accessibility, and 24/7 operation. Twelve leasing options from 441 to 563 sqm are currently tracked, confirmed directly with building management by Octis Real Estate prior to site tours.',
    ],
    highlightsPt: [
      'Projeto corporativo Classe A entregue em 2026 com assinatura da Jacobsen Arquitetura e gestão da Idea!Zarvos',
      '6.064 m² de área locável total em 6 andares corporativos, com laje tipo de 1.125 m² (112 a 140 estações de trabalho)',
      '12 opções disponíveis para locação entre 441 m² e 563 m², incluindo plantas duplex com mezanino',
      'Ar-condicionado central VRF, piso elevado com estrutura metálica, forro modular e pé-direito de 2,70 m',
      'Automação predial (BMS), gerador de emergência, sprinklers, 4 elevadores sociais e operação 24 horas',
      'Bicicletário, vestiário, acessibilidade completa, controle de acesso e CFTV administrados pelo condomínio',
      'Construção pela Rocontec (Rocha Construção e Tecnologia) e terraços arborizados integrados à fachada',
    ],
    highlightsEn: [
      '2026 Class A corporate delivery designed by Jacobsen Arquitetura and managed by Idea!Zarvos',
      '6,064 sqm total GLA across 6 corporate levels with 1,125 sqm typical floorplates (112–140 workstations)',
      '12 available leasing options spanning 441 to 563 sqm, including duplex mezzanine layouts',
      'Central VRF HVAC, steel-structure raised flooring, modular ceiling, and 2.70 m ceiling height',
      'Full BMS building automation, emergency generator, sprinklers, 4 passenger elevators, and 24/7 access',
      'Bike storage, locker rooms, full accessibility, CCTV, and condominium-managed access control',
      'Built by Rocontec (Rocha Construção e Tecnologia) with signature landscaped facade terraces',
    ],
    locationHighlightsPt: [
      'Alameda Franca, 303/313 — esquina com a Av. Nove de Julho, no Jardim Paulista (região Jardim Paulista / Sul)',
      'A poucos minutos a pé da Avenida Paulista e das estações Trianon-MASP e Brigadeiro do Metrô (Linha 2-Verde)',
      'Fácil ligação viária pela Av. Nove de Julho, Rua Pamplona, Av. Paulista, Av. Brasil e Túnel 9 de Julho rumo aos Jardins e Faria Lima',
      'Entorno completo de gastronomia, cafés, hotéis executivos, bancos, academias e serviços de alto padrão nos Jardins',
    ],
    locationHighlightsEn: [
      'Alameda Franca, 303/313 — corner of Av. Nove de Julho in Jardim Paulista (Jardins / Paulista South)',
      'Short walk to Paulista Avenue and Trianon-MASP / Brigadeiro Metro stations (Line 2-Green)',
      'Fast road access via Av. Nove de Julho, Rua Pamplona, Av. Paulista, and Av. Brasil toward Jardins and Faria Lima',
      'Surrounded by Jardins fine dining, coffee shops, business hotels, banks, and executive amenities',
    ],
    specs: [
      {
        labelPt: 'Endereço',
        labelEn: 'Address',
        valuePt: 'Alameda Franca, 303/313 — Jardim Paulista, São Paulo/SP',
        valueEn: 'Alameda Franca, 303/313 — Jardim Paulista, São Paulo/SP',
      },
      {
        labelPt: 'Classificação & Entrega',
        labelEn: 'Class & Delivery',
        valuePt: 'Classe A · Entregue em 2026 · Multiusuário',
        valueEn: 'Class A · Delivered in 2026 · Multi-Tenant',
      },
      {
        labelPt: 'Área Locável & Laje Tipo',
        labelEn: 'Total GLA & Floorplate',
        valuePt: '6.064 m² ABL · 6 andares · Laje tipo de 1.125 m²',
        valueEn: '6,064 sqm GLA · 6 floors · 1,125 sqm typical plate',
      },
      {
        labelPt: 'Capacidade por Laje',
        labelEn: 'Floorplate Capacity',
        valuePt: '112 a 140 postos de trabalho (régua de 8 a 10 m²/pessoa)',
        valueEn: '112 to 140 workstations (at 8–10 sqm/person)',
      },
      {
        labelPt: 'Pé-Direito, Piso & Forro',
        labelEn: 'Ceiling, Floor & Finish',
        valuePt: 'Pé-direito 2,70 m · Piso elevado metálico · Forro modular',
        valueEn: '2.70 m ceiling · Metal raised floor · Modular ceiling',
      },
      {
        labelPt: 'Climatização & Elevadores',
        labelEn: 'HVAC & Elevators',
        valuePt: 'Ar-condicionado Central (VRF) · 4 elevadores sociais',
        valueEn: 'Central VRF HVAC · 4 passenger elevators',
      },
      {
        labelPt: 'Infraestrutura & Energia',
        labelEn: 'Infrastructure & Power',
        valuePt: 'Gerador de emergência · Sprinklers · Automação predial (BMS)',
        valueEn: 'Emergency generator · Sprinklers · Building automation (BMS)',
      },
      {
        labelPt: 'Segurança & Funcionamento',
        labelEn: 'Security & Hours',
        valuePt: 'Administração do Condomínio · CFTV · Controle de acesso · 24h',
        valueEn: 'Condominium security · CCTV · Access control · 24/7',
      },
      {
        labelPt: 'Mobilidade & Conveniências',
        labelEn: 'Mobility & Amenities',
        valuePt: '9 vagas de garagem · Bicicletário · Vestiário · Acessibilidade',
        valueEn: '9 parking stalls · Bike storage · Locker room · Accessibility',
      },
      {
        labelPt: 'Arquitetura, Obra & Gestão',
        labelEn: 'Architecture, Builder & Mgmt',
        valuePt: 'Jacobsen Arquitetura · Rocontec · Administração Idea!Zarvos',
        valueEn: 'Jacobsen Arquitetura · Rocontec · Managed by Idea!Zarvos',
      },
    ],
    suiteOptions: [
      {
        namePt: 'Conjuntos Disponíveis (12 opções)',
        nameEn: 'Available Corporate Suites (12 options)',
        area: '441 m² a 563 m²',
        parking: 'Vagas conforme conjunto (9 vagas no edifício)',
        fitoutPt: 'Piso elevado metálico, forro modular, VRF e opções duplex com mezanino',
        fitoutEn: 'Metal raised floor, modular ceiling, VRF HVAC & duplex mezzanine options',
        availabilityPt: '12 opções disponíveis (confirmadas antes da visita)',
        availabilityEn: '12 options available (verified prior to tour)',
      },
      {
        namePt: 'Laje Corporativa Tipo Inteira',
        nameEn: 'Full Typical Floorplate',
        area: '1.125 m²',
        parking: 'Garagem corporativa + bicicletário e vestiário',
        fitoutPt: 'Dimensionada para 112 a 140 postos de trabalho com test-fit gratuito Octis',
        fitoutEn: 'Sized for 112–140 workstations with complimentary Octis test-fit',
        availabilityPt: 'Junção de conjuntos sob consulta',
        availabilityEn: 'Full-floor combination upon inquiry',
      },
    ],
    commercialRanges: [],
    commercialDisclaimerPt:
      'Disponibilidade das 12 opções (441 a 563 m²), valores pedidos de locação, condomínio e IPTU são confirmados pela Octis Real Estate diretamente com a administração antes de cada visita.',
    commercialDisclaimerEn:
      'Availability of the 12 suites (441 to 563 sqm), asking rent, CAM, and IPTU are confirmed directly by Octis Real Estate with building management prior to every visit.',
    images: [
      {
        src: '/images/edificios/franca-303/franca-303-esquina-alameda-franca.jpg',
        altPt: 'Fachada do edifício corporativo Franca 303 na esquina da Alameda Franca com Av. Nove de Julho no Jardim Paulista',
        altEn: 'Facade of Franca 303 corporate building at the corner of Alameda Franca and Av. Nove de Julho in Jardim Paulista',
        captionPt: 'Franca 303 (Alameda Franca, 303/313) — Fachada na esquina com a Av. Nove de Julho (Projeto: Jacobsen Arquitetura / Idea!Zarvos)',
        captionEn: 'Franca 303 (Alameda Franca, 303/313) — Corner facade on Av. Nove de Julho (Architecture: Jacobsen Arquitetura / Idea!Zarvos)',
        category: 'photo',
      },
      {
        src: '/images/edificios/franca-303/franca-303-embasamento-nove-de-julho.jpg',
        altPt: 'Embasamento e paisagismo do Franca 303 voltado para a Avenida Nove de Julho em São Paulo',
        altEn: 'Street-level base and landscaping of Franca 303 facing Avenida Nove de Julho in São Paulo',
        captionPt: 'Embasamento corporativo, fachada metálica e paisagismo integrado voltado para a Av. Nove de Julho',
        captionEn: 'Corporate podium, metallic grid facade, and integrated landscaping facing Av. Nove de Julho',
        category: 'photo',
      },
      {
        src: '/images/edificios/franca-303/franca-303-fachada-alameda-franca.jpg',
        altPt: 'Vista frontal completa da torre Franca 303 pela Alameda Franca nos Jardins em São Paulo',
        altEn: 'Full front elevation of Franca 303 tower viewed from Alameda Franca in Jardins, São Paulo',
        captionPt: 'Elevação completa do Franca 303 pela Alameda Franca com destaque para os terraços arborizados',
        captionEn: 'Full elevation of Franca 303 from Alameda Franca highlighting its landscaped facade terraces',
        category: 'photo',
      },
      {
        src: '/images/edificios/franca-303/franca-303-fachada-esquina.jpg',
        altPt: 'Perspectiva aérea da torre Franca 303 no Jardim Paulista assinada pela Jacobsen Arquitetura',
        altEn: 'Aerial perspective of Franca 303 tower in Jardim Paulista designed by Jacobsen Arquitetura',
        captionPt: 'Perspectiva aérea da torre autoral na esquina da Alameda Franca com a Av. Nove de Julho',
        captionEn: 'Aerial view of the signature tower at Alameda Franca and Av. Nove de Julho',
        category: 'photo',
      },
      {
        src: '/images/edificios/franca-303/franca-303-patio-de-acesso.jpg',
        altPt: 'Pátio de acesso arborizado com forro ripado em madeira no térreo do Franca 303',
        altEn: 'Landscaped access patio with slatted timber ceiling at Franca 303 ground level',
        captionPt: 'Pátio de acesso no térreo com forro ripado em madeira e paisagismo tropical',
        captionEn: 'Ground-level access patio featuring slatted wood ceiling and lush tropical landscaping',
        category: 'photo',
      },
      {
        src: '/images/edificios/franca-303/franca-303-terraco.jpg',
        altPt: 'Terraço ajardinado do Franca 303 com vista para o Jardim Paulista em São Paulo',
        altEn: 'Landscaped terrace of Franca 303 overlooking Jardim Paulista in São Paulo',
        captionPt: 'Terraço ajardinado na transição entre os pavimentos corporativos e residenciais',
        captionEn: 'Landscaped terrace marking the transition between corporate and residential levels',
        category: 'photo',
      },
      {
        src: '/assets/aistudio/image_6dcc82b4.png',
        altPt: 'Planta do Conjunto 101 (10º e 11º Pavimentos - Duplex com Mezanino) do Edifício Franca 303 na Alameda Franca com Av. 9 de Julho',
        altEn: 'Floorplan of Suite 101 (10th and 11th Floors - Duplex Mezzanine) at Franca 303 on Alameda Franca and Av. 9 de Julho',
        captionPt: 'Planta de referência: Conjunto 101 (10º e 11º Pavimentos — Duplex com Mezanino) com frentes para Alameda Franca e Av. 9 de Julho (Fonte: Idea!Zarvos)',
        captionEn: 'Reference floorplan: Suite 101 (10th & 11th Floors — Duplex Mezzanine) facing Alameda Franca and Av. 9 de Julho (Source: Idea!Zarvos)',
        category: 'floorplan',
      },
    ],
    faqs: [
      {
        questionPt: 'Onde fica o Franca 303 e qual é o perfil do edifício?',
        questionEn: 'Where is Franca 303 located and what is the building profile?',
        answerPt:
          'O Franca 303 está na Alameda Franca, 303/313 (esquina com a Av. Nove de Julho), no Jardim Paulista, São Paulo. É um edifício corporativo Classe A multiusuário entregue em 2026, com arquitetura da Jacobsen Arquitetura, construção da Rocontec e administração da Idea!Zarvos.',
        answerEn:
          'Franca 303 is at Alameda Franca, 303/313 (corner of Av. Nove de Julho) in Jardim Paulista, São Paulo. It is a multi-tenant Class A corporate building delivered in 2026, designed by Jacobsen Arquitetura, built by Rocontec, and managed by Idea!Zarvos.',
      },
      {
        questionPt: 'Qual é o tamanho das lajes e das opções disponíveis no Franca 303?',
        questionEn: 'What are the floorplate sizes and available suite options at Franca 303?',
        answerPt:
          'O edifício possui 6.064 m² de área locável total em 6 andares corporativos, com laje tipo de 1.125 m² (comportando de 112 a 140 postos de trabalho na régua de 8 a 10 m² por pessoa). Há 12 opções disponíveis para locação de 441 m² a 563 m², incluindo conjuntos duplex com mezanino, sempre confirmadas pela Octis junto à administração antes da visita.',
        answerEn:
          'The building totals 6,064 sqm of leasable area across 6 corporate floors with 1,125 sqm typical floorplates (supporting 112 to 140 workstations at 8–10 sqm per person). Twelve leasing options from 441 to 563 sqm are available, including duplex mezzanine layouts, confirmed by Octis with management prior to tours.',
      },
      {
        questionPt: 'Qual infraestrutura técnica o Franca 303 oferece?',
        questionEn: 'What technical infrastructure does Franca 303 offer?',
        answerPt:
          'O Franca 303 conta com ar-condicionado central VRF, piso elevado com estrutura metálica, forro modular, pé-direito de 2,70 m, 4 elevadores sociais, gerador de emergência, sprinklers, CFTV, controle de acesso, automação predial (BMS), bicicletário, vestiário, acessibilidade, 9 vagas de garagem e funcionamento 24 horas.',
        answerEn:
          'Franca 303 features central VRF HVAC, metal raised flooring, modular ceiling, 2.70 m ceiling height, 4 passenger elevators, emergency generator, sprinklers, CCTV, access control, BMS automation, bike storage, locker rooms, full accessibility, 9 parking stalls, and 24/7 operation.',
      },
    ],
    schemaPriceLow: 0,
    schemaPriceHigh: 0,
  },
  {
    slug: 'alto-das-nacoes',
    name: 'Alto das Nações Corporate Tower',
    alternateNames: [
      'Alto das Nações',
      'Torre Corporativa Alto das Nações',
      'Alto das Nações Corporate',
      'Paseo Alto das Nações',
    ],
    listingMode: 'profile',
    profileMetricLabelPt: 'Altura & Certificação',
    profileMetricLabelEn: 'Height & Certification',
    profileMetricValuePt: '220 m · Mirante 360° · LEED Gold',
    profileMetricValueEn: '220 m · 360° Deck · LEED Gold',
    subtitlePt:
      'Torre corporativa de 220 m na Av. das Nações Unidas, com lajes de até 2.600 m², selo LEED Gold e estação CPTM dentro do complexo',
    subtitleEn:
      '220 m corporate tower on Av. das Nações Unidas with floorplates up to 2,600 sqm, LEED Gold certification, and on-site CPTM rail access',
    regionPt: 'Chucri Zaidan · Nações Unidas · Chácara Santo Antônio',
    regionEn: 'Chucri Zaidan · Nações Unidas · Chácara Santo Antônio',
    address: 'Av. das Nações Unidas, 15187',
    neighborhood: 'Chácara Santo Antônio',
    city: 'São Paulo',
    state: 'SP',
    postalCode: '04730-090',
    classificationPt: 'Corporativo Triple A · 220 m · LEED Gold',
    classificationEn: 'Triple-A Corporate Tower · 220 m · LEED Gold',
    areaRangeSummaryPt: 'Lajes adaptáveis de até 2.600 m²',
    areaRangeSummaryEn: 'Adaptable floorplates up to 2,600 sqm',
    packageRangeSummaryPt: '220 m · 34 elevadores · Gerador 100% · VRF',
    packageRangeSummaryEn: '220 m · 34 elevators · 100% backup power · VRF',
    seoTitlePt: 'Alto das Nações Corporate — Alugar Lajes e Plantas | Octis',
    seoTitleEn: 'Alto das Nações Corporate Tower — Floorplates & Specs | Octis',
    seoDescriptionPt:
      'Alugar laje no Alto das Nações Corporate (Nações Unidas, 15187): torre de 220 m, lajes até 2.600 m², LEED Gold, 34 elevadores, CPTM e plantas. Test-fit grátis.',
    seoDescriptionEn:
      'Lease floorplates up to 2,600 sqm at Alto das Nações Corporate Tower (Av. das Nações Unidas, 15187): 220 m tower, LEED Gold, 34 elevators, CPTM access and plans.',
    overviewPt: [
      'Na Avenida das Nações Unidas, 15187, no eixo da Av. Chucri Zaidan com a Marginal Pinheiros (Chácara Santo Antônio), o Alto das Nações Corporate Tower é hoje o prédio corporativo mais alto de São Paulo. A torre chega a 220 metros de altura, tem mirante 360° e conta com certificação ambiental LEED Gold.',
      'Os andares têm lajes adaptáveis de até 2.600 m² e altura próxima de 5 metros entre pisos, com capacidade para alto adensamento. A estrutura aceita desde plantas mais compartimentadas até escritórios abertos e permite ligar andares vizinhos por escada interna. No pacote técnico, o prédio reúne 34 elevadores de alta velocidade divididos entre Zona Baixa e Zona Alta, ar-condicionado VRF, gerador para 100% da torre e heliponto para aeronaves de grande porte.',
      'A torre faz parte de um complexo multiuso desenhado no conceito "Cidade Dentro da Cidade". A Estação CPTM Granja Julieta fica dentro do terreno, ao lado do Paseo Alto das Nações (com lojas, praça de alimentação e praça gourmet), hipermercado 24 horas, academia, Office Long Stay e torre residencial. Pela consultoria de Tenant Representation da Octis Real Estate, sua empresa compara o custo total de ocupação frente a outros edifícios da Chucri Zaidan e Nações Unidas, recebe test-fit gratuito nas plantas de Zona Alta e Zona Baixa e negocia o contrato com base em dados reais da região.',
    ],
    overviewEn: [
      'At Avenida das Nações Unidas, 15187, along the Chucri Zaidan and Marginal Pinheiros corridor in Chácara Santo Antônio, Alto das Nações Corporate Tower is the tallest office building in São Paulo. It reaches 220 meters, includes a 360° observation deck, and holds LEED Gold certification.',
      'Typical floorplates reach up to 2,600 sqm with nearly 5 meters of height between slabs, built to handle high seating density. Companies can lay out traditional rooms or open floorplans, and consecutive floors can be connected internally by stairs. Core building systems include 34 high-speed elevators split across Low Zone (Zona Baixa) and High Zone (Zona Alta) banks, VRF air conditioning, 100% full-building backup generators, and a helipad rated for large operations.',
      'The office tower sits inside a "City Within a City" mixed-use complex. CPTM Granja Julieta rail station connects directly inside the site, alongside Paseo Alto das Nações (retail shops, food court, and gourmet restaurants), a 24-hour hypermarket, a gym, an Office Long Stay tower, and a residential tower. Through Octis Real Estate\'s occupier-only Tenant Representation desk, teams benchmark 5-year TCO against rival Chucri Zaidan towers, receive a free test-fit on High-Zone and Low-Zone floorplans, and negotiate lease terms with local market comps.',
    ],
    highlightsPt: [
      'Prédio corporativo mais alto de São Paulo: 220 metros de altura e mirante panorâmico 360°',
      'Lajes corporativas adaptáveis de até 2.600 m², preparadas para alto adensamento',
      'Altura de quase 5 metros entre pavimentos, com opção de conexão interna entre andares',
      '34 elevadores de alta velocidade divididos entre Zona Baixa e Zona Alta',
      'Certificação ambiental LEED Gold',
      'Sistema de ar-condicionado VRF com controle por setor',
      'Gerador 100% integral atendendo áreas comuns e privativas da torre',
      'Heliponto homologado para grandes operações',
      'Complexo "Cidade Dentro da Cidade": Paseo Alto das Nações, hipermercado 24h, praça gourmet, praça de alimentação, academia, farmácia, padaria, salão de beleza, lojas e Office Long Stay',
    ],
    highlightsEn: [
      'Tallest corporate office tower in São Paulo: 220 meters tall with a 360° observation deck',
      'Adaptable corporate floorplates up to 2,600 sqm built for high-density layouts',
      'Nearly 5 meters between floors, with structural support for internal staircases linking levels',
      '34 high-speed elevators divided into Low Zone (Zona Baixa) and High Zone (Zona Alta) banks',
      'LEED Gold environmental certification',
      'VRF air-conditioning system with zoned temperature control',
      '100% full-building backup generator covering common areas and tenant floors',
      'Rooftop helipad rated for large executive aircraft operations',
      '"City Within a City" complex: Paseo Alto das Nações, 24h hypermarket, food court, gourmet dining, gym, pharmacy, bakery, salon, retail shops, and Office Long Stay',
    ],
    locationHighlightsPt: [
      'Fica na Av. das Nações Unidas, 15187 (Chácara Santo Antônio), no corredor da Av. Chucri Zaidan e Marginal Pinheiros',
      'Estação CPTM Granja Julieta (Linha 9-Esmeralda) integrada dentro do complexo, com acesso direto de pedestres sem sair do terreno',
      'Acesso viário 360° pela Marginal Pinheiros, Av. Chucri Zaidan, Av. João Dias e principais corredores de ônibus da cidade',
      'Novo túnel viário em implantação na região para melhorar a circulação no entorno',
      'Heliponto no topo da torre e ligação rápida ao Aeroporto de Congonhas, Berrini, Brooklin e Santo Amaro',
      'Serviços de rotina a poucos passos do elevador no Paseo Alto das Nações: restaurantes, alimentação rápida, academia, farmácia e hipermercado 24 horas',
    ],
    locationHighlightsEn: [
      'Located at Av. das Nações Unidas, 15187 (Chácara Santo Antônio) along the Chucri Zaidan and Marginal Pinheiros corridor',
      'CPTM Granja Julieta rail station (Emerald Line 9) integrated inside the complex, giving employees direct pedestrian access on-site',
      '360° road access via Marginal Pinheiros, Av. Chucri Zaidan, Av. João Dias, and major city bus corridors',
      'New local road tunnel under implementation in the neighborhood to ease traffic flow',
      'On-site helipad plus fast links to Congonhas Airport, Berrini, Brooklin, and Santo Amaro',
      'Everyday services steps from the lobby at Paseo Alto das Nações: restaurants, food court, gym, pharmacy, and 24-hour hypermarket',
    ],
    specs: [
      {
        labelPt: 'Endereço',
        labelEn: 'Address',
        valuePt: 'Av. das Nações Unidas, 15187 — Chácara Santo Antônio',
        valueEn: 'Av. das Nações Unidas, 15187 — Chácara Santo Antônio',
      },
      {
        labelPt: 'Altura & Marco',
        labelEn: 'Height & Landmark',
        valuePt: '220 metros · Mirante 360° (mais alto de SP)',
        valueEn: '220 meters · 360° Deck (tallest in SP)',
      },
      {
        labelPt: 'Lajes Corporativas',
        labelEn: 'Corporate Floorplates',
        valuePt: 'Adaptáveis de até 2.600 m² · Altura ~5 m',
        valueEn: 'Adaptable up to 2,600 sqm · ~5 m height',
      },
      {
        labelPt: 'Elevadores & Zoneamento',
        labelEn: 'Elevators & Zoning',
        valuePt: '34 elevadores de alta velocidade (Zona Baixa / Alta)',
        valueEn: '34 high-speed elevators (Low / High Zones)',
      },
      {
        labelPt: 'Climatização & Energia',
        labelEn: 'HVAC & Backup Power',
        valuePt: 'Ar-condicionado VRF · Gerador 100% integral',
        valueEn: 'VRF HVAC · 100% full-building generator',
      },
      {
        labelPt: 'Certificação & Mobilidade',
        labelEn: 'Certification & Transit',
        valuePt: 'LEED Gold · Heliponto · CPTM Granja Julieta integrada',
        valueEn: 'LEED Gold · Helipad · Integrated CPTM Rail',
      },
    ],
    suiteOptions: [
      {
        namePt: 'Laje Corporativa Zona Baixa (Planta Tipo)',
        nameEn: 'Low-Zone Corporate Floorplate (Typical Plan)',
        area: 'Até 2.600 m² (adaptável)',
        parking: 'Sob consulta',
        fitoutPt: 'Planta aberta de alto adensamento, altura próxima de 5 m e core central',
        fitoutEn: 'High-density open floorplate with nearly 5 m height and central core',
        availabilityPt: 'Disponibilidade sob consulta',
        availabilityEn: 'Availability upon inquiry',
      },
      {
        namePt: 'Laje Corporativa Zona Alta (Planta Tipo)',
        nameEn: 'High-Zone Corporate Floorplate (Typical Plan)',
        area: 'Até 2.600 m² (adaptável)',
        parking: 'Sob consulta',
        fitoutPt: 'Core enxuto, andares altos com vista aberta e varandas no perímetro',
        fitoutEn: 'Compact upper-level core, open city views, and perimeter terraces',
        availabilityPt: 'Disponibilidade sob consulta',
        availabilityEn: 'Availability upon inquiry',
      },
      {
        namePt: 'Múltiplos Andares com Conexão Interna',
        nameEn: 'Multi-Floor Headquarters (Internally Connected)',
        area: '2.600 m² a +10.000 m²',
        parking: 'Sob consulta',
        fitoutPt: 'Interligação interna possível entre pavimentos consecutivos',
        fitoutEn: 'Option to link consecutive office floors via internal stairs',
        availabilityPt: 'Estudo de ocupação e test-fit Octis',
        availabilityEn: 'Custom Octis test-fit & occupancy study',
      },
    ],
    commercialRanges: [],
    commercialDisclaimerPt:
      'Dados técnicos baseados no material público do empreendimento. Valores de aluguel, condomínio, IPTU e relação de andares vagos são confirmados pela equipe de Tenant Representation da Octis Real Estate no momento da consulta.',
    commercialDisclaimerEn:
      'Technical specs are based on public building documentation. Rent, CAM, property tax, and current floor availability are confirmed by Octis Real Estate\'s Tenant Representation team upon inquiry.',
    images: [
      {
        src: '/images/edificios/alto-das-nacoes/alto-das-nacoes-complexo-multiuso-paseo-torre-corporativa.jpg',
        altPt: 'Fachada da torre corporativa Alto das Nações de 220 metros integrada ao Paseo Alto das Nações em São Paulo',
        altEn: 'Facade of the 220-meter Alto das Nações Corporate Tower integrated with Paseo Alto das Nações in São Paulo',
        captionPt: 'Torre Corporativa Alto das Nações (220 m) junto à entrada do Paseo Alto das Nações',
        captionEn: 'Alto das Nações Corporate Tower (220 m) next to the Paseo Alto das Nações entrance',
        category: 'photo',
      },
      {
        src: '/images/edificios/alto-das-nacoes/alto-das-nacoes-marginal-pinheiros-fachada-torre-corporativa-sao-paulo.jpg',
        altPt: 'Vista externa do Alto das Nações Corporate Tower a partir da Marginal Pinheiros na Av. das Nações Unidas, 15187',
        altEn: 'Exterior street-level view of Alto das Nações Corporate Tower along Marginal Pinheiros at Av. das Nações Unidas, 15187',
        captionPt: 'Fachada vista da Marginal Pinheiros, na altura do nº 15.187 da Av. das Nações Unidas',
        captionEn: 'Tower view from Marginal Pinheiros at Av. das Nações Unidas, 15187',
        category: 'photo',
      },
      {
        src: '/images/edificios/alto-das-nacoes/alto-das-nacoes-acesso-estacao-cptm-granja-julieta.jpg',
        altPt: 'Acesso à Estação CPTM Granja Julieta integrada ao complexo corporativo Alto das Nações',
        altEn: 'Entrance to CPTM Granja Julieta rail station integrated with the Alto das Nações corporate complex',
        captionPt: 'Estação CPTM Granja Julieta (Linha 9-Esmeralda) ligada diretamente ao complexo',
        captionEn: 'CPTM Granja Julieta station (Emerald Line 9) connected directly to the complex',
        category: 'photo',
      },
      {
        src: '/images/edificios/alto-das-nacoes/alto-das-nacoes-praca-integrada-cptm-complexo.jpg',
        altPt: 'Praça de pedestres e acesso da CPTM Granja Julieta dentro do complexo Alto das Nações',
        altEn: 'Pedestrian plaza connecting CPTM Granja Julieta inside the Alto das Nações complex',
        captionPt: 'Praça de acesso para pedestres ligando a estação CPTM ao interior do complexo',
        captionEn: 'Pedestrian plaza connecting the CPTM station directly into the complex',
        category: 'photo',
      },
      {
        src: '/images/edificios/alto-das-nacoes/alto-das-nacoes-recepcao-laje-corporativa-layout-01.jpg',
        altPt: 'Estudo de layout de recepção corporativa com escada ligando andares no Alto das Nações',
        altEn: 'Corporate reception layout with an internal staircase connecting floors at Alto das Nações',
        captionPt: 'Estudo de recepção corporativa com pé-direito amplo e escada interna entre pavimentos',
        captionEn: 'Corporate reception layout with tall ceiling clearance and an internal floor-to-floor stair',
        category: 'photo',
      },
      {
        src: '/images/edificios/alto-das-nacoes/alto-das-nacoes-recepcao-escritorio-corporativo-layout-02.jpg',
        altPt: 'Perspectiva de recepção corporativa em laje do Alto das Nações Corporate Tower',
        altEn: 'Corporate reception interior concept for Alto das Nações floorplates',
        captionPt: 'Opção alternativa de recepção para sedes corporativas no pavimento tipo',
        captionEn: 'Alternative corporate reception layout for a typical office floor',
        category: 'photo',
      },
      {
        src: '/images/edificios/alto-das-nacoes/alto-das-nacoes-lounge-corporativo-laje-open-space.jpg',
        altPt: 'Lounge corporativo de espera com fachada de vidro no Alto das Nações',
        altEn: 'Corporate waiting lounge along the glass facade at Alto das Nações',
        captionPt: 'Lounge de espera ao longo da fachada de vidro, com entrada direta de luz natural',
        captionEn: 'Waiting lounge placed along the glass perimeter for direct daylight',
        category: 'photo',
      },
      {
        src: '/images/edificios/alto-das-nacoes/alto-das-nacoes-lounge-convivencia-escritorio-sp.jpg',
        altPt: 'Área de convivência e reuniões informais em laje do Alto das Nações Corporate Tower',
        altEn: 'Informal meeting and lounge zone inside Alto das Nações Corporate Tower',
        captionPt: 'Área de estar para conversas rápidas e apoio a equipes em modelo híbrido',
        captionEn: 'Lounge zone for informal discussions and hybrid team support',
        category: 'photo',
      },
      {
        src: '/images/edificios/alto-das-nacoes/alto-das-nacoes-laje-corporativa-estacoes-staff-01.jpg',
        altPt: 'Laje corporativa open space com estações de trabalho de alto adensamento no Alto das Nações',
        altEn: 'Open-plan corporate floorplate with high-density workstations at Alto das Nações',
        captionPt: 'Planta open space (até 2.600 m²) montada para grande volume de estações de trabalho',
        captionEn: 'Open-plan floorplate (up to 2,600 sqm) laid out for high workstation density',
        category: 'photo',
      },
      {
        src: '/images/edificios/alto-das-nacoes/alto-das-nacoes-laje-corporativa-estacoes-staff-02.jpg',
        altPt: 'Estações operacionais junto à fachada envidraçada da torre Alto das Nações',
        altEn: 'Open office workstations positioned along the glazed facade at Alto das Nações',
        captionPt: 'Estações de staff distribuídas no perímetro envidraçado da laje',
        captionEn: 'Staff workstations arranged along the daylight perimeter',
        category: 'photo',
      },
      {
        src: '/images/edificios/alto-das-nacoes/alto-das-nacoes-laje-corporativa-estacoes-staff-03.jpg',
        altPt: 'Mesas colaborativas e salas fechadas de apoio no Alto das Nações Corporate Tower',
        altEn: 'Workstation clusters and enclosed support rooms inside Alto das Nações Corporate Tower',
        captionPt: 'Configuração mista combinando baias abertas, salas fechadas e zonas de apoio',
        captionEn: 'Mixed floorplate layout combining open desks, enclosed rooms, and support areas',
        category: 'photo',
      },
      {
        src: '/images/edificios/alto-das-nacoes/alto-das-nacoes-sala-reuniao-executiva-laje-corporativa.jpg',
        altPt: 'Sala de reunião executiva voltada para a fachada envidraçada no Alto das Nações Corporate Tower',
        altEn: 'Executive boardroom along the glass facade at Alto das Nações Corporate Tower',
        captionPt: 'Sala de reunião e conselho posicionada junto à fachada de vidro',
        captionEn: 'Boardroom and executive meeting room along the glazed facade',
        category: 'photo',
      },
      {
        src: '/images/edificios/alto-das-nacoes/alto-das-nacoes-sala-diretoria-ceo-escritorio-alto-padrao.jpg',
        altPt: 'Sala de diretoria e CEO com vista aberta em laje do Alto das Nações',
        altEn: 'C-suite executive office interior concept at Alto das Nações Corporate Tower',
        captionPt: 'Sala de diretoria (CEO) com vista aberta para a cidade',
        captionEn: 'Executive director office with open views across São Paulo',
        category: 'photo',
      },
      {
        src: '/images/edificios/alto-das-nacoes/alto-das-nacoes-arquibancada-colaborativa-town-hall.jpg',
        altPt: 'Arquibancada corporativa para apresentações e treinamentos no Alto das Nações',
        altEn: 'Corporate bleacher space for company presentations and workshops at Alto das Nações',
        captionPt: 'Arquibancada interna para reuniões gerais (town-halls) e treinamentos da equipe',
        captionEn: 'Internal bleacher area for company town-halls and team training',
        category: 'photo',
      },
      {
        src: '/images/edificios/alto-das-nacoes/alto-das-nacoes-copa-area-descompressao-corporativa.jpg',
        altPt: 'Copa corporativa e área de café dentro da laje do Alto das Nações',
        altEn: 'Corporate pantry and coffee break area inside Alto das Nações',
        captionPt: 'Copa e área de café integrada ao ambiente de escritório',
        captionEn: 'Staff pantry and coffee bar built into the office floor',
        category: 'photo',
      },
      {
        src: '/images/edificios/alto-das-nacoes/alto-das-nacoes-paseo-praca-gourmet-restaurantes.jpg',
        altPt: 'Praça Gourmet com restaurantes no Paseo Alto das Nações anexo à torre corporativa',
        altEn: 'Gourmet dining plaza with restaurants at Paseo Alto das Nações next to the office tower',
        captionPt: 'Praça Gourmet do Paseo Alto das Nações com restaurantes para almoços de negócios',
        captionEn: 'Paseo Alto das Nações Gourmet Plaza with sit-down restaurants for business lunches',
        category: 'photo',
      },
      {
        src: '/images/edificios/alto-das-nacoes/alto-das-nacoes-paseo-praca-alimentacao-conveniencias.jpg',
        altPt: 'Praça de alimentação e conveniências do Paseo Alto das Nações na Av. das Nações Unidas',
        altEn: 'Food court and retail amenities inside Paseo Alto das Nações',
        captionPt: 'Praça de alimentação do Paseo, ao lado de lojas, farmácia, padaria e hipermercado 24h',
        captionEn: 'Paseo food court next to retail shops, pharmacy, bakery, and 24-hour hypermarket',
        category: 'photo',
      },
      {
        src: '/images/edificios/alto-das-nacoes/alto-das-nacoes-academia-servicos-complexo-multiuso.jpg',
        altPt: 'Academia de ginástica dentro do complexo multiuso Alto das Nações em São Paulo',
        altEn: 'On-site fitness center inside the Alto das Nações mixed-use complex in São Paulo',
        captionPt: 'Academia instalada dentro do próprio complexo para uso no dia a dia da equipe',
        captionEn: 'On-site fitness center inside the complex for daily employee use',
        category: 'photo',
      },
      {
        src: '/images/edificios/alto-das-nacoes/alto-das-nacoes-office-long-stay-complexo-multiuso.jpg',
        altPt: 'Torre Office e Long Stay integrada ao complexo multiuso Alto das Nações',
        altEn: 'Office and Long Stay tower inside the Alto das Nações mixed-use complex',
        captionPt: 'Torre Office e Long Stay no mesmo terreno, com hospedagem executiva ao lado da sede',
        captionEn: 'Office and Long Stay tower on-site for visiting executives and short stays',
        category: 'photo',
      },
      {
        src: '/images/edificios/alto-das-nacoes/alto-das-nacoes-planta-tipo-zona-alta-43-pavimento.png',
        altPt: 'Planta tipo da Zona Alta (43º pavimento) da Torre Corporativa Alto das Nações com core otimizado e terraços',
        altEn: 'Typical High-Zone floorplan (43rd floor) of Alto das Nações Corporate Tower with compact core and terraces',
        captionPt: 'Planta Tipo Zona Alta (43º pavimento): core mais enxuto, grandes vãos livres e terraços',
        captionEn: 'Typical High-Zone Floorplan (43rd floor): compact core, wide open spans, and perimeter terraces',
        category: 'floorplan',
      },
      {
        src: '/images/edificios/alto-das-nacoes/alto-das-nacoes-planta-tipo-zona-baixa-7-pavimento.png',
        altPt: 'Planta tipo da Zona Baixa (7º pavimento) da Torre Corporativa Alto das Nações com vãos livres perimetrais',
        altEn: 'Typical Low-Zone floorplan (7th floor) of Alto das Nações Corporate Tower with open perimeter bays',
        captionPt: 'Planta Tipo Zona Baixa (7º pavimento): vãos livres no perímetro e baterias centrais de elevadores',
        captionEn: 'Typical Low-Zone Floorplan (7th floor): open perimeter bays and central elevator banks',
        category: 'floorplan',
      },
      {
        src: '/images/edificios/alto-das-nacoes/alto-das-nacoes-implantacao-complexo-cidade-dentro-da-cidade.jpg',
        altPt: 'Planta de implantação aérea do complexo Alto das Nações mostrando Torre Corporativa, CPTM Granja Julieta, Paseo, Office Long Stay, Residencial e Lojas',
        altEn: 'Aerial masterplan of Alto das Nações showing Corporate Tower, CPTM Granja Julieta, Paseo retail, Office Long Stay, Residential, and Shops',
        captionPt: 'Implantação do complexo: 01 Torre Corporativa, 02 CPTM Granja Julieta, 03 Paseo, 04 Office Long Stay, 05 Residencial e 06 Lojas',
        captionEn: 'Complex masterplan: 01 Corporate Tower, 02 CPTM Granja Julieta, 03 Paseo, 04 Office Long Stay, 05 Residential, and 06 Retail',
        category: 'floorplan',
      },
      {
        src: '/images/edificios/alto-das-nacoes/alto-das-nacoes-corte-arquitetonico-conexao-andares.jpg',
        altPt: 'Corte arquitetônico das lajes corporativas do Alto das Nações com altura de quase 5 metros e conexão interna entre pavimentos',
        altEn: 'Architectural cross-section of Alto das Nações floorplates showing nearly 5-meter height and internal floor interconnection',
        captionPt: 'Corte arquitetônico: lajes de até 2.600 m², altura próxima de 5 m e conexão interna entre andares',
        captionEn: 'Cross-section: floorplates up to 2,600 sqm, nearly 5 m height, and internal multi-floor connection',
        category: 'floorplan',
      },
      {
        src: '/images/edificios/alto-das-nacoes/alto-das-nacoes-zoneamento-vertical-zona-alta-zona-baixa.jpg',
        altPt: 'Diagrama de zoneamento vertical da Torre Corporativa Alto das Nações com Zona Alta e Zona Baixa dos 34 elevadores',
        altEn: 'Vertical zoning diagram of Alto das Nações Corporate Tower showing High Zone and Low Zone banks for the 34 elevators',
        captionPt: 'Zoneamento vertical da torre: divisão entre Zona Baixa e Zona Alta para os 34 elevadores',
        captionEn: 'Tower vertical zoning: Low Zone and High Zone distribution across 34 elevators',
        category: 'floorplan',
      },
    ],
    faqs: [
      {
        questionPt: 'Onde fica o Alto das Nações Corporate Tower e como é o acesso por transporte público?',
        questionEn: 'Where is Alto das Nações Corporate Tower located and how is public transit access?',
        answerPt:
          'O prédio fica na Av. das Nações Unidas, 15187, na Chácara Santo Antônio, no eixo da Av. Chucri Zaidan com a Marginal Pinheiros. A Estação CPTM Granja Julieta (Linha 9-Esmeralda) está ligada diretamente ao terreno do complexo, facilitando a chegada da equipe a pé. O entorno também é atendido por corredores de ônibus, terá um novo túnel viário na região e a torre conta com heliponto para grandes operações.',
        answerEn:
          'The tower is at Av. das Nações Unidas, 15187 in Chácara Santo Antônio, along the Chucri Zaidan and Marginal Pinheiros corridor. CPTM Granja Julieta rail station (Emerald Line 9) connects directly inside the complex so staff can walk straight in. Major bus routes serve the avenue, a new local road tunnel is being built nearby, and the tower has a heavy-duty helipad.',
      },
      {
        questionPt: 'Qual é o tamanho das lajes corporativas, altura e flexibilidade de layout no Alto das Nações?',
        questionEn: 'What are the floorplate sizes, ceiling height, and layout options at Alto das Nações?',
        answerPt:
          'As lajes são adaptáveis e chegam a 2.600 m² por andar, com quase 5 metros de altura entre pisos e preparo para alto adensamento. A estrutura comporta tanto layouts tradicionais quanto escritórios abertos, permite conectar andares consecutivos por escada interna e possui plantas tipo para Zona Baixa e Zona Alta.',
        answerEn:
          'Floorplates are adaptable up to 2,600 sqm per floor, with nearly 5 meters between slabs and capacity for high seating density. The structure supports both enclosed and open layouts, allows internal staircases linking consecutive floors, and comes with dedicated Low-Zone and High-Zone floorplans.',
      },
      {
        questionPt: 'Quais são os diferenciais técnicos e a certificação ESG do Alto das Nações Corporate Tower?',
        questionEn: 'What are the technical specs and ESG certification of Alto das Nações Corporate Tower?',
        answerPt:
          'A torre tem 220 metros de altura e mirante 360°, sendo o prédio corporativo mais alto de São Paulo. Na parte técnica, possui selo LEED Gold, 34 elevadores de alta velocidade divididos em Zona Baixa e Zona Alta, ar-condicionado VRF, gerador 100% integral e heliponto para grandes operações.',
        answerEn:
          'At 220 meters with a 360° observation deck, it is the tallest corporate tower in São Paulo. Technical specs include LEED Gold certification, 34 high-speed elevators divided into Low and High zones, VRF air conditioning, 100% full-building backup power, and a helipad for large operations.',
      },
      {
        questionPt: 'O que compõe o complexo multiuso "Cidade Dentro da Cidade" do Alto das Nações?',
        questionEn: 'What is inside the Alto das Nações "City Within a City" mixed-use complex?',
        answerPt:
          'O terreno reúne seis frentes: (01) Alto das Nações Corporate Tower, (02) Estação CPTM Granja Julieta integrada ao complexo, (03) Paseo Alto das Nações com praça de alimentação e praça gourmet, (04) Office Long Stay, (05) torre residencial e (06) lojas e conveniências, com hipermercado 24 horas, academia, farmácia, padaria e salão de beleza.',
        answerEn:
          'The site brings together six components: (01) Alto das Nações Corporate Tower, (02) integrated CPTM Granja Julieta rail station, (03) Paseo Alto das Nações with food court and gourmet dining, (04) Office Long Stay, (05) residential tower, and (06) retail and daily services including a 24-hour hypermarket, gym, pharmacy, bakery, and salon.',
      },
      {
        questionPt: 'Como consultar disponibilidade, plantas completas e negociar locação no Alto das Nações?',
        questionEn: 'How can our company check availability, review floorplans, and negotiate a lease at Alto das Nações?',
        answerPt:
          'A Octis Real Estate representa exclusivamente o ocupante na busca e negociação de escritórios na Chucri Zaidan, Berrini e Nações Unidas. Mapeamos os andares disponíveis em Zona Alta e Zona Baixa, preparamos o estudo de layout (test-fit) gratuito sobre as plantas do prédio, comparamos o custo total de ocupação (TCO) em 5 anos frente a torres concorrentes e conduzimos a proposta via Carta de Intenção (LOI).',
        answerEn:
          'Octis Real Estate represents only the tenant side for office leases across Chucri Zaidan, Berrini, and Nações Unidas. We check current High-Zone and Low-Zone floor availability, prepare a free architectural test-fit on the building plans, compare 5-year TCO against competing towers, and lead negotiations via Letter of Intent (LOI).',
      },
    ],
    schemaPriceLow: 0,
    schemaPriceHigh: 0,
  },
  {
    slug: 'torre-faria-lima',
    name: 'Edifício Torre Faria Lima',
    subtitlePt: 'Conjuntos corporativos e lajes panorâmicas assinadas por Ruy Ohtake no início da Faria Lima',
    subtitleEn: 'Corporate suites and panoramic floorplates designed by Ruy Ohtake at the gateway of Faria Lima',
    regionPt: 'Faria Lima · Pinheiros',
    regionEn: 'Faria Lima · Pinheiros',
    address: 'Av. Brigadeiro Faria Lima, 201',
    neighborhood: 'Pinheiros',
    city: 'São Paulo',
    state: 'SP',
    postalCode: '05426-100',
    architect: 'Ruy Ohtake',
    classificationPt: 'Corporativo Alto Padrão · Lajes sem Colunas',
    classificationEn: 'Prime Corporate Tower · Column-Free Floorplates',
    areaRangeSummaryPt: '383 m² a 766 m²',
    areaRangeSummaryEn: '383 sqm to 766 sqm',
    packageRangeSummaryPt: 'R$ 92 mil a R$ 115 mil/mês (pacote est. 383 m²)',
    packageRangeSummaryEn: 'R$ 92k – R$ 115k/month (est. package 383 sqm)',
    seoTitlePt: 'Torre Faria Lima (Faria Lima, 201) | Octis Real Estate',
    seoTitleEn: 'Torre Faria Lima (Faria Lima, 201) | Octis Real Estate',
    seoDescriptionPt: 'Alugue conjuntos de 383 m² ou lajes de 766 m² no Torre Faria Lima (Pinheiros). Opções mobiliadas ou open space, 10 vagas e test-fit gratuito.',
    seoDescriptionEn: 'Lease 383 sqm suites or 766 sqm floors at Torre Faria Lima (Av. Brig. Faria Lima, 201). Furnished or open-space units with free test-fit.',
    overviewPt: [
      'Na esquina da Avenida Brigadeiro Faria Lima com a Avenida Pedroso de Morais, o Edifício Torre Faria Lima é um dos prédios comerciais mais conhecidos de São Paulo. Assinado pelo arquiteto Ruy Ohtake e integrado ao Complexo Cultural Tomie Ohtake, o endereço combina arquitetura marcante com acesso fácil a metrô e corredores viários.',
      'As plantas curvas de grande vão não têm pilares internos, o que dá liberdade para organizar estações de trabalho, salas fechadas e áreas de reunião sem desperdício de espaço. Há opções de meia laje (~383 m²) ou andar inteiro (~766 m² BOMA), tanto em formato open space com infraestrutura instalada quanto em unidades já mobiliadas para entrada imediata.',
      'Pela consultoria de Tenant Representation da Octis Real Estate, sua empresa acessa a disponibilidade real do prédio, recebe estudo de layout (test-fit) gratuito antes de enviar proposta e negocia aluguel, carência e cláusulas contratuais com base em preços de fechamento da região.',
    ],
    overviewEn: [
      'At the corner of Avenida Brigadeiro Faria Lima and Avenida Pedroso de Morais, Torre Faria Lima is one of São Paulo’s most recognizable office addresses. Designed by architect Ruy Ohtake and connected directly to the Tomie Ohtake Cultural Complex, the tower pairs distinctive architecture with straightforward access to transit and main roads.',
      'Its curved floorplates span without internal columns, giving occupiers freedom to lay out workstations, executive rooms, and meeting areas cleanly. Companies can lease half-floor suites (~383 sqm) or full floors (~766 sqm BOMA), choosing between turnkey furnished units or ready-to-fit open-space layouts.',
      'Through Octis Real Estate’s Tenant Representation desk, prospective tenants receive verified building availability, a free architectural test-fit study prior to submitting an offer, and market-benchmarked negotiation of rent, rent-free months, and fit-out terms.',
    ],
    highlightsPt: [
      'Conjuntos corporativos de 383 m² (meia laje) ou andares completos com ~766 m² BOMA',
      'Opções prontas e mobiliadas (com salas de reunião) ou em formato open space',
      'Vãos livres sem colunas internas, ampliando o aproveitamento útil da planta',
      '10 vagas de garagem vinculadas por conjunto de 383 m²',
      'Piso elevado, forro modular acústico, luminárias e ar-condicionado central instalados',
      'Heliponto homologado no topo com capacidade para aeronaves de até 4 toneladas',
      'Bicicletário, vestiários de apoio, espaços para depósito e controle de acesso moderno',
      'Duas portarias e acessos independentes para pedestres e veículos (Faria Lima e Pedroso de Morais)',
      'Processo de certificação ambiental LEED em andamento',
    ],
    highlightsEn: [
      'Half-floor corporate suites (383 sqm) or full panoramic floorplates (~766 sqm BOMA)',
      'Turnkey furnished suites with meeting rooms or clean open-space delivery',
      'Column-free structural span allowing higher usable workstation density',
      '10 dedicated parking spaces allocated per 383 sqm suite',
      'Raised access flooring, modular ceiling grid, lighting fixtures, and central HVAC installed',
      'Certified rooftop helipad rated for up to 4 metric tons',
      'On-site bicycle storage, locker rooms, auxiliary storage, and smart turnstile security',
      'Dual independent pedestrian and vehicular entrances',
      'LEED green building certification currently underway',
    ],
    locationHighlightsPt: [
      'Endereço nobre no início da Av. Brigadeiro Faria Lima, altura do nº 201 (Pinheiros)',
      'A poucos minutos a pé da Estação Faria Lima do Metrô (Linha 4-Amarela) e corredores de ônibus',
      'Ligação rápida à Marginal Pinheiros, Av. Rebouças, Av. Eusébio Matoso e Vila Madalena',
      'Integração direta com o Instituto Tomie Ohtake: teatro, exposições, cafés, restaurantes e auditório',
      'Entorno consolidado com agências bancárias, academias, gastronomia corporativa e serviços essenciais',
    ],
    locationHighlightsEn: [
      'Prime corner address at Av. Brigadeiro Faria Lima, 201 in Pinheiros',
      'Short walking distance to Faria Lima Metro Station (Yellow Line 4) and major transit corridors',
      'Fast vehicular connectivity to Marginal Pinheiros, Av. Rebouças, and Av. Eusébio Matoso',
      'Direct integration with the Tomie Ohtake Cultural Complex featuring theatre, dining, and event venues',
      'Surrounded by banks, executive dining, fitness clubs, and full corporate amenities',
    ],
    specs: [
      {
        labelPt: 'Endereço',
        labelEn: 'Address',
        valuePt: 'Av. Brig. Faria Lima, 201 — Pinheiros',
        valueEn: 'Av. Brig. Faria Lima, 201 — Pinheiros',
      },
      {
        labelPt: 'Projeto Arquitetônico',
        labelEn: 'Architecture',
        valuePt: 'Ruy Ohtake (21 pavimentos)',
        valueEn: 'Ruy Ohtake (21 floors)',
      },
      {
        labelPt: 'Conjuntos & Lajes',
        labelEn: 'Floorplate Sizes',
        valuePt: '383 m² (meia laje) ou ~766 m² (inteira)',
        valueEn: '383 sqm (half) or ~766 sqm (full)',
      },
      {
        labelPt: 'Vagas de Estacionamento',
        labelEn: 'Parking Allocation',
        valuePt: '10 vagas por conjunto de 383 m²',
        valueEn: '10 spaces per 383 sqm suite',
      },
      {
        labelPt: 'Infraestrutura Interna',
        labelEn: 'Technical Fit-Out',
        valuePt: 'Piso elevado, forro modular e AC central',
        valueEn: 'Raised floor, modular ceiling & central HVAC',
      },
      {
        labelPt: 'Heliponto & Mobilidade',
        labelEn: 'Helipad & Mobility',
        valuePt: 'Heliponto 4t, bicicletário e Metrô Faria Lima',
        valueEn: '4t helipad, bike racks & Faria Lima Metro',
      },
    ],
    suiteOptions: [
      {
        namePt: 'Conjunto Corporativo (Meia Laje)',
        nameEn: 'Corporate Suite (Half Floor)',
        area: '383 m²',
        parking: '10 vagas',
        fitoutPt: 'Opções Mobiliadas ou Open Space',
        fitoutEn: 'Furnished or Open Space Options',
        availabilityPt: 'Ocupação imediata / Sob consulta',
        availabilityEn: 'Immediate occupancy / Upon inquiry',
      },
      {
        namePt: 'Laje Corporativa Completa',
        nameEn: 'Full Corporate Floorplate',
        area: '~766 m² BOMA',
        parking: '20 vagas',
        fitoutPt: 'Planta curva livre de colunas',
        fitoutEn: 'Column-free curved floorplate',
        availabilityPt: 'Mediante disponibilidade de andar',
        availabilityEn: 'Subject to floor availability',
      },
    ],
    commercialRanges: [
      {
        labelPt: 'Aluguel (Faixa de Mercado)',
        labelEn: ' Base Rent (Estimated Range)',
        rangePt: 'R$ 190 a R$ 230 / m²',
        rangeEn: 'R$ 190 to R$ 230 / sqm',
        notePt: 'Varia conforme pavimento, vista e modalidade (open space vs. unidade mobiliada).',
        noteEn: 'Varies by floor height, exposure, and delivery condition (open space vs. furnished).',
      },
      {
        labelPt: 'Condomínio (Faixa Estimada)',
        labelEn: 'Condominium / CAM (Estimated Range)',
        rangePt: 'R$ 38 a R$ 45 / m²',
        rangeEn: 'R$ 38 to R$ 45 / sqm',
        notePt: 'Cota condominial variável sujeita a apuração mensal da administração.',
        noteEn: 'Variable monthly building operating fee.',
      },
      {
        labelPt: 'IPTU (Faixa Estimada)',
        labelEn: 'Property Tax / IPTU (Estimated Range)',
        rangePt: 'R$ 15 a R$ 20 / m²',
        rangeEn: 'R$ 15 to R$ 20 / sqm',
        notePt: 'Valor mensal proporcional por metro quadrado de área locável.',
        noteEn: 'Estimated monthly municipal property tax per sqm.',
      },
      {
        labelPt: 'Pacote Total Estimado (Conjunto 383 m²)',
        labelEn: 'Total Estimated Monthly Package (383 sqm)',
        rangePt: 'R$ 92 mil a R$ 115 mil / mês',
        rangeEn: 'R$ 92k to R$ 115k / month',
        notePt: 'Estimativa global (aluguel + condomínio + IPTU), passível de negociação via LOI e carência.',
        noteEn: 'Combined rent + CAM + tax estimate, subject to LOI negotiation and rent-free periods.',
      },
    ],
    commercialDisclaimerPt:
      'Aviso importante: As condições comerciais, valores de aluguel, condomínio, IPTU e disponibilidade são referências indicativas de mercado, podem mudar sem aviso prévio e devem ser formalmente confirmados junto à Octis no momento da consulta.',
    commercialDisclaimerEn:
      'Important notice: All commercial terms, asking rents, CAM fees, property taxes, and unit availability are indicative benchmarks subject to change without prior notice and must be formally confirmed with Octis upon inquiry.',
    images: [
      {
        src: '/images/edificios/torre-faria-lima/torre-faria-lima-pinheiros-fachada-ruy-ohtake-sao-paulo.jpg',
        altPt: 'Fachada icônica do Edifício Torre Faria Lima projetada por Ruy Ohtake em São Paulo',
        altEn: 'Iconic architectural facade of Torre Faria Lima designed by Ruy Ohtake in São Paulo',
        captionPt: 'Fachada emblemática na Av. Brigadeiro Faria Lima, 201 — projeto de Ruy Ohtake',
        captionEn: 'Signature facade on Av. Brigadeiro Faria Lima, 201 — designed by Ruy Ohtake',
        category: 'photo',
      },
      {
        src: '/images/edificios/torre-faria-lima/torre-faria-lima-vista-panoramica-faria-lima-pinheiros.jpg',
        altPt: 'Hall de entrada com pé-direito duplo e pele de vidro voltado para a Avenida Faria Lima',
        altEn: 'Double-height glass main lobby facing Avenida Faria Lima',
        captionPt: 'Lobby principal com pé-direito duplo e acesso pela Av. Brigadeiro Faria Lima',
        captionEn: 'Double-height glass reception lobby facing Av. Faria Lima',
        category: 'photo',
      },
      {
        src: '/images/edificios/torre-faria-lima/torre-faria-lima-laje-corporativa-open-space-sao-paulo.jpg',
        altPt: 'Recepção corporativa do Torre Faria Lima com catracas de controle e obra escultórica',
        altEn: 'Corporate lobby with access turnstiles and sculptural wall art at Torre Faria Lima',
        captionPt: 'Área interna de controle de acesso, piso em granito e integração artística',
        captionEn: 'Controlled lobby access with stone flooring and sculptural installation',
        category: 'photo',
      },
      {
        src: '/images/edificios/torre-faria-lima/torre-faria-lima-escritorio-panoramico-vao-livre.jpg',
        altPt: 'Laje corporativa curva livre de colunas com vista panorâmica de Pinheiros',
        altEn: 'Column-free curved corporate floorplate with panoramic city views',
        captionPt: 'Laje curva sem colunas internas — amplitude visual e flexibilidade total de layout',
        captionEn: 'Column-free curved floorplate offering unobstructed sightlines and layout flexibility',
        category: 'photo',
      },
      {
        src: '/images/edificios/torre-faria-lima/torre-faria-lima-conjunto-comercial-iluminacao-natural.jpg',
        altPt: 'Conjunto corporativo com carpete modular, forro acústico e luminárias instaladas',
        altEn: 'Corporate office suite with modular carpet, acoustic ceiling, and installed lighting',
        captionPt: 'Conjunto comercial pronto para implantação de estações de trabalho',
        captionEn: 'Office suite ready for corporate workstation layout',
        category: 'photo',
      },
      {
        src: '/images/edificios/torre-faria-lima/torre-faria-lima-interior-escritorio-corporativo-pinheiros.jpg',
        altPt: 'Sala de reunião corporativa mobiliada no Edifício Torre Faria Lima',
        altEn: 'Furnished corporate boardroom at Torre Faria Lima',
        captionPt: 'Exemplo de unidade com divisórias e salas de reunião estruturadas',
        captionEn: 'Example of furnished suite featuring partitioned meeting rooms',
        category: 'photo',
      },
      {
        src: '/images/edificios/torre-faria-lima/torre-faria-lima-perspectiva-torre-escritorios-faria-lima.jpg',
        altPt: 'Átrio de circulação integrado ao Complexo Cultural Tomie Ohtake',
        altEn: 'Circulation atrium connected to the Tomie Ohtake Cultural Complex',
        captionPt: 'Integração arquitetônica com o Complexo Cultural Tomie Ohtake',
        captionEn: 'Architectural integration with the Tomie Ohtake Cultural Complex',
        category: 'photo',
      },
      {
        src: '/images/edificios/torre-faria-lima/torre-faria-lima-planta-tipo-laje-corporativa-pinheiros.png',
        altPt: 'Planta esquemática do pavimento tipo do Edifício Torre Faria Lima dividida em dois salões',
        altEn: 'Typical floorplate schematic for Torre Faria Lima divided into two half-floor suites',
        captionPt: 'Planta tipo do pavimento — subdivisão simétrica em dois conjuntos de ~383 m²',
        captionEn: 'Typical floorplan schematic — symmetrical division into two ~383 sqm suites',
        category: 'floorplan',
      },
    ],
    faqs: [
      {
        questionPt: 'Qual é o endereço e o metrô mais próximo do Edifício Torre Faria Lima?',
        questionEn: 'What is the address and nearest metro station to Torre Faria Lima?',
        answerPt:
          'O edifício fica na Avenida Brigadeiro Faria Lima, 201 (esquina com Av. Pedroso de Morais, Pinheiros), a poucos minutos de caminhada da Estação Faria Lima da Linha 4-Amarela do Metrô e integrado ao Complexo Tomie Ohtake.',
        answerEn:
          'Torre Faria Lima is located at Av. Brigadeiro Faria Lima, 201 (corner of Av. Pedroso de Morais, Pinheiros), a short walk from Faria Lima Metro Station (Line 4-Yellow) and connected to the Tomie Ohtake Complex.',
      },
      {
        questionPt: 'Quais metragens de conjuntos estão disponíveis para locação no Torre Faria Lima?',
        questionEn: 'What suite sizes are available for lease at Torre Faria Lima?',
        answerPt:
          'O prédio trabalha com conjuntos corporativos de aproximadamente 383 m² (meia laje) e andares inteiros de ~766 m² BOMA, além de possibilidade de composição de múltiplas lajes conforme disponibilidade do momento.',
        answerEn:
          'The building features half-floor suites of approximately 383 sqm and full corporate floors of ~766 sqm BOMA, with contiguous multi-floor combinations depending on current availability.',
      },
      {
        questionPt: 'Qual a faixa de preço para alugar um conjunto no Torre Faria Lima?',
        questionEn: 'What is the typical monthly lease cost range at Torre Faria Lima?',
        answerPt:
          'As referências recentes de mercado operam na faixa de R$ 190 a R$ 230/m² de aluguel (variando entre entregas open space e unidades mobiliadas), além de condomínio estimado entre R$ 38 e R$ 45/m² e IPTU de R$ 15 a R$ 20/m², resultando em pacote estimado entre R$ 92 mil e R$ 115 mil mensais para um conjunto de 383 m².',
        answerEn:
          'Indicative market benchmarks range from R$ 190 to R$ 230/sqm in base rent (depending on open-space vs. furnished delivery), plus estimated CAM of R$ 38–45/sqm and property tax of R$ 15–20/sqm, yielding an estimated monthly package between R$ 92k and R$ 115k for a 383 sqm suite.',
      },
      {
        questionPt: 'A Octis oferece test-fit gratuito e apoio na negociação do Torre Faria Lima?',
        questionEn: 'Does Octis provide free test-fit and lease negotiation support for Torre Faria Lima?',
        answerPt:
          'Sim. Como consultoria de Tenant Representation, organizamos visitas guiadas, elaboramos estudo prévio de layout (test-fit gratuito) sobre a planta do conjunto e conduzimos a Carta de Intenção (LOI) para negociar valor, carência de obra e cláusulas contratuais a favor da sua empresa.',
        answerEn:
          'Yes. As your dedicated Tenant Representative, Octis arranges private tours, prepares a complimentary architectural test-fit layout on the floorplate, and negotiates your Letter of Intent (LOI) for optimal rent, rent-free periods, and contract protections.',
      },
    ],
    schemaPriceLow: 190,
    schemaPriceHigh: 230,
  },
  {
    slug: 'millenium-office-park',
    name: 'Millennium Office Park',
    alternateNames: ['Millenium Office Park', 'Av. Chedid Jafet, 222'],
    subtitlePt: 'Complexo empresarial de alto padrão com lajes amplas, auditório, heliponto e acesso interno ao Shopping JK Iguatemi na Vila Olímpia',
    subtitleEn: 'High-standard corporate complex featuring expansive floorplates, auditorium, helipad, and direct internal access to JK Iguatemi Mall in Vila Olímpia',
    regionPt: 'Vila Olímpia · Eixo JK / Marginal Pinheiros',
    regionEn: 'Vila Olímpia · JK / Marginal Pinheiros Corridor',
    address: 'Av. Chedid Jafet, 222',
    neighborhood: 'Vila Olímpia',
    city: 'São Paulo',
    state: 'SP',
    postalCode: '04551-065',
    classificationPt: 'Complexo Empresarial Alto Padrão · Passagem para o JK Iguatemi',
    classificationEn: 'Prime Corporate Complex · Internal JK Iguatemi Link',
    areaRangeSummaryPt: '627 m² a 1.254 m²',
    areaRangeSummaryEn: '627 sqm to 1,254 sqm',
    packageRangeSummaryPt: 'R$ 225 mil a R$ 270 mil/mês (laje ~1.254 m²)',
    packageRangeSummaryEn: 'R$ 225k – R$ 270k/month (floor ~1,254 sqm)',
    seoTitlePt: 'Millennium Office Park (Vila Olímpia): Aluguel de Lajes | Octis',
    seoTitleEn: 'Millennium Office Park (Vila Olímpia): Office Leasing | Octis',
    seoDescriptionPt: 'Alugue lajes de 1.254 m² ou conjuntos de 627 m² no Millennium Office Park (Av. Chedid Jafet, 222 — Vila Olímpia). Acesso ao JK Iguatemi e test-fit grátis.',
    seoDescriptionEn: 'Lease 1,254 sqm floors or ~627 sqm suites at Millennium Office Park (Av. Chedid Jafet, 222 — Vila Olímpia). Direct JK Iguatemi link and free test-fit.',
    overviewPt: [
      'Na Avenida Chedid Jafet, 222, em um dos pontos mais disputados da Vila Olímpia, o Millennium Office Park é um complexo corporativo consolidado, com fachada em vidro azul e granito e estrutura pensada para sedes de médias e grandes empresas.',
      'Cada pavimento tem cerca de 1.254,38 m² de área locável — podendo ser alugado inteiro ou dividido em dois conjuntos de ~627 m² — com piso elevado instalado, boa entrada de luz natural e 32 vagas vinculadas por andar (16 por meio conjunto), além de estacionamento rotativo no térreo com carregadores para veículos elétricos.',
      'No dia a dia, o destaque fica por conta da conveniência: passagem interna de pedestres ligada ao Shopping JK Iguatemi, restaurante no próprio complexo, auditório equipado, salas de treinamento, áreas externas ajardinadas e heliponto ligando as torres. Pela consultoria de Tenant Representation da Octis, sua empresa recebe test-fit gratuito e apoio direto na negociação da proposta.',
    ],
    overviewEn: [
      'At Avenida Chedid Jafet, 222 in one of Vila Olímpia’s main corporate pockets, Millennium Office Park is an established business complex featuring reflective-glass and granite facades alongside full on-site corporate amenities.',
      'Typical corporate floorplates deliver roughly 1,254.38 sqm of rentable area per level—fitting single-floor headquarters or ~627 sqm half-floor suites—complete with raised flooring, strong perimeter daylight, and 32 allocated spaces per floor (16 per half-suite), supplemented by 127 ground-level visitor/valet spaces and EV chargers.',
      'Day-to-day convenience is a clear draw: occupiers get a private pedestrian walkway straight to Shopping JK Iguatemi, an on-site restaurant, a fitted auditorium, training rooms, landscaped outdoor seating areas, and a rooftop helipad. Through Octis Real Estate’s Tenant Representation desk, prospective tenants receive a free architectural test-fit study and structured LOI negotiation.',
    ],
    highlightsPt: [
      'Lajes corporativas amplas de ~1.254,38 m² (ou conjuntos fracionados de ~627 m²)',
      '32 vagas privativas por andar (16 por conjunto), além de 127 vagas externas e rotativas com manobrista no térreo',
      'Pontos de recarga instalados para veículos elétricos no estacionamento',
      'Passagem exclusiva de pedestres conectando o complexo ao Shopping JK Iguatemi',
      'Heliponto exclusivo no topo das torres para embarque executivo ágil',
      'Auditório corporativo e salas de treinamento prontas para convenções e eventos internos',
      'Restaurante nas áreas comuns e espaços de convivência sob pilotis com jardim e redário',
      'Bicicletário no subsolo com vestiários equipados para incentivo à mobilidade ativa',
      'Sistema de ar-condicionado central, 3 elevadores sociais, piso elevado e segurança 24h com CFTV e catracas eletrônicas',
    ],
    highlightsEn: [
      'Expansive ~1,254.38 sqm full corporate floorplates (or ~627 sqm half-floor suites)',
      '32 allocated parking spaces per floor (16 per half-suite) plus 127 ground-level valet & visitor spaces',
      'Dedicated EV charging stations across the parking structure',
      'Private gated pedestrian connection directly to Shopping JK Iguatemi',
      'Signature rooftop helipad bridging the complex towers',
      'Fully equipped corporate auditorium and training rooms for company events',
      'On-site restaurant and landscaped ground-level decompression lounges',
      'Underground bicycle parking and full locker/shower facilities',
      'Central HVAC system, 3 social elevators, raised access floor, and 24/7 CCTV with turnstile security',
    ],
    locationHighlightsPt: [
      'Localizado na Av. Chedid Jafet, 222 — coração corporativo da Vila Olímpia',
      'Ligação interna direta de pedestres para o Shopping JK Iguatemi e a poucos minutos do Shopping Vila Olímpia',
      'Fácil acesso a pé à Estação Vila Olímpia (Linha 9-Esmeralda de trem / integração com corredor Faria Lima)',
      'Conexão imediata com a Marginal Pinheiros, Av. Presidente Juscelino Kubitschek e Av. Brigadeiro Faria Lima',
      'Cercado pelo Parque do Povo, hotéis executivos, bancos, academias e polo gastronômico do Itaim e Vila Olímpia',
    ],
    locationHighlightsEn: [
      'Prime address at Av. Chedid Jafet, 222 in the heart of Vila Olímpia',
      'Direct private pedestrian walkway to Shopping JK Iguatemi and minutes from Shopping Vila Olímpia',
      'Walking distance to Vila Olímpia Rail Station (Line 9-Esmeralda) and Faria Lima bus corridors',
      'Immediate vehicular access to Marginal Pinheiros, Av. Juscelino Kubitschek, and Av. Brigadeiro Faria Lima',
      'Steps from Parque do Povo, executive hotels, banks, fitness clubs, and top corporate dining',
    ],
    specs: [
      {
        labelPt: 'Endereço',
        labelEn: 'Address',
        valuePt: 'Av. Chedid Jafet, 222 — Vila Olímpia',
        valueEn: 'Av. Chedid Jafet, 222 — Vila Olímpia',
      },
      {
        labelPt: 'Área da Laje / Conjuntos',
        labelEn: 'Floorplate & Suites',
        valuePt: '~1.254 m² (laje inteira) ou ~627 m² (conjunto)',
        valueEn: '~1,254 sqm (full floor) or ~627 sqm (half)',
      },
      {
        labelPt: 'Vagas de Garagem',
        labelEn: 'Parking Allocation',
        valuePt: '32 vagas/andar (+ 127 rotativas e carregador EV)',
        valueEn: '32/floor (+ 127 visitor spaces & EV chargers)',
      },
      {
        labelPt: 'Infraestrutura Interna',
        labelEn: 'Technical Fit-Out',
        valuePt: 'Piso elevado, AC central e 3 elevadores sociais',
        valueEn: 'Raised floor, central HVAC & 3 social elevators',
      },
      {
        labelPt: 'Eventos & Amenidades',
        labelEn: 'Complex Amenities',
        valuePt: 'Auditório, restaurante, bicicletário e vestiário',
        valueEn: 'Auditorium, restaurant, bike rack & lockers',
      },
      {
        labelPt: 'Diferenciais Exclusivos',
        labelEn: 'Key Highlights',
        valuePt: 'Heliponto e acesso interno ao Shopping JK Iguatemi',
        valueEn: 'Rooftop helipad & private link to JK Iguatemi Mall',
      },
    ],
    suiteOptions: [
      {
        namePt: 'Laje Corporativa Completa',
        nameEn: 'Full Corporate Floorplate',
        area: '~1.254 m²',
        parking: '32 vagas privativas',
        fitoutPt: 'Piso elevado e vão amplo modulável',
        fitoutEn: 'Raised access floor & open-plan layout',
        availabilityPt: 'Sob consulta / Visita agendada',
        availabilityEn: 'Upon inquiry / Guided tour',
      },
      {
        namePt: 'Conjunto Corporativo (Meia Laje)',
        nameEn: 'Corporate Suite (Half Floor)',
        area: '~627 m²',
        parking: '16 vagas privativas',
        fitoutPt: 'Piso elevado com iluminação perimetral',
        fitoutEn: 'Raised floor with full perimeter daylight',
        availabilityPt: 'Conforme disponibilidade de módulo',
        availabilityEn: 'Subject to module availability',
      },
    ],
    commercialRanges: [
      {
        labelPt: 'Aluguel Pedido (Faixa de Mercado)',
        labelEn: 'Asking Base Rent (Estimated Range)',
        rangePt: 'R$ 135 a R$ 160 / m²',
        rangeEn: 'R$ 135 to R$ 160 / sqm',
        notePt: 'Referência indicativa conforme andar, metragem locada e condições contratuais.',
        noteEn: 'Indicative benchmark subject to floor level, leased area, and lease term.',
      },
      {
        labelPt: 'Condomínio (Faixa Estimada)',
        labelEn: 'Condominium / CAM (Estimated Range)',
        rangePt: 'R$ 24 a R$ 30 / m²',
        rangeEn: 'R$ 24 to R$ 30 / sqm',
        notePt: 'Rateio mensal estimado das despesas operacionais, segurança 24h e áreas comuns.',
        noteEn: 'Estimated monthly share of building operations, 24/7 security, and common amenities.',
      },
      {
        labelPt: 'IPTU (Faixa Estimada)',
        labelEn: 'Property Tax / IPTU (Estimated Range)',
        rangePt: 'R$ 20 a R$ 26 / m²',
        rangeEn: 'R$ 20 to R$ 26 / sqm',
        notePt: 'Estimativa mensal proporcional por metro quadrado de área locável.',
        noteEn: 'Estimated monthly municipal property tax per rentable sqm.',
      },
      {
        labelPt: 'Pacote Total Estimado (Laje ~1.254 m²)',
        labelEn: 'Total Estimated Monthly Package (~1,254 sqm)',
        rangePt: 'R$ 225 mil a R$ 270 mil / mês',
        rangeEn: 'R$ 225k to R$ 270k / month',
        notePt: 'Soma indicativa (aluguel + condomínio + IPTU), sujeita a negociação via LOI e carência.',
        noteEn: 'Indicative total (rent + CAM + IPTU), negotiable via LOI and rent-free periods.',
      },
    ],
    commercialDisclaimerPt:
      'Aviso importante: As condições comerciais, valores de aluguel, condomínio, IPTU e disponibilidade aqui exibidos são referências indicativas de mercado, podem mudar sem aviso prévio e devem ser formalmente confirmados junto à equipe da Octis no momento do interesse ou proposta.',
    commercialDisclaimerEn:
      'Important notice: All commercial conditions, asking rents, CAM fees, property taxes, and availability shown here are indicative references, may change without prior notice, and must be formally confirmed with Octis at the time of inquiry or proposal.',
    images: [
      {
        src: '/images/edificios/millenium-office-park/millenium-office-park-vila-olimpia-fachada-heliponto.jpg',
        altPt: 'Fachada corporativa do Millennium Office Park com torres envidraçadas e heliponto suspenso na Vila Olímpia',
        altEn: 'Corporate facade of Millennium Office Park featuring glass towers and elevated helipad bridge in Vila Olímpia',
        captionPt: 'Complexo Millennium Office Park (Av. Chedid Jafet, 222) — torres em vidro e granito com heliponto',
        captionEn: 'Millennium Office Park complex (Av. Chedid Jafet, 222) — glass and granite towers with rooftop helipad',
        category: 'photo',
      },
      {
        src: '/images/edificios/millenium-office-park/millenium-office-park-vila-olimpia-lobby-lounge.jpg',
        altPt: 'Lobby principal do Millennium Office Park com fachada envidraçada, piso em granito e lounge de espera',
        altEn: 'Main reception lobby of Millennium Office Park with floor-to-ceiling glass, granite floor, and waiting lounge',
        captionPt: 'Lobby principal envidraçado integrado ao paisagismo e área de espera executiva',
        captionEn: 'Glass-walled main lobby integrated with landscaping and executive seating lounge',
        category: 'photo',
      },
      {
        src: '/images/edificios/millenium-office-park/millenium-office-park-vila-olimpia-laje-corporativa.jpg',
        altPt: 'Laje corporativa de 1.254 m² no Millennium Office Park com piso elevado e ampla iluminação perimetral',
        altEn: '1,254 sqm corporate floorplate at Millennium Office Park with raised access floor and wraparound windows',
        captionPt: 'Salão corporativo amplo com piso elevado instalado e infraestrutura aérea pronta para layout',
        captionEn: 'Expansive corporate floorplate with raised flooring and overhead infrastructure ready for fit-out',
        category: 'photo',
      },
      {
        src: '/images/edificios/millenium-office-park/millenium-office-park-vila-olimpia-auditorio-corporativo.jpg',
        altPt: 'Auditório corporativo equipado com telão, sistema de som e assentos no Millennium Office Park',
        altEn: 'Equipped corporate auditorium with projection screen and seating at Millennium Office Park',
        captionPt: 'Auditório compartilhado do complexo pronto para convenções, treinamentos e palestras',
        captionEn: 'On-site corporate auditorium equipped for town halls, trainings, and company events',
        category: 'photo',
      },
      {
        src: '/images/edificios/millenium-office-park/millenium-office-park-vila-olimpia-acesso-jk-iguatemi.jpg',
        altPt: 'Passagem exclusiva de pedestres conectando o Millennium Office Park ao Shopping JK Iguatemi',
        altEn: 'Private gated pedestrian walkway connecting Millennium Office Park directly to Shopping JK Iguatemi',
        captionPt: 'Acesso exclusivo de pedestres diretamente integrado ao Shopping JK Iguatemi',
        captionEn: 'Private gated pedestrian passage connecting directly to Shopping JK Iguatemi',
        category: 'photo',
      },
      {
        src: '/images/edificios/millenium-office-park/millenium-office-park-vila-olimpia-laje-canto-vidro.jpg',
        altPt: 'Trecho envidraçado em bay window na laje do Millennium Office Park com piso elevado',
        altEn: 'Corner bay-window section on the Millennium Office Park floorplate with raised access floor',
        captionPt: 'Fachada envidraçada em ângulo com abundante luz natural para salas executivas ou de reunião',
        captionEn: 'Glazed bay-window corner ideal for boardrooms or executive collaboration areas',
        category: 'photo',
      },
      {
        src: '/images/edificios/millenium-office-park/millenium-office-park-vila-olimpia-recepcao-catracas.jpg',
        altPt: 'Portaria e controle de acesso por catracas eletrônicas no saguão do Millennium Office Park',
        altEn: 'Reception desk and electronic security turnstiles at Millennium Office Park',
        captionPt: 'Controle de acesso informatizado com catracas eletrônicas e vigilância 24 horas',
        captionEn: '24/7 security monitoring and automated access-control turnstiles',
        category: 'photo',
      },
      {
        src: '/images/edificios/millenium-office-park/millenium-office-park-vila-olimpia-area-convivencia.jpg',
        altPt: 'Área coberta de descompressão e convivência com mesas e mural artístico no Millennium Office Park',
        altEn: 'Covered outdoor decompression lounge with seating and mural art at Millennium Office Park',
        captionPt: 'Espaço de descompressão e convivência no térreo rodeado pelo jardim do empreendimento',
        captionEn: 'Ground-level decompression and breakout lounge surrounded by gardens',
        category: 'photo',
      },
      {
        src: '/images/edificios/millenium-office-park/millenium-office-park-vila-olimpia-hall-elevadores.jpg',
        altPt: 'Hall de elevadores do pavimento revestido em granito no Millennium Office Park',
        altEn: 'Granite-clad floor elevator lobby at Millennium Office Park',
        captionPt: 'Hall de elevadores do andar com acabamento em granito e acesso dedicado de serviço',
        captionEn: 'Floor elevator lobby finished in granite with dedicated social and service banks',
        category: 'photo',
      },
      {
        src: '/images/edificios/millenium-office-park/millenium-office-park-vila-olimpia-laje-vao-aberto.jpg',
        altPt: 'Vista panorâmica do vão livre interno com piso elevado e caixilhos contínuos no Millennium Office Park',
        altEn: 'Wide interior span with raised flooring and continuous perimeter glazing at Millennium Office Park',
        captionPt: 'Vão aberto modular adequado para estações de trabalho de alta densidade ou sede regional',
        captionEn: 'Modular open floorplate suited for high-efficiency workstations or regional headquarters',
        category: 'photo',
      },
    ],
    faqs: [
      {
        questionPt: 'Onde fica o Millennium Office Park e como é o acesso ao Shopping JK Iguatemi?',
        questionEn: 'Where is Millennium Office Park located and how does the JK Iguatemi connection work?',
        answerPt:
          'O empreendimento está na Avenida Chedid Jafet, 222, na Vila Olímpia (São Paulo), ao lado da Marginal Pinheiros e próximo à Estação Vila Olímpia. Os ocupantes possuem uma passagem exclusiva de pedestres com acesso direto ao Shopping JK Iguatemi.',
        answerEn:
          'Millennium Office Park sits at Av. Chedid Jafet, 222 in Vila Olímpia, adjacent to Marginal Pinheiros and near Vila Olímpia Rail Station. Occupiers enjoy a dedicated private pedestrian walkway straight into Shopping JK Iguatemi.',
      },
      {
        questionPt: 'Qual o tamanho das lajes e quantas vagas de garagem acompanham cada unidade?',
        questionEn: 'What are the floorplate sizes and parking ratios at Millennium Office Park?',
        answerPt:
          'Cada pavimento soma aproximadamente 1.254,38 m² de área locável com 32 vagas privativas de garagem — podendo ser ocupado como laje única ou dividido em dois conjuntos de ~627 m² (com 16 vagas cada). O complexo ainda dispõe de 127 vagas rotativas no térreo, manobrista e carregadores para carros elétricos.',
        answerEn:
          'Full floorplates span approximately 1,254.38 sqm with 32 allocated parking spaces, and can be leased whole or split into ~627 sqm half-floor suites (16 spaces each). There are also 127 ground-level valet/visitor spaces and EV chargers.',
      },
      {
        questionPt: 'Quais amenidades corporativas existem dentro do próprio condomínio?',
        questionEn: 'What corporate amenities are available on-site at the complex?',
        answerPt:
          'Além do acesso ao Shopping JK Iguatemi, o Millennium Office Park oferece auditório equipado, salas de treinamento, restaurante na área comum, espaços de descompressão, bicicletário com vestiários no subsolo, heliponto e segurança 24 horas.',
        answerEn:
          'Alongside private pedestrian access to Shopping JK Iguatemi, the complex provides a fully equipped auditorium, training rooms, an on-site restaurant, outdoor decompression zones, underground bike racks and locker rooms, a helipad, and 24/7 security.',
      },
      {
        questionPt: 'Os valores exibidos são definitivos ou podem ser negociados via Tenant Representation?',
        questionEn: 'Are the published rates fixed or negotiable through Tenant Representation?',
        answerPt:
          'As faixas de aluguel (R$ 135 a R$ 160/m²), condomínio e IPTU são referências indicativas que podem mudar sem aviso prévio e devem ser confirmadas no momento da consulta. Pela assessoria exclusiva da Octis, preparamos test-fit gratuito e negociamos carência de implantação e valor líquido na Carta de Intenção (LOI).',
        answerEn:
          'The published rent (R$ 135–160/sqm), CAM, and tax ranges are indicative benchmarks subject to change without prior notice and must be confirmed upon inquiry. Through Octis Tenant Representation, we provide a complimentary test-fit and negotiate net effective rent and rent-free periods via LOI.',
      },
    ],
    schemaPriceLow: 135,
    schemaPriceHigh: 160,
  },
  {
    slug: 'birmann-12',
    name: 'Edifício Birmann 12',
    subtitlePt: 'Lajes mobiliadas e prontas para ocupação imediata na Rua Alexandre Dumas, 1711 — Chácara Santo Antônio',
    subtitleEn: 'Turnkey furnished corporate floorplates ready for immediate occupancy on Rua Alexandre Dumas, 1711 — Chácara Santo Antônio',
    regionPt: 'Chácara Santo Antônio · Eixo Chucri Zaidan / Berrini',
    regionEn: 'Chácara Santo Antônio · Chucri Zaidan / Berrini Axis',
    address: 'Rua Alexandre Dumas, 1711',
    neighborhood: 'Chácara Santo Antônio',
    city: 'São Paulo',
    state: 'SP',
    postalCode: '04717-004',
    classificationPt: 'Complexo Corporativo · Lajes Mobiliadas (Plug & Play)',
    classificationEn: 'Corporate Complex · Turnkey Furnished Floorplates',
    areaRangeSummaryPt: '1.093 m² a 1.665 m²',
    areaRangeSummaryEn: '1,093 sqm to 1,665 sqm',
    packageRangeSummaryPt: 'R$ 118 mil a R$ 142 mil/mês (conjunto ~1.097 m²)',
    packageRangeSummaryEn: 'R$ 118k – R$ 142k/month (suite ~1,097 sqm)',
    seoTitlePt: 'Edifício Birmann 12 — Lajes | Octis Real Estate',
    seoTitleEn: 'Birmann 12 Building — Offices | Octis Real Estate',
    seoDescriptionPt: 'Alugue lajes de 1.093 m² a 1.665 m² no Birmann 12 (Chácara Santo Antônio). Opções mobiliadas com 170 posições, gerador 100% e test-fit grátis.',
    seoDescriptionEn: 'Lease 1,093 to 1,665 sqm floorplates at Birmann 12 in São Paulo. Turnkey suites (~170 workstations), full backup power, and free test-fit.',
    overviewPt: [
      'Na Rua Alexandre Dumas, 1711, no eixo corporativo da Chácara Santo Antônio, o Edifício Birmann 12 faz parte de um complexo empresarial conhecido pela boa especificação técnica, áreas verdes amplas e serviços internos no próprio condomínio.',
      'As unidades disponíveis vão de 1.093 m² a 1.665 m², com a partir de 17 vagas de garagem vinculadas e opções já mobiliadas — cerca de 170 estações de trabalho, salas de reunião envidraçadas, salas de diretoria e copa montada, o que reduz bastante o investimento inicial de obra.',
      'Na operação diária, o prédio entrega geradores para 100% da demanda em caso de queda de energia, controle de acesso por biometria facial e QR Code, auditório para 50 pessoas, cafeteria, ambulatório e carregadores para carros elétricos. Pela Octis Real Estate, sua empresa conta com comparativo de custo de ocupação e representação exclusiva do test-fit ao fechamento da Carta de Intenção (LOI).',
    ],
    overviewEn: [
      'At Rua Alexandre Dumas, 1711 in the established Chácara Santo Antônio business corridor, Edifício Birmann 12 belongs to a well-known corporate complex valued for reliable building systems, landscaped grounds, and practical on-site services.',
      'Available spaces range from 1,093 sqm to 1,665 sqm, paired with 17+ dedicated parking spaces per suite and turnkey furnished layouts featuring roughly 170 workstations, glazed meeting rooms, private executive offices, and a fitted pantry—cutting upfront fit-out CAPEX.',
      'Building infrastructure includes 100% full-building backup power generators, central HVAC, upgraded facial-recognition and QR Code turnstiles, a 50-seat auditorium, cafeteria, on-site medical clinic, 24-hour loading docks, and EV charging points. Through Octis Real Estate’s Tenant Representation desk, occupiers receive complimentary layout studies and benchmarked LOI negotiations.',
    ],
    highlightsPt: [
      'Conjuntos corporativos amplos de 1.093 m² a 1.665 m² com opções mobiliadas (cerca de 170 posições de trabalho)',
      'A partir de 17 vagas de garagem por unidade, além de área VIP no 1º subsolo e carregadores para veículos elétricos',
      '4 elevadores por torre (sendo 2 integrados aos subsolos de garagem)',
      'Geradores de emergência atendendo 100% das áreas privativas e comuns do empreendimento',
      'Ar-condicionado central e catracas renovadas com leitor facial e autenticação por QR Code',
      'Auditório para até 50 pessoas, cafeteria com área de convivência e programação semanal de eventos',
      'Ambulatório médico, bicicletário e vestiário para usuários e bicicletário dedicado a visitantes',
      'Conveniências internas: salão de beleza, lava-rápido e serviço de lavanderia no complexo',
      'Docas com operação 24 horas, programa de reciclagem de resíduos e Selo de Acessibilidade',
    ],
    highlightsEn: [
      'Large corporate suites from 1,093 sqm to 1,665 sqm including turnkey furnished options (~170 workstations)',
      '17+ dedicated parking spaces per suite, VIP first-basement parking zone, and EV charging stations',
      '4 elevators per tower (including 2 direct basement-level parking elevators)',
      'Full-building backup generators supporting 100% of tenant and common-area loads',
      'Central air-conditioning and upgraded security turnstiles with facial recognition & QR Code access',
      '50-seat auditorium, spacious cafeteria lounge, and weekly tenant community programming',
      'On-site medical clinic, occupier bicycle storage with locker rooms, and separate visitor bike racks',
      'Everyday on-site amenities including hair salon, express car wash, and laundry drop-off',
      '24-hour loading docks, waste recycling program, and certified Accessibility Seal',
    ],
    locationHighlightsPt: [
      'Localizado na Rua Alexandre Dumas, 1711 — polo empresarial consolidado da Chácara Santo Antônio',
      'Acesso rápido às avenidas Dr. Chucri Zaidan, Engenheiro Luís Carlos Berrini e Marginal Pinheiros',
      'Fácil deslocamento até estações de trem e metrô da região (Linha 9-Esmeralda e Linha 5-Lilás)',
      'Próximo a grandes centros comerciais e de compras (Morumbi Shopping e Market Place)',
      'Entorno completo com redes hoteleiras, agências bancárias, restaurantes corporativos e serviços essenciais',
    ],
    locationHighlightsEn: [
      'Positioned at Rua Alexandre Dumas, 1711 in the sought-after Chácara Santo Antônio business district',
      'Fast access to Av. Dr. Chucri Zaidan, Av. Eng. Luís Carlos Berrini, and Marginal Pinheiros',
      'Convenient connectivity to nearby rail and metro corridors (Line 9-Esmeralda and Line 5-Lilás)',
      'Minutes from major retail hubs including Morumbi Shopping and Market Place Mall',
      'Surrounded by corporate hotels, banks, dining options, and everyday business services',
    ],
    specs: [
      {
        labelPt: 'Endereço',
        labelEn: 'Address',
        valuePt: 'Rua Alexandre Dumas, 1711 — Chácara Sto. Antônio',
        valueEn: 'Rua Alexandre Dumas, 1711 — Chácara Sto. Antônio',
      },
      {
        labelPt: 'Áreas Disponíveis',
        labelEn: 'Available Suite Sizes',
        valuePt: '1.093 m² / 1.097 m² e 1.665 m²',
        valueEn: '1,093 sqm / 1,097 sqm & 1,665 sqm',
      },
      {
        labelPt: 'Vagas & Mobilidade',
        labelEn: 'Parking & E-Mobility',
        valuePt: 'A partir de 17 vagas/unidade + carregador EV e área VIP',
        valueEn: '17+ spaces/unit + EV chargers & VIP basement zone',
      },
      {
        labelPt: 'Energia & Elevadores',
        labelEn: 'Power & Vertical Transit',
        valuePt: 'Gerador 100% e 4 elevadores/torre (2 até subsolo)',
        valueEn: '100% backup generator & 4 elevators/tower',
      },
      {
        labelPt: 'Segurança & Tecnologia',
        labelEn: 'Access & Security',
        valuePt: 'Leitor facial, QR Code, AC central e docas 24h',
        valueEn: 'Facial recognition, QR Code, central HVAC & 24h docks',
      },
      {
        labelPt: 'Amenidades no Complexo',
        labelEn: 'On-Site Amenities',
        valuePt: 'Auditório (50 lug.), cafeteria, ambulatório e serviços',
        valueEn: '50-seat auditorium, cafe, clinic & concierge services',
      },
    ],
    suiteOptions: [
      {
        namePt: 'Conjunto Corporativo Mobiliado',
        nameEn: 'Turnkey Furnished Suite',
        area: '1.093 m² a 1.097 m²',
        parking: 'A partir de 17 vagas',
        fitoutPt: 'Mobiliado (~170 estações, salas de reunião e copa)',
        fitoutEn: 'Furnished (~170 workstations, boardrooms & pantry)',
        availabilityPt: 'Pronto para ocupação / Sob consulta',
        availabilityEn: 'Move-in ready / Upon inquiry',
      },
      {
        namePt: 'Conjunto Amplo / Laje Estendida',
        nameEn: 'Expanded Floorplate Option',
        area: '1.665 m²',
        parking: 'Proporção ampliada sob consulta',
        fitoutPt: 'Configuração corporativa de grande porte',
        fitoutEn: 'Large-format corporate layout',
        availabilityPt: 'Mediante confirmação de disponibilidade',
        availabilityEn: 'Subject to availability confirmation',
      },
    ],
    commercialRanges: [
      {
        labelPt: 'Aluguel Pedido (Faixa de Mercado)',
        labelEn: 'Asking Base Rent (Estimated Range)',
        rangePt: 'R$ 72 a R$ 86 / m²',
        rangeEn: 'R$ 72 to R$ 86 / sqm',
        notePt: 'Referência indicativa conforme unidade, estado mobiliado e condições contratuais.',
        noteEn: 'Indicative benchmark depending on suite size, turnkey fit-out, and lease term.',
      },
      {
        labelPt: 'Condomínio (Faixa Estimada)',
        labelEn: 'Condominium / CAM (Estimated Range)',
        rangePt: 'R$ 28 a R$ 35 / m²',
        rangeEn: 'R$ 28 to R$ 35 / sqm',
        notePt: 'Estimativa mensal sujeita à apuração da administração predial.',
        noteEn: 'Estimated monthly building operating fee.',
      },
      {
        labelPt: 'IPTU (Faixa Estimada)',
        labelEn: 'Property Tax / IPTU (Estimated Range)',
        rangePt: 'R$ 7,50 a R$ 10,50 / m²',
        rangeEn: 'R$ 7.50 to R$ 10.50 / sqm',
        notePt: 'Valor mensal proporcional por metro quadrado de área locável.',
        noteEn: 'Estimated monthly municipal property tax per sqm.',
      },
      {
        labelPt: 'Pacote Total Estimado (~1.097 m² Mobiliado)',
        labelEn: 'Total Estimated Monthly Package (~1,097 sqm)',
        rangePt: 'R$ 118 mil a R$ 142 mil / mês',
        rangeEn: 'R$ 118k to R$ 142k / month',
        notePt: 'Estimativa global (aluguel + condomínio + IPTU), negociável via LOI e carência.',
        noteEn: 'Combined rent + CAM + tax estimate, negotiable via LOI and rent-free terms.',
      },
    ],
    commercialDisclaimerPt:
      'Aviso importante: As condições comerciais, valores de aluguel, condomínio, IPTU e disponibilidade aqui exibidos são referências indicativas, podem mudar sem aviso prévio e devem ser formalmente confirmados junto à Octis no momento do interesse ou proposta.',
    commercialDisclaimerEn:
      'Important notice: All commercial conditions, asking rents, CAM fees, property taxes, and availability shown here are indicative references, may change without prior notice, and must be formally confirmed with Octis upon inquiry.',
    images: [
      {
        src: '/images/edificios/birmann-12/octis-dumas-1711-01-fachada.jpg',
        altPt: 'Fachada do Edifício Birmann 12 na Rua Alexandre Dumas, 1711 na Chácara Santo Antônio',
        altEn: 'Exterior facade of Birmann 12 corporate towers at Rua Alexandre Dumas, 1711 in São Paulo',
        captionPt: 'Torres corporativas e acesso principal na Rua Alexandre Dumas, 1711',
        captionEn: 'Corporate towers and main plaza entrance on Rua Alexandre Dumas, 1711',
        category: 'photo',
      },
      {
        src: '/images/edificios/birmann-12/octis-dumas-1711-02-estacoes-trabalho.jpg',
        altPt: 'Salão corporativo mobiliado com estações de trabalho e iluminação natural no Birmann 12',
        altEn: 'Turnkey furnished open-plan office area with workstations and natural daylight at Birmann 12',
        captionPt: 'Conjunto mobiliado com iluminação natural e estações prontas para operação imediata',
        captionEn: 'Move-in ready furnished open office with abundant perimeter daylight',
        category: 'photo',
      },
      {
        src: '/images/edificios/birmann-12/octis-dumas-1711-03-boardroom.jpg',
        altPt: 'Sala de reunião executiva de grande porte mobiliada no Edifício Birmann 12',
        altEn: 'Large furnished executive boardroom with connectivity boxes at Birmann 12',
        captionPt: 'Sala de reunião executiva equipada com mesa ampla, cadeiras ergonômicas e persianas',
        captionEn: 'Large executive boardroom outfitted with power/data boxes and solar shades',
        category: 'photo',
      },
      {
        src: '/images/edificios/birmann-12/octis-dumas-1711-04-copa-lounge.jpg',
        altPt: 'Copa corporativa e espaço de refeições privativo do conjunto no Birmann 12',
        altEn: 'Private office pantry and breakroom dining space at Birmann 12',
        captionPt: 'Copa privativa e área de apoio para refeições e pausas da equipe',
        captionEn: 'Dedicated staff pantry and breakout dining area within the suite',
        category: 'photo',
      },
      {
        src: '/images/edificios/birmann-12/octis-dumas-1711-05-salas-envidracadas.jpg',
        altPt: 'Sequência de salas privativas com divisórias em vidro e armários de apoio no Birmann 12',
        altEn: 'Row of glass-partitioned private offices and storage lockers at Birmann 12',
        captionPt: 'Salas privativas envidraçadas com faixa jateada integradas ao salão principal',
        captionEn: 'Frosted-glass private offices and focus rooms adjacent to the main floor',
        category: 'photo',
      },
      {
        src: '/images/edificios/birmann-12/octis-dumas-1711-06-sala-reuniao-vista.jpg',
        altPt: 'Sala de reunião média com vista para a cobertura do átrio do complexo Birmann',
        altEn: 'Mid-sized meeting room overlooking the central rotunda atrium at Birmann 12',
        captionPt: 'Sala de reunião intermediária voltada para a rotunda central do complexo',
        captionEn: 'Mid-sized meeting room overlooking the complex’s central atrium dome',
        category: 'photo',
      },
      {
        src: '/images/edificios/birmann-12/octis-dumas-1711-07-laje-mobiliada.jpg',
        altPt: 'Área operacional mobiliada com baias lineares e armários de arquivo no Birmann 12',
        altEn: 'Operational office wing with linear workstation clusters and filing cabinets at Birmann 12',
        captionPt: 'Layout operacional estruturado com até 170 posições de trabalho e arquivos',
        captionEn: 'Structured floorplan supporting up to 170 workstations and storage units',
        category: 'photo',
      },
      {
        src: '/images/edificios/birmann-12/octis-dumas-1711-08-sala-conselho.jpg',
        altPt: 'Vista frontal da sala de conselho através de fachada interna envidraçada',
        altEn: 'Front view of the glass-walled executive boardroom from the office corridor',
        captionPt: 'Fachada envidraçada da sala de conselho com portas duplas de acesso',
        captionEn: 'Full-height glazed enclosure and double doors of the main boardroom',
        category: 'photo',
      },
      {
        src: '/images/edificios/birmann-12/octis-dumas-1711-09-sala-colaborativa.jpg',
        altPt: 'Sala colaborativa de canto com duas faces de janela e lousa de vidro',
        altEn: 'Corner collaboration room with dual window exposure and glass whiteboard',
        captionPt: 'Sala de projetos em posição de canto equipada com quadro branco em vidro',
        captionEn: 'Corner project room with dual perimeter windows and glass whiteboard',
        category: 'photo',
      },
      {
        src: '/images/edificios/birmann-12/octis-dumas-1711-10-open-space-profundo.jpg',
        altPt: 'Perspectiva longitudinal do salão mobiliado em vão contínuo no Edifício Birmann 12',
        altEn: 'Longitudinal view across the expansive furnished office floor at Birmann 12',
        captionPt: 'Perspectiva longitudinal do andar — amplitude, forro acústico modular e iluminação linear',
        captionEn: 'Full-length floor perspective showcasing modular acoustic ceiling and lighting',
        category: 'photo',
      },
    ],
    faqs: [
      {
        questionPt: 'Onde fica o Edifício Birmann 12 e quais os principais eixos de acesso?',
        questionEn: 'Where is Edifício Birmann 12 located and what are its main access corridors?',
        answerPt:
          'O empreendimento está na Rua Alexandre Dumas, 1711, na Chácara Santo Antônio (Zona Sul de São Paulo), com ligação rápida às avenidas Dr. Chucri Zaidan, Eng. Luís Carlos Berrini e Marginal Pinheiros.',
        answerEn:
          'The complex is located at Rua Alexandre Dumas, 1711 in Chácara Santo Antônio (South Zone of São Paulo), providing quick access to Av. Dr. Chucri Zaidan, Av. Berrini, and Marginal Pinheiros.',
      },
      {
        questionPt: 'Os conjuntos no Birmann 12 podem ser alugados já mobiliados?',
        questionEn: 'Are suites at Birmann 12 available in turnkey furnished condition?',
        answerPt:
          'Sim. Há unidades de 1.093 m² a 1.665 m² com opções totalmente mobiliadas e configuradas para cerca de 170 posições de trabalho, salas de reunião, salas privativas e copa instalada — acelerando a mudança e reduzindo o investimento inicial em obra.',
        answerEn:
          'Yes. Available 1,093 sqm to 1,665 sqm suites include turnkey furnished layouts configured for approximately 170 workstations, equipped boardrooms, private offices, and a fitted pantry, drastically reducing move-in timelines and fit-out CAPEX.',
      },
      {
        questionPt: 'Qual infraestrutura de energia, estacionamento e conveniências o prédio oferece?',
        questionEn: 'What power backup, parking, and on-site amenities does Birmann 12 offer?',
        answerPt:
          'O complexo dispõe de geradores que atendem 100% do prédio, 4 elevadores por torre, controle facial e QR Code, auditório para 50 pessoas, cafeteria, ambulatório, bicicletário com vestiário, docas 24h, carregadores para carros elétricos (com área VIP no 1º subsolo) e serviços como lavanderia, salão e lava-rápido.',
        answerEn:
          'Birmann 12 features 100% backup power generators, 4 elevators per tower, facial-recognition and QR Code access, a 50-seat auditorium, cafeteria, medical clinic, bike racks with locker rooms, 24h docks, EV chargers, VIP basement parking, and concierge amenities.',
      },
      {
        questionPt: 'Os valores de locação e pacote mensal são fixos ou negociáveis?',
        questionEn: 'Are the published lease rates fixed or negotiable?',
        answerPt:
          'As faixas de aluguel (R$ 72 a R$ 86/m²), condomínio e IPTU são referências indicativas que podem mudar sem aviso prévio e devem ser confirmadas no momento da consulta. Pela Octis (Tenant Representation), estruturamos proposta formal via LOI para negociar valor, carência e condições contratuais.',
        answerEn:
          'The displayed rent (R$ 72–86/sqm), CAM, and tax ranges are indicative references subject to change without prior notice and must be formally confirmed upon inquiry. Through Octis Tenant Representation, we benchmark comps and negotiate rent-free periods and lease terms via LOI.',
      },
    ],
    schemaPriceLow: 72,
    schemaPriceHigh: 86,
  },
  {
    slug: 'river-south-1492',
    name: 'Edifício River South',
    subtitlePt: 'Projeto autoral de Perkins & Will com lajes modulares, terraços arborizados e infraestrutura corporativa e hospitalar a 650 m do Metrô Butantã',
    subtitleEn: 'Perkins & Will architectural tower featuring modular floorplates, landscaped terraces, and dual corporate/healthcare readiness 650 m from Butantã Metro',
    regionPt: 'Butantã · Eixo Pinheiros / Faria Lima',
    regionEn: 'Butantã · Pinheiros / Faria Lima Corridor',
    address: 'Rua Agostinho Cantu, 190',
    neighborhood: 'Butantã',
    city: 'São Paulo',
    state: 'SP',
    postalCode: '05501-010',
    architect: 'Perkins & Will',
    classificationPt: 'Uso Misto Alto Padrão · Projeto Perkins & Will',
    classificationEn: 'Prime Mixed-Use Tower · Perkins & Will Design',
    areaRangeSummaryPt: '741 m² a 20.609 m²',
    areaRangeSummaryEn: '741 sqm to 20,609 sqm',
    packageRangeSummaryPt: 'R$ 278 mil a R$ 330 mil/mês (laje ~1.594 m²)',
    packageRangeSummaryEn: 'R$ 278k – R$ 330k/month (floor ~1,594 sqm)',
    seoTitlePt: 'Edifício River South (Butantã) | Octis Real Estate',
    seoTitleEn: 'River South Building (Butantã) | Octis Real Estate',
    seoDescriptionPt: 'Alugue lajes de 741 m² a 20.609 m² no Edifício River South, perto do Metrô Butantã, USP e Faria Lima. Projeto Perkins & Will e test-fit grátis.',
    seoDescriptionEn: 'Lease 741 sqm to 20,609 sqm blocks at River South near Butantã Metro, USP, and Faria Lima. Perkins & Will design with complimentary test-fit.',
    overviewPt: [
      'Concebido pelo renomado escritório internacional de arquitetura Perkins & Will, o Edifício River South está localizado na Rua Agostinho Cantu, 190, no Butantã — a poucos minutos da Avenida Brigadeiro Faria Lima, da Marginal Pinheiros e a 650 metros da Estação Butantã do Metrô (Linha 4-Amarela).',
      'Com proposta de uso misto e volumetria escalonada com terraços ajardinados, o empreendimento disponibiliza 10 pavimentos corporativos (incluindo 2 andares com mezanino), oferecendo flexibilidade para ocupações a partir de 741 m², conjuntos referência de ~1.594,34 m² BOMA ou blocos contínuos que superam 20.600 m² para grandes sedes.',
      'Um ponto técnico importante do projeto está nos elevadores: as cabines têm 2,70 metros de altura livre e portas largas tanto nos elevadores sociais quanto nos de maca, o que permite instalar desde escritórios e centros de tecnologia até clínicas, laboratórios e operações de saúde. Com a consultoria de Tenant Representation da Octis, sua empresa conta com estudo de layout gratuito e condução direta da Carta de Intenção (LOI).',
    ],
    overviewEn: [
      'Designed by internationally acclaimed architectural firm Perkins & Will, River South is situated at Rua Agostinho Cantu, 190 in Butantã—just minutes from Avenida Brigadeiro Faria Lima and Marginal Pinheiros, and 650 meters from Butantã Metro Station (Yellow Line 4).',
      'Structured as a contemporary mixed-use tower with stepped landscaped terraces, the property features 10 corporate floors (including 2 mezzanine levels) with modular leasing flexibility starting at 741 sqm, flagship ~1,594.34 sqm BOMA floorplates, and contiguous multi-floor blocks exceeding 20,600 sqm.',
      'A standout engineering attribute is its vertical circulation: 2.70-meter high elevator cabs paired with wide-door passenger and stretcher-ready shafts support conventional corporate headquarters, R&D hubs near USP, as well as healthcare clinics and specialized diagnostic facilities. Octis Real Estate’s Tenant Representation team provides complimentary architectural test-fit studies and data-backed LOI negotiations.',
    ],
    highlightsPt: [
      'Projeto arquitetônico contemporâneo assinado pela Perkins & Will com terraços escalonados arborizados',
      'Disponibilidade modular: conjuntos a partir de 741 m², laje padrão de ~1.594,34 m² BOMA e até 20.609 m² contínuos',
      '10 pavimentos corporativos no total, incluindo 2 andares dotados de mezanino',
      'De 12 a 24 vagas de estacionamento por andar (ex.: 14 vagas vinculadas na referência de ~1.594 m²)',
      'Elevadores preparados para transporte de macas e equipamentos (cabines com 2,70 m de altura)',
      'Portas amplas nos elevadores sociais (1,10 m × 2,20 m) e nos elevadores de serviço/maca (1,20 m × 2,20 m)',
      'Infraestrutura de uso misto adequada para escritórios corporativos, tecnologia, clínicas e saúde',
      'Bicicletário corporativo estruturado com vestiários e fachada de alto desempenho acústico e térmico',
    ],
    highlightsEn: [
      'Contemporary architectural design by Perkins & Will featuring stepped landscaped terraces',
      'Highly scalable areas: from 741 sqm units and ~1,594.34 sqm BOMA floors up to 20,609 sqm blocks',
      '10 dedicated corporate floors in total, including 2 levels with mezzanine configurations',
      '12 to 24 parking spaces per floor (e.g., 14 spaces allocated on the ~1,594 sqm BOMA benchmark)',
      'Stretcher-capable elevator engineering with generous 2.70-meter interior cab height',
      'Oversized elevator doorways (1.10 m × 2.20 m passenger and 1.20 m × 2.20 m service/stretcher)',
      'Versatile mixed-use specifications suited to corporate headquarters, tech labs, or healthcare groups',
      'Full-service corporate bike storage, locker facilities, and high-efficiency glazed facade',
    ],
    locationHighlightsPt: [
      'Localizado na Rua Agostinho Cantu, 190 — Butantã, em conexão direta com o vetor Pinheiros / Faria Lima',
      'A apenas 650 metros da Estação Butantã do Metrô (Linha 4-Amarela)',
      'A cerca de 2,0 km da Avenida Brigadeiro Faria Lima e próximo à Marginal Pinheiros',
      'A 1,6 km da Universidade de São Paulo (USP) — boa localização para centros de P&D e equipes técnicas',
      'Cerca de 9,6 km do Aeroporto de Congonhas, facilitando deslocamentos executivos',
    ],
    locationHighlightsEn: [
      'Positioned at Rua Agostinho Cantu, 190 in Butantã with fast links to Pinheiros and Faria Lima',
      'Only 650 meters on foot from Butantã Metro Station (Yellow Line 4)',
      'Roughly 2.0 km from Avenida Brigadeiro Faria Lima and adjacent to Marginal Pinheiros',
      'Just 1.6 km from the University of São Paulo (USP), ideal for R&D and talent access',
      'Approximately 9.6 km from Congonhas Airport for executive travel convenience',
    ],
    specs: [
      {
        labelPt: 'Endereço',
        labelEn: 'Address',
        valuePt: 'Rua Agostinho Cantu, 190 — Butantã',
        valueEn: 'Rua Agostinho Cantu, 190 — Butantã',
      },
      {
        labelPt: 'Projeto Arquitetônico',
        labelEn: 'Architecture',
        valuePt: 'Perkins & Will (Uso Misto)',
        valueEn: 'Perkins & Will (Mixed-Use)',
      },
      {
        labelPt: 'Conjuntos & Lajes',
        labelEn: 'Floorplates & Area',
        valuePt: '741 m² · ~1.594 m² BOMA · até 20.609 m²',
        valueEn: '741 sqm · ~1,594 sqm BOMA · up to 20,609 sqm',
      },
      {
        labelPt: 'Pavimentos Corporativos',
        labelEn: 'Corporate Levels',
        valuePt: '10 andares (2 com mezanino)',
        valueEn: '10 floors (including 2 with mezzanine)',
      },
      {
        labelPt: 'Vagas por Pavimento',
        labelEn: 'Parking Per Floor',
        valuePt: '12 a 24 vagas por andar',
        valueEn: '12 to 24 spaces per floor',
      },
      {
        labelPt: 'Elevadores Especiais',
        labelEn: 'Vertical Transit',
        valuePt: 'Cabines 2,70 m · portas 1,10 m / 1,20 m (maca)',
        valueEn: '2.70 m cabs · 1.10 m / 1.20 m stretcher doors',
      },
    ],
    suiteOptions: [
      {
        namePt: 'Laje Corporativa BOMA',
        nameEn: 'Full BOMA Floorplate',
        area: '~1.594 m² BOMA',
        parking: '14 vagas (12 a 24/andar)',
        fitoutPt: 'Open space modular (corporativo ou saúde)',
        fitoutEn: 'Modular open floor (office or healthcare)',
        availabilityPt: 'Sob consulta / Visita agendada',
        availabilityEn: 'Upon inquiry / Guided tour',
      },
      {
        namePt: 'Conjunto Modular / Blocos Contíguos',
        nameEn: 'Modular Suite / Contiguous Block',
        area: '741 m² a 20.609 m²+',
        parking: 'Proporcional ao módulo locado',
        fitoutPt: 'Opções com mezanino e terraço privativo',
        fitoutEn: 'Options with mezzanine & private terrace',
        availabilityPt: 'Conforme disponibilidade de andares',
        availabilityEn: 'Subject to floor schedule',
      },
    ],
    commercialRanges: [
      {
        labelPt: 'Aluguel Pedido (Faixa de Mercado)',
        labelEn: 'Asking Base Rent (Estimated Range)',
        rangePt: 'R$ 145 a R$ 170 / m²',
        rangeEn: 'R$ 145 to R$ 170 / sqm',
        notePt: 'Referência indicativa conforme andar, metragem locada e especificações de entrega.',
        noteEn: 'Indicative benchmark varying by floor height, leased area, and handover condition.',
      },
      {
        labelPt: 'Condomínio (Faixa Estimada)',
        labelEn: 'Condominium / CAM (Estimated Range)',
        rangePt: 'R$ 18 a R$ 23 / m²',
        rangeEn: 'R$ 18 to R$ 23 / sqm',
        notePt: 'Estimativa mensal sujeita a revisão e apuração operacional do condomínio.',
        noteEn: 'Estimated monthly building operating fee subject to administration review.',
      },
      {
        labelPt: 'IPTU (Faixa Estimada)',
        labelEn: 'Property Tax / IPTU (Estimated Range)',
        rangePt: 'R$ 11 a R$ 15 / m²',
        rangeEn: 'R$ 11 to R$ 15 / sqm',
        notePt: 'Valor mensal estimado proporcional por metro quadrado de área locável.',
        noteEn: 'Estimated monthly municipal property tax per rentable sqm.',
      },
      {
        labelPt: 'Pacote Total Estimado (Laje ~1.594 m²)',
        labelEn: 'Total Estimated Monthly Package (~1,594 sqm)',
        rangePt: 'R$ 278 mil a R$ 330 mil / mês',
        rangeEn: 'R$ 278k to R$ 330k / month',
        notePt: 'Estimativa global (aluguel + condomínio + IPTU), negociável via LOI e carência de implantação.',
        noteEn: 'Combined rent + CAM + tax estimate, negotiable via LOI and fit-out rent-free terms.',
      },
    ],
    commercialDisclaimerPt:
      'Aviso importante: As condições comerciais, valores de aluguel, condomínio, IPTU e disponibilidade aqui exibidos são referências indicativas, podem mudar sem aviso prévio e devem ser formalmente confirmados junto à Octis no momento do interesse ou proposta.',
    commercialDisclaimerEn:
      'Important notice: All commercial conditions, asking rents, CAM fees, property taxes, and availability shown here are indicative references, may change without prior notice, and must be formally confirmed with Octis upon inquiry.',
    images: [
      {
        src: '/images/edificios/river-south-1492/octis-cantu-190-01-torre.png',
        altPt: 'Perspectiva da fachada escalonada com terraços arborizados do Edifício River South no Butantã',
        altEn: 'Stepped architectural facade with landscaped terraces at Edifício River South in Butantã',
        captionPt: 'Edifício River South (Rua Agostinho Cantu, 190) — arquitetura autoral de Perkins & Will',
        captionEn: 'River South Building (Rua Agostinho Cantu, 190) — architectural design by Perkins & Will',
        category: 'photo',
      },
      {
        src: '/images/edificios/river-south-1492/octis-cantu-190-02-laje-open-space.jpg',
        altPt: 'Laje corporativa em vão aberto com iluminação perimetral e vista para Pinheiros no River South',
        altEn: 'Open-plan corporate floorplate with wraparound glazing overlooking Pinheiros at River South',
        captionPt: 'Laje corporativa panorâmica em open space com luz natural contínua',
        captionEn: 'Panoramic open-space floorplate with continuous perimeter daylight',
        category: 'photo',
      },
      {
        src: '/images/edificios/river-south-1492/octis-cantu-190-03-lobby.jpg',
        altPt: 'Lobby principal com pé-direito elevado, balcão monolítico e jardim interno no River South',
        altEn: 'Double-height main reception lobby with natural stone desk and indoor greenery at River South',
        captionPt: 'Lobby corporativo com pé-direito alto, controle de acesso e paisagismo integrado',
        captionEn: 'High-ceiling main lobby featuring access turnstiles and integrated landscaping',
        category: 'photo',
      },
      {
        src: '/images/edificios/river-south-1492/octis-cantu-190-04-boardroom.jpg',
        altPt: 'Sala de reunião executiva panorâmica com forro amadeirado acústico no Edifício River South',
        altEn: 'Panoramic executive boardroom with acoustic wood baffles at River South',
        captionPt: 'Sugestão de layout para sala de reunião executiva voltada para a fachada envidraçada',
        captionEn: 'Layout concept for a glazed executive boardroom with acoustic ceiling treatment',
        category: 'photo',
      },
      {
        src: '/images/edificios/river-south-1492/octis-cantu-190-05-estacoes.png',
        altPt: 'Ambiente colaborativo com bancadas lineares, cobogó e iluminação linear no River South',
        altEn: 'Collaborative workspace wing with linear bench desks and greenery at River South',
        captionPt: 'Conceito de ocupação colaborativa com estações lineares e laje aparente',
        captionEn: 'Collaborative office fit-out concept with exposed soffit and linear lighting',
        category: 'photo',
      },
      {
        src: '/images/edificios/river-south-1492/octis-cantu-190-06-recepcao.png',
        altPt: 'Área de recepção do andar e lounge de convivência corporativa no Edifício River South',
        altEn: 'Floor reception and informal lounge seating area at River South',
        captionPt: 'Conceito de recepção privativa de andar integrada a lounge executivo',
        captionEn: 'Full-floor reception desk and executive breakout lounge concept',
        category: 'photo',
      },
      {
        src: '/images/edificios/river-south-1492/octis-cantu-190-07-bicicletario.png',
        altPt: 'Bicicletário corporativo equipado com bancada de manutenção e iluminação linear',
        altEn: 'Structured corporate bicycle storage room with repair station and LED lighting',
        captionPt: 'Bicicletário estruturado próximo à Estação Butantã do Metrô e ciclovias da Pinheiros',
        captionEn: 'Dedicated bike-commuter hub minutes from Butantã Metro and Pinheiros bike lanes',
        category: 'photo',
      },
      {
        src: '/images/edificios/river-south-1492/octis-cantu-190-08-planta-tipo.png',
        altPt: 'Planta esquemática do pavimento tipo do Edifício River South com núcleo central de elevadores',
        altEn: 'Typical floorplate layout schematic for River South showing central elevator core',
        captionPt: 'Planta esquemática do pavimento tipo — distribuição eficiente em torno do core de elevadores',
        captionEn: 'Typical floorplate schematic highlighting efficient perimeter distribution around core',
        category: 'floorplan',
      },
    ],
    faqs: [
      {
        questionPt: 'Onde está localizado o Edifício River South e qual a distância até o Metrô e a Faria Lima?',
        questionEn: 'Where is River South located and how close is it to the Metro and Faria Lima?',
        answerPt:
          'O River South fica na Rua Agostinho Cantu, 190, no Butantã (Zona Oeste de São Paulo), a apenas 650 metros da Estação Butantã da Linha 4-Amarela do Metrô, a 1,6 km da USP e a cerca de 2,0 km da Avenida Brigadeiro Faria Lima.',
        answerEn:
          'River South is located at Rua Agostinho Cantu, 190 in Butantã, just 650 meters from Butantã Metro Station (Yellow Line 4), 1.6 km from USP, and roughly 2.0 km from Avenida Brigadeiro Faria Lima.',
      },
      {
        questionPt: 'Quais metragens e configurações de andares estão disponíveis para locação?',
        questionEn: 'What suite and floorplate sizes are available for lease at River South?',
        answerPt:
          'O empreendimento conta com 10 pavimentos corporativos (incluindo 2 andares com mezanino), oferecendo flexibilidade desde conjuntos de ~741 m², lajes padrão de ~1.594,34 m² BOMA até composições de múltiplos andares somando mais de 20.600 m².',
        answerEn:
          'The tower spans 10 corporate floors (including 2 with mezzanines), accommodating suites starting at ~741 sqm, flagship ~1,594.34 sqm BOMA floorplates, and contiguous multi-floor leases exceeding 20,600 sqm.',
      },
      {
        questionPt: 'O Edifício River South atende empresas de saúde e clínicas além de escritórios?',
        questionEn: 'Can River South accommodate healthcare clinics as well as corporate offices?',
        answerPt:
          'Sim. Por ser um empreendimento de uso misto projetado pela Perkins & Will, o prédio conta com elevadores dimensionados para transporte de leitos e macas (cabines com 2,70 m de altura e portas de 1,10 m a 1,20 m × 2,20 m), sendo apto tanto para sedes corporativas quanto para hospitais-dia, clínicas e laboratórios.',
        answerEn:
          'Yes. Engineered as a mixed-use tower by Perkins & Will, River South features stretcher-ready elevators with 2.70 m high cabs and 1.10 m–1.20 m × 2.20 m wide doorways—ideal for both corporate headquarters and diagnostic or healthcare occupiers.',
      },
      {
        questionPt: 'Qual a faixa estimada de custo mensal para locar no River South?',
        questionEn: 'What is the indicative monthly leasing range at River South?',
        answerPt:
          'As referências indicativas situam-se entre R$ 145 e R$ 170/m² de aluguel, condomínio estimado de R$ 18 a R$ 23/m² e IPTU de R$ 11 a R$ 15/m² (pacote estimado de R$ 278 mil a R$ 330 mil/mês para a referência de ~1.594 m²). Os valores podem mudar sem aviso prévio e devem ser confirmados junto à Octis no momento da consulta.',
        answerEn:
          'Indicative benchmarks range from R$ 145 to R$ 170/sqm in base rent, R$ 18–23/sqm in estimated CAM, and R$ 11–15/sqm in property tax (estimated R$ 278k–R$ 330k/month for a ~1,594 sqm floor). Terms may change without notice and must be confirmed with Octis upon inquiry.',
      },
    ],
    schemaPriceLow: 145,
    schemaPriceHigh: 170,
  },
  {
    slug: 'viva-torre-corporativa',
    name: 'Viva Torre Corporativa',
    subtitlePt: 'Torre corporativa Triple A com certificação LEED Platinum, lajes de 1.200 m² a 1.308 m² e infraestrutura de alto desempenho na Zona Sul de São Paulo',
    subtitleEn: 'Triple-A corporate tower targeting LEED Platinum certification featuring 1,200 sqm to 1,308 sqm floorplates and high-performance engineering in Southern São Paulo',
    regionPt: 'Santo Amaro / Campo Belo · Zona Sul',
    regionEn: 'Santo Amaro / Campo Belo · South Zone',
    address: 'Av. Vereador José Diniz, 3465',
    neighborhood: 'Santo Amaro',
    city: 'São Paulo',
    state: 'SP',
    postalCode: '04603-903',
    classificationPt: 'Triple A · LEED Core & Shell v4 Platinum',
    classificationEn: 'Triple-A · LEED Core & Shell v4 Platinum',
    areaRangeSummaryPt: '1.200 m² a 1.308 m² (ou múltiplos andares)',
    areaRangeSummaryEn: '1,200 sqm to 1,308 sqm (or multi-floor)',
    packageRangeSummaryPt: 'R$ 186 mil a R$ 245 mil/mês (laje)',
    packageRangeSummaryEn: 'R$ 186k – R$ 245k/month (per floor)',
    seoTitlePt: 'Viva Torre Corporativa — Triple A | Octis Real Estate',
    seoTitleEn: 'Viva Torre Corporativa — Triple A | Octis Real Estate',
    seoDescriptionPt: 'Alugue lajes de 1.200 m² a 1.308 m² no Viva Torre Corporativa (Santo Amaro / Campo Belo). Triple A LEED Platinum a 3,8 km de Congonhas.',
    seoDescriptionEn: 'Lease 1,200 to 1,308 sqm Triple-A floors at Viva Torre Corporativa (Santo Amaro / Campo Belo), LEED Platinum and 3.8 km from Congonhas.',
    overviewPt: [
      'Implantada em um terreno de 9.500 m² na Avenida Vereador José Diniz, 3465, a Viva Torre Corporativa fica na divisa entre Santo Amaro, Campo Belo, Brooklin e Moema. O projeto de arquitetura internacional combina volumes envidraçados escalonados com praças arborizadas e jardins no térreo que deixam o entorno mais agradável para colaboradores e visitantes.',
      'São 19 pavimentos tipo somando cerca de 24.000 m² BOMA, com lajes regulares entre 1.200 m² e 1.308 m². A especificação facilita a montagem do escritório: pé-direito livre de 3,00 metros do piso elevado ao forro (4,14 m piso a piso), piso elevado de 15 cm, sobrecarga de 450 kg/m² e ar-condicionado VRF com controle separado por conjunto.',
      'Projetada nos critérios da certificação LEED Core & Shell v4 — nível Platinum, a torre entrega geradores com autonomia mínima de 24 horas para 100% do prédio, 8 elevadores sociais com chamada antecipada, 497 vagas de garagem preparadas para recarga elétrica e previsão de mall de serviços na praça térrea. Com a Octis (Tenant Representation), sua empresa recebe estudo de layout gratuito e apoio completo na negociação via LOI.',
    ],
    overviewEn: [
      'Positioned on a 9,500 sqm site at Avenida Vereador José Diniz, 3465, Viva Torre Corporativa sits at the intersection of Santo Amaro, Campo Belo, Brooklin, and Moema. Its internationally authored design features shifted glazed volumes anchored by landscaped plazas, hanging gardens, and shaded pedestrian areas built to support workplace wellbeing.',
      'Across 19 corporate levels totaling approximately 24,000 sqm BOMA, the tower delivers efficient, unobstructed floorplates from 1,200 sqm to 1,308 sqm. Technical specifications support demanding enterprise operations: 3.00-meter clear ceiling height (4.14 m slab-to-slab), 15 cm raised flooring, 450 kg/sqm live floor load capacity, and zoned VRF HVAC.',
      'Engineered to LEED Core & Shell v4 Platinum sustainability standards, the building provides 100% backup power generation (minimum 24-hour autonomy), 8 destination-dispatch passenger elevators, 497 parking spaces including EV charging bays, and a planned ground-level convenience retail plaza. Through Octis Tenant Representation, prospective occupiers receive a complimentary architectural test-fit and structured LOI advisory.',
    ],
    highlightsPt: [
      'Lajes corporativas eficientes entre 1.200 m² e 1.308 m² BOMA (19 pavimentos — total de 24.000 m²)',
      'Certificação LEED Core & Shell v4 nível Platinum com vidros de alta performance, LED dimerizável e esgoto a vácuo',
      'Pé-direito livre de 3,00 m (4,14 m piso a piso), piso elevado de 15 cm e sobrecarga estrutural de 450 kg/m²',
      'Sistema de climatização VRF com medição e controle individualizado por conjunto',
      'Geradores com autonomia mínima de 24 horas atendendo 100% da demanda do edifício',
      '8 elevadores sociais com antecipação de chamada, mais elevadores de serviço e transbordo',
      '497 vagas no total (21 a 24 por andar), contemplando carros elétricos, motos, PCD, utilitários e caminhão',
      'Bicicletário para 50 bicicletas com vestiários completos, docas dedicadas, BMS e futura previsão de heliponto',
    ],
    highlightsEn: [
      'Regular Triple-A floorplates ranging from 1,200 sqm to 1,308 sqm BOMA (19 floors, 24,000 sqm total)',
      'LEED Core & Shell v4 Platinum profile with high-performance facade glazing, dimmable LEDs, and vacuum sewage',
      '3.00 m clear floor-to-ceiling height (4.14 m slab-to-slab), 15 cm raised floor, and 450 kg/sqm floor loading',
      'VRF air-conditioning architecture allowing independent temperature zoning per suite',
      'Full-building backup generators delivering a minimum of 24 hours of uninterrupted operation',
      '8 destination-dispatch passenger elevators plus dedicated service and shuttle lifts',
      '497 structured parking stalls (21 to 24 per floor), covering EVs, accessible spaces, utility vans, and trucks',
      '50-bike storage facility with showers/lockers, loading docks, full BMS/CCTV, and future helipad provision',
    ],
    locationHighlightsPt: [
      'Endereço na Av. Vereador José Diniz, 3465 — ligação direta entre Campo Belo, Brooklin, Moema e Santo Amaro',
      'A apenas 3,8 km do Aeroporto de Congonhas, facilitando deslocamentos executivos regionais e nacionais',
      'Acesso ágil pelas avenidas dos Bandeirantes, Jornalista Roberto Marinho, Ibirapuera e Washington Luís',
      'Mobilidade sobre trilhos próxima às estações Campo Belo e Eucaliptos (Linha 5-Lilás) e futura estação Vereador José Diniz (Linha 17-Ouro)',
      'Entorno consolidado com gastronomia, hotéis, hospitais, universidades e conexão rápida ao Parque do Ibirapuera',
    ],
    locationHighlightsEn: [
      'Located at Av. Vereador José Diniz, 3465 — bridging Campo Belo, Brooklin, Moema, and Santo Amaro',
      'Just 3.8 km from Congonhas Domestic Airport for effortless executive regional connectivity',
      'Direct road links via Avenidas dos Bandeirantes, Jornalista Roberto Marinho, Ibirapuera, and Washington Luís',
      'Transit access via Campo Belo and Eucaliptos stations (Metro Lilac Line 5) plus the upcoming Vereador José Diniz monorail station (Gold Line 17)',
      'Surrounded by established dining, business hotels, hospitals, schools, and quick access to Ibirapuera Park',
    ],
    specs: [
      {
        labelPt: 'Endereço',
        labelEn: 'Address',
        valuePt: 'Av. Vereador José Diniz, 3465 — Santo Amaro',
        valueEn: 'Av. Vereador José Diniz, 3465 — Santo Amaro',
      },
      {
        labelPt: 'Classificação & ESG',
        labelEn: 'Grade & ESG',
        valuePt: 'Triple A · LEED Core & Shell v4 Platinum',
        valueEn: 'Triple-A · LEED Core & Shell v4 Platinum',
      },
      {
        labelPt: 'Lajes Corporativas',
        labelEn: 'Floorplate Sizes',
        valuePt: '1.200 m² a 1.308 m² BOMA (24.000 m² totais)',
        valueEn: '1,200 sqm to 1,308 sqm BOMA (24,000 sqm total)',
      },
      {
        labelPt: 'Pé-Direito & Sobrecarga',
        labelEn: 'Ceiling & Floor Load',
        valuePt: '3,00 m livre (4,14 m piso a piso) · 450 kg/m²',
        valueEn: '3.00 m clear (4.14 m slab-to-slab) · 450 kg/sqm',
      },
      {
        labelPt: 'Energia & Climatização',
        labelEn: 'Power & HVAC',
        valuePt: 'Gerador 100% (24h+) · Ar-condicionado VRF',
        valueEn: '100% generator (24h+) · Zoned VRF HVAC',
      },
      {
        labelPt: 'Vagas & Mobilidade',
        labelEn: 'Parking & Transit',
        valuePt: '497 vagas (EV/PCD) + 50 vagas bike/vestiário',
        valueEn: '497 stalls (EV/ADA) + 50 bike spaces & showers',
      },
    ],
    suiteOptions: [
      {
        namePt: 'Laje Corporativa Padrão (1º ao 13º / 19º)',
        nameEn: 'Standard Corporate Floorplate',
        area: '1.204 m² a 1.280 m² BOMA',
        parking: '21 a 23 vagas por andar',
        fitoutPt: 'Open space com piso elevado (15 cm) e VRF',
        fitoutEn: 'Open floorplate with 15 cm raised floor & VRF',
        availabilityPt: 'Sob consulta / Visita agendada',
        availabilityEn: 'Upon inquiry / Scheduled tour',
      },
      {
        namePt: 'Laje Corporativa Topo (14º ao 18º Andar)',
        nameEn: 'Upper-Tier Corporate Floorplate (Floors 14–18)',
        area: '1.308 m² BOMA (ou blocos contínuos)',
        parking: '24 vagas por andar',
        fitoutPt: 'Planta livre com vistas abertas Campo Belo / Brooklin',
        fitoutEn: 'Open floorplate with open Campo Belo / Brooklin views',
        availabilityPt: 'Conforme tabela de andares',
        availabilityEn: 'Subject to floor availability',
      },
    ],
    commercialRanges: [
      {
        labelPt: 'Aluguel (Faixa de Mercado)',
        labelEn: 'Base Rent (Estimated Range)',
        rangePt: 'R$ 120 a R$ 142 / m²',
        rangeEn: 'R$ 120 to R$ 142 / sqm',
        notePt: 'Referência indicativa conforme altura do pavimento, área contratada e prazo locatício.',
        noteEn: 'Indicative range depending on floor elevation, leased area, and lease term.',
      },
      {
        labelPt: 'Condomínio (Faixa Estimada)',
        labelEn: 'Condominium / CAM (Estimated Range)',
        rangePt: 'R$ 22 a R$ 28 / m²',
        rangeEn: 'R$ 22 to R$ 28 / sqm',
        notePt: 'Estimativa mensal operacional sujeita a previsão orçamentária do condomínio.',
        noteEn: 'Estimated monthly operating expense subject to building budget updates.',
      },
      {
        labelPt: 'IPTU (Faixa Estimada)',
        labelEn: 'Property Tax / IPTU (Estimated Range)',
        rangePt: 'R$ 13 a R$ 18 / m²',
        rangeEn: 'R$ 13 to R$ 18 / sqm',
        notePt: 'Valor mensal estimado proporcional por metro quadrado de área locável.',
        noteEn: 'Estimated monthly municipal tax per rentable sqm.',
      },
      {
        labelPt: 'Pacote Total Estimado (Laje ~1.200 a 1.308 m²)',
        labelEn: 'Total Estimated Monthly Package (~1,200–1,308 sqm)',
        rangePt: 'R$ 186 mil a R$ 245 mil / mês',
        rangeEn: 'R$ 186k to R$ 245k / month',
        notePt: 'Estimativa global (aluguel + condomínio + IPTU), negociável via LOI e carência de implantação.',
        noteEn: 'Combined rent + CAM + tax estimate, negotiable via LOI and fit-out rent-free terms.',
      },
    ],
    commercialDisclaimerPt:
      'Aviso importante: As condições comerciais, valores de aluguel, condomínio, IPTU e disponibilidade aqui exibidos são referências indicativas, podem mudar sem aviso prévio e devem ser formalmente confirmados junto à Octis no momento do interesse ou proposta.',
    commercialDisclaimerEn:
      'Important notice: All commercial conditions, asking rents, CAM fees, property taxes, and availability shown here are indicative references, may change without prior notice, and must be formally confirmed with Octis upon inquiry.',
    images: [
      {
        src: '/images/edificios/viva-torre-corporativa/octis-diniz-3465-01-lobby-conceito.png',
        altPt: 'Perspectiva do lobby envidraçado integrado ao paisagismo externo no Viva Torre Corporativa',
        altEn: 'Perspective of the floor-to-ceiling glass lobby and outdoor greenery at Viva Torre Corporativa',
        captionPt: 'Lobby térreo com forro ripado amadeirado, iluminação linear e integração verde',
        captionEn: 'Ground-level lobby featuring timber baffle ceiling, linear lighting, and landscaped plaza',
        category: 'photo',
      },
      {
        src: '/images/edificios/viva-torre-corporativa/octis-diniz-3465-02-fachada-torre.jpg',
        altPt: 'Fachada contemporânea com volumes envidraçados escalonados do Viva Torre Corporativa em Santo Amaro',
        altEn: 'Contemporary shifted-volume glass curtain wall facade of Viva Torre Corporativa',
        captionPt: 'Viva Torre Corporativa (Av. Vereador José Diniz, 3465) — fachada Triple A em vidros de alto desempenho',
        captionEn: 'Viva Torre Corporativa (Av. Vereador José Diniz, 3465) — Triple-A high-performance glass facade',
        category: 'photo',
      },
      {
        src: '/images/edificios/viva-torre-corporativa/octis-diniz-3465-03-recepcao-paisagismo.jpg',
        altPt: 'Área interna de recepção com jardineiras tropicais, pilares circulares e pé-direito alto no Viva Torre Corporativa',
        altEn: 'Interior reception concourse with tropical planters, round concrete columns, and high ceiling',
        captionPt: 'Recepção corporativa com paisagismo interno e iluminação natural abundante',
        captionEn: 'Corporate reception featuring indoor planters and abundant natural daylight',
        category: 'photo',
      },
      {
        src: '/images/edificios/viva-torre-corporativa/octis-diniz-3465-04-hall-elevadores.jpg',
        altPt: 'Eixo central de acesso aos elevadores sociais com catracas eletrônicas e obra de arte no lobby',
        altEn: 'Central axis leading to elevator banks with electronic turnstiles and sculptural centerpiece',
        captionPt: 'Acesso principal aos 8 elevadores sociais com chamada antecipada e controle eletrônico',
        captionEn: 'Main access gallery to the 8 destination-dispatch passenger elevators',
        category: 'photo',
      },
      {
        src: '/images/edificios/viva-torre-corporativa/octis-diniz-3465-05-controle-acesso.jpg',
        altPt: 'Conjunto de catracas biométricas e pórtico do hall de elevadores no térreo do Viva Torre Corporativa',
        altEn: 'Access-control turnstiles and high-ceiling elevator portal inside the main lobby',
        captionPt: 'Sistema integrado de controle de acesso, CFTV e segurança patrimonial',
        captionEn: 'Integrated access-control gates, CCTV, and corporate lobby security',
        category: 'photo',
      },
      {
        src: '/images/edificios/viva-torre-corporativa/octis-diniz-3465-06-terreo-corporativo.jpg',
        altPt: 'Perspectiva ampla do hall térreo voltada para a entrada de pedestres na Av. Vereador José Diniz',
        altEn: 'Wide view of the ground lobby looking toward the pedestrian entrance on Av. Vereador José Diniz',
        captionPt: 'Circulação ampla do térreo corporativo com acesso direto pela Av. Vereador José Diniz',
        captionEn: 'Expansive ground-floor concourse connecting directly to Av. Vereador José Diniz',
        category: 'photo',
      },
      {
        src: '/images/edificios/viva-torre-corporativa/octis-diniz-3465-07-planta-tipo.png',
        altPt: 'Planta tipo do pavimento corporativo do Viva Torre Corporativa com core deslocado e vão aberto',
        altEn: 'Typical floorplan of Viva Torre Corporativa showing side elevator core and open office bay',
        captionPt: 'Planta tipo (~1.204 m² a 1.308 m²) — core concentrado e máximo aproveitamento de estações',
        captionEn: 'Typical floorplan (~1,204 to 1,308 sqm) — side-core layout for open workspace efficiency',
        category: 'floorplan',
      },
      {
        src: '/images/edificios/viva-torre-corporativa/octis-diniz-3465-08-quadro-areas.jpg',
        altPt: 'Quadro de áreas BOMA e distribuição de vagas por pavimento do 1º ao 19º andar do Viva Torre Corporativa',
        altEn: 'Floor-by-floor BOMA area and parking stall stacking chart from level 1 to 19',
        captionPt: 'Quadro de áreas BOMA e vagas por pavimento (1º ao 19º andar · 24.000 m² · 497 vagas)',
        captionEn: 'Stacking chart detailing BOMA area and parking allocations across floors 1–19 (24,000 sqm · 497 stalls)',
        category: 'floorplan',
      },
    ],
    faqs: [
      {
        questionPt: 'Onde fica a Viva Torre Corporativa e como é o acesso por transporte e aeroporto?',
        questionEn: 'Where is Viva Torre Corporativa located and how is transit and airport access?',
        answerPt:
          'O empreendimento está na Av. Vereador José Diniz, 3465 (Santo Amaro / divisa Campo Belo), a 3,8 km do Aeroporto de Congonhas, com acesso rápido às avenidas Bandeirantes, Roberto Marinho e Washington Luís, além da proximidade das estações Campo Belo e Eucaliptos (Linha 5-Lilás) e futura estação Vereador José Diniz (Linha 17-Ouro).',
        answerEn:
          'The tower is located at Av. Vereador José Diniz, 3465 (Santo Amaro / Campo Belo border), 3.8 km from Congonhas Airport with direct links to Bandeirantes, Roberto Marinho, and Washington Luís avenues, near Campo Belo and Eucaliptos stations (Lilac Line 5) and the upcoming Vereador José Diniz monorail station (Gold Line 17).',
      },
      {
        questionPt: 'Quais são as dimensões das lajes, pé-direito e especificações técnicas?',
        questionEn: 'What are the floorplate sizes, ceiling height, and engineering specifications?',
        answerPt:
          'As 19 lajes tipo variam entre 1.204 m² e 1.308 m² BOMA, contando com pé-direito livre de 3,00 m (4,14 m piso a piso), piso elevado de 15 cm, sobrecarga de 450 kg/m², ar-condicionado VRF com controle individual e geradores para 100% do edifício com autonomia mínima de 24 horas.',
        answerEn:
          'The 19 typical floors range between 1,204 sqm and 1,308 sqm BOMA, equipped with 3.00 m clear ceiling height (4.14 m slab-to-slab), 15 cm raised flooring, 450 kg/sqm live load capacity, zoned VRF HVAC, and 100% full-building backup generators with 24-hour+ autonomy.',
      },
      {
        questionPt: 'Quantas vagas de garagem, bicicletário e recursos ESG o edifício oferece?',
        questionEn: 'How many parking stalls, bike racks, and ESG features are available?',
        answerPt:
          'O prédio possui 497 vagas totais (entre 21 e 24 vagas por pavimento) incluindo carregadores elétricos, PCD, motos, utilitários e docas para caminhões, bicicletário para 50 bicicletas com vestiário e chuveiros, além de certificação LEED Core & Shell v4 nível Platinum.',
        answerEn:
          'The building provides 497 total parking stalls (21 to 24 per floor) including EV chargers, accessible spaces, utility bays, and loading docks, a 50-bike storage facility with showers/lockers, and LEED Core & Shell v4 Platinum sustainability engineering.',
      },
      {
        questionPt: 'Qual a faixa estimada de custo mensal para locação no Viva Torre Corporativa?',
        questionEn: 'What is the indicative monthly leasing cost range at Viva Torre Corporativa?',
        answerPt:
          'As referências indicativas de mercado situam-se entre R$ 120 e R$ 142/m² de aluguel, condomínio estimado de R$ 22 a R$ 28/m² e IPTU de R$ 13 a R$ 18/m² (pacote mensal estimado de R$ 186 mil a R$ 245 mil por laje). Os valores podem mudar sem aviso prévio e devem ser formalmente confirmados com a Octis na consulta.',
        answerEn:
          'Indicative market benchmarks range from R$ 120 to R$ 142/sqm in base rent, R$ 22–28/sqm in estimated CAM, and R$ 13–18/sqm in property tax (estimated R$ 186k–R$ 245k/month per full floor). Values may change without prior notice and must be formally confirmed with Octis upon inquiry.',
      },
    ],
    schemaPriceLow: 120,
    schemaPriceHigh: 142,
  },
  {
    slug: 'edificio-quantum',
    name: 'Edifício Quantum',
    alternateNames: [
      'Quantum',
      'Quantum Itaim',
      'Quantum Barzel',
      'Quantum Joaquim Floriano',
    ],
    assetType: 'office',
    listingMode: 'profile',
    profileMetricLabelPt: 'Laje Tipo & Entrega',
    profileMetricLabelEn: 'Typical Floor & Delivery',
    profileMetricValuePt: '~950 m²/andar · Entrega 2026',
    profileMetricValueEn: '~950 sqm/floor · 2026 Delivery',
    subtitlePt:
      'Prédio novo na esquina da Joaquim Floriano com a Clodomiro Amazonas, com lajes perto de 950 m², varandas em todos os andares e rooftop com auditório',
    subtitleEn:
      'New office building at the corner of Joaquim Floriano and Clodomiro Amazonas with ~950 sqm floors, balconies on every level, and a rooftop auditorium',
    regionPt: 'Itaim Bibi · Faria Lima',
    regionEn: 'Itaim Bibi · Faria Lima',
    address: 'Rua Joaquim Floriano, 951',
    neighborhood: 'Itaim Bibi',
    city: 'São Paulo',
    state: 'SP',
    postalCode: '04534-013',
    architect: 'Athié Wohnrath e Collaço e Monteiro Arquitetos',
    classificationPt: 'Corporativo Triple A · Previsão LEED Gold',
    classificationEn: 'Triple-A Boutique Office · LEED Gold (Targeted)',
    areaRangeSummaryPt: '950 m² por andar (10.230 m² totais)',
    areaRangeSummaryEn: '950 sqm per floor (10,230 sqm total)',
    packageRangeSummaryPt: '9 andares + rooftop · Entrega 2026',
    packageRangeSummaryEn: '9 floors + rooftop · 2026 delivery',
    seoTitlePt: 'Edifício Quantum (Joaquim Floriano, 951 — Itaim Bibi) | Octis Real Estate',
    seoTitleEn: 'Edifício Quantum (Rua Joaquim Floriano, 951 — Itaim Bibi) | Octis Real Estate',
    seoDescriptionPt:
      'Conheça o Edifício Quantum na Rua Joaquim Floriano, 951 (Itaim Bibi). Lajes de cerca de 950 m², varandas em todos os andares, rooftop com auditório e consultoria da Octis.',
    seoDescriptionEn:
      'Explore Edifício Quantum at Rua Joaquim Floriano, 951 in Itaim Bibi, São Paulo. Roughly 950 sqm floorplates, balconies on every floor, rooftop auditorium, and Octis advisory.',
    overviewPt: [
      'O Quantum fica na esquina da Rua Joaquim Floriano com a Rua Clodomiro Amazonas, no miolo do Itaim Bibi e a poucos minutos a pé da Avenida Faria Lima. Diferente das torres gigantes da região, o prédio tem porte mais reservado: são 9 andares de escritório mais o rooftop, com projeto assinado pela Athié Wohnrath em parceria com a Collaço e Monteiro Arquitetos.',
      'Cada laje tem cerca de 950 m² e formato bem reto, com os elevadores e banheiros concentrados nos fundos do pavimento. Na prática, isso ajuda muito na hora de desenhar o escritório, porque sobra mais espaço útil sem colunas atrapalhando. Todos os pavimentos contam com áreas abertas e varandas laterais — e no 6º andar, onde os dois volumes do prédio se encontram, a varanda dá a volta inteira no andar.',
      'No topo, o edifício oferece um auditório para 72 pessoas e um terraço aberto que pode ser usado para reuniões maiores, eventos internos ou pausas ao ar livre. No térreo e no primeiro subsolo ficam o café, a área de convivência e o acesso coberto com manobrista. Pela Octis Real Estate, sua empresa recebe a planta do pavimento, faz um estudo de layout gratuito antes de decidir e negocia o aluguel com base nos valores reais fechados no Itaim.',
    ],
    overviewEn: [
      'Quantum sits at the corner of Rua Joaquim Floriano and Rua Clodomiro Amazonas, right in the heart of Itaim Bibi and a short walk from Avenida Faria Lima. Unlike the massive towers nearby, it has a quieter, boutique scale: 9 office floors plus a rooftop, designed by Athié Wohnrath together with Collaço e Monteiro Arquitetos.',
      'Each floorplate runs around 950 sqm in a clean, straight layout with the elevators and restrooms tucked at the rear. That makes space planning much simpler, leaving a wide open area with minimal columns in the way. Every floor includes open-air balconies along the sides, and the 6th floor—where the building’s two shifted volumes meet—wraps around with a full 360-degree terrace.',
      'Up on the rooftop, tenants have access to a 72-seat auditorium and an open lounge terrace for company gatherings or midday breaks. Downstairs, the ground floor and first basement include a café, shared lounge seating, and covered valet drop-off. With Octis Real Estate, your company gets the floorplans, a free layout study (test-fit), and lease negotiations backed by actual recent deals in Itaim Bibi.',
    ],
    highlightsPt: [
      '10.230 m² de área locável divididos em 9 pavimentos de cerca de 950 m² mais rooftop',
      'Planta limpa com elevadores e banheiros nos fundos, facilitando divisões em 1 ou 2 conjuntos por andar',
      'Varandas em todos os andares e terraço dando a volta toda (360°) no 6º pavimento',
      'Pé-direito alto: até 3,81 m sob a laje (3,19 m sob viga) do 1º ao 8º andar, e 3,76 m no 9º andar',
      'Rooftop com auditório para 72 pessoas e área aberta para convivência e eventos',
      'Ar-condicionado VRF, piso elevado, forro modular e gerador atendendo 100% do prédio (áreas comuns e privativas)',
      '6 elevadores sociais (dois com baldeação), 2 de serviço e acesso por reconhecimento facial',
      '116 vagas cobertas com valet, pontos previstos para carros elétricos e bicicletário com vestiários',
      'Fachada com vidro de alta eficiência, brises em madeira e previsão de selo LEED Gold',
    ],
    highlightsEn: [
      '10,230 sqm total leasable area across 9 floors of roughly 950 sqm plus rooftop',
      'Straightforward open layout with rear elevator and restroom core, suitable for 1 or 2 units per floor',
      'Outdoor balconies on every floor and a full 360-degree wrap-around terrace on the 6th floor',
      'High ceilings: up to 3.81 m under the slab (3.19 m under beams) on floors 1–8, and 3.76 m on the 9th floor',
      'Rooftop level featuring a 72-seat auditorium and open-air lounge terrace',
      'VRF air conditioning, raised flooring, modular ceiling, and 100% full-building backup generators',
      '6 passenger elevators (two transfer), 2 service elevators, and facial-recognition access control',
      '116 covered parking spaces with valet service, EV charging readiness, and bike storage with locker rooms',
      'High-performance glass curtain wall with wooden brises and LEED Gold certification underway',
    ],
    locationHighlightsPt: [
      'Rua Joaquim Floriano, 951, esquina com a Rua Clodomiro Amazonas — no centro do Itaim Bibi',
      'Poucas quadras a pé da Avenida Brigadeiro Faria Lima e da Avenida Juscelino Kubitschek',
      'Saída rápida para a Marginal Pinheiros, Av. Santo Amaro e Av. Nove de Julho',
      'Entorno cheio de restaurantes, padarias, academias, bancos e hotéis a poucos metros da portaria',
    ],
    locationHighlightsEn: [
      'Rua Joaquim Floriano, 951 at the corner of Rua Clodomiro Amazonas — right in central Itaim Bibi',
      'A short walk to Avenida Brigadeiro Faria Lima and Avenida Juscelino Kubitschek',
      'Quick car access to Marginal Pinheiros, Av. Santo Amaro, and Av. Nove de Julho',
      'Surrounded by restaurants, cafés, gyms, banks, and hotels just steps from the entrance',
    ],
    specs: [
      {
        labelPt: 'Área Locável / Laje Tipo',
        labelEn: 'Total GLA / Typical Floor',
        valuePt: '10.230 m² totais · ~950 m² por andar',
        valueEn: '10,230 sqm total · ~950 sqm per floor',
      },
      {
        labelPt: 'Pavimentos & Entrega',
        labelEn: 'Floors & Delivery',
        valuePt: '9 andares + rooftop · Entrega prevista 2026',
        valueEn: '9 office floors + rooftop · 2026 delivery',
      },
      {
        labelPt: 'Pé-Direito',
        labelEn: 'Ceiling Height',
        valuePt: '3,81 m sob laje (3,19 m sob viga)',
        valueEn: '3.81 m under slab (3.19 m under beam)',
      },
      {
        labelPt: 'Ar-Condicionado & Energia',
        labelEn: 'HVAC & Backup Power',
        valuePt: 'Sistema VRF · Gerador 100% (comum e privativo)',
        valueEn: 'VRF system · 100% full-building generator',
      },
      {
        labelPt: 'Elevadores & Acesso',
        labelEn: 'Elevators & Security',
        valuePt: '6 sociais + 2 serviço · Reconhecimento facial e BMS',
        valueEn: '6 passenger + 2 service · Facial ID & BMS',
      },
      {
        labelPt: 'Garagem & Apoio',
        labelEn: 'Parking & Amenities',
        valuePt: '116 vagas cobertas com valet · Bicicletário e vestiários',
        valueEn: '116 covered valet stalls · Bike room & showers',
      },
      {
        labelPt: 'Áreas Comuns & Selo',
        labelEn: 'Common Areas & Green Rating',
        valuePt: 'Auditório para 72 pessoas no rooftop · Café · LEED Gold (prev.)',
        valueEn: '72-seat rooftop auditorium · Café · LEED Gold (targeted)',
      },
    ],
    suiteOptions: [
      {
        namePt: 'Meia Laje (1 Conjunto)',
        nameEn: 'Half Floor (1 Suite)',
        area: '~475 m²',
        parking: 'Vagas cobertas com valet',
        fitoutPt: 'Piso elevado, forro modular, VRF e acesso à varanda lateral',
        fitoutEn: 'Raised floor, modular ceiling, VRF, and side balcony access',
        availabilityPt: 'Consultar disponibilidade',
        availabilityEn: 'Check availability',
      },
      {
        namePt: 'Andar Inteiro (Laje Tipo)',
        nameEn: 'Full Floorplate',
        area: '~950 m²',
        parking: 'Cota proporcional das 116 vagas + valet',
        fitoutPt: 'Planta aberta com duas varandas laterais e core nos fundos',
        fitoutEn: 'Open floorplate with dual side balconies and rear service core',
        availabilityPt: 'Entrega prevista 2026',
        availabilityEn: '2026 delivery',
      },
      {
        namePt: '6º Andar com Varanda 360° ou Múltiplas Lajes',
        nameEn: '6th Floor (360° Terrace) or Multi-Floor',
        area: '950 m² a 2.850+ m²',
        parking: 'Cota dedicada + pontos para elétricos',
        fitoutPt: 'Andar com varanda em toda a volta ou composição de lajes contíguas',
        fitoutEn: 'Wrap-around terrace floor or contiguous multi-floor stack',
        availabilityPt: 'Sob consulta na Octis',
        availabilityEn: 'Upon inquiry with Octis',
      },
    ],
    commercialRanges: [],
    commercialDisclaimerPt: '',
    commercialDisclaimerEn: '',
    images: [
      {
        src: '/images/edificios/edificio-quantum/edificio-quantum-itaim-bibi-fachada-principal-joaquim-floriano.jpg',
        altPt: 'Fachada do Edifício Quantum na Rua Joaquim Floriano no Itaim Bibi em São Paulo, com vidro e brises de madeira',
        altEn: 'Main exterior view of Edifício Quantum on Rua Joaquim Floriano in Itaim Bibi, São Paulo with glass facade and wooden brises',
        captionPt: 'Vista externa do Edifício Quantum na esquina da Joaquim Floriano com a Clodomiro Amazonas',
        captionEn: 'Exterior view of Edifício Quantum at the corner of Joaquim Floriano and Clodomiro Amazonas',
        category: 'photo',
      },
      {
        src: '/images/edificios/edificio-quantum/edificio-quantum-itaim-bibi-fachada-brises-madeira-vidro.jpg',
        altPt: 'Detalhe em ângulo aberto da fachada do Edifício Quantum mostrando os dois blocos deslocados em vidro e brises',
        altEn: 'Upward architectural view of Edifício Quantum showing its two shifted blocks with glass curtain wall and timber louvers',
        captionPt: 'Os dois blocos levemente deslocados com brises de madeira e fachada envidraçada',
        captionEn: 'The two slightly shifted volumes combining wooden brises and floor-to-ceiling glass',
        category: 'photo',
      },
      {
        src: '/images/edificios/edificio-quantum/edificio-quantum-itaim-bibi-lobby-recepcao-elevadores.jpg',
        altPt: 'Lobby de entrada do Edifício Quantum com teto iluminado, catracas eletrônicas, elevadores e escada rolante',
        altEn: 'Main entrance lobby at Edifício Quantum with luminous ceiling, access turnstiles, elevators, and escalator',
        captionPt: 'Lobby principal com controle de acesso, hall de elevadores e ligação por escada rolante ao subsolo comercial',
        captionEn: 'Main lobby featuring access control, elevator hall, and escalator down to the retail level',
        category: 'photo',
      },
      {
        src: '/images/edificios/edificio-quantum/edificio-quantum-itaim-bibi-laje-corporativa-open-space.jpg',
        altPt: 'Sugestão de layout open space diurno na laje corporativa do Edifício Quantum com bastante luz natural',
        altEn: 'Daytime open-space office layout inside a floorplate at Edifício Quantum showing wide daylight span',
        captionPt: 'Exemplo de ocupação em open space aproveitando o vão aberto e a entrada de luz natural',
        captionEn: 'Open-space floorplate concept making full use of the wide span and natural daylight',
        category: 'photo',
      },
      {
        src: '/images/edificios/edificio-quantum/edificio-quantum-itaim-bibi-escritorio-layout-executivo.jpg',
        altPt: 'Interior de escritório no Edifício Quantum com mesas de trabalho, forro modular e vista pela fachada de vidro',
        altEn: 'Interior office setup at Edifício Quantum with workstations, modular ceiling, and full-height windows',
        captionPt: 'Exemplo de layout corporativo interno com vista direta pelas janelas do piso ao teto',
        captionEn: 'Corporate interior layout example with floor-to-ceiling perimeter views',
        category: 'photo',
      },
      {
        src: '/images/edificios/edificio-quantum/edificio-quantum-itaim-bibi-coworking-cabines-reuniao.jpg',
        altPt: 'Área compartilhada de coworking no Edifício Quantum com mesas coletivas e cabines individuais de madeira',
        altEn: 'Shared coworking area at Edifício Quantum with collaborative worktables and wooden focus booths',
        captionPt: 'Espaço de coworking e apoio com cabines reservadas para chamadas e reuniões rápidas',
        captionEn: 'Shared coworking lounge with private wooden booths for calls and quick meetings',
        category: 'photo',
      },
      {
        src: '/images/edificios/edificio-quantum/edificio-quantum-itaim-bibi-cafe-convivencia-terreo.jpg',
        altPt: 'Café e área de convivência no térreo do Edifício Quantum cercados por janelas amplas e árvores',
        altEn: 'Ground-floor café and lounge at Edifício Quantum framed by tall windows and street greenery',
        captionPt: 'Área de café e convivência no térreo integrada ao verde do entorno',
        captionEn: 'Ground-floor café and seating area opening onto the surrounding trees',
        category: 'photo',
      },
      {
        src: '/images/edificios/edificio-quantum/edificio-quantum-itaim-bibi-auditorio-rooftop-72-lugares.jpg',
        altPt: 'Auditório no rooftop do Edifício Quantum com capacidade para 72 pessoas e painéis ripados de madeira',
        altEn: '72-seat rooftop auditorium at Edifício Quantum featuring slatted wood walls and panoramic glazing',
        captionPt: 'Auditório para 72 pessoas na cobertura, pronto para convenções, treinamentos e apresentações',
        captionEn: '72-seat rooftop auditorium ready for town halls, trainings, and client presentations',
        category: 'photo',
      },
      {
        src: '/images/edificios/edificio-quantum/edificio-quantum-itaim-bibi-terraco-rooftop-area-aberta.jpg',
        altPt: 'Terraço aberto no rooftop do Edifício Quantum com pergolado, mesas, bancos e paisagismo',
        altEn: 'Open-air rooftop terrace at Edifício Quantum with pergola beams, seating, tables, and greenery',
        captionPt: 'Terraço descoberto no rooftop com área de convivência e vista aberta do Itaim Bibi',
        captionEn: 'Open rooftop terrace with outdoor seating overlooking Itaim Bibi',
        category: 'photo',
      },
      {
        src: '/images/edificios/edificio-quantum/edificio-quantum-itaim-bibi-planta-pavimento-tipo-varandas.jpg',
        altPt: 'Planta baixa do pavimento tipo do Edifício Quantum mostrando laje reta aberta, core nos fundos e duas varandas laterais',
        altEn: 'Typical floorplan of Edifício Quantum illustrating the open rectangular floorplate, rear core, and twin side balconies',
        captionPt: 'Planta do pavimento tipo (~950 m²): vão livre na frente, elevadores nos fundos e varandas nas duas laterais',
        captionEn: 'Typical floorplan (~950 sqm): open front span, rear elevator core, and balconies along both sides',
        category: 'floorplan',
      },
    ],
    faqs: [
      {
        questionPt: 'Qual é o tamanho das lajes e quantos andares tem o Edifício Quantum?',
        questionEn: 'How large are the floors and how many stories does Edifício Quantum have?',
        answerPt:
          'O prédio tem 9 andares de escritório mais o rooftop, somando 10.230 m² de área locável. Cada pavimento tipo gira em torno de 950 m², com planta reta, núcleo nos fundos e varandas laterais.',
        answerEn:
          'The building has 9 office floors plus a rooftop, totaling 10,230 sqm of leasable area. Each typical floor is roughly 950 sqm with a clean layout, rear service core, and side balconies.',
      },
      {
        questionPt: 'O que tem de diferente no 6º andar e no rooftop do Quantum?',
        questionEn: 'What makes the 6th floor and rooftop stand out at Quantum?',
        answerPt:
          'No 6º andar, onde os dois blocos do prédio se encontram, existe uma varanda dando a volta completa (360°) no pavimento. Já no rooftop, os ocupantes contam com um auditório para 72 pessoas e um terraço aberto de convivência.',
        answerEn:
          'On the 6th floor—where the building’s two volumes connect—a wrap-around balcony runs all 360 degrees around the floor. On the rooftop, occupants have a 72-seat auditorium and an open lounge terrace.',
      },
      {
        questionPt: 'O prédio tem gerador completo, ar-condicionado VRF e bicicletário?',
        questionEn: 'Does the building include full backup power, VRF HVAC, and bike storage?',
        answerPt:
          'Sim. O Quantum conta com geradores para 100% das áreas comuns e dos escritórios, ar-condicionado VRF, piso elevado, 116 vagas cobertas com valet e previsão para carros elétricos, além de bicicletário com vestiários e previsão de certificação LEED Gold.',
        answerEn:
          'Yes. Quantum includes 100% full-building backup generators, VRF air conditioning, raised flooring, 116 covered valet stalls with EV charging readiness, bike storage with locker rooms, and targeted LEED Gold certification.',
      },
    ],
    schemaPriceLow: 0,
    schemaPriceHigh: 0,
  },
  ...importedBuildingsData,
  ...importedBuildingsBatch2,
  ...sprint2BuildingsData,
  ...paulistaStudyBuildingsData,
  ...marqLogisticsData,
  ...patriaLogisticsData,
  ...fulwoodLogisticsData,
]);

export function getBuildingBySlug(slug: string): BuildingDetail | undefined {
  return buildingsData.find((b) => b.slug.toLowerCase() === slug.toLowerCase());
}
