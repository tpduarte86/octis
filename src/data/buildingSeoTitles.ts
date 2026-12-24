import type { BuildingDetail } from './buildingsData';

const OFFICE_TITLE_OVERRIDES_PT: Record<string, string> = {
  'paulista-j-safra-corporate': 'Paulista J. Safra (Av. Paulista, 1063): Alugar Lajes | Octis',
  'franca-303': 'Franca 303 (Al. Franca, 303): Alugar Escritórios | Octis',
  'torre-faria-lima': 'Torre Faria Lima (Faria Lima, 201): Alugar Lajes | Octis',
  'birmann-12': 'Birmann 12 (Chácara Sto. Antônio): Alugar Escritório | Octis',
  'river-south-1492': 'Edifício River South (Butantã): Alugar Escritório | Octis',
  'viva-torre-corporativa': 'Viva Torre Corporativa (Sto. Amaro): Alugar Lajes | Octis',
  'edificio-quantum': 'Edifício Quantum (Itaim Bibi): Alugar Escritório | Octis',
  'jk-square': 'JK Square (Itaim Bibi): Alugar Escritório e Lajes | Octis',
  'o-parque-torre-orvalho': 'O Parque Torre Orvalho: Alugar Escritório em SP | Octis',
  'rm-square': 'RM Square (Vila Cordeiro): Alugar Escritório | Octis',
  'vitrini-itaim-office': 'Vitrini Itaim Office (Itaim Bibi): Alugar Escritório | Octis',
  'niw-reboucas': 'Niw Rebouças (Pinheiros): Alugar Escritório e Lajes | Octis',
  'passeio-paulista': 'Passeio Paulista (Consolação): Alugar Escritório | Octis',
  'pinheiros-one': 'Pinheiros One (Pinheiros): Alugar Escritório e Lajes | Octis',
  'vista-nacoes-unidas': 'Vista Nações Unidas (Berrini): Alugar Escritório | Octis',
  'quota-corporate': 'Quota Corporate (Chác. Sto. Antônio): Alugar Lajes | Octis',
  'time-corporate': 'Time Corporate (Jardim das Perdizes): Alugar Lajes | Octis',
  'torre-alpha-17007-nacoes': 'Torre Alpha 17007 Nações (Sto. Amaro): Alugar Lajes | Octis',
  'oscar-freire-office': 'Oscar Freire Office (Rebouças): Alugar Escritório | Octis',
  'ceab-agua-branca-torre-new-york': 'CEAB Água Branca Torre New York: Alugar Escritório | Octis',
  'lux-pinheiros': 'Lux Pinheiros (Pinheiros): Alugar Escritório e Lajes | Octis',
  'sao-luis-gonzaga': 'São Luís Gonzaga (Av. Paulista, 2300): Alugar Lajes | Octis',
  'paulista-1650': 'Paulista 1650 (Av. Paulista, 1650): Alugar Lajes | Octis',
  'citadel': 'Citadel (Bela Cintra, 986): Alugar Escritório | Octis',
  'hassib-mofarrej-torre-a': 'Hassib Mofarrej Torre A (Bela Vista): Alugar Lajes | Octis',
  'hassib-mofarrej-torre-b': 'Hassib Mofarrej Torre B (Bela Vista): Alugar Lajes | Octis',
  'bela-cintra-445': 'Edifício Bela Cintra 445 (Consolação): Alugar Lajes | Octis',
  'ouro-negro': 'Ouro Negro (Bela Cintra, 24): Alugar Escritório | Octis',
  'sharp-consorcio': 'Sharp Consórcio (Bela Cintra, 151): Alugar Lajes | Octis',
  'transatlantico-office-center': 'Transatlântico Office (Bela Vista): Alugar Lajes | Octis',
  'fujitsu': 'Edifício Fujitsu (Bela Vista): Alugar Escritório | Octis',
  'haddock-347': 'Haddock 347 (Cerqueira César): Alugar Escritório | Octis',
  'millenium-office-park': 'Millennium Office Park (Vila Olímpia): Alugar Lajes | Octis',
  'auri-faria-lima': 'Auri Plaza Faria Lima (Vila Olímpia): Alugar Lajes | Octis',
  'union-faria-lima': 'Union Faria Lima (Itaim Bibi): Alugar Escritório | Octis',
};

const LOGISTICS_TITLE_OVERRIDES_PT: Record<string, string> = {
  'marq-sp-taboao-a': 'MARQ SP Taboão Galpão A: Alugar em Taboão/SP | Octis',
  'marq-sp-taboao-b': 'MARQ SP Taboão Galpão B: Alugar em Taboão/SP | Octis',
  'marq-sp-taboao-d': 'MARQ SP Taboão Galpão D (50 Docas): Alugar | Octis',
  'marq-sp-taboao-e': 'MARQ SP Taboão Galpão E (6.695 m²): Alugar | Octis',
  'marq-regis-b': 'MARQ Régis Galpão B (Itapecerica/SP): Alugar | Octis',
  'marq-guarulhos-g5': 'MARQ Guarulhos G5 (34.560 m²): Alugar Galpão | Octis',
  'marq-guarulhos-t400': 'MARQ Guarulhos T400 (10.890 m² LEED): Alugar Galpão | Octis',
  'marq-guarulhos-t300': 'MARQ Guarulhos T300 Climatizado: Alugar Galpão | Octis',
  'patria-master-labs': 'Master Labs (São Paulo/SP): Alugar Laboratórios | Octis',
  'patria-ribeirao-das-neves': 'Pátria Ribeirão das Neves: Alugar Galpão Frio | Octis',
  'patria-cone-g03': 'CONE G03 Multimodal (PE): Alugar Galpão Logístico | Octis',
  'patria-cone-g06': 'CONE G06 Multimodal (PE): Alugar Galpão Logístico | Octis',
  'patria-cle-embu': 'CLE Centro Logístico Embu: Galpão para Alugar | Octis',
  'patria-dcb-tambore': 'DCB Barueri Tamboré: Alugar Galpão Logístico | Octis',
  'patria-dcc-cajamar': 'DCC Cajamar: Galpão Logístico para Alugar | Octis',
  'patria-dcr-embu': 'DCR Régis Embu: Galpão Logístico para Alugar | Octis',
  'fulwood-extrema-business-park-bloco-1': 'Extrema Business Park Bloco 1: Alugar Galpão | Octis',
  'fulwood-extrema-business-park-bloco-2': 'Extrema Business Park Bloco 2: Alugar Galpão | Octis',
  'fulwood-extrema-business-park-bloco-3': 'Extrema Business Park Bloco 3: Alugar Galpão | Octis',
  'fulwood-sao-jose-dos-pinhais-business-park': 'São José dos Pinhais Park (PR): Alugar Galpão | Octis',
  'fulwood-parque-logistico-osasco': 'Fulwood Parque Logístico Osasco: Alugar Galpão | Octis',
};

function normalizeForCompare(value: string): string {
  return value
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim();
}

function pickFirstFitting(candidates: string[], maxLen = 60): string {
  const fit = candidates.find((c) => c.length <= maxLen);
  if (fit) return fit;
  return candidates.reduce((shortest, current) =>
    current.length < shortest.length ? current : shortest
  );
}

function buildLogisticsTitlePt(b: BuildingDetail): string {
  const cleanName = b.name.replace(/\s*\(Fulwood\)\s*$/i, '').trim();
  const hasCity = normalizeForCompare(cleanName).includes(normalizeForCompare(b.city));

  const candidates = hasCity
    ? [
        `${cleanName}: Galpão para Alugar (${b.state}) | Octis`,
        `${cleanName}: Alugar Galpão (${b.state}) | Octis`,
        `${cleanName}: Alugar Galpão | Octis`,
      ]
    : [
        `${cleanName} (${b.city}/${b.state}): Alugar Galpão | Octis`,
        `${cleanName} (${b.city}): Alugar Galpão | Octis`,
        `${cleanName} (${b.state}): Alugar Galpão | Octis`,
        `${cleanName}: Alugar Galpão | Octis`,
      ];

  return pickFirstFitting(candidates, 60);
}

function buildSeoTitleEn(b: BuildingDetail): string {
  const existing = b.seoTitleEn;
  if (/lease|rent/i.test(existing)) {
    return existing.length > 63
      ? existing.replace(/\s*\|\s*Octis Real Estate\s*$/i, ' | Octis')
      : existing;
  }

  if (b.slug === 'patria-master-labs') {
    return 'Master Labs (São Paulo/SP): Lab Space for Lease | Octis';
  }

  const cleanName = b.name.replace(/\s*\(Fulwood\)\s*$/i, '').trim();
  if (b.assetType === 'logistics') {
    return pickFirstFitting(
      [
        `${cleanName} (${b.city}/${b.state}): Warehouse for Lease | Octis`,
        `${cleanName} (${b.city}): Warehouse for Lease | Octis`,
        `${cleanName} (${b.state}): Warehouse for Lease | Octis`,
        `${cleanName}: Warehouse for Lease | Octis`,
      ],
      63
    );
  }

  return pickFirstFitting(
    [
      `${b.name} (${b.neighborhood}): Office for Lease | Octis`,
      `${b.name}: Office for Lease in SP | Octis`,
      `${b.name}: Office for Lease | Octis`,
    ],
    63
  );
}

export function optimizeBuildingSeoTitles(b: BuildingDetail): {
  seoTitlePt: string;
  seoTitleEn: string;
} {
  const seoTitlePt =
    b.assetType === 'logistics'
      ? LOGISTICS_TITLE_OVERRIDES_PT[b.slug] ?? buildLogisticsTitlePt(b)
      : OFFICE_TITLE_OVERRIDES_PT[b.slug] ??
        b.seoTitlePt.replace(/\s*\|\s*Octis Real Estate\s*$/i, ' | Octis');

  const seoTitleEn = buildSeoTitleEn(b);

  return { seoTitlePt, seoTitleEn };
}
