import type { BuildingDetail, BuildingImage, BuildingSpec, BuildingSuiteOption } from './buildingsData';
import {
  PAULISTA_PRESENTATION_BUILDINGS,
  type PresentationBuilding,
} from './paulistaPresentationData';

const EXISTING_DEDICATED_SLUGS = new Set([
  'passeio-paulista',
  'inspira-pamplona',
  'franca-303',
]);

interface StudyBuildingExtraMeta {
  postalCode: string;
  alternateNames: string[];
  regionPt: string;
  regionEn: string;
  overviewEn: string[];
  highlightsEn: string[];
  locationHighlightsPt: string[];
  locationHighlightsEn: string[];
  parkingNotePt: string;
  parkingNoteEn: string;
  hvacNotePt: string;
  hvacNoteEn: string;
}

const STUDY_BUILDING_META: Record<string, StudyBuildingExtraMeta> = {
  'sao-luis-gonzaga': {
    postalCode: '01310-300',
    alternateNames: ['Edifício São Luís Gonzaga', 'Av. Paulista 2300', 'Paulista 2300'],
    regionPt: 'Avenida Paulista · Consolação',
    regionEn: 'Avenida Paulista · Consolação',
    overviewEn: [
      'São Luís Gonzaga is one of the most established corporate office towers on Avenida Paulista, standing at the corner of Rua Haddock Lobo next to Consolação and Paulista metro stations.',
      'Its expansive ~1,973 sqm floorplates (84.5 m frontage along Avenida Paulista) accommodate full-floor headquarters or subdivisions into up to four independent suites with 17 passenger elevators and a rooftop helipad.',
    ],
    highlightsEn: [
      'Prime Avenida Paulista frontage at the corner of Rua Haddock Lobo',
      'Wide ~1,973 sqm typical floorplate with perimeter columns, 17 passenger elevators, and helipad',
      'Direct access to Consolação (Green Line 2) and Paulista (Yellow Line 4) metro stations',
    ],
    locationHighlightsPt: [
      'Frente direta para a Avenida Paulista, nº 2300, esquina com a Rua Haddock Lobo',
      'Acesso imediato ao Metrô Consolação (Linha 2-Verde) e Metrô Paulista (Linha 4-Amarela)',
      'Conexão rápida à Rua da Consolação, Av. Rebouças, Av. Angélica e Jardins',
    ],
    locationHighlightsEn: [
      'Direct Avenida Paulista frontage at #2300, corner of Rua Haddock Lobo',
      'Immediate access to Consolação (Green Line 2) and Paulista (Yellow Line 4) metro stations',
      'Fast connection to Rua da Consolação, Av. Rebouças, Av. Angélica, and Jardins',
    ],
    parkingNotePt: 'Garagem corporativa com valet e controle eletrônico',
    parkingNoteEn: 'Corporate garage with valet and electronic access control',
    hvacNotePt: 'Ar-condicionado central, piso elevado e gerador de emergência',
    hvacNoteEn: 'Central HVAC, raised flooring, and backup power generator',
  },
  'paulista-1650': {
    postalCode: '01310-200',
    alternateNames: ['Edifício Paulista 1650', 'Av. Paulista 1650', 'Edifício 1650 Paulista'],
    regionPt: 'Avenida Paulista · Bela Vista · Trianon',
    regionEn: 'Avenida Paulista · Bela Vista · Trianon',
    overviewEn: [
      'Paulista 1650 is a Class A LEED Gold corporate tower directly across from Parque Trianon and steps from MASP and Trianon-MASP metro station.',
      'With 16 floors ranging from 416 sqm to 552 sqm, open-space raised-floor plates, VRF air conditioning, and terraced levels, the building supports contiguous multi-floor corporate headquarters.',
    ],
    highlightsEn: [
      'Iconic Avenida Paulista location facing Parque Trianon and next to MASP',
      'LEED Gold certified corporate retrofit with raised floors, VRF HVAC, and terraced levels',
      'Contiguous multi-floor availability enabling tailored headquarters layouts',
    ],
    locationHighlightsPt: [
      'Avenida Paulista, 1650, em frente ao Parque Trianon e ao lado do MASP',
      'Acesso imediato à Estação Trianon-MASP (Linha 2-Verde do Metrô)',
      'Entorno completo de restaurantes, bancos, hotéis, hospitais e serviços nos Jardins e Bela Vista',
    ],
    locationHighlightsEn: [
      'Avenida Paulista, 1650, facing Parque Trianon and right beside MASP',
      'Immediate access to Trianon-MASP metro station (Green Line 2)',
      'Surrounded by restaurants, banks, hotels, and corporate amenities across Jardins and Bela Vista',
    ],
    parkingNotePt: 'Estacionamento rotativo e mensalista no subsolo',
    parkingNoteEn: 'Underground tenant and visitor parking',
    hvacNotePt: 'Ar-condicionado VRF, piso elevado, forro modular e certificação LEED Gold',
    hvacNoteEn: 'VRF air conditioning, raised floor, modular ceiling, and LEED Gold certification',
  },
  citadel: {
    postalCode: '01415-002',
    alternateNames: ['Edifício Citadel', 'Citadel Bela Cintra', 'Antigo Rachid Saliba', 'Rua Bela Cintra 986'],
    regionPt: 'Paulista · Consolação · Jardins',
    regionEn: 'Paulista · Consolação · Jardins',
    overviewEn: [
      'Citadel (formerly Rachid Saliba) undergoes a full architectural and engineering retrofit by Barzel Properties on Rua Bela Cintra, 986, just two blocks from Avenida Paulista.',
      'The 15-story tower delivers modernized curtain-wall glazing, a landscaped drop-off lobby, VRF HVAC, upgraded elevators, and 852 sqm open-space floorplates divisible into up to four suites.',
    ],
    highlightsEn: [
      'Complete Barzel Properties retrofit featuring new glass curtain wall and renovated lobby',
      'Open-space 852 sqm floorplates ideal for single-floor or contiguous multi-floor operations',
      'Two blocks from Avenida Paulista, Consolação, and Paulista metro stations',
    ],
    locationHighlightsPt: [
      'Rua Bela Cintra, 986, a apenas duas quadras da Avenida Paulista',
      'Fácil caminhada até as estações Consolação (Linha 2-Verde) e Paulista (Linha 4-Amarela)',
      'Travessa corporativa consolidada entre a Rua da Consolação e a Rua Haddock Lobo',
    ],
    locationHighlightsEn: [
      'Rua Bela Cintra, 986, just two blocks from Avenida Paulista',
      'Short walk to Consolação (Green Line 2) and Paulista (Yellow Line 4) metro stations',
      'Established corporate street connecting Consolação, Paulista, and Jardins',
    ],
    parkingNotePt: 'Estacionamento coberto com área de embarque/desembarque (drop-off)',
    parkingNoteEn: 'Covered parking with landscaped drop-off area',
    hvacNotePt: 'Ar-condicionado VRF, pele de vidro renovada, piso elevado e elevadores modernizados',
    hvacNoteEn: 'VRF HVAC, upgraded glass facade, raised floor, and modernized elevators',
  },
  'hassib-mofarrej-torre-a': {
    postalCode: '01317-002',
    alternateNames: ['Complexo Hassib Mofarrej Torre A', 'Hassib Mofarrej A', 'Av. Brigadeiro Luís Antônio 1813'],
    regionPt: 'Paulista · Bela Vista · Brigadeiro',
    regionEn: 'Paulista · Bela Vista · Brigadeiro',
    overviewEn: [
      'Hassib Mofarrej - Torre A is a large-scale Class A corporate tower at Av. Brigadeiro Luís Antônio, 1813, minutes from Avenida Paulista and Brigadeiro metro station.',
      'Featuring 20 floors of roughly 1,200 sqm each, the tower accommodates multi-floor corporate headquarters or single-tenant occupancy with substantial room for future expansion.',
    ],
    highlightsEn: [
      'Large-scale Class A tower with ~1,200 sqm typical floorplates across 20 floors',
      'Significant contiguous stock suitable for corporate headquarters or single-tenant leases',
      'Close to Avenida Paulista and Brigadeiro metro station (Green Line 2)',
    ],
    locationHighlightsPt: [
      'Avenida Brigadeiro Luís Antônio, 1813, na Bela Vista, próximo ao eixo da Av. Paulista',
      'Fácil acesso ao Metrô Brigadeiro (Linha 2-Verde) e corredores da Av. 23 de Maio e Av. Nove de Julho',
      'Entorno consolidado com serviços, hospitais, restaurantes e conexões para Zona Sul e Centro',
    ],
    locationHighlightsEn: [
      'Avenida Brigadeiro Luís Antônio, 1813 in Bela Vista, minutes from Avenida Paulista',
      'Quick access to Brigadeiro metro station (Green Line 2) and Av. 23 de Maio',
      'Established district with restaurants, hospitals, and fast links to South and Central São Paulo',
    ],
    parkingNotePt: 'Garagem corporativa no complexo com controle de acesso',
    parkingNoteEn: 'On-site corporate parking garage with access control',
    hvacNotePt: 'Infraestrutura corporativa Classe A com ar-condicionado central e gerador',
    hvacNoteEn: 'Class A corporate infrastructure with central HVAC and backup power',
  },
  'hassib-mofarrej-torre-b': {
    postalCode: '01317-002',
    alternateNames: ['Complexo Hassib Mofarrej Torre B', 'Hassib Mofarrej B', 'Av. Brigadeiro Luís Antônio 1827'],
    regionPt: 'Paulista · Bela Vista · Brigadeiro',
    regionEn: 'Paulista · Bela Vista · Brigadeiro',
    overviewEn: [
      'Hassib Mofarrej - Torre B sits at Av. Brigadeiro Luís Antônio, 1827, delivering nearly 15,000 sqm of modernized Class A office space across 21 floors.',
      'With ~718 sqm typical floorplates and contiguous vertical availability, Torre B offers flexible multi-floor occupancy or dedicated single-tenant headquarters near Avenida Paulista.',
    ],
    highlightsEn: [
      '21-story Class A corporate tower with ~718 sqm typical floorplates',
      'Extensive contiguous inventory supporting immediate occupancy and long-term expansion',
      'Strategic access to Avenida Paulista and Brigadeiro metro station (Green Line 2)',
    ],
    locationHighlightsPt: [
      'Avenida Brigadeiro Luís Antônio, 1827, na Bela Vista, a poucos minutos da Av. Paulista',
      'Acesso rápido ao Metrô Brigadeiro (Linha 2-Verde) e às avenidas 23 de Maio e Paulista',
      'Localização central com ampla oferta de transporte público, alimentação e serviços',
    ],
    locationHighlightsEn: [
      'Avenida Brigadeiro Luís Antônio, 1827 in Bela Vista, minutes from Avenida Paulista',
      'Convenient access to Brigadeiro metro station (Green Line 2) and Av. 23 de Maio',
      'Central corridor with transit connections, dining, and business services',
    ],
    parkingNotePt: 'Garagem corporativa no subsolo com controle de acesso',
    parkingNoteEn: 'Underground corporate garage with access control',
    hvacNotePt: 'Sistemas prediais modernizados, ar-condicionado central e gerador',
    hvacNoteEn: 'Modernized building systems, central HVAC, and emergency generator',
  },
  'bela-cintra-445': {
    postalCode: '01415-001',
    alternateNames: ['Edifício Bela Cintra 445', 'Bela Cintra 445', 'Rua Bela Cintra 445'],
    regionPt: 'Paulista · Consolação · Higienópolis',
    regionEn: 'Paulista · Consolação · Higienópolis',
    overviewEn: [
      'Bela Cintra 445 is a fully retrofitted corporate building in Consolação offering 13 floors of 268 to 284 sqm, usable rooftop terrace, and dedicated parking.',
      'Equipped with central air conditioning and raised flooring, it is well suited for cost-efficient single-tenant headquarters or multi-floor blocks near Higienópolis-Mackenzie metro station.',
    ],
    highlightsEn: [
      'Fully retrofitted 13-story building with central HVAC, raised flooring, and usable rooftop',
      'Ideal single-tenant headquarters profile (~3,961 sqm) or contiguous floor blocks',
      'Close to Higienópolis-Mackenzie (Yellow Line 4) and Rua da Consolação',
    ],
    locationHighlightsPt: [
      'Rua Bela Cintra, 445, na Consolação, entre a Rua da Consolação e a Rua Augusta',
      'Próximo ao Metrô Higienópolis-Mackenzie (Linha 4-Amarela) e ao eixo Paulista',
      'Fácil acesso a universidades, restaurantes, hotéis e transporte coletivo',
    ],
    locationHighlightsEn: [
      'Rua Bela Cintra, 445 in Consolação, between Rua da Consolação and Rua Augusta',
      'Close to Higienópolis-Mackenzie metro station (Yellow Line 4) and Avenida Paulista',
      'Surrounded by restaurants, hotels, universities, and transit corridors',
    ],
    parkingNotePt: 'Estacionamento próprio no edifício',
    parkingNoteEn: 'Dedicated on-site parking garage',
    hvacNotePt: 'Ar-condicionado central, piso elevado e retrofit integral (2015)',
    hvacNoteEn: 'Central HVAC, raised flooring, and full building retrofit (2015)',
  },
  'ouro-negro': {
    postalCode: '01415-000',
    alternateNames: ['Edifício Ouro Negro', 'Ouro Negro Bela Cintra', 'Rua Bela Cintra 24'],
    regionPt: 'Consolação · Paulista · Higienópolis',
    regionEn: 'Consolação · Paulista · Higienópolis',
    overviewEn: [
      'Edifício Ouro Negro is a traditional 11-story corporate building located at Rua Bela Cintra, 24, in Consolação, offering 341 to 440 sqm typical floorplates.',
      'Equipped with central air conditioning, backup generator for common areas, and a helipad, the asset is available for full-building single-tenant occupancy or multi-floor leases.',
    ],
    highlightsEn: [
      '11-story corporate tower with full-building single-tenant potential (4,295 sqm)',
      'Central air conditioning, backup generator for common areas, and rooftop helipad',
      'Strategic Consolação address near Higienópolis-Mackenzie metro and Av. Paulista',
    ],
    locationHighlightsPt: [
      'Rua Bela Cintra, 24, na Consolação, próximo à Rua da Consolação e Praça Roosevelt',
      'Fácil acesso ao Metrô Higienópolis-Mackenzie (Linha 4-Amarela) e eixo Paulista',
      'Conexão rápida ao Centro, Higienópolis, Jardins e corredor da Av. Nove de Julho',
    ],
    locationHighlightsEn: [
      'Rua Bela Cintra, 24 in Consolação, close to Rua da Consolação',
      'Easy access to Higienópolis-Mackenzie metro station (Yellow Line 4) and Avenida Paulista',
      'Fast links to Downtown, Higienópolis, Jardins, and Av. Nove de Julho',
    ],
    parkingNotePt: 'Estacionamento interno para condôminos e visitantes',
    parkingNoteEn: 'Internal building parking for tenants and visitors',
    hvacNotePt: 'Ar-condicionado central, gerador para áreas comuns e heliponto',
    hvacNoteEn: 'Central HVAC, backup generator for common areas, and helipad',
  },
  'sharp-consorcio': {
    postalCode: '01415-001',
    alternateNames: ['Edifício Sharp Consórcio', 'Sharp Bela Cintra', 'Rua Bela Cintra 151'],
    regionPt: 'Consolação · Paulista · Higienópolis',
    regionEn: 'Consolação · Paulista · Higienópolis',
    overviewEn: [
      'Edifício Sharp Consórcio is a 15-story office building at Rua Bela Cintra, 151, in Consolação, offering compact 195 to 258 sqm floors and competitive occupancy cost in the Paulista region.',
      'Available for full-building single-tenant occupancy or contiguous multi-floor blocks, it suits companies seeking low nominal rent with flexibility for tailored interior renovation.',
    ],
    highlightsEn: [
      'Highly competitive occupancy cost in the Paulista/Consolação submarket',
      '15 floors (195 to 258 sqm each) served by 3 passenger elevators',
      'Full-building availability (4,089 sqm) near Higienópolis-Mackenzie metro station',
    ],
    locationHighlightsPt: [
      'Rua Bela Cintra, 151, na Consolação, com acesso rápido à Rua da Consolação e Av. Paulista',
      'Próximo à Estação Higienópolis-Mackenzie (Linha 4-Amarela do Metrô)',
      'Infraestrutura urbana consolidada com restaurantes, bancos e serviços no entorno',
    ],
    locationHighlightsEn: [
      'Rua Bela Cintra, 151 in Consolação with fast links to Rua da Consolação and Av. Paulista',
      'Near Higienópolis-Mackenzie metro station (Yellow Line 4)',
      'Full urban amenities including dining, banking, and transit options nearby',
    ],
    parkingNotePt: 'Vagas no subsolo para ocupantes',
    parkingNoteEn: 'Underground tenant parking spaces',
    hvacNotePt: '3 elevadores sociais e flexibilidade para retrofit interno sob medida',
    hvacNoteEn: '3 passenger elevators and flexibility for bespoke interior fit-out',
  },
  'transatlantico-office-center': {
    postalCode: '01327-002',
    alternateNames: ['Transatlântico Office Center', 'Edifício Transatlântico', 'Rua Treze de Maio 1266'],
    regionPt: 'Bela Vista · Paulista · Paraíso',
    regionEn: 'Bela Vista · Paulista · Paraíso',
    overviewEn: [
      'Transatlântico Office Center is a 17-story corporate tower at Rua Treze de Maio, 1266, in Bela Vista, modernized in 2014 and featuring regular 488 sqm floorplates.',
      'Standing out for its generous parking ratio (~243 stalls) and immediate multi-floor availability, the building offers swift access to Avenida Paulista, Brigadeiro, and Paraíso metro stations.',
    ],
    highlightsEn: [
      '17-story modernized office tower with 488 sqm regular floorplates and 4 passenger elevators',
      'Strong parking ratio for the Paulista/Bela Vista area (~243 total stalls)',
      'Quick access to Avenida Paulista, Brigadeiro, and Paraíso metro stations',
    ],
    locationHighlightsPt: [
      'Rua Treze de Maio, 1266, na Bela Vista, a poucos minutos da Avenida Paulista e Shopping Pátio Paulista',
      'Fácil acesso às estações Brigadeiro (L2-Verde) e Paraíso (L1-Azul / L2-Verde)',
      'Conexão direta com a Av. 23 de Maio, Av. Bernardino de Campos e eixo Paulista',
    ],
    locationHighlightsEn: [
      'Rua Treze de Maio, 1266 in Bela Vista, minutes from Avenida Paulista and Shopping Pátio Paulista',
      'Convenient access to Brigadeiro (Green Line 2) and Paraíso (Blue/Green Lines) metro stations',
      'Direct road links to Av. 23 de Maio, Av. Bernardino de Campos, and Avenida Paulista',
    ],
    parkingNotePt: 'Aprox. 243 vagas de garagem (ótima proporção para a região da Paulista)',
    parkingNoteEn: 'Approx. 243 parking spaces (strong ratio for the Paulista region)',
    hvacNotePt: 'Edifício modernizado (2014) com 4 elevadores sociais e ar-condicionado',
    hvacNoteEn: 'Modernized tower (2014) with 4 passenger elevators and corporate HVAC',
  },
  fujitsu: {
    postalCode: '01327-001',
    alternateNames: ['Edifício Fujitsu', 'Fujitsu Treze de Maio', 'Rua Treze de Maio 1633'],
    regionPt: 'Bela Vista · Paulista · Brigadeiro',
    regionEn: 'Bela Vista · Paulista · Brigadeiro',
    overviewEn: [
      'Edifício Fujitsu is a Class BB corporate tower at Rua Treze de Maio, 1633, in Bela Vista, just two blocks from Avenida Paulista and Brigadeiro metro station.',
      'With 14 floors ranging from 681 to 925 sqm, a rear service core, and four elevators, it balances generous open-span floorplates with competitive total occupancy cost.',
    ],
    highlightsEn: [
      'Class BB corporate tower with wide 681 to 925 sqm floorplates and rear elevator core',
      'Strong cost-benefit balance two blocks from Avenida Paulista and Brigadeiro metro',
      'Updated building systems and architectural floorplan available for test-fit studies',
    ],
    locationHighlightsPt: [
      'Rua Treze de Maio, 1633, na Bela Vista, a apenas duas quadras da Avenida Paulista',
      'Acesso a pé ao Metrô Brigadeiro (Linha 2-Verde) e ao Shopping Pátio Paulista',
      'Ligação rápida com Av. Brigadeiro Luís Antônio, Av. 23 de Maio e Paraíso',
    ],
    locationHighlightsEn: [
      'Rua Treze de Maio, 1633 in Bela Vista, just two blocks from Avenida Paulista',
      'Walking distance to Brigadeiro metro station (Green Line 2) and Shopping Pátio Paulista',
      'Direct links to Av. Brigadeiro Luís Antônio, Av. 23 de Maio, and Paraíso',
    ],
    parkingNotePt: 'Estacionamento corporativo no edifício com controle de acesso',
    parkingNoteEn: 'On-site corporate parking with access control',
    hvacNotePt: '4 elevadores, núcleo posterior e sistemas prediais atualizados',
    hvacNoteEn: '4 elevators, rear service core, and updated building engineering systems',
  },
  'haddock-347': {
    postalCode: '01414-001',
    alternateNames: ['Edifício Haddock 347', 'Haddock Lobo 347', 'Rua Haddock Lobo 347'],
    regionPt: 'Paulista · Cerqueira César · Consolação',
    regionEn: 'Paulista · Cerqueira César · Consolação',
    overviewEn: [
      'Haddock 347 is a Class BB office building fully retrofitted in 2022 at Rua Haddock Lobo, 347, one block from Avenida Paulista and the Consolação/Paulista metro hub.',
      'Offering 14 floors of 480 to 527 sqm with raised flooring, central air conditioning, and a shared rooftop lounge, it combines a prime Jardins/Paulista address with lean occupancy costs.',
    ],
    highlightsEn: [
      'Full 2022 retrofit featuring raised flooring, central HVAC, and rooftop lounge area',
      'One block from Avenida Paulista, Consolação (Green Line 2), and Paulista (Yellow Line 4) metro',
      'Efficient 480 to 527 sqm open-space floorplates divisible into two suites',
    ],
    locationHighlightsPt: [
      'Rua Haddock Lobo, 347, em Cerqueira César, a uma quadra da Avenida Paulista',
      'Acesso imediato às estações Consolação (Linha 2-Verde) e Paulista (Linha 4-Amarela)',
      'Quadrante nobre dos Jardins e Paulista com ampla rede gastronômica, hotéis e bancos',
    ],
    locationHighlightsEn: [
      'Rua Haddock Lobo, 347 in Cerqueira César, one block from Avenida Paulista',
      'Immediate access to Consolação (Green Line 2) and Paulista (Yellow Line 4) metro stations',
      'Prime Paulista/Jardins quadrant with top dining, hotels, and corporate services',
    ],
    parkingNotePt: 'Estacionamento no subsolo com controle eletrônico',
    parkingNoteEn: 'Underground parking with electronic access control',
    hvacNotePt: 'Ar-condicionado central, piso elevado, retrofit 2022 e rooftop de convivência',
    hvacNoteEn: 'Central HVAC, raised floor, 2022 full retrofit, and shared rooftop lounge',
  },
};

function formatIntPt(value: number): string {
  return new Intl.NumberFormat('pt-BR', { maximumFractionDigits: 0 }).format(value);
}

function formatIntEn(value: number): string {
  return new Intl.NumberFormat('en-US', { maximumFractionDigits: 0 }).format(value);
}

function buildSuiteOptions(b: PresentationBuilding): BuildingSuiteOption[] {
  const options: BuildingSuiteOption[] = [];

  if (b.implantationPlan && b.implantationPlan.scenarios.length > 0) {
    for (const sc of b.implantationPlan.scenarios) {
      const totalScenarioArea = sc.floors.reduce((acc, f) => acc + f.areaM2, 0);
      options.push({
        namePt: `Configuração ${sc.label}`,
        nameEn: `Configuration: ${sc.label}`,
        area: `${formatIntPt(totalScenarioArea)} m²`,
        parking: 'Sob consulta',
        fitoutPt: sc.summaryLine,
        fitoutEn: `${sc.floors.length} floor(s) · ${sc.contiguityLabel}`,
        availabilityPt: 'Disponibilidade sob confirmação com a Octis',
        availabilityEn: 'Availability confirmed upon inquiry with Octis',
      });
    }
  }

  options.push({
    namePt: 'Pavimento Tipo (1 andar)',
    nameEn: 'Typical Floorplate (1 floor)',
    area: `${formatIntPt(b.standardFloorplateM2)} m²`,
    parking: 'Sob consulta',
    fitoutPt: b.divisibility,
    fitoutEn: `Typical plate: ${b.typicalFloorplate}`,
    availabilityPt: 'Consulte andares e conjuntos vagos',
    availabilityEn: 'Contact Octis for current vacant floors',
  });

  if (b.availableAreaM2 > b.standardFloorplateM2) {
    options.push({
      namePt: 'Ocupação Multiandar / Bloco Corporativo',
      nameEn: 'Multi-Floor / Corporate Block',
      area: `Até ${formatIntPt(b.availableAreaM2)} m²`,
      parking: 'Proporcional à área locada',
      fitoutPt: `Lajes entre ${b.typicalFloorplate} · ${b.deliveryOrRetrofit}`,
      fitoutEn: `Up to ${formatIntEn(b.availableAreaM2)} sqm available · ${b.floors}`,
      availabilityPt: 'Estudo de implantação e test-fit gratuito',
      availabilityEn: 'Complimentary stacking plan & test-fit study',
    });
  }

  return options;
}

function buildSpecs(b: PresentationBuilding, meta: StudyBuildingExtraMeta): BuildingSpec[] {
  const specs: BuildingSpec[] = [
    {
      labelPt: 'Classificação Corporativa',
      labelEn: 'Building Classification',
      valuePt: `Classe ${b.buildingClass}${b.certification ? ` · ${b.certification}` : ''}`,
      valueEn: `Class ${b.buildingClass}${b.certification ? ` · ${b.certification}` : ''}`,
    },
    {
      labelPt: 'Laje Tipo',
      labelEn: 'Typical Floorplate',
      valuePt: b.typicalFloorplate,
      valueEn: b.typicalFloorplate.replace(/m²/g, 'sqm'),
    },
    {
      labelPt: 'Pavimentos',
      labelEn: 'Floors',
      valuePt: b.floors,
      valueEn: b.floors.replace('pavimentos', 'floors'),
    },
    {
      labelPt: 'Divisibilidade',
      labelEn: 'Divisibility',
      valuePt: b.divisibility,
      valueEn: `~${formatIntEn(b.standardFloorplateM2)} sqm typical floor (divisible per layout)`,
    },
    {
      labelPt: 'Entrega / Retrofit',
      labelEn: 'Delivery / Retrofit',
      valuePt: b.deliveryOrRetrofit,
      valueEn: b.deliveryOrRetrofit,
    },
    {
      labelPt: 'Infraestrutura Predial',
      labelEn: 'Building Systems',
      valuePt: meta.hvacNotePt,
      valueEn: meta.hvacNoteEn,
    },
    {
      labelPt: 'Estacionamento',
      labelEn: 'Parking',
      valuePt: meta.parkingNotePt,
      valueEn: meta.parkingNoteEn,
    },
    {
      labelPt: 'Acesso ao Metrô',
      labelEn: 'Metro Access',
      valuePt: b.metroAccess,
      valueEn: b.metroAccess,
    },
  ];
  return specs;
}

function buildImages(b: PresentationBuilding): BuildingImage[] {
  const photos: BuildingImage[] = b.photos.map((p, idx) => ({
    src: p.src,
    altPt: `${b.name} (${b.street}, ${b.number}) — ${p.caption}`,
    altEn: `${b.name} (${b.street}, ${b.number}, São Paulo) — photo ${idx + 1}`,
    captionPt: p.caption,
    captionEn: `${b.name} · ${b.street}, ${b.number} (${b.neighborhood})`,
    category: 'photo',
  }));

  const floorplans: BuildingImage[] = b.floorplans.map((fp, idx) => ({
    src: fp.src,
    altPt: `Planta técnica do edifício ${b.name} — ${fp.caption}`,
    altEn: `Architectural floorplan of ${b.name} — plan ${idx + 1}`,
    captionPt: fp.caption,
    captionEn: `${b.name} · Typical floorplan (${b.typicalFloorplate.replace(/m²/g, 'sqm')})`,
    category: 'floorplan',
  }));

  return [...photos, ...floorplans];
}

function toBuildingDetail(b: PresentationBuilding): BuildingDetail {
  const meta = STUDY_BUILDING_META[b.slug];
  const fullAddress = `${b.street}, ${b.number}`;
  const classLabelPt = `Corporativo Classe ${b.buildingClass}${
    b.certification ? ` · ${b.certification}` : ''
  }`;
  const classLabelEn = `Class ${b.buildingClass} Office${
    b.certification ? ` · ${b.certification}` : ''
  }`;

  const primaryNeighborhood = b.neighborhood.split('/')[0].trim();
  const baseTitlePt = `${b.name} (${primaryNeighborhood}): Escritórios | Octis`;
  const seoTitlePt =
    baseTitlePt.length <= 60 ? baseTitlePt : `${b.name} (${primaryNeighborhood}) | Octis`;
  const baseTitleEn = `${b.name} (${primaryNeighborhood}): Offices | Octis`;
  const seoTitleEn =
    baseTitleEn.length <= 60 ? baseTitleEn : `${b.name} (${primaryNeighborhood}) | Octis`;

  return {
    slug: b.slug,
    name: b.name,
    alternateNames: meta.alternateNames,
    assetType: 'office',
    listingMode: 'profile',
    profileMetricLabelPt: 'Laje Tipo & Pavimentos',
    profileMetricLabelEn: 'Typical Floor & Scale',
    profileMetricValuePt: `~${formatIntPt(b.standardFloorplateM2)} m²/andar · ${b.floors}`,
    profileMetricValueEn: `~${formatIntEn(b.standardFloorplateM2)} sqm/floor · ${b.floors.replace(
      'pavimentos',
      'floors'
    )}`,
    subtitlePt: `Edifício corporativo Classe ${b.buildingClass} em ${fullAddress} (${b.neighborhood}), com lajes de ${b.typicalFloorplate} e acesso direto ao eixo da Avenida Paulista`,
    subtitleEn: `Class ${b.buildingClass} corporate office building at ${fullAddress} (${b.neighborhood}), offering ${b.typicalFloorplate.replace(
      /m²/g,
      'sqm'
    )} floorplates near Avenida Paulista`,
    regionPt: meta.regionPt,
    regionEn: meta.regionEn,
    address: fullAddress,
    neighborhood: b.neighborhood,
    city: 'São Paulo',
    state: 'SP',
    postalCode: meta.postalCode,
    classificationPt: classLabelPt,
    classificationEn: classLabelEn,
    areaRangeSummaryPt: `${b.typicalFloorplate} (laje tipo ~${formatIntPt(
      b.standardFloorplateM2
    )} m²)`,
    areaRangeSummaryEn: `${b.typicalFloorplate.replace(/m²/g, 'sqm')} (~${formatIntEn(
      b.standardFloorplateM2
    )} sqm typical)`,
    packageRangeSummaryPt: `${b.floors} · ${b.deliveryOrRetrofit}`,
    packageRangeSummaryEn: `${b.floors.replace('pavimentos', 'floors')} · ${b.deliveryOrRetrofit}`,
    seoTitlePt,
    seoTitleEn,
    seoDescriptionPt: `Alugar escritório no ${b.name} (${b.neighborhood}, SP): Classe ${b.buildingClass}, lajes de ~${formatIntPt(
      b.standardFloorplateM2
    )} m². Consulte plantas e disponibilidade com a Octis.`,
    seoDescriptionEn: `Lease office space at ${b.name} (${b.neighborhood}, SP): Class ${b.buildingClass}, ~${formatIntEn(
      b.standardFloorplateM2
    )} sqm floors. Check floorplans and availability with Octis.`,
    overviewPt: [
      b.summary,
      `Localizado na ${fullAddress} (${b.neighborhood}), o ${b.name} conta com ${b.floors}, laje padrão de ${b.typicalFloorplate} e ${b.metroAccess.toLowerCase()}. Com a representação exclusiva de inquilinos da Octis Real Estate, sua empresa confirma disponibilidade atualizada em tempo real, recebe plantas técnicas em DWG para estudo de layout (test-fit) gratuito e negocia condições alinhadas aos valores efetivamente fechados na região da Paulista.`,
    ],
    overviewEn: meta.overviewEn,
    highlightsPt: b.highlights,
    highlightsEn: meta.highlightsEn,
    locationHighlightsPt: meta.locationHighlightsPt,
    locationHighlightsEn: meta.locationHighlightsEn,
    specs: buildSpecs(b, meta),
    suiteOptions: buildSuiteOptions(b),
    commercialRanges: [],
    commercialDisclaimerPt:
      'Disponibilidade de andares, valores de aluguel pedido, condomínio e IPTU variam conforme o pavimento e momento do mercado. A Octis confirma todas as condições diretamente com o proprietário ou administradora antes da visita.',
    commercialDisclaimerEn:
      'Floor availability, asking rents, CAM, and property tax vary by floor and market timing. Octis confirms all terms directly with ownership prior to tours.',
    images: buildImages(b),
    faqs: [
      {
        questionPt: `Onde fica o edifício ${b.name} e qual é o acesso por metrô?`,
        questionEn: `Where is ${b.name} located and how is metro access?`,
        answerPt: `O ${b.name} está localizado na ${fullAddress}, no bairro ${b.neighborhood}, em São Paulo (CEP ${meta.postalCode}), com acesso prático a transporte público: ${b.metroAccess}.`,
        answerEn: `${b.name} is located at ${fullAddress} in ${b.neighborhood}, São Paulo (ZIP ${meta.postalCode}), with convenient transit access: ${b.metroAccess}.`,
      },
      {
        questionPt: `Qual é o tamanho das lajes e a classificação do ${b.name}?`,
        questionEn: `What are the floorplate sizes and classification of ${b.name}?`,
        answerPt: `O empreendimento possui classificação Classe ${b.buildingClass}, ${b.floors} e pavimentos tipo de ${b.typicalFloorplate}, com perfil de divisibilidade: ${b.divisibility}.`,
        answerEn: `The asset is classified as Class ${b.buildingClass} with ${b.floors.replace(
          'pavimentos',
          'floors'
        )} and typical floorplates of ${b.typicalFloorplate.replace(/m²/g, 'sqm')}.`,
      },
      {
        questionPt: `Como consultar disponibilidade atualizada e agendar visita no ${b.name}?`,
        questionEn: `How can I check live availability and schedule a tour at ${b.name}?`,
        answerPt: `A equipe de Tenant Representation da Octis Real Estate confirma os andares disponíveis diretamente com os proprietários, envia a planta técnica para estudo de layout (test-fit) gratuito e conduz a negociação sem conflito de interesses.`,
        answerEn: `Octis Real Estate's Tenant Representation team confirms live floor availability directly with ownership, provides floorplans for a complimentary test-fit, and leads conflict-free lease negotiations.`,
      },
    ],
    schemaPriceLow: 0,
    schemaPriceHigh: 0,
  };
}

export const paulistaStudyBuildingsData: BuildingDetail[] = PAULISTA_PRESENTATION_BUILDINGS.filter(
  (b) => !EXISTING_DEDICATED_SLUGS.has(b.slug) && Boolean(STUDY_BUILDING_META[b.slug])
).map(toBuildingDetail);
