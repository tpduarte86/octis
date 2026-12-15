import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ChevronRight,
  ChevronDown,
  ArrowRight,
  Check,
  Factory,
  Globe2,
  ShieldCheck,
  Landmark,
  Layers,
  PackageCheck,
  Cpu,
  Cog,
  HeartPulse,
  Ship,
  PhoneCall,
  Lock,
  ClipboardCheck,
  Scale,
  Compass,
} from 'lucide-react';
import { SEOHead } from '../components/SEOHead';
import { useLanguage } from '../context/LanguageContext';

export function BondedIndustrialZonePage() {
  const { language } = useLanguage();
  const isPt = language === 'pt';
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const [checkedCriteria, setCheckedCriteria] = useState<boolean[]>([
    true,
    true,
    true,
    false,
    false,
  ]);

  const toggleFaq = (idx: number) => {
    setOpenFaqIndex(openFaqIndex === idx ? null : idx);
  };

  const toggleCriterion = (idx: number) => {
    setCheckedCriteria((prev) => prev.map((v, i) => (i === idx ? !v : v)));
  };

  const whatsappText = encodeURIComponent(
    isPt
      ? 'Olá, gostaria de avaliar áreas industriais alfandegadas (modelo Free Zone) para instalar nossa operação fabril no Brasil.'
      : 'Hello, I would like to evaluate bonded industrial zones (Free Zone model) to set up our manufacturing operation in Brazil.'
  );

  const pillars = isPt
    ? [
        {
          icon: ShieldCheck,
          label: '01 · Suspensão Tributária na Entrada',
          title: 'Importe máquinas e insumos sem desembolsar tributos no porto',
          desc: 'Sob regimes aduaneiros especiais em recinto alfandegado, a entrada de insumos, componentes, peças e equipamentos ocorre com suspensão de tributos federais (II, IPI, PIS/COFINS) e tratamento estadual específico de ICMS conforme o enquadramento fiscal da operação.',
        },
        {
          icon: Factory,
          label: '02 · Manufatura, Montagem e Beneficiamento',
          title: 'Operação fabril real dentro de zona sob controle aduaneiro',
          desc: 'Além da armazenagem alfandegada, estruturas industriais dedicadas permitem montagem CKD/SKD, industrialização, recondicionamento, customização, testes de qualidade e acondicionamento — em lógica equivalente às áreas fabris de Free Zones internacionais como Dubai.',
        },
        {
          icon: Layers,
          label: '03 · Nacionalização Fracionada',
          title: 'Recolha impostos apenas quando o lote for faturado no Brasil',
          desc: 'Em vez de imobilizar capital de giro pagando 100% dos impostos na chegada do contêiner, sua indústria nacionaliza apenas a fração vendida ao mercado interno. O estoque remanescente permanece sob suspensão tributária, multiplicando a liquidez operacional.',
        },
        {
          icon: Globe2,
          label: '04 · Hub para Mercado Interno e Exportação',
          title: 'Atenda o Brasil e a América Latina sem travas geográficas rígidas',
          desc: 'A parcela exportada ou reexportada para outros países segue desonerada, sem acúmulo de créditos fiscais presos no balanço — enquanto a proximidade aos polos consumidores de São Paulo, portos e aeroportos garante entrega ágil no mercado doméstico.',
        },
      ]
    : [
        {
          icon: ShieldCheck,
          label: '01 · Upfront Duty & Tax Suspension',
          title: 'Import machinery and inputs without paying customs taxes at port',
          desc: 'Under Brazilian special customs regimes inside a bonded perimeter, raw materials, components, and equipment enter with suspended federal duties (II, IPI, PIS/COFINS) and aligned state ICMS treatment according to the operation’s tax structure.',
        },
        {
          icon: Factory,
          label: '02 · Manufacturing, Assembly & Processing',
          title: 'Dedicated industrial production inside a customs-controlled zone',
          desc: 'Far beyond simple bonded warehousing, qualified industrial facilities support CKD/SKD assembly, light and medium manufacturing, customization, testing, and kitting — mirroring the factory ecosystem of international Free Zones such as Dubai.',
        },
        {
          icon: Layers,
          label: '03 · Fractional Nationalization',
          title: 'Release working capital by paying duties only upon domestic sale',
          desc: 'Instead of tying up cash paying 100% of import duties on arrival, your plant clears only the exact batch sold into Brazil. Remaining inventory stays under customs suspension, dramatically improving cash conversion.',
        },
        {
          icon: Globe2,
          label: '04 · Dual Domestic & LATAM Export Hub',
          title: 'Serve Brazil and export across Latin America from strategic hubs',
          desc: 'Exported or re-exported output leaves tax-free without trapping tax credits on the balance sheet, while proximity to São Paulo’s consumer belt, seaports, and cargo airports ensures fast domestic distribution.',
        },
      ];

  const comparisonRows = isPt
    ? [
        {
          criteria: 'Acesso ao Mercado Interno Brasileiro',
          bonded: 'Livre via nacionalização fracionada (paga tributos só no lote faturado)',
          zpe: 'Sujeito a regras específicas da ZPE e foco prioritário em exportação',
          zfm: 'Livre com incentivos próprios, porém distante dos centros do Sudeste/Sul',
          regular: 'Livre, porém com 100% dos impostos pagos no desembaraço inicial',
        },
        {
          criteria: 'Localização e Proximidade Logística',
          bonded: 'Polos estratégicos próximos a SP, portos, aeroportos e rodovias',
          zpe: 'Áreas delimitadas e distantes do principal eixo industrial de São Paulo',
          zfm: 'Concentrada em Manaus (AM), exigindo transporte fluvial/aéreo longo',
          regular: 'Qualquer município com zoneamento industrial aprovado',
        },
        {
          criteria: 'Impostos na Entrada de Insumos',
          bonded: 'Suspensão tributária via regimes aduaneiros especiais em área alfandegada',
          zpe: 'Suspensão na entrada vinculada às exigências regulatórias da ZPE',
          zfm: 'Incentivos fiscais de IPI/II vinculados a PPB e aprovação na SUFRAMA',
          regular: 'Pagamento integral na importação (peso imediato no caixa)',
        },
        {
          criteria: 'Capital de Giro e Estoque',
          bonded: 'Preservado: estoque importado aguarda demanda sem drenar caixa',
          zpe: 'Otimizado para exportação pura; menor agilidade para vendas domésticas',
          zfm: 'Alto estoque em trânsito devido ao lead time logístico até o Sudeste',
          regular: 'Alto imobilizado financeiro em tributos pagos antecipadamente',
        },
        {
          criteria: 'Velocidade de Implantação Fabril',
          bonded: 'Rápida em galpões industriais prontos ou sob medida (Built-to-Suit)',
          zpe: 'Exige aprovação de projeto no conselho da ZPE e implantação dedicada',
          zfm: 'Exige aprovação de Processo Produtivo Básico (PPB) e projeto SUFRAMA',
          regular: 'Rápida, mas sem benefícios aduaneiros estruturais na planta',
        },
        {
          criteria: 'Exportação e Reexportação',
          bonded: 'Desonerada, com trânsito aduaneiro direto para portos e aeroportos',
          zpe: 'Desonerada (vocação nativa da ZPE)',
          zfm: 'Possível, porém com maior custo de frete internacional na origem',
          regular: 'Depende de regimes isolados (ex.: Drawback) e controles avulsos',
        },
      ]
    : [
        {
          criteria: 'Access to Brazil’s Domestic Market',
          bonded: 'Flexible via fractional nationalization (duties paid only as lots sell)',
          zpe: 'Governed by EPZ (ZPE) rules primarily structured around exports',
          zfm: 'Permitted under regional incentives, far from Southeast/South demand',
          regular: 'Unrestricted, but 100% of import duties are paid upfront at port',
        },
        {
          criteria: 'Logistics & Corridor Proximity',
          bonded: 'Strategic hubs near São Paulo, major seaports, and cargo airports',
          zpe: 'Fixed remote estates far from São Paulo’s primary industrial belt',
          zfm: 'Located in Manaus (Amazonas), requiring long air or barge transit',
          regular: 'Any municipality with standard industrial zoning',
        },
        {
          criteria: 'Upfront Duties on Inputs & Parts',
          bonded: 'Tax suspension under special customs regimes inside bonded zones',
          zpe: 'Tax suspension conditioned on EPZ regulatory compliance',
          zfm: 'II/IPI incentives tied to SUFRAMA approval and local-content PPB rules',
          regular: 'Full upfront customs taxation upon entry into Brazil',
        },
        {
          criteria: 'Working Capital & Inventory Efficiency',
          bonded: 'High liquidity: bonded inventory waits for orders without draining cash',
          zpe: 'Strong for pure export, less agile for mixed domestic sales',
          zfm: 'Elevated in-transit inventory driven by long domestic freight lead times',
          regular: 'Heavy working capital trapped in prepaid import duties',
        },
        {
          criteria: 'Speed to Operational Launch',
          bonded: 'Fast launch in move-in bonded industrial spaces or Built-to-Suit plants',
          zpe: 'Requires federal EPZ council approval and dedicated site build-out',
          zfm: 'Requires SUFRAMA project approval and PPB compliance filings',
          regular: 'Fast, but lacks structural customs advantages on site',
        },
        {
          criteria: 'Export & Re-Export Agility',
          bonded: 'Duty-free export with bonded customs transit to ports and airports',
          zpe: 'Duty-free (core statutory purpose of ZPE)',
          zfm: 'Viable, though penalized by higher outbound freight costs',
          regular: 'Relies on standalone drawback filings and manual reconciliations',
        },
      ];

  const customsRegimes = isPt
    ? [
        {
          tag: 'Regime Principal',
          title: 'Entreposto Aduaneiro (Importação e Exportação)',
          desc: 'Permite armazenar mercadorias e insumos importados em recinto alfandegado com suspensão de impostos, possibilitando industrialização, beneficiamento, testes, nacionalização fracionada ou reexportação com cobertura cambial ou em consignação.',
        },
        {
          tag: 'Manufatura Integrada',
          title: 'Entreposto Industrial (RECOF e RECOF-SPED)',
          desc: 'Voltado a indústrias que importam ou adquirem insumos no mercado interno com suspensão de tributos para manufatura de produtos destinados tanto à exportação quanto ao mercado interno brasileiro.',
        },
        {
          tag: 'Exportação Competitiva',
          title: 'Drawback Suspensão e Isenção',
          desc: 'Elimina a carga tributária sobre insumos importados ou nacionais empregados na fabricação de bens exportados, podendo ser combinado à eficiência física de um polo industrial alfandegado.',
        },
        {
          tag: 'Ativos e Estoque',
          title: 'Admissão Temporária e Armazenagem Alfandegada',
          desc: 'Viabiliza a entrada de máquinas, moldes e equipamentos estrangeiros para uso econômico ou testes produtivos com pagamento proporcional ou suspensão tributária, integrada à estocagem alfandegada.',
        },
      ]
    : [
        {
          tag: 'Core Regime',
          title: 'Customs Bonded Warehouse (Entreposto Aduaneiro)',
          desc: 'Enables storage and value-added industrial processing of imported inputs inside a customs-controlled perimeter with suspended duties, fractional nationalization, or duty-free re-export.',
        },
        {
          tag: 'Integrated Manufacturing',
          title: 'Industrial Bonded Regime (RECOF / RECOF-SPED)',
          desc: 'Designed for manufacturers importing or sourcing inputs with tax suspension to produce finished goods for both export and the Brazilian domestic market.',
        },
        {
          tag: 'Export Competitiveness',
          title: 'Drawback Suspension & Exemption',
          desc: 'Removes import and federal tax burden on inputs incorporated into exported goods, pairing naturally with bonded industrial infrastructure.',
        },
        {
          tag: 'Machinery & Inventory',
          title: 'Temporary Admission & Bonded Storage',
          desc: 'Supports bringing foreign production lines, molds, and testing machinery under proportional or suspended customs rules alongside bonded warehousing.',
        },
      ];

  const targetIndustries = isPt
    ? [
        {
          icon: Cpu,
          title: 'Eletroeletrônicos, Automação e Montagem CKD/SKD',
          desc: 'Empresas que importam placas, subconjuntos e componentes de alta densidade tecnológica para montagem final, configuração de firmware, testes e distribuição nacional ou regional.',
        },
        {
          icon: Cog,
          title: 'Máquinas, Equipamentos, Autopeças e Bens de Capital',
          desc: 'Fabricantes que precisam manter estoque de peças críticas e linhas de montagem próximas ao cinturão industrial de São Paulo sem imobilizar milhões em impostos de importação parados.',
        },
        {
          icon: HeartPulse,
          title: 'Saúde, Dispositivos Médicos, Farma e Química Fina',
          desc: 'Operações de alto valor agregado que demandam controle ambiental, rastreabilidade rigorosa, rotulagem/embalagem local e liberação aduaneira previsível para abastecer hospitais e redes.',
        },
        {
          icon: Ship,
          title: 'Multinacionais em Entrada no Brasil (Nearshoring)',
          desc: 'Grupos da Europa, Ásia, EUA e Oriente Médio habituados a operar em Free Zones (como Dubai, Panamá ou México) que buscam uma base industrial segura e competitiva no Brasil.',
        },
      ]
    : [
        {
          icon: Cpu,
          title: 'Electronics, Automation & CKD/SKD Assembly',
          desc: 'Manufacturers importing boards, sub-assemblies, and high-tech components for final assembly, calibration, testing, and domestic or regional LATAM distribution.',
        },
        {
          icon: Cog,
          title: 'Machinery, Automotive Parts & Capital Goods',
          desc: 'Industrial operators needing spare-parts inventory and assembly lines close to São Paulo’s industrial belt without locking millions in upfront import duties.',
        },
        {
          icon: HeartPulse,
          title: 'Healthcare, Medical Devices, Pharma & Specialty Inputs',
          desc: 'High-value-density sectors requiring controlled environments, strict traceability, local packaging/kitting, and predictable customs clearance.',
        },
        {
          icon: Ship,
          title: 'Global Manufacturers Entering Brazil (Nearshoring)',
          desc: 'European, Asian, US, and Middle Eastern groups familiar with Dubai, Panama, or Mexican Free Zones seeking a low-friction industrial launchpad in Brazil.',
        },
      ];

  const checklistItems = isPt
    ? [
        'Sua operação importa insumos, componentes, kits CKD/SKD ou máquinas com carga tributária relevante no desembaraço.',
        'Há (ou haverá) atividade de montagem, industrialização, beneficiamento, embalagem ou customização no Brasil.',
        'A empresa precisa atender o mercado interno brasileiro (Sudeste/Sul) e/ou usar o Brasil como hub de exportação.',
        'Reduzir o capital de giro preso em impostos de importação (nacionalização fracionada) gera ganho direto de margem.',
        'Você busca uma área fabril alfandegada pronta ou sob medida (Built-to-Suit) próxima a rodovias, portos ou aeroportos.',
      ]
    : [
        'Your operation imports raw materials, CKD/SKD kits, components, or machinery facing significant upfront customs duties.',
        'Your plan includes local assembly, manufacturing, processing, kitting, testing, or customization in Brazil.',
        'You need to serve Brazil’s domestic market (Southeast/South) and/or use Brazil as a Latin American export hub.',
        'Cutting working capital locked in import duties via fractional nationalization materially improves your margins.',
        'You are looking for a move-in bonded industrial facility or Built-to-Suit plant near ports, airports, and highways.',
      ];

  const steps = isPt
    ? [
        {
          step: '01',
          title: 'Diagnóstico Operacional e Mapa de Fluxo',
          desc: 'Entendemos o perfil da fábrica, metragem necessária, origem dos insumos, destino das vendas (mercado interno vs. exportação), requisitos técnicos (pé-direito, energia, piso, clima) e cronograma.',
        },
        {
          step: '02',
          title: 'Seleção Confidencial de Áreas Alfandegadas',
          desc: 'Mapeamos recintos alfandegados com vocação industrial em polos estratégicos próximos a São Paulo, portos e aeroportos — incluindo módulos prontos para entrada rápida e terrenos para expansão.',
        },
        {
          step: '03',
          title: 'Modelagem Imobiliária e Custo Total (TCO)',
          desc: 'Comparamos cenários de locação em área alfandegada, adequações fabris (turnkey) ou Built-to-Suit, colocando lado a lado aluguel, taxas operacionais, frete e ganho de capital de giro.',
        },
        {
          step: '04',
          title: 'Integração com Ecossistema Aduaneiro e Fiscal',
          desc: 'Alinhamos a solução imobiliária ao operador do recinto alfandegado e aos seus consultores aduaneiros e tributários para validar o melhor regime especial (Entreposto, RECOF, Drawback ou combinação).',
        },
        {
          step: '05',
          title: 'Negociação Contratual e Ramp-Up Industrial',
          desc: 'Conduzimos a negociação comercial sob NDA (carência para implantação de máquinas, prazo, garantias e expansão futura) até a entrega da planta pronta para operar.',
        },
      ]
    : [
        {
          step: '01',
          title: 'Operational & Supply-Chain Diagnostic',
          desc: 'We review plant footprint, technical specs (power, clear height, floor load, climate control), origin of inputs, domestic vs. export mix, and target launch timeline.',
        },
        {
          step: '02',
          title: 'Confidential Bonded Site Shortlist',
          desc: 'We map qualified customs-bonded industrial facilities across strategic hubs near São Paulo, seaports, and cargo airports — spanning move-in modules and expansion sites.',
        },
        {
          step: '03',
          title: 'Real Estate & TCO Financial Modeling',
          desc: 'We benchmark lease structures, industrial fit-out, or Built-to-Suit alternatives alongside freight, operational fees, and working-capital savings.',
        },
        {
          step: '04',
          title: 'Customs & Tax Ecosystem Alignment',
          desc: 'We coordinate the real estate structure with bonded-zone operators and your customs/tax advisors to match the right special regime (Entreposto, RECOF, Drawback, or hybrid).',
        },
        {
          step: '05',
          title: 'Lease Execution & Factory Ramp-Up',
          desc: 'We lead commercial negotiations under NDA — covering machinery installation rent-free periods, term, and expansion options — through handover.',
        },
      ];

  const faqs = isPt
    ? [
        {
          question: 'Existe uma "Free Zone" industrial no Brasil semelhante à Dubai Free Zone?',
          answer:
            'Embora a legislação brasileira não utilize o nome comercial "Free Zone", o Brasil oferece uma combinação equivalente para indústrias: áreas fabris instaladas dentro de recintos alfandegados em zona secundária, operando com regimes aduaneiros especiais (como Entreposto Aduaneiro, RECOF e Drawback). Na prática, a empresa importa máquinas e insumos com suspensão de impostos, industrializa ou monta localmente, exporta sem carga tributária e nacionaliza de forma fracionada apenas o que vender ao mercado interno.',
        },
        {
          question: 'Qual a diferença entre área industrial alfandegada, ZPE e Zona Franca de Manaus?',
          answer:
            'A Zona Franca de Manaus exige presença física no Amazonas e aprovação de Processo Produtivo Básico (PPB), gerando alto custo de frete até o Sudeste. Já a ZPE (Zona de Processamento de Exportação) fica restrita a polígonos específicos, em geral distantes de São Paulo, com rito regulatório próprio e foco exportador. A área industrial alfandegada em polos logísticos estratégicos combina suspensão tributária na entrada com localização próxima a São Paulo, portos e aeroportos — além de permitir atender tanto exportação quanto mercado interno com nacionalização fracionada.',
        },
        {
          question: 'É permitido industrializar, montar (CKD/SKD) ou beneficiar dentro de um recinto alfandegado?',
          answer:
            'Sim. Dependendo do recinto alfandegado escolhido e do regime aduaneiro habilitado (como Entreposto Aduaneiro na modalidade de industrialização ou Entreposto Industrial / RECOF), é possível realizar montagem CKD/SKD, beneficiamento, acondicionamento, testes, recondicionamento e manufatura sob controle aduaneiro da Receita Federal.',
        },
        {
          question: 'Como a nacionalização fracionada impacta o capital de giro da fábrica?',
          answer:
            'Em uma importação comum, a empresa paga II, IPI, PIS/COFINS e ICMS no momento do desembaraço — meses antes de transformar o insumo e receber do cliente final. Em uma área industrial alfandegada, o estoque permanece sob suspensão tributária e os impostos só incidem no momento da saída de cada lote faturado para o mercado interno. Isso libera caixa imediato para financiar produção e crescimento.',
        },
        {
          question: 'Posso vender para clientes no Brasil ou preciso exportar toda a produção?',
          answer:
            'Você pode atender os dois mercados. Os lotes exportados saem com desoneração tributária, enquanto os produtos destinados ao mercado brasileiro passam por nacionalização fracionada no momento da venda. Essa flexibilidade é o principal diferencial para indústrias que querem capturar o mercado consumidor brasileiro sem perder competitividade para exportar à América Latina.',
        },
        {
          question: 'Existem áreas industriais alfandegadas próximas a São Paulo, portos e aeroportos?',
          answer:
            'Sim. Há recintos alfandegados de alta especificação técnica em eixos estratégicos conectados ao Porto de Santos, aos aeroportos internacionais de Guarulhos e Viracopos e às principais rodovias paulistas e do Sudeste, com galpões prontos ou projetos sob medida (Built-to-Suit) para linhas fabris.',
        },
        {
          question: 'Qual metragem mínima costuma ser necessária para instalar uma planta fabril alfandegada?',
          answer:
            'Existem módulos industriais a partir de 1.000 m² a 3.000 m² para operações de montagem leve, eletroeletrônicos e dispositivos médicos, até plantas dedicadas de 10.000 m² a 50.000 m²+ para linhas industriais de grande porte e projetos Built-to-Suit.',
        },
        {
          question: 'Como a Octis Real Estate apoia empresas brasileiras e estrangeiras nesse processo?',
          answer:
            'Atuamos como consultoria imobiliária corporativa e industrial independente (Tenant Representation), sob confidencialidade (NDA). Mapeamos áreas industriais alfandegadas aderentes ao seu processo produtivo, estruturamos o comparativo financeiro (TCO), conectamos sua equipe ao ecossistema técnico-aduaneiro local e negociamos condições contratuais e de implantação diretamente com os proprietários e operadores.',
        },
      ]
    : [
        {
          question: 'Is there an industrial "Free Zone" in Brazil similar to Dubai Free Zone?',
          answer:
            'While Brazilian law does not use the commercial label "Free Zone," Brazil offers a functionally equivalent setup for factories: industrial plants inside customs-bonded areas operating under special customs regimes (Entreposto Aduaneiro, RECOF, and Drawback). Manufacturers import inputs and machinery with duty suspension, assemble or process locally, export duty-free, and pay domestic import duties only on batches sold into Brazil.',
        },
        {
          question: 'How does a bonded industrial zone compare to Brazil’s ZPE or Manaus Free Trade Zone?',
          answer:
            'The Manaus Free Trade Zone requires locating in the Amazon region with SUFRAMA/PPB approvals and long freight times to São Paulo. Export Processing Zones (ZPEs) are limited to fixed estates mostly distant from Southeast Brazil’s industrial core and carry strict export-oriented governance. A bonded industrial zone near São Paulo, seaports, and cargo airports delivers duty suspension, fast domestic access, and full export agility in one location.',
        },
        {
          question: 'Can we run real manufacturing or CKD/SKD assembly inside a bonded area?',
          answer:
            'Yes. Depending on the facility’s customs authorization and the selected special customs regime (such as industrial Entreposto Aduaneiro or RECOF), companies can run CKD/SKD assembly, light or medium manufacturing, customization, kitting, testing, and reconditioning under Brazilian Federal Revenue customs control.',
        },
        {
          question: 'How does fractional nationalization improve factory working capital?',
          answer:
            'Under standard Brazilian imports, duties and taxes are paid upfront at port clearance — often months before finished goods are sold. Inside a bonded industrial area, inventory remains duty-suspended until each lot is cleared for domestic delivery, unlocking substantial cash flow.',
        },
        {
          question: 'Can we sell into Brazil’s domestic market, or must 100% be exported?',
          answer:
            'You can serve both. Exported production exits duty-free, while domestic sales undergo fractional nationalization as orders ship. This dual-market flexibility is ideal for global companies targeting Brazil while also supplying Latin America.',
        },
        {
          question: 'Are there bonded industrial facilities near São Paulo, seaports, and cargo airports?',
          answer:
            'Yes. Institutional-grade customs-bonded facilities operate along key corridors connected to the Port of Santos, Guarulhos and Viracopos cargo airports, and major São Paulo highways — offering both ready-to-occupy modules and Built-to-Suit industrial spaces.',
        },
        {
          question: 'What footprint is typically needed to launch a bonded manufacturing plant?',
          answer:
            'Options start around 1,000 to 3,000 sqm for precision assembly, electronics, and medical devices, scaling up to 10,000–50,000+ sqm dedicated plants and custom Built-to-Suit developments.',
        },
        {
          question: 'How does Octis Real Estate support foreign and Brazilian manufacturers?',
          answer:
            'Octis acts as an independent corporate and industrial real estate advisor (Tenant Representation) under NDA. We source suitable bonded industrial sites, model Total Cost of Occupancy (TCO), align the real estate setup with bonded operators and customs/tax specialists, and negotiate lease or Built-to-Suit terms exclusively on your behalf.',
        },
      ];

  const matchedCount = checkedCriteria.filter(Boolean).length;

  const schemaJson = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Service',
        '@id': 'https://octis.com.br/zona-alfandegada-industrial#service',
        name: isPt
          ? 'Implantação Industrial em Zona Alfandegada no Brasil (Modelo Free Zone)'
          : 'Bonded Industrial Zone Advisory in Brazil (Free Zone Model)',
        serviceType: 'Industrial & Bonded Real Estate Advisory',
        description: isPt
          ? 'Consultoria imobiliária independente para instalação de fábricas e linhas de montagem em áreas industriais alfandegadas no Brasil sob regimes aduaneiros especiais (Entreposto Aduaneiro, RECOF e Drawback).'
          : 'Independent industrial real estate advisory for setting up factories and assembly lines inside customs-bonded industrial zones in Brazil under special customs regimes.',
        provider: {
          '@id': 'https://octis.com.br/#organization',
        },
        areaServed: [
          { '@type': 'Country', name: 'Brasil' },
          { '@type': 'State', name: 'São Paulo' },
        ],
        url: 'https://octis.com.br/zona-alfandegada-industrial',
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: isPt ? 'Início' : 'Home',
            item: 'https://octis.com.br/',
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: isPt ? 'Serviços' : 'Services',
            item: 'https://octis.com.br/servicos',
          },
          {
            '@type': 'ListItem',
            position: 3,
            name: isPt ? 'Zona Alfandegada Industrial' : 'Bonded Industrial Zone',
            item: 'https://octis.com.br/zona-alfandegada-industrial',
          },
        ],
      },
      {
        '@type': 'FAQPage',
        mainEntity: faqs.map((f) => ({
          '@type': 'Question',
          name: f.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: f.answer,
          },
        })),
      },
    ],
  };

  return (
    <div className="pt-20 min-h-screen bg-white text-gray-900">
      <SEOHead
        titlePt="Zona Alfandegada Industrial no Brasil (Free Zone) | Octis"
        titleEn="Bonded Industrial Zone in Brazil (Free Zone Model) | Octis"
        descriptionPt="Instale sua fábrica em zona alfandegada industrial no Brasil (modelo Free Zone): suspensão tributária, entreposto aduaneiro e alternativa flexível à ZPE."
        descriptionEn="Set up manufacturing in a bonded industrial zone in Brazil (Dubai Free Zone model): customs duty suspension, fractional nationalization & flexible ZPE alternative."
        path="/zona-alfandegada-industrial"
        schemaJson={schemaJson}
      />

      {/* Hero Section with Executive Direct Answer Box */}
      <section className="py-14 md:py-20 bg-[#f8fafc] border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          {/* Breadcrumbs */}
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-2 text-xs text-gray-500 mb-6 uppercase tracking-wider flex-wrap"
          >
            <Link to="/" className="hover:text-[#0a1d37] transition-colors">
              {isPt ? 'Início' : 'Home'}
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-gray-400" />
            <Link to="/servicos" className="hover:text-[#0a1d37] transition-colors">
              {isPt ? 'Serviços' : 'Services'}
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-gray-400" />
            <span className="text-[#0a1d37] font-semibold">
              {isPt ? 'Zona Alfandegada Industrial' : 'Bonded Industrial Zone'}
            </span>
          </nav>

          {/* Kicker */}
          <div className="inline-flex items-center gap-2 text-[#0a1d37] uppercase tracking-widest text-xs font-semibold mb-4">
            <span className="w-1.5 h-1.5 bg-[#c59b27]" />
            <span>
              {isPt
                ? 'Implantação Industrial · Recintos Alfandegados & Regimes Especiais'
                : 'Industrial Site Selection · Bonded Zones & Special Customs Regimes'}
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-8">
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-serif text-gray-900 mb-6 leading-tight font-normal max-w-3xl">
                {isPt ? (
                  <>
                    Zona Alfandegada Industrial no Brasil:{' '}
                    <span className="text-[#0a1d37] italic">
                      Instale Sua Fábrica no Modelo Free Zone Fora de Manaus
                    </span>
                  </>
                ) : (
                  <>
                    Bonded Industrial Zone in Brazil:{' '}
                    <span className="text-[#0a1d37] italic">
                      Set Up Your Factory Under a Free Zone Model Near São Paulo
                    </span>
                  </>
                )}
              </h1>

              {/* AEO / Decision Direct Answer Box */}
              <div className="bg-white border border-gray-200 p-6 md:p-7 mb-8">
                <h2 className="text-xs uppercase tracking-widest font-semibold text-[#0a1d37] mb-2">
                  {isPt
                    ? 'Existe uma Free Zone industrial no Brasil semelhante a Dubai?'
                    : 'Is there an industrial Free Zone in Brazil similar to Dubai?'}
                </h2>
                <p className="text-sm sm:text-base text-gray-700 font-light leading-relaxed">
                  {isPt
                    ? 'Sim. Empresas brasileiras e estrangeiras podem instalar linhas de montagem, beneficiamento e manufatura dentro de áreas industriais alfandegadas em polos estratégicos próximos a São Paulo, portos e aeroportos. Combinando infraestrutura fabril em recinto alfandegado com regimes aduaneiros especiais (como Entreposto Aduaneiro, RECOF e Drawback), sua indústria importa insumos e máquinas com suspensão tributária, exporta desonerada e realiza nacionalização fracionada apenas quando fatura no mercado interno — sem as travas geográficas da Zona Franca de Manaus ou a rigidez da ZPE.'
                    : 'Yes. Foreign and Brazilian manufacturers can set up assembly, processing, and production plants inside customs-bonded industrial areas strategically positioned near São Paulo, major seaports, and cargo airports. By pairing bonded industrial infrastructure with special customs regimes (Entreposto Aduaneiro, RECOF, and Drawback), your factory imports inputs and equipment with duty suspension, exports tax-free, and uses fractional nationalization only upon domestic sale — without the distance of the Manaus Free Trade Zone or the rigidity of an EPZ (ZPE).'}
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 items-stretch sm:items-center">
                <Link
                  to="/contato"
                  state={{ servico: 'zona-alfandegada-industrial' }}
                  className="px-7 py-3.5 bg-[#0a1d37] text-white hover:bg-[#081528] font-semibold text-xs uppercase tracking-wider inline-flex items-center justify-center gap-2 transition-colors whitespace-nowrap shrink-0"
                >
                  {isPt ? 'Solicitar Estudo Confidencial' : 'Request Confidential Study'}{' '}
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <a
                  href={`https://wa.me/5511995418189?text=${whatsappText}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-6 py-3.5 bg-white border border-gray-300 text-gray-800 hover:border-gray-900 font-semibold text-xs uppercase tracking-wider inline-flex items-center justify-center gap-2 transition-colors whitespace-nowrap shrink-0"
                >
                  <PhoneCall className="w-4 h-4 text-[#c59b27]" />
                  {isPt ? 'Falar por WhatsApp' : 'Chat on WhatsApp'}
                </a>
                <a
                  href="#checklist-aderencia"
                  className="px-5 py-3.5 text-[#0a1d37] hover:text-[#c59b27] font-semibold text-xs uppercase tracking-wider inline-flex items-center justify-center gap-1.5 transition-colors whitespace-nowrap shrink-0"
                >
                  {isPt ? 'Avaliar Minha Operação' : 'Check Operation Fit'}
                  <ChevronDown className="w-4 h-4" />
                </a>
              </div>
            </div>

            {/* Executive Snapshot Card */}
            <div className="lg:col-span-4 bg-white border border-gray-200 p-6">
              <div className="flex items-center gap-3 mb-4 pb-4 border-b border-gray-100">
                <div className="w-10 h-10 bg-[#f8fafc] border border-gray-200 flex items-center justify-center text-[#0a1d37]">
                  <Lock className="w-5 h-5 stroke-[1.8]" />
                </div>
                <div>
                  <span className="text-[11px] uppercase tracking-wider text-gray-500 font-semibold block">
                    {isPt ? 'Resumo Executivo' : 'Executive Snapshot'}
                  </span>
                  <span className="text-sm font-serif font-normal text-gray-900">
                    {isPt ? 'Área Fabril Alfandegada' : 'Bonded Factory Setup'}
                  </span>
                </div>
              </div>
              <ul className="space-y-3 text-xs text-gray-700 font-light">
                <li className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-[#c59b27] shrink-0 mt-0.5" />
                  <span>
                    {isPt
                      ? 'Suspensão de II, IPI, PIS/COFINS e tratamento estadual de ICMS na entrada de insumos'
                      : 'Upfront suspension of federal duties (II, IPI, PIS/COFINS) & aligned ICMS treatment'}
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-[#c59b27] shrink-0 mt-0.5" />
                  <span>
                    {isPt
                      ? 'Nacionalização fracionada sob demanda: preserve o capital de giro da operação'
                      : 'Fractional nationalization on demand: keep working capital out of customs'}
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-[#c59b27] shrink-0 mt-0.5" />
                  <span>
                    {isPt
                      ? 'Atenda o mercado brasileiro e exporte para a América Latina da mesma planta'
                      : 'Serve Brazil’s domestic market and export across LATAM from one plant'}
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-[#c59b27] shrink-0 mt-0.5" />
                  <span>
                    {isPt
                      ? 'Galpões industriais prontos ou Built-to-Suit próximos a SP, portos e aeroportos'
                      : 'Move-in bonded industrial spaces or Built-to-Suit near SP, ports & airports'}
                  </span>
                </li>
              </ul>
              <div className="mt-5 pt-4 border-t border-gray-100 text-[11px] text-gray-500 font-light">
                {isPt
                  ? 'Consultoria independente sob NDA para indústrias nacionais e multinacionais.'
                  : 'Independent real estate advisory under NDA for domestic & global manufacturers.'}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 1: 4 Pillars of the Free Zone Industrial Model in Brazil */}
      <section className="py-16 md:py-24 bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="max-w-3xl mb-12">
            <div className="inline-flex items-center gap-2 text-[#0a1d37] uppercase tracking-widest text-xs font-semibold mb-3">
              <span className="w-1.5 h-1.5 bg-[#c59b27]" />
              {isPt ? 'Arquitetura Econômica e Aduaneira' : 'Economic & Customs Architecture'}
            </div>
            <h2 className="text-3xl sm:text-4xl font-serif text-gray-900 mb-4 font-normal">
              {isPt
                ? 'Como funciona uma área industrial alfandegada no Brasil'
                : 'How a Bonded Industrial Zone Works in Brazil'}
            </h2>
            <p className="text-gray-600 text-sm sm:text-base font-light leading-relaxed">
              {isPt
                ? 'Empresários acostumados a polos como Dubai Free Zone (JAFZA/DMCC) buscam três pilares: agilidade logística, desoneração na entrada de insumos e previsibilidade operacional. Veja como esse modelo é estruturado dentro da legislação brasileira.'
                : 'Executives familiar with hubs like Dubai Free Zone (JAFZA/DMCC) look for three fundamentals: logistics velocity, duty suspension on imported inputs, and operational predictability. Here is how Brazil delivers that model.'}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {pillars.map((pillar, idx) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={idx}
                  className="p-7 bg-[#f8fafc] border border-gray-200 hover:border-[#0a1d37] transition-colors flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <div className="w-10 h-10 bg-white border border-gray-200 flex items-center justify-center text-[#0a1d37]">
                        <Icon className="w-5 h-5 stroke-[1.8]" />
                      </div>
                      <span className="text-[11px] uppercase tracking-wider font-semibold text-[#c59b27]">
                        {pillar.label}
                      </span>
                    </div>
                    <h3 className="text-xl font-serif text-gray-900 mb-3 font-normal leading-snug">
                      {pillar.title}
                    </h3>
                    <p className="text-sm text-gray-600 font-light leading-relaxed">
                      {pillar.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Section 2: Strategic Comparison Matrix (Bonded Industrial vs ZPE vs ZFM vs Regular) */}
      <section className="py-16 md:py-24 bg-[#f8fafc] border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="max-w-3xl mb-10">
            <div className="inline-flex items-center gap-2 text-[#0a1d37] uppercase tracking-widest text-xs font-semibold mb-3">
              <span className="w-1.5 h-1.5 bg-[#c59b27]" />
              {isPt ? 'Comparativo para Decisão de Diretoria' : 'Executive Decision Matrix'}
            </div>
            <h2 className="text-3xl sm:text-4xl font-serif text-gray-900 mb-4 font-normal">
              {isPt
                ? 'Área Industrial Alfandegada vs. ZPE vs. Zona Franca de Manaus'
                : 'Bonded Industrial Zone vs. ZPE (EPZ) vs. Manaus Free Trade Zone'}
            </h2>
            <p className="text-gray-600 text-sm sm:text-base font-light leading-relaxed">
              {isPt
                ? 'Antes de definir onde instalar sua fábrica no Brasil, compare objetivamente os impactos de cada regime sobre logística, capital de giro, prazo de entrada e liberdade para vender no mercado interno.'
                : 'Before selecting a manufacturing footprint in Brazil, compare how each framework impacts logistics, working capital, launch speed, and domestic market access.'}
            </p>
          </div>

          <div className="overflow-x-auto bg-white border border-gray-200">
            <table className="w-full text-left border-collapse min-w-[780px]">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="p-4 text-xs uppercase tracking-wider font-semibold text-gray-500 bg-[#f8fafc] w-[18%]">
                    {isPt ? 'Critério Estratégico' : 'Strategic Factor'}
                  </th>
                  <th className="p-4 text-xs uppercase tracking-wider font-semibold text-white bg-[#0a1d37] w-[24%]">
                    {isPt
                      ? 'Área Industrial Alfandegada (Modelo Free Zone)'
                      : 'Bonded Industrial Zone (Free Zone Model)'}
                  </th>
                  <th className="p-4 text-xs uppercase tracking-wider font-semibold text-gray-700 bg-[#f8fafc] w-[20%]">
                    {isPt ? 'ZPE (Zona de Processamento de Exportação)' : 'ZPE (Export Processing Zone)'}
                  </th>
                  <th className="p-4 text-xs uppercase tracking-wider font-semibold text-gray-700 bg-[#f8fafc] w-[19%]">
                    {isPt ? 'Zona Franca de Manaus' : 'Manaus Free Trade Zone'}
                  </th>
                  <th className="p-4 text-xs uppercase tracking-wider font-semibold text-gray-700 bg-[#f8fafc] w-[19%]">
                    {isPt ? 'Fábrica Comum (Fora de Recinto)' : 'Standard Non-Bonded Plant'}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200 text-xs sm:text-sm">
                {comparisonRows.map((row, idx) => (
                  <tr key={idx} className="hover:bg-gray-50/70 transition-colors">
                    <td className="p-4 font-semibold text-gray-900 align-top">{row.criteria}</td>
                    <td className="p-4 text-gray-900 font-medium bg-[#0a1d37]/[0.04] border-x border-[#0a1d37]/10 align-top">
                      <span className="inline-flex items-start gap-2">
                        <Check className="w-4 h-4 text-[#c59b27] shrink-0 mt-0.5" />
                        <span>{row.bonded}</span>
                      </span>
                    </td>
                    <td className="p-4 text-gray-600 font-light align-top">{row.zpe}</td>
                    <td className="p-4 text-gray-600 font-light align-top">{row.zfm}</td>
                    <td className="p-4 text-gray-600 font-light align-top">{row.regular}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Section 3: Special Customs Regimes Compatible with Bonded Plants */}
      <section className="py-16 md:py-24 bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="max-w-3xl mb-12">
            <div className="inline-flex items-center gap-2 text-[#0a1d37] uppercase tracking-widest text-xs font-semibold mb-3">
              <span className="w-1.5 h-1.5 bg-[#c59b27]" />
              {isPt ? 'Enquadramentos Aduaneiros' : 'Special Customs Frameworks'}
            </div>
            <h2 className="text-3xl sm:text-4xl font-serif text-gray-900 mb-4 font-normal">
              {isPt
                ? 'Regimes aduaneiros especiais aplicáveis à sua planta fabril'
                : 'Special Customs Regimes Compatible With Bonded Manufacturing'}
            </h2>
            <p className="text-gray-600 text-sm sm:text-base font-light leading-relaxed">
              {isPt
                ? 'O imóvel industrial alfandegado é a base física que viabiliza — e potencializa — os principais regimes aduaneiros especiais previstos na legislação brasileira, reduzindo o custo efetivo de importação e de estoque.'
                : 'A qualified bonded industrial facility provides the physical backbone to deploy Brazil’s core special customs regimes, lowering effective landed costs and inventory financing.'}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {customsRegimes.map((regime, idx) => (
              <div key={idx} className="p-7 bg-[#f8fafc] border border-gray-200">
                <div className="flex items-center gap-2 text-[11px] uppercase tracking-widest font-semibold text-[#c59b27] mb-2">
                  <Scale className="w-3.5 h-3.5" />
                  <span>{regime.tag}</span>
                </div>
                <h3 className="text-xl font-serif text-gray-900 mb-3 font-normal">
                  {regime.title}
                </h3>
                <p className="text-sm text-gray-600 font-light leading-relaxed">{regime.desc}</p>
              </div>
            ))}
          </div>

          <div className="mt-8 p-6 bg-[#0a1d37] text-white flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="max-w-3xl">
              <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-[#c59b27] font-semibold mb-1.5">
                <Landmark className="w-4 h-4" />
                {isPt ? 'Integração Imobiliária + Aduaneira' : 'Real Estate + Customs Alignment'}
              </div>
              <p className="text-sm text-gray-200 font-light leading-relaxed">
                {isPt
                  ? 'Nem todo galpão ou armazém alfandegado aceita atividade fabril contínua, carga elétrica industrial ou personalização de layout. Nossa consultoria filtra exatamente os recintos alfandegados com vocação industrial real e capacidade de expansão.'
                  : 'Not every bonded warehouse supports continuous industrial manufacturing, heavy power loads, or factory layout customization. Our advisory filters specifically for customs-bonded sites built for real production.'}
              </p>
            </div>
            <Link
              to="/contato"
              state={{ servico: 'zona-alfandegada-industrial' }}
              className="px-6 py-3 bg-white text-[#0a1d37] hover:bg-gray-100 text-xs font-semibold uppercase tracking-wider inline-flex items-center gap-2 transition-colors whitespace-nowrap shrink-0"
            >
              {isPt ? 'Mapear Recintos Disponíveis' : 'Map Available Sites'}
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Section 4: Ideal Industrial Profiles */}
      <section className="py-16 md:py-24 bg-[#f8fafc] border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="max-w-3xl mb-12">
            <div className="inline-flex items-center gap-2 text-[#0a1d37] uppercase tracking-widest text-xs font-semibold mb-3">
              <span className="w-1.5 h-1.5 bg-[#c59b27]" />
              {isPt ? 'Setores de Alta Aderência' : 'High-Fit Manufacturing Sectors'}
            </div>
            <h2 className="text-3xl sm:text-4xl font-serif text-gray-900 mb-4 font-normal">
              {isPt
                ? 'Para quais indústrias o modelo alfandegado gera maior retorno?'
                : 'Which Manufacturers Capture the Highest Return?'}
            </h2>
            <p className="text-gray-600 text-sm sm:text-base font-light leading-relaxed">
              {isPt
                ? 'Quanto maior a participação de componentes importados no custo do produto e mais exigente o prazo de entrega ao cliente brasileiro ou latino-americano, maior é o ganho competitivo de operar em zona alfandegada industrial.'
                : 'The higher the imported-component share in your bill of materials and the tighter your domestic or LATAM delivery SLA, the stronger the financial case for a bonded industrial plant.'}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {targetIndustries.map((item, idx) => {
              const Icon = item.icon;
              return (
                <div key={idx} className="p-7 bg-white border border-gray-200 flex items-start gap-5">
                  <div className="w-11 h-11 bg-[#f8fafc] border border-gray-200 flex items-center justify-center text-[#0a1d37] shrink-0">
                    <Icon className="w-5 h-5 stroke-[1.8]" />
                  </div>
                  <div>
                    <h3 className="text-lg font-serif text-gray-900 mb-2 font-normal">
                      {item.title}
                    </h3>
                    <p className="text-sm text-gray-600 font-light leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Section 5: Interactive Fit Self-Assessment Checklist */}
      <section id="checklist-aderencia" className="py-16 md:py-24 bg-white border-b border-gray-200">
        <div className="max-w-5xl mx-auto px-6 md:px-12">
          <div className="mb-10">
            <div className="inline-flex items-center gap-2 text-[#0a1d37] uppercase tracking-widest text-xs font-semibold mb-3">
              <span className="w-1.5 h-1.5 bg-[#c59b27]" />
              {isPt ? 'Autoavaliação Rápida' : 'Quick Fit Diagnostic'}
            </div>
            <h2 className="text-3xl sm:text-4xl font-serif text-gray-900 mb-3 font-normal">
              {isPt
                ? 'Sua indústria se beneficia de uma zona alfandegada?'
                : 'Is a Bonded Industrial Zone Right for Your Operation?'}
            </h2>
            <p className="text-gray-600 text-sm sm:text-base font-light leading-relaxed">
              {isPt
                ? 'Marque os pontos que descrevem seu projeto atual ou plano de expansão no Brasil:'
                : 'Select the items that describe your current factory or Brazil expansion plan:'}
            </p>
          </div>

          <div className="space-y-3 mb-8">
            {checklistItems.map((label, idx) => {
              const active = checkedCriteria[idx];
              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => toggleCriterion(idx)}
                  className={`w-full text-left p-5 border transition-colors flex items-start gap-4 cursor-pointer ${
                    active
                      ? 'bg-[#0a1d37]/[0.03] border-[#0a1d37]'
                      : 'bg-[#f8fafc] border-gray-200 hover:border-gray-400'
                  }`}
                >
                  <div
                    className={`w-5 h-5 mt-0.5 border flex items-center justify-center shrink-0 transition-colors ${
                      active
                        ? 'bg-[#0a1d37] border-[#0a1d37] text-white'
                        : 'bg-white border-gray-300'
                    }`}
                  >
                    {active && <Check className="w-3.5 h-3.5" />}
                  </div>
                  <span className="text-sm sm:text-base text-gray-800 font-light leading-relaxed">
                    {label}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="p-6 md:p-8 bg-[#f8fafc] border border-gray-200 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="flex items-start gap-4">
              <div className="w-11 h-11 bg-white border border-gray-200 flex items-center justify-center text-[#0a1d37] shrink-0">
                <ClipboardCheck className="w-5 h-5 text-[#c59b27]" />
              </div>
              <div>
                <p className="text-xs uppercase tracking-widest font-semibold text-[#0a1d37] mb-1">
                  {isPt
                    ? `${matchedCount} de ${checklistItems.length} critérios marcados`
                    : `${matchedCount} of ${checklistItems.length} criteria selected`}
                </p>
                <p className="text-sm text-gray-700 font-light leading-relaxed max-w-xl">
                  {matchedCount >= 3
                    ? isPt
                      ? 'Alta aderência ao modelo de área industrial alfandegada. Podemos apresentar opções estratégicas de áreas prontas ou sob medida sob confidencialidade.'
                      : 'Strong fit for a bonded industrial zone setup. We can present confidential move-in or Built-to-Suit site options aligned with your operations.'
                    : isPt
                      ? 'Vale comparar o ganho aduaneiro de uma área alfandegada frente a um galpão industrial convencional nos principais corredores logísticos.'
                      : 'Worth benchmarking the customs savings of a bonded industrial zone against a conventional Class A industrial warehouse.'}
                </p>
              </div>
            </div>
            <Link
              to="/contato"
              state={{ servico: 'zona-alfandegada-industrial' }}
              className="px-6 py-3.5 bg-[#0a1d37] text-white hover:bg-[#081528] text-xs font-semibold uppercase tracking-wider inline-flex items-center gap-2 transition-colors whitespace-nowrap shrink-0"
            >
              {isPt ? 'Agendar Conversa Técnica' : 'Schedule Technical Call'}
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Section 6: 5-Step Execution Process */}
      <section className="py-16 md:py-24 bg-[#f8fafc] border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="max-w-3xl mb-12">
            <div className="inline-flex items-center gap-2 text-[#0a1d37] uppercase tracking-widest text-xs font-semibold mb-3">
              <span className="w-1.5 h-1.5 bg-[#c59b27]" />
              {isPt ? 'Metodologia Octis Real Estate' : 'Octis Advisory Process'}
            </div>
            <h2 className="text-3xl sm:text-4xl font-serif text-gray-900 mb-4 font-normal">
              {isPt
                ? 'Como estruturamos sua instalação fabril do zero à operação'
                : 'How We Structure Your Factory Launch From Strategy to Handover'}
            </h2>
            <p className="text-gray-600 text-sm sm:text-base font-light leading-relaxed">
              {isPt
                ? 'Atuamos exclusivamente ao lado da empresa ocupante (Tenant Representation), sem conflito de interesses, conectando estratégia imobiliária industrial, viabilidade aduaneira e negociação contratual.'
                : 'We represent occupiers exclusively (Tenant Representation) with zero conflict of interest, bridging industrial site selection, customs feasibility, and institutional lease negotiation.'}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-5 gap-5">
            {steps.map((s) => (
              <div key={s.step} className="bg-white border border-gray-200 p-6 flex flex-col">
                <span className="text-xs font-mono font-semibold text-[#c59b27] mb-3">
                  {s.step}
                </span>
                <h3 className="text-base font-serif text-gray-900 mb-2.5 font-normal leading-snug">
                  {s.title}
                </h3>
                <p className="text-xs text-gray-600 font-light leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 7: Executive FAQ */}
      <section className="py-16 md:py-24 bg-white border-b border-gray-200">
        <div className="max-w-4xl mx-auto px-6 md:px-12">
          <div className="mb-10">
            <div className="inline-flex items-center gap-2 text-[#0a1d37] uppercase tracking-widest text-xs font-semibold mb-3">
              <span className="w-1.5 h-1.5 bg-[#c59b27]" />
              {isPt ? 'Perguntas Frequentes' : 'Frequently Asked Questions'}
            </div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-serif text-gray-900 font-normal">
              {isPt
                ? 'Dúvidas frequentes sobre zona alfandegada industrial e modelo Free Zone no Brasil'
                : 'Key Questions About Bonded Industrial Zones & Free Zone Manufacturing in Brazil'}
            </h2>
          </div>

          <div className="space-y-3">
            {faqs.map((item, idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <div key={item.question} className="bg-[#f8fafc] border border-gray-200">
                  <button
                    type="button"
                    onClick={() => toggleFaq(idx)}
                    className="w-full px-6 py-4 text-left flex items-center justify-between gap-4 cursor-pointer"
                  >
                    <span className="text-sm sm:text-base font-medium text-gray-900">
                      {item.question}
                    </span>
                    <ChevronDown
                      className={`w-4 h-4 text-[#0a1d37] shrink-0 transition-transform ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-5 text-sm text-gray-600 font-light leading-relaxed border-t border-gray-200/80 pt-3 bg-white">
                      {item.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Section 8: Related Industrial & Corporate Links */}
      <section className="py-12 bg-[#f8fafc] border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-[#0a1d37] font-semibold mb-5">
            <Compass className="w-4 h-4 text-[#c59b27]" />
            {isPt ? 'Soluções Complementares da Octis' : 'Related Octis Solutions'}
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <Link
              to="/alugar-galpao-logistico"
              className="p-6 bg-white border border-gray-200 hover:border-[#0a1d37] transition-colors group"
            >
              <div className="flex items-center justify-between mb-2">
                <PackageCheck className="w-5 h-5 text-[#c59b27]" />
                <ArrowRight className="w-4 h-4 text-gray-400 group-hover:text-[#0a1d37] transition-colors" />
              </div>
              <h3 className="text-base font-serif text-gray-900 mb-1.5 font-normal">
                {isPt ? 'Alugar Galpão Logístico e Industrial' : 'Logistics & Industrial Warehouses'}
              </h3>
              <p className="text-xs text-gray-600 font-light leading-relaxed">
                {isPt
                  ? 'Levantamento de condomínios logísticos e galpões industriais em SP, Cajamar, Guarulhos, Extrema e todo o Brasil.'
                  : 'Curated Class A logistics parks and standalone industrial facilities across São Paulo and nationwide.'}
              </p>
            </Link>

            <Link
              to="/servicos/tenant-representation"
              className="p-6 bg-white border border-gray-200 hover:border-[#0a1d37] transition-colors group"
            >
              <div className="flex items-center justify-between mb-2">
                <ShieldCheck className="w-5 h-5 text-[#c59b27]" />
                <ArrowRight className="w-4 h-4 text-gray-400 group-hover:text-[#0a1d37] transition-colors" />
              </div>
              <h3 className="text-base font-serif text-gray-900 mb-1.5 font-normal">
                {isPt ? 'Tenant Representation Exclusivo' : 'Exclusive Tenant Representation'}
              </h3>
              <p className="text-xs text-gray-600 font-light leading-relaxed">
                {isPt
                  ? 'Representação independente do ocupante sem conflito de interesses, da estratégia à assinatura do contrato.'
                  : 'Zero-conflict occupier representation from site strategy and TCO modeling to lease execution.'}
              </p>
            </Link>

            <Link
              to="/servicos/sale-and-leaseback"
              className="p-6 bg-white border border-gray-200 hover:border-[#0a1d37] transition-colors group"
            >
              <div className="flex items-center justify-between mb-2">
                <Landmark className="w-5 h-5 text-[#c59b27]" />
                <ArrowRight className="w-4 h-4 text-gray-400 group-hover:text-[#0a1d37] transition-colors" />
              </div>
              <h3 className="text-base font-serif text-gray-900 mb-1.5 font-normal">
                {isPt ? 'Sale & Leaseback Industrial' : 'Industrial Sale & Leaseback'}
              </h3>
              <p className="text-xs text-gray-600 font-light leading-relaxed">
                {isPt
                  ? 'Libere caixa de fábricas ou galpões próprios com contrato atípico geralmente de 5 a 20 anos e opção de recompra.'
                  : 'Monetize owned industrial plants or warehouses with atypical leases, typically 5 to 20 years, and buyback options.'}
              </p>
            </Link>
          </div>
        </div>
      </section>

      {/* Bottom Executive CTA */}
      <section className="py-16 md:py-20 bg-[#0a1d37] text-white">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <div className="inline-flex items-center gap-2 text-[#c59b27] uppercase tracking-widest text-xs font-semibold mb-3">
            <span className="w-1.5 h-1.5 bg-[#c59b27]" />
            {isPt ? 'Atendimento Confidencial sob NDA' : 'Confidential Advisory Under NDA'}
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-serif text-white mb-4 font-normal">
            {isPt
              ? 'Planejando instalar ou expandir sua fábrica em área alfandegada no Brasil?'
              : 'Planning to Launch or Expand Your Factory in a Brazilian Bonded Zone?'}
          </h2>
          <p className="text-gray-200 text-sm md:text-base font-light mb-8 max-w-2xl mx-auto leading-relaxed">
            {isPt
              ? 'Compartilhe a metragem estimada, o perfil produtivo e o eixo logístico desejado. Apresentamos, de forma sigilosa, as áreas industriais alfandegadas disponíveis e o comparativo econômico para sua diretoria.'
              : 'Share your estimated footprint, manufacturing profile, and target corridor. We will confidentially present available bonded industrial facilities and an executive TCO comparison.'}
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              to="/contato"
              state={{ servico: 'zona-alfandegada-industrial' }}
              className="px-8 py-3.5 bg-white text-[#0a1d37] hover:bg-gray-100 font-semibold text-xs uppercase tracking-wider inline-flex items-center gap-2 transition-colors"
            >
              {isPt ? 'Solicitar Levantamento Confidencial' : 'Request Confidential Shortlist'}
              <ArrowRight className="w-4 h-4" />
            </Link>
            <a
              href={`https://wa.me/5511995418189?text=${whatsappText}`}
              target="_blank"
              rel="noopener noreferrer"
              className="px-7 py-3.5 bg-transparent border border-white/40 text-white hover:bg-white/10 font-semibold text-xs uppercase tracking-wider inline-flex items-center gap-2 transition-colors"
            >
              <PhoneCall className="w-4 h-4" />
              {isPt ? 'WhatsApp Direto' : 'Direct WhatsApp'}
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
