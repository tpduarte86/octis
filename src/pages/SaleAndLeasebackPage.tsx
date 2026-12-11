import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ChevronRight,
  ArrowRight,
  Check,
  ShieldCheck,
  Building2,
  Factory,
  Warehouse,
  Store,
  Scale,
  FileCheck2,
  AlertTriangle,
  ClipboardCheck,
  ChevronDown,
  BookOpen,
  PhoneCall,
  Mail,
  TrendingUp,
  Lock,
  HelpCircle,
} from 'lucide-react';
import { SEOHead } from '../components/SEOHead';
import { useLanguage } from '../context/LanguageContext';

export function SaleAndLeasebackPage() {
  const { language } = useLanguage();
  const isPt = language === 'pt';
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const [checkedCriteria, setCheckedCriteria] = useState<boolean[]>([
    true,
    true,
    false,
    false,
    false,
  ]);

  const toggleFaq = (idx: number) => {
    setOpenFaqIndex(openFaqIndex === idx ? null : idx);
  };

  const toggleCriterion = (idx: number) => {
    setCheckedCriteria((prev) => prev.map((v, i) => (i === idx ? !v : v)));
  };

  const eligibleAssets = isPt
    ? [
        {
          icon: Building2,
          title: 'Sedes corporativas e prédios de escritórios',
          fit: 'Lajes inteiras, edifícios monousuários e sedes próprias em capitais e centros empresariais.',
          liquidity: 'Boa liquidez junto a FIIs de lajes, family offices e investidores de renda em bairros consolidados.',
          criteria: 'Boa localização urbana, matrícula e Habite-se em dia e uso corporativo contínuo.',
        },
        {
          icon: Warehouse,
          title: 'Galpões logísticos e centros de distribuição',
          fit: 'CDs próprios, operações de cross-docking e galpões em rodovias ou anéis metropolitanos.',
          liquidity: 'Forte procura de fundos imobiliários logísticos em busca de contratos atípicos longos.',
          criteria: 'Acesso fácil às principais rodovias, docas, pé-direito funcional e pátio de manobra.',
        },
        {
          icon: Factory,
          title: 'Fábricas e plantas industriais',
          fit: 'Unidades fabris em atividade que prendem grande parte do patrimônio da empresa em terreno e construção.',
          liquidity: 'FIIs industriais e investidores institucionais focados em contratos de 10 a 20 anos.',
          criteria: 'Histórico operacional consistente, licenças ambientais válidas e possibilidade de reuso do imóvel.',
        },
        {
          icon: Store,
          title: 'Imóveis comerciais consolidados',
          fit: 'Lojas de rua, supermercados, hospitais, clínicas, faculdades, escolas e concessionárias em pontos maduros.',
          liquidity: 'FIIs de renda urbana e investidores patrimoniais interessados em aluguel mensal corrigido pelo IPCA.',
          criteria: 'Ponto comercial valorizado, facilidade de nova locação no futuro e operação já estabelecida.',
        },
      ]
    : [
        {
          icon: Building2,
          title: 'Corporate headquarters and office buildings',
          fit: 'Full floorplates, single-tenant towers, and owned offices in major business districts.',
          liquidity: 'Active demand from office REITs (FIIs), family offices, and income buyers in established areas.',
          criteria: 'Solid urban location, clean title and occupancy permits, and ongoing corporate use.',
        },
        {
          icon: Warehouse,
          title: 'Logistics warehouses and distribution centers',
          fit: 'Owned fulfillment centers, cross-docking hubs, and warehouses along primary highway corridors.',
          liquidity: 'Strong appetite from Brazilian logistics FIIs looking for long atypical leases.',
          criteria: 'Direct highway access, loading docks, practical clear height, and truck maneuvering space.',
        },
        {
          icon: Factory,
          title: 'Factories and industrial plants',
          fit: 'Operating manufacturing sites where significant company equity sits locked in land and buildings.',
          liquidity: 'Industrial FIIs and institutional buyers focused on 10 to 20-year leases.',
          criteria: 'Steady operating track record, valid environmental licenses, and adaptable building specs.',
        },
        {
          icon: Store,
          title: 'Established commercial properties',
          fit: 'Street retail stores, supermarkets, hospitals, clinics, colleges, schools, and dealerships in mature districts.',
          liquidity: 'Urban-income REITs and private investors seeking predictable IPCA-indexed rent.',
          criteria: 'Strong real estate location, future re-leasing potential, and an established operation.',
        },
      ];

  const valuationPillars = isPt
    ? [
        {
          label: '01 · Valor do imóvel e cap rate',
          title: 'Preço de venda alinhado a um aluguel que cabe no caixa',
          desc: 'O preço sai do cruzamento entre o valor real de mercado do imóvel (laudo técnico e negócios fechados na região) e o cap rate pedido pelo comprador. Inflar o aluguel só para puxar o valor de venda para cima costuma sair caro: piora a análise de crédito e afasta fundos sérios.',
        },
        {
          label: '02 · Contrato atípico (Art. 54-A)',
          title: 'Prazo longo de 5 a 20 anos, sem revisional',
          desc: 'Amparado pelo Art. 54-A da Lei do Inquilinato (Lei 8.245/91), o contrato atípico segue o que as partes combinarem: prazo de 5 a 20 anos, reajuste anual pelo IPCA, renúncia à ação revisional durante a vigência e multa ligada ao saldo restante em caso de saída antecipada.',
        },
        {
          label: '03 · Modelo triple-net e recompra',
          title: 'Autonomia no uso e opção de comprar de volta',
          desc: 'No dia a dia, a empresa segue no comando do imóvel, pagando IPTU, seguro e manutenção (formato triple-net). Se fizer sentido para os dois lados, incluímos cláusula de opção de recompra (buyback) em datas combinadas ou no fim do contrato, com regra clara de preço.',
        },
        {
          label: '04 · Crédito e imposto no Lucro Real',
          title: 'Aluguel frente ao EBITDA e dedução como despesa',
          desc: 'O investidor olha o balanço e o EBITDA da empresa para conferir se o aluguel cabe com folga na operação. Para quem está no Lucro Real, o aluguel entra como despesa operacional (OPEX) dedutível no IRPJ e na CSLL, o que melhora o custo líquido comparado a empréstimos caros.',
        },
      ]
    : [
        {
          label: '01 · Property value and cap rate',
          title: 'Sale price tied to a rent the business can carry',
          desc: 'Pricing combines real market value (appraisal and closed local comps) with the buyer\'s target cap rate. Artificially inflating rent just to push the sale price up backfires: it weakens credit comfort and turns institutional funds away.',
        },
        {
          label: '02 · Atypical lease (Art. 54-A)',
          title: '5 to 20-year term without rent revision suits',
          desc: 'Under Article 54-A of Brazil\'s Tenancy Law (Law 8,245/91), an atypical lease honors what both sides agree to: 5 to 20 years of duration, annual IPCA inflation adjustment, waiver of judicial rent resets, and early-exit penalties tied to the remaining term.',
        },
        {
          label: '03 · Triple-net control and buyback',
          title: 'Day-to-day control plus a repurchase path',
          desc: 'The occupying company keeps operational control under a triple-net lease, covering property tax, insurance, and maintenance. When both sides agree, the contract can include a buyback option at set windows or lease end using a clear pricing formula.',
        },
        {
          label: '04 · Credit review and tax effect',
          title: 'EBITDA coverage and OPEX deductibility',
          desc: 'Institutional buyers measure rent coverage against company EBITDA and balance-sheet health. Under Brazil\'s Lucro Real tax regime, monthly rent counts as a deductible operating expense (OPEX), often lowering net cost versus bank debt.',
        },
      ];

  const comparisonRows = isPt
    ? [
        {
          criteria: 'Dinheiro que entra no caixa',
          slb: 'Até 100% do valor de mercado do imóvel à vista na escritura',
          debt: 'Em geral 50% a 70% do valor avaliado (limite de garantia / LTV)',
        },
        {
          criteria: 'Endividamento e linhas bancárias',
          slb: 'Não trava limites de crédito nos bancos e ajuda a quitar dívidas caras',
          debt: 'Aumenta a dívida bancária e consome limites de crédito da empresa',
        },
        {
          criteria: 'Prazo e desembolso mensal',
          slb: 'Aluguel de 5 a 20 anos corrigido pelo IPCA, sem amortizar principal',
          debt: 'Prazos menores com parcelas de principal mais juros (CDI ou IPCA)',
        },
        {
          criteria: 'Impacto fiscal (Lucro Real)',
          slb: '100% do aluguel mensal é despesa operacional dedutível (IRPJ/CSLL)',
          debt: 'Só os juros são dedutíveis; a amortização do principal não deduz',
        },
        {
          criteria: 'Propriedade do imóvel no futuro',
          slb: 'Pode prever direito de preferência ou opção de recompra (buyback)',
          debt: 'O imóvel fica em alienação fiduciária até a quitação final do contrato',
        },
      ]
    : [
        {
          criteria: 'Cash unlocked at closing',
          slb: 'Up to 100% of market property value paid in cash at closing',
          debt: 'Usually 50% to 70% of appraised value (LTV collateral cap)',
        },
        {
          criteria: 'Debt load and bank credit lines',
          slb: 'Keeps bank credit lines free and can pay off expensive debt',
          debt: 'Adds debt to the balance sheet and uses up existing bank credit limits',
        },
        {
          criteria: 'Term and monthly payment',
          slb: '5 to 20-year IPCA-indexed rent with no principal amortization',
          debt: 'Shorter maturities requiring principal repayment plus interest',
        },
        {
          criteria: 'Tax treatment (Lucro Real)',
          slb: '100% of monthly rent qualifies as a deductible operating expense',
          debt: 'Only interest is deductible; principal repayments are not',
        },
        {
          criteria: 'Future ownership of the asset',
          slb: 'Can include right of first refusal or a pre-agreed buyback clause',
          debt: 'Property remains under fiduciary lien until the loan is fully paid',
        },
      ];

  const conceptCards = isPt
    ? [
        {
          term: 'O que é um lease?',
          short: 'Contrato de uso de um bem por prazo combinado',
          desc: 'Em inglês, lease significa locação ou arrendamento. No mercado corporativo brasileiro, o termo aparece tanto em contratos de aluguel de imóveis comerciais (escritórios e galpões) quanto no leasing financeiro de veículos e máquinas.',
        },
        {
          term: 'O que é SLB e leasing back?',
          short: 'Formas curtas de falar Sale and Leaseback',
          desc: 'SLB é a sigla de Sale and Leaseback. Já "leasing back" (e até "lowback", que surge por erro de digitação ou pronúncia nas buscas) refere-se à mesma operação: vender um ativo próprio e alugá-lo de volta no mesmo dia para seguir trabalhando no local.',
        },
        {
          term: 'Leasing é o mesmo que aluguel?',
          short: 'Parecidos no uso, diferentes no contrato e no final',
          desc: 'No aluguel comum, você paga pelo uso do imóvel e devolve o bem ao dono quando o prazo termina. No leasing financeiro (arrendamento mercantil), o contrato inclui valor residual e opção de compra no final. No Sale & Leaseback imobiliário, usa-se um contrato atípico de locação (Art. 54-A), que também pode ter cláusula de recompra.',
        },
        {
          term: 'Exemplos práticos no Brasil',
          short: 'Galpões, fábricas, sedes, lojas e máquinas',
          desc: 'No imobiliário corporativo, grandes redes de varejo, indústrias, hospitais e operadores logísticos vendem CDs, lojas ou fábricas para FIIs e ficam como inquilinos por 10 a 15 anos. Fora do mercado imobiliário, o leasing também é comum em frotas de caminhões, aeronaves, equipamentos médicos e máquinas industriais.',
        },
      ]
    : [
        {
          term: 'What is a lease?',
          short: 'A contract granting use of an asset for a fixed period',
          desc: 'A lease is an agreement to use real estate or equipment for a defined term in exchange for periodic payments. In Brazilian corporate finance, it covers both commercial property leases and financial equipment leasing.',
        },
        {
          term: 'What are SLB and leasing back?',
          short: 'Shorthand names for Sale and Leaseback',
          desc: 'SLB stands for Sale and Leaseback. "Leasing back" (and even phonetic typos like "lowback" in Brazilian search queries) points to the same transaction: selling an owned asset and leasing it right back without interrupting operations.',
        },
        {
          term: 'Is leasing the same as renting?',
          short: 'Similar daily use, different contract mechanics',
          desc: 'In standard renting, the tenant pays for occupancy and returns the asset when the term ends. Financial leasing (arrendamento mercantil) includes a residual purchase option. Real estate Sale & Leaseback uses an atypical lease (Art. 54-A) and can add a buyback option.',
        },
        {
          term: 'Real-world examples in Brazil',
          short: 'Warehouses, plants, offices, retail, and fleets',
          desc: 'In corporate real estate, retailers, manufacturers, hospitals, and logistics operators sell distribution centers, stores, or plants to FIIs and stay on 10 to 15-year leases. Outside property, leasing is widely used for truck fleets, aircraft, medical scanners, and factory machinery.',
        },
      ];

  const phases = isPt
    ? [
        {
          step: '01',
          title: 'Diagnóstico e avaliação do imóvel',
          desc: 'Revisamos matrícula, metragem, localização, valor de mercado e capacidade de pagamento da empresa para ver se o SLB libera mais caixa do que um financiamento.',
        },
        {
          step: '02',
          title: 'Desenho do contrato atípico e buyback',
          desc: 'Definimos cap rate alvo, aluguel mensal sustentável, prazo de 5 a 20 anos, correção pelo IPCA, garantias e, quando fizer sentido, regras de recompra.',
        },
        {
          step: '03',
          title: 'Teaser cego e abordagem em sigilo',
          desc: 'Montamos o dossiê técnico e financeiro e apresentamos a operação sob NDA a Fundos Imobiliários (FIIs), gestoras e investidores com apetite para o perfil do ativo.',
        },
        {
          step: '04',
          title: 'Propostas (LOI) e due diligence',
          desc: 'Colocamos as propostas vinculantes lado a lado e acompanhamos toda a auditoria jurídica, imobiliária, técnica e ambiental com os advogados das partes.',
        },
        {
          step: '05',
          title: 'Escritura simultânea e dinheiro em conta',
          desc: 'A venda e o contrato atípico de locação são assinados no mesmo ato. O dinheiro cai líquido no caixa e a empresa segue operando sem interrupção.',
        },
      ]
    : [
        {
          step: '01',
          title: 'Asset review and market valuation',
          desc: 'We check title, size, location, real market value, and rent coverage to confirm whether SLB beats debt options.',
        },
        {
          step: '02',
          title: 'Atypical lease and buyback terms',
          desc: 'We set target cap rate, sustainable monthly rent, a 5 to 20-year term, IPCA adjustment, guarantees, and optional buyback terms.',
        },
        {
          step: '03',
          title: 'Blind teaser and confidential outreach',
          desc: 'We prepare the technical and financial package and approach Brazilian FIIs, fund managers, and institutional buyers under NDA.',
        },
        {
          step: '04',
          title: 'Binding offers (LOI) and due diligence',
          desc: 'We compare binding offers side by side and coordinate legal, title, technical, and environmental due diligence with counsel.',
        },
        {
          step: '05',
          title: 'Simultaneous closing and cash release',
          desc: 'The sale deed and atypical lease are signed together. Net cash hits the company account while daily operations continue unchanged.',
        },
      ];

  const risksAndMitigations = isPt
    ? [
        {
          risk: 'Medo de despejo ou perda do ponto durante o contrato',
          mitigation:
            'O contrato atípico de 5 a 20 anos (Art. 54-A) leva cláusula de vigência averbada na matrícula do imóvel. Mesmo que o fundo revenda o prédio depois, sua empresa continua protegida até o fim do prazo.',
        },
        {
          risk: 'Aluguel mensal pesado demais para o caixa futuro',
          mitigation:
            'Trabalhamos o aluguel dentro do preço real de locação da região e da folga de EBITDA da empresa, evitando comprometer a margem nos anos seguintes.',
        },
        {
          risk: 'Imposto sobre ganho de capital na venda',
          mitigation:
            'Antes de assinar qualquer proposta vinculante, fazemos a conta tributária junto à contabilidade da empresa para comparar o imposto da venda com os juros economizados e a dedução do aluguel.',
        },
        {
          risk: 'Dúvida sobre quem paga obras, seguro e manutenção',
          mitigation:
            'O contrato deixa claro o que cabe ao inquilino (manutenção rotineira, seguro patrimonial, IPTU) e como funcionam reformas e benfeitorias, evitando ruído no futuro.',
        },
        {
          risk: 'Abrir mão de um imóvel importante para o negócio',
          mitigation:
            'Incluímos direito de preferência legal e, quando comprador e vendedor concordam, cláusula de opção de recompra (buyback) com critério objetivo de preço.',
        },
      ]
    : [
        {
          risk: 'Fear of eviction or losing the location mid-term',
          mitigation:
            'A 5 to 20-year atypical lease (Art. 54-A) includes a continuity clause registered on title, keeping occupancy protected even if the buyer later sells the property.',
        },
        {
          risk: 'Monthly rent weighing down future cash flow',
          mitigation:
            'We keep rent anchored to real local lease comps and conservative EBITDA coverage so occupancy costs stay healthy over time.',
        },
        {
          risk: 'Capital gains tax triggered by the sale',
          mitigation:
            'Before binding offers, we review the tax impact with your accounting advisors and compare it directly against debt interest savings and OPEX deductions.',
        },
        {
          risk: 'Unclear split on repairs, CapEx, and insurance',
          mitigation:
            'The lease spells out responsibility for routine upkeep, insurance, property tax, and tenant improvements from day one.',
        },
        {
          risk: 'Letting go of a core facility permanently',
          mitigation:
            'We include statutory right of first refusal and, where both parties agree, a buyback option with a clear repurchase formula.',
        },
      ];

  const qualificationChecklist = isPt
    ? [
        'A empresa (ou os sócios / holding patrimonial) já é dona do imóvel onde opera.',
        'O imóvel é uma sede corporativa, galpão logístico, fábrica ou ponto comercial consolidado.',
        'A matrícula está regular, ou tem ajustes simples que podem ser resolvidos antes da escritura.',
        'A empresa pretende continuar trabalhando nesse endereço pelos próximos 5 a 20 anos.',
        'Existe um destino claro para o dinheiro: expansão, maquinário, novas unidades, M&A ou quitação de dívida cara.',
      ]
    : [
        'The company (or its holding/shareholders) owns the building where it operates.',
        'The property is an office headquarters, warehouse, factory, or established commercial site.',
        'Property title and permits are clean, or have minor items that can be fixed before closing.',
        'The company plans to keep operating at the address for the next 5 to 20 years.',
        'There is a clear plan for the cash: expansion, machinery, new branches, M&A, or paying down expensive debt.',
      ];

  const initialReviewInputs = isPt
    ? [
        {
          title: 'Localização e tipo de imóvel',
          desc: 'Endereço (ou cidade/região) e uso atual: escritório, galpão logístico, indústria ou varejo.',
        },
        {
          title: 'Área aproximada',
          desc: 'Tamanho do terreno e área construída em m², mais características técnicas relevantes.',
        },
        {
          title: 'Matrícula ou carnê de IPTU (se já tiver em mãos)',
          desc: 'Ou uma faixa inicial de valor que a empresa imagina para o imóvel, para calibrarmos o estudo.',
        },
        {
          title: 'Prazo de locação e destino do caixa',
          desc: 'Horizonte desejado (5 a 20 anos), se há interesse em cláusula de buyback e onde o capital será aplicado.',
        },
        {
          title: 'Perfil da empresa ocupante',
          desc: 'Ramo de atuação, tempo de mercado e porte aproximado para mapear quais FIIs e investidores têm aderência.',
        },
      ]
    : [
        {
          title: 'Location and property profile',
          desc: 'Address (or city/submarket) and current use: office, warehouse, plant, or retail.',
        },
        {
          title: 'Approximate square footage',
          desc: 'Land area and built area (sqm), plus key technical specs.',
        },
        {
          title: 'Title deed or property tax bill (if on hand)',
          desc: 'Or a rough valuation expectation so we can calibrate the initial pricing range.',
        },
        {
          title: 'Lease term and capital goal',
          desc: 'Desired horizon (5 to 20 years), interest in a buyback option, and planned use of funds.',
        },
        {
          title: 'Tenant company profile',
          desc: 'Industry, years in business, and approximate size to match the right FIIs and investors.',
        },
      ];

  // All 9 Google "People Also Ask" queries + core decision questions, synced 1:1 with FAQPage JSON-LD
  const faqs = isPt
    ? [
        {
          question: 'O que significa sale and leaseback?',
          answer:
            'Sale and leaseback significa "vender e alugar de volta". Na prática, uma empresa vende um imóvel próprio em uso (como galpão, fábrica, sede corporativa ou loja) para um fundo imobiliário ou investidor e, no mesmo dia, assina um contrato de locação de longo prazo para continuar trabalhando ali sem mudar de endereço.',
        },
        {
          question: 'O que é SLB?',
          answer:
            'SLB é a sigla de Sale and Leaseback. Ela aparece com frequência em comunicados de Fundos Imobiliários (FIIs), áreas financeiras e operações de mercado de capitais para identificar a venda de um imóvel operacional com locação simultânea ao antigo proprietário, geralmente por prazos de 5 a 20 anos.',
        },
        {
          question: 'Como funciona o leasing back?',
          answer:
            'No leasing back (forma abreviada de sale and leaseback), o imóvel é avaliado pelo valor de mercado e vendido a um investidor com escritura simultânea ao contrato atípico de locação. O dinheiro entra à vista no caixa da empresa vendedora, que passa a pagar um aluguel mensal corrigido pelo IPCA enquanto mantém sua operação rodando normalmente.',
        },
        {
          question: 'O que é lowback?',
          answer:
            'No mercado financeiro e imobiliário, "lowback" não é um produto separado: trata-se quase sempre de um erro de digitação ou variação fonética de "leaseback" (ou sale and leaseback). Quem busca por lowback normalmente procura entender como vender um bem ou imóvel próprio para fazer caixa e continuar usando o ativo via locação.',
        },
        {
          question: 'O que é um lease?',
          answer:
            'Lease é o termo em inglês para locação ou arrendamento por prazo determinado. No Brasil, a palavra é usada tanto para contratos corporativos de aluguel de imóveis (escritórios, galpões e lojas) quanto para operações de arrendamento mercantil de veículos, máquinas e equipamentos.',
        },
        {
          question: 'O leasing é o mesmo que aluguel?',
          answer:
            'Não exatamente. No aluguel comum, o inquilino paga pelo uso do bem e o devolve ao fim do contrato sem adquirir propriedade. Já no leasing financeiro (arrendamento mercantil), existe a opção de comprar o bem no vencimento pagando um valor residual. No Sale & Leaseback imobiliário, a base jurídica é a locação atípica da Lei 8.245/91 (Art. 54-A), que também pode prever cláusula de recompra (buyback).',
        },
        {
          question: 'Qual é a diferença entre leasing e financiamento?',
          answer:
            'No financiamento bancário, a empresa pega dinheiro emprestado, aumenta sua dívida no balanço, compromete limites de crédito e deixa o imóvel em garantia (geralmente liberando 50% a 70% do valor avaliado). No Sale & Leaseback, o imóvel é vendido por até 100% do valor de mercado, não consome linhas bancárias e, no Lucro Real, o aluguel mensal integral entra como despesa dedutível, enquanto no financiamento só os juros geram dedução fiscal.',
        },
        {
          question: 'O leasing é vantajoso?',
          answer:
            'Depende do destino do dinheiro e do custo de capital da empresa. O Sale & Leaseback costuma ser muito vantajoso quando o negócio consegue render mais investindo o caixa na própria operação (expansão, estoque, tecnologia ou quitação de dívidas caras) do que o cap rate pago no aluguel. Por outro lado, se a empresa já tem caixa sobrando ou um imposto sobre ganho de capital alto demais na venda, manter o imóvel ou estruturar um CRI pode fazer mais sentido.',
        },
        {
          question: 'Quais são alguns exemplos de leasing?',
          answer:
            'No setor imobiliário, os exemplos mais comuns de Sale & Leaseback envolvem redes de supermercados e farmácias que vendem lojas e centros de distribuição para FIIs, indústrias que desmobilizam fábricas para comprar máquinas novas, hospitais que financiam expansão de leitos e empresas que vendem sua sede corporativa. Fora de imóveis, o leasing financeiro aparece muito em frotas de caminhões, aviões, equipamentos hospitalares e maquinário pesado.',
        },
        {
          question: 'Como é definido o preço de venda e o aluguel no Sale & Leaseback?',
          answer:
            'A conta cruza três pontos: o valor de mercado do imóvel (laudo técnico e negócios comparáveis da região), o cap rate exigido pelo investidor conforme o risco do imóvel e do inquilino, e a capacidade do caixa da empresa pagar esse aluguel com folga. A fórmula usada no mercado é Preço de Venda = Aluguel Anual / Cap Rate.',
        },
        {
          question: 'A empresa corre risco de despejo ou revisão inesperada de aluguel?',
          answer:
            'Não. A locação é formalizada em contrato atípico (Art. 54-A da Lei 8.245/91) com prazo fechado de 5 a 20 anos, reajuste anual pelo IPCA e renúncia à ação revisional. Além disso, a cláusula de vigência pode ser averbada na matrícula do imóvel, segurando a ocupação mesmo se o fundo comprador revender o ativo.',
        },
        {
          question: 'É possível colocar opção de recompra (buyback) no contrato?',
          answer:
            'Sim. Quando há interesse dos dois lados, incluímos uma cláusula de opção de recompra (buyback) em datas pré-definidas ou ao término do contrato, com critério claro de preço (como correção por IPCA ou avaliação de mercado), além do direito de preferência caso o comprador decida vender o imóvel antes.',
        },
        {
          question: 'Quanto tempo leva para o dinheiro cair na conta e o processo é sigiloso?',
          answer:
            'Uma operação bem organizada costuma levar de 60 a 120 dias entre a análise inicial e a escritura, dependendo da documentação do imóvel e do ritmo da due diligence. Todo o contato com FIIs e investidores acontece sob NDA, começando por um teaser cego que não expõe o nome da empresa para clientes, equipe ou concorrentes.',
        },
      ]
    : [
        {
          question: 'What does Sale and Leaseback mean?',
          answer:
            'Sale and leaseback literally means selling an asset and renting it back. A company sells a building it already uses (a warehouse, plant, office headquarters, or retail store) to a real estate fund or investor and signs a long-term lease on the same day so operations continue uninterrupted.',
        },
        {
          question: 'What is SLB?',
          answer:
            'SLB is the standard acronym for Sale and Leaseback. It appears across REIT (FII) filings, corporate treasury reports, and real estate capital markets to describe an operating property sale paired with a 5 to 20-year leaseback to the seller.',
        },
        {
          question: 'How does leasing back work?',
          answer:
            'In a leasing back (sale and leaseback) deal, the property is priced at market value and sold to an investor at the exact same closing where the atypical lease is signed. Cash goes straight to the seller\'s account, and the company pays monthly IPCA-indexed rent while keeping full operational continuity.',
        },
        {
          question: 'What is "lowback" in leasing searches?',
          answer:
            'There is no separate financial product called "lowback". In Brazilian search queries, lowback is simply a common typo or phonetic spelling of "leaseback" (sale and leaseback), used by people looking up how to sell an owned property for cash and stay on as a tenant.',
        },
        {
          question: 'What is a lease?',
          answer:
            'A lease is a binding contract that grants the right to use an asset for a set period in return for periodic payments. In corporate markets, it covers commercial real estate leases (offices, warehouses, retail) as well as equipment and fleet leasing.',
        },
        {
          question: 'Is leasing the same as renting?',
          answer:
            'They overlap in daily use, but differ in structure. In standard renting, you pay for occupancy and return the asset at the end. Financial leasing (arrendamento mercantil) includes a residual purchase option at maturity. Real estate Sale & Leaseback relies on an atypical lease under Law 8,245/91 (Art. 54-A) and can also carry a buyback option.',
        },
        {
          question: 'What is the difference between leasing and financing?',
          answer:
            'Bank financing adds debt to your balance sheet, consumes bank credit lines, and usually lends only 50% to 70% of appraised property value against a lien. Sale & Leaseback unlocks up to 100% of market value without using bank lines, and under Brazil\'s Lucro Real regime, 100% of monthly rent is tax-deductible rather than just the interest component.',
        },
        {
          question: 'Is leasing advantageous?',
          answer:
            'It is advantageous when the company earns a higher return putting capital into core growth (expansion, inventory, machinery, or paying off high-interest debt) than the cap rate paid in rent. If the business already sits on surplus cash or faces steep capital gains tax on a sale, keeping the asset or raising a CRI may work better.',
        },
        {
          question: 'What are practical examples of leasing?',
          answer:
            'In commercial real estate, supermarket chains sell stores and distribution centers to FIIs, manufacturers sell plants to fund new equipment, hospitals monetize buildings to expand beds, and companies sell their owned headquarters. Outside property, leasing is common for truck fleets, aircraft, medical scanners, and industrial machinery.',
        },
        {
          question: 'How are sale price and monthly rent calculated?',
          answer:
            'Pricing balances three elements: the building\'s real market value (appraisal and local comps), the buyer\'s required cap rate based on property and tenant risk, and healthy rent coverage against company EBITDA. The standard market formula is Sale Price = Annual Rent / Cap Rate.',
        },
        {
          question: 'Does the company risk eviction or sudden rent increases?',
          answer:
            'No. Real estate SLB deals use an atypical lease under Article 54-A of Law 8,245/91 with a locked 5 to 20-year term, annual IPCA indexation, and a waiver of judicial rent resets. Registering the continuity clause on title keeps the tenant protected even if the buyer later sells the building.',
        },
        {
          question: 'Can the contract include a buyback option?',
          answer:
            'Yes. When both sides align on it, the lease can include a buyback clause exercisable at agreed dates or at maturity using a transparent pricing formula (such as IPCA adjustment or market appraisal), alongside statutory right of first refusal.',
        },
        {
          question: 'How long does closing take, and is the process confidential?',
          answer:
            'Most deals close in 60 to 120 days from initial review to deed signing, depending on title documentation and due diligence speed. Investor outreach runs strictly under NDA, starting with an anonymized blind teaser so employees, clients, and competitors are not alerted.',
        },
      ];

  const checkedCount = checkedCriteria.filter(Boolean).length;

  const whatsappText = encodeURIComponent(
    isPt
      ? 'Olá, gostaria de solicitar uma análise preliminar confidencial de Sale & Leaseback para um imóvel próprio da nossa empresa.'
      : 'Hello, I would like to request a confidential preliminary Sale & Leaseback review for our company-owned property.'
  );

  const schemaJson = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Service',
        '@id': 'https://octis.com.br/servicos/sale-and-leaseback#service',
        name: isPt
          ? 'Sale and Leaseback (SLB) Imobiliário no Brasil'
          : 'Corporate Sale and Leaseback (SLB) Advisory in Brazil',
        alternateName: [
          'Sale and Leaseback',
          'Sale & Leaseback',
          'SLB',
          'SLB Imobiliário',
          'Leasing Back',
          'Leaseback',
          'Venda com Locação Simultânea',
        ],
        serviceType: 'Sale & Leaseback',
        provider: {
          '@type': 'RealEstateAgent',
          '@id': 'https://octis.com.br/#organization',
          name: 'Octis Real Estate',
          url: 'https://octis.com.br',
          telephone: '+55-11-99541-8189',
        },
        description: isPt
          ? 'Estruturação de Sale and Leaseback (SLB / leasing back) para escritórios, galpões logísticos, fábricas e pontos comerciais próprios com contratos atípicos de 5 a 20 anos e opção de recompra.'
          : 'Corporate Sale and Leaseback (SLB) structuring in Brazil for owned offices, warehouses, industrial plants, and commercial properties with 5 to 20-year atypical leases.',
        areaServed: {
          '@type': 'Country',
          name: 'Brasil',
        },
        url: 'https://octis.com.br/servicos/sale-and-leaseback',
      },
      {
        '@type': 'DefinedTermSet',
        '@id': 'https://octis.com.br/servicos/sale-and-leaseback#glossary',
        name: isPt
          ? 'Glossário de Sale and Leaseback, SLB, Lease e Leasing'
          : 'Sale and Leaseback, SLB, and Leasing Glossary',
        hasDefinedTerm: [
          {
            '@type': 'DefinedTerm',
            name: 'Sale and Leaseback (SLB)',
            alternateName: ['Leasing Back', 'Leaseback', 'Venda com Locação Simultânea'],
            description: isPt
              ? 'Operação em que uma empresa vende seu imóvel próprio para um investidor e assina, no mesmo ato, um contrato atípico de locação de longo prazo para seguir operando no local.'
              : 'Transaction where a company sells its owned property to an investor and simultaneously signs a long-term lease to remain in the facility.',
          },
          {
            '@type': 'DefinedTerm',
            name: 'Lease',
            description: isPt
              ? 'Contrato de locação comercial ou arrendamento que concede o direito de uso de um imóvel ou bem por prazo determinado mediante pagamentos periódicos.'
              : 'Binding contract granting the right to use real estate or equipment for a fixed term in exchange for periodic payments.',
          },
          {
            '@type': 'DefinedTerm',
            name: 'Contrato Atípico (Art. 54-A)',
            description: isPt
              ? 'Modalidade de locação prevista na Lei 8.245/91 usada em operações de Sale and Leaseback e Built-to-Suit, com prazo longo, reajuste combinado e renúncia à ação revisional.'
              : 'Atypical lease structure under Article 54-A of Brazil\'s Law 8,245/91 used in Sale and Leaseback and Built-to-Suit deals.',
          },
        ],
      },
      {
        '@type': 'HowTo',
        '@id': 'https://octis.com.br/servicos/sale-and-leaseback#howto',
        name: isPt
          ? 'Etapas de uma Operação de Sale and Leaseback (SLB)'
          : 'Stages of a Corporate Sale and Leaseback (SLB) Transaction',
        description: isPt
          ? 'Passo a passo de como funciona uma operação de Sale and Leaseback, da avaliação inicial do imóvel à escritura simultânea e entrada do dinheiro em conta.'
          : 'Step-by-step Sale and Leaseback process from initial property valuation through simultaneous closing and cash release.',
        step: phases.map((p, index) => ({
          '@type': 'HowToStep',
          position: index + 1,
          name: p.title,
          text: p.desc,
        })),
      },
      {
        '@type': 'FAQPage',
        '@id': 'https://octis.com.br/servicos/sale-and-leaseback#faq',
        mainEntity: faqs.map((f) => ({
          '@type': 'Question',
          name: f.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: f.answer,
          },
        })),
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
            name: 'Sale & Leaseback',
            item: 'https://octis.com.br/servicos/sale-and-leaseback',
          },
        ],
      },
    ],
  };

  return (
    <div className="pt-20 min-h-screen bg-white text-gray-900">
      <SEOHead
        titlePt="Sale and Leaseback (SLB): O Que É e Como Funciona | Octis"
        titleEn="Sale and Leaseback (SLB) in Brazil: Guide & Advisory | Octis"
        descriptionPt="Entenda o que é Sale and Leaseback (SLB ou leasing back), a diferença para financiamento e aluguel, exemplos práticos e como liberar até 100% do valor do imóvel."
        descriptionEn="Learn what Sale and Leaseback (SLB) means, how leaseback differs from financing or standard leases, real examples, and how to unlock up to 100% of property value."
        path="/servicos/sale-and-leaseback"
        ogImage="/images/octis-real-estate-escritorios-corporativos-sao-paulo.jpg"
        ogImageAlt={
          isPt
            ? 'Sale and Leaseback (SLB) de escritórios, galpões logísticos e fábricas no Brasil | Octis Real Estate'
            : 'Corporate Sale and Leaseback (SLB) of offices, warehouses, and plants in Brazil | Octis Real Estate'
        }
        schemaJson={schemaJson}
      />

      {/* Hero Section with Direct Answer Box */}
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
            <span className="text-[#0a1d37] font-semibold">Sale &amp; Leaseback (SLB)</span>
          </nav>

          {/* Kicker */}
          <div className="inline-flex items-center gap-2 text-[#0a1d37] uppercase tracking-widest text-xs font-semibold mb-4">
            <span className="w-1.5 h-1.5 bg-[#c59b27]" />
            <span>
              {isPt
                ? 'Sale & Leaseback Imobiliário (SLB)'
                : 'Corporate Real Estate Sale & Leaseback (SLB)'}
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-8">
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-serif text-gray-900 mb-6 leading-tight font-normal max-w-3xl">
                {isPt ? (
                  <>
                    Sale &amp; Leaseback (SLB):{' '}
                    <span className="text-[#0a1d37] italic">
                      Transforme seu Imóvel Próprio em Caixa Sem Sair do Endereço
                    </span>
                  </>
                ) : (
                  <>
                    Sale &amp; Leaseback (SLB):{' '}
                    <span className="text-[#0a1d37] italic">
                      Turn Owned Property Into Cash Without Moving Out
                    </span>
                  </>
                )}
              </h1>

              {/* Direct Answer Box (AEO / Featured Snippet Ready) */}
              <div id="como-funciona" className="bg-white border border-gray-200 p-6 md:p-7 mb-6 scroll-mt-24">
                <h2 className="text-xs uppercase tracking-widest font-semibold text-[#0a1d37] mb-2">
                  {isPt ? 'O que é e como funciona na prática?' : 'What is it and how does it work?'}
                </h2>
                <p className="text-sm sm:text-base text-gray-700 font-light leading-relaxed">
                  {isPt
                    ? 'Sale & Leaseback (também chamado de SLB ou leasing back) significa vender um imóvel próprio e alugá-lo de volta no mesmo ato. Sua empresa vende a sede, o galpão, a fábrica ou a loja para um fundo imobiliário (FII) ou investidor e assina, na mesma escritura, um contrato atípico de locação de 5 a 20 anos. O dinheiro entra à vista no caixa, a operação não para e o contrato ainda pode incluir opção de recompra (buyback).'
                    : 'Sale & Leaseback (also called SLB or leasing back) means selling a company-owned building and leasing it back at the exact same closing. You sell your office, warehouse, plant, or store to a REIT (FII) or institutional investor and sign a 5 to 20-year atypical lease on the spot. Proceeds hit your account in cash, daily work never stops, and the lease can include a buyback option.'}
                </p>
              </div>

              {/* On-page Anchor Navigation for Quick Scanning & Google Jump Links */}
              <div className="flex flex-wrap gap-2 mb-7 text-[11px] font-medium text-gray-600">
                <a
                  href="#ativos-elegiveis"
                  className="px-3 py-1.5 bg-white border border-gray-200 hover:border-[#0a1d37] hover:text-[#0a1d37] transition-colors"
                >
                  {isPt ? 'Imóveis elegíveis' : 'Eligible assets'}
                </a>
                <a
                  href="#slb-vs-financiamento"
                  className="px-3 py-1.5 bg-white border border-gray-200 hover:border-[#0a1d37] hover:text-[#0a1d37] transition-colors"
                >
                  {isPt ? 'SLB vs. Financiamento' : 'SLB vs. Financing'}
                </a>
                <a
                  href="#conceitos-lease-slb"
                  className="px-3 py-1.5 bg-white border border-gray-200 hover:border-[#0a1d37] hover:text-[#0a1d37] transition-colors"
                >
                  {isPt ? 'Lease, Leasing e Exemplos' : 'Lease, Leasing & Examples'}
                </a>
                <a
                  href="#etapas"
                  className="px-3 py-1.5 bg-white border border-gray-200 hover:border-[#0a1d37] hover:text-[#0a1d37] transition-colors"
                >
                  {isPt ? 'Passo a passo' : 'Step by step'}
                </a>
                <a
                  href="#perguntas-frequentes"
                  className="px-3 py-1.5 bg-white border border-gray-200 hover:border-[#0a1d37] hover:text-[#0a1d37] transition-colors"
                >
                  {isPt ? 'Perguntas frequentes (13)' : 'FAQ (13)'}
                </a>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 items-stretch sm:items-center">
                <Link
                  to="/contato"
                  state={{ servico: 'sale-and-leaseback' }}
                  className="px-7 py-3.5 bg-[#0a1d37] text-white hover:bg-[#081528] font-semibold text-xs uppercase tracking-wider inline-flex items-center justify-center gap-2 transition-colors whitespace-nowrap shrink-0"
                >
                  {isPt ? 'Solicitar Análise Preliminar' : 'Request Preliminary Review'}{' '}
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
                  href="#checklist-qualificacao"
                  className="px-5 py-3.5 text-[#0a1d37] hover:text-[#c59b27] font-semibold text-xs uppercase tracking-wider inline-flex items-center justify-center gap-1.5 transition-colors whitespace-nowrap shrink-0"
                >
                  {isPt ? 'Verificar Elegibilidade' : 'Check Asset Eligibility'}
                  <ChevronDown className="w-4 h-4" />
                </a>
              </div>
            </div>

            {/* Side Executive Snapshot Card */}
            <div className="lg:col-span-4 bg-white border border-gray-200 p-6">
              <div className="flex items-center gap-3 mb-4 pb-4 border-b border-gray-100">
                <div className="w-10 h-10 bg-[#f8fafc] border border-gray-200 flex items-center justify-center text-[#0a1d37]">
                  <Lock className="w-5 h-5 stroke-[1.8]" />
                </div>
                <div>
                  <span className="text-[11px] uppercase tracking-wider text-gray-500 font-semibold block">
                    {isPt ? 'Assessoria em Sigilo' : 'Confidential Advisory'}
                  </span>
                  <span className="text-sm font-serif font-normal text-gray-900">
                    Octis Real Estate
                  </span>
                </div>
              </div>
              <ul className="space-y-3 text-xs text-gray-700 font-light">
                <li className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-[#c59b27] shrink-0 mt-0.5" />
                  <span>
                    {isPt
                      ? 'Contratos atípicos de 5 a 20 anos (Art. 54-A da Lei do Inquilinato)'
                      : '5 to 20-year atypical leases under Brazilian Tenancy Law (Art. 54-A)'}
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-[#c59b27] shrink-0 mt-0.5" />
                  <span>
                    {isPt
                      ? 'Até 100% do valor de mercado liberado à vista na escritura'
                      : 'Up to 100% of market value unlocked in cash at closing'}
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-[#c59b27] shrink-0 mt-0.5" />
                  <span>
                    {isPt
                      ? 'Acesso direto a FIIs, gestoras e family offices sob NDA'
                      : 'Direct placement with FIIs, fund managers, and family offices under NDA'}
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-[#c59b27] shrink-0 mt-0.5" />
                  <span>
                    {isPt
                      ? 'Aluguel dedutível como OPEX no Lucro Real e opção de recompra (buyback)'
                      : 'Full OPEX tax deductibility (Lucro Real) plus optional buyback clause'}
                  </span>
                </li>
              </ul>
              <div className="mt-5 pt-4 border-t border-gray-100 text-[11px] text-gray-500 font-light">
                {isPt
                  ? 'Atuação em São Paulo e nos principais polos corporativos, industriais e logísticos do Brasil.'
                  : 'Covering São Paulo and major corporate, industrial, and logistics hubs nationwide.'}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 1: Quais Imóveis Se Enquadram */}
      <section id="ativos-elegiveis" className="py-16 md:py-24 bg-white border-b border-gray-200 scroll-mt-24">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="max-w-3xl mb-12">
            <div className="inline-flex items-center gap-2 text-[#0a1d37] uppercase tracking-widest text-xs font-semibold mb-3">
              <span className="w-1.5 h-1.5 bg-[#c59b27]" />
              {isPt ? 'Elegibilidade de Ativos' : 'Asset Eligibility'}
            </div>
            <h2 className="text-3xl sm:text-4xl font-serif text-gray-900 mb-4 font-normal">
              {isPt
                ? 'Quais imóveis se enquadram em Sale & Leaseback?'
                : 'Which properties fit a Sale & Leaseback?'}
            </h2>
            <p className="text-gray-600 text-sm sm:text-base font-light leading-relaxed">
              {isPt
                ? 'Fundos imobiliários e investidores olham primeiro para imóveis próprios já em atividade, bem localizados, com documentação regular e fáceis de realugar no futuro caso o ocupante mude.'
                : 'Real estate funds and institutional buyers focus on owned operating properties in good locations, with clean title and realistic re-leasing appeal.'}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {eligibleAssets.map((asset, idx) => {
              const Icon = asset.icon;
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
                      <span className="text-xs font-mono text-gray-400 tabular-nums">
                        0{idx + 1}
                      </span>
                    </div>
                    <h3 className="text-xl font-serif text-gray-900 mb-3 font-normal">
                      {asset.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-gray-700 font-light leading-relaxed mb-4">
                      {asset.fit}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-gray-200 space-y-2 text-xs">
                    <div>
                      <span className="font-semibold text-[#0a1d37] uppercase tracking-wider text-[10px] block">
                        {isPt ? 'Perfil de Compradores' : 'Buyer Demand'}
                      </span>
                      <span className="text-gray-600 font-light">{asset.liquidity}</span>
                    </div>
                    <div>
                      <span className="font-semibold text-[#0a1d37] uppercase tracking-wider text-[10px] block">
                        {isPt ? 'Critérios Técnicos' : 'Technical Criteria'}
                      </span>
                      <span className="text-gray-600 font-light">{asset.criteria}</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Section 2: Valuation, Cap Rate e Comparativo SLB vs. Financiamento */}
      <section className="py-16 md:py-24 bg-[#f8fafc] border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="max-w-3xl mb-12">
            <div className="inline-flex items-center gap-2 text-[#0a1d37] uppercase tracking-widest text-xs font-semibold mb-3">
              <span className="w-1.5 h-1.5 bg-[#c59b27]" />
              {isPt ? 'Precificação e Contrato' : 'Valuation and Lease Terms'}
            </div>
            <h2 className="text-3xl sm:text-4xl font-serif text-gray-900 mb-4 font-normal">
              {isPt
                ? 'Como o valor do imóvel, o cap rate e o aluguel são fechados'
                : 'How property price, cap rate, and monthly rent are set'}
            </h2>
            <p className="text-gray-600 text-sm sm:text-base font-light leading-relaxed">
              {isPt
                ? 'A conta só para em pé quando o valor de venda reflete o mercado, o aluguel mensal cabe no caixa da operação e o contrato protege quem compra e quem ocupa.'
                : 'A deal holds up only when the sale price reflects real market value, monthly rent fits operating cash flow, and the contract protects both buyer and tenant.'}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-14">
            {valuationPillars.map((item, idx) => (
              <div key={idx} className="p-7 bg-white border border-gray-200">
                <span className="text-[11px] font-mono uppercase tracking-wider font-semibold text-[#c59b27] block mb-2">
                  {item.label}
                </span>
                <h3 className="text-xl font-serif text-gray-900 mb-3 font-normal">
                  {item.title}
                </h3>
                <p className="text-xs sm:text-sm text-gray-600 font-light leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>

          {/* Comparison Table: Sale & Leaseback vs. Financiamento Bancário */}
          <div id="slb-vs-financiamento" className="max-w-5xl mx-auto scroll-mt-24">
            <div className="mb-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <span className="text-[11px] uppercase tracking-wider font-semibold text-[#0a1d37] block mb-1">
                  {isPt ? 'Comparativo de Capital' : 'Capital Comparison'}
                </span>
                <h3 className="text-2xl font-serif text-gray-900 font-normal">
                  {isPt
                    ? 'Qual é a diferença entre Sale & Leaseback (leasing) e financiamento?'
                    : 'What is the difference between Sale & Leaseback and bank financing?'}
                </h3>
              </div>
              <Link
                to="/servicos/funding-imobiliario-antecipacao-recebiveis-cri"
                className="text-xs font-semibold uppercase tracking-wider text-[#0a1d37] hover:text-[#c59b27] inline-flex items-center gap-1.5 transition-colors"
              >
                {isPt ? 'Comparar com Funding via CRI' : 'Compare With CRI Funding'}{' '}
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="overflow-x-auto border border-gray-200 bg-white">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-[#0a1d37] text-white">
                    <th className="py-4 px-5 text-xs uppercase tracking-wider font-semibold">
                      {isPt ? 'Critério' : 'Criteria'}
                    </th>
                    <th className="py-4 px-5 text-xs uppercase tracking-wider font-semibold">
                      {isPt ? 'Sale & Leaseback (SLB)' : 'Sale & Leaseback (SLB)'}
                    </th>
                    <th className="py-4 px-5 text-xs uppercase tracking-wider font-semibold text-gray-300">
                      {isPt ? 'Financiamento Bancário com Garantia' : 'Secured Bank Financing'}
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200 text-xs sm:text-sm">
                  {comparisonRows.map((row, idx) => (
                    <tr key={idx} className={idx % 2 === 0 ? 'bg-white' : 'bg-[#f8fafc]'}>
                      <td className="py-4 px-5 font-medium text-gray-900">{row.criteria}</td>
                      <td className="py-4 px-5 text-gray-800 font-normal">
                        <span className="inline-flex items-start gap-2">
                          <Check className="w-4 h-4 text-[#c59b27] shrink-0 mt-0.5" />
                          <span>{row.slb}</span>
                        </span>
                      </td>
                      <td className="py-4 px-5 text-gray-500 font-light">{row.debt}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2B: Glossário Semântico & Conceitos (Lease, SLB, Leasing Back, Aluguel e Exemplos) */}
      <section id="conceitos-lease-slb" className="py-16 md:py-24 bg-white border-b border-gray-200 scroll-mt-24">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="max-w-3xl mb-12">
            <div className="inline-flex items-center gap-2 text-[#0a1d37] uppercase tracking-widest text-xs font-semibold mb-3">
              <span className="w-1.5 h-1.5 bg-[#c59b27]" />
              {isPt ? 'Conceitos Sem Mistério' : 'Plain-English Glossary'}
            </div>
            <h2 className="text-3xl sm:text-4xl font-serif text-gray-900 mb-4 font-normal">
              {isPt
                ? 'Lease, leasing, SLB e aluguel: entenda o que muda na prática'
                : 'Lease, leasing, SLB, and renting: what changes in practice'}
            </h2>
            <p className="text-gray-600 text-sm sm:text-base font-light leading-relaxed">
              {isPt
                ? 'Os termos em inglês misturam muito quem está pesquisando o assunto pela primeira vez. Abaixo está a diferença direta entre cada conceito e exemplos reais de uso no Brasil.'
                : 'English real estate and finance terms often overlap in search results. Here is a plain breakdown of each concept and how Brazilian companies use them.'}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {conceptCards.map((item, idx) => (
              <div key={idx} className="p-7 bg-[#f8fafc] border border-gray-200">
                <div className="flex items-center gap-2 text-[#0a1d37] mb-2">
                  <HelpCircle className="w-4 h-4 text-[#c59b27] shrink-0" />
                  <h3 className="text-xl font-serif text-gray-900 font-normal">{item.term}</h3>
                </div>
                <span className="text-xs font-medium text-[#0a1d37] block mb-2.5">
                  {item.short}
                </span>
                <p className="text-xs sm:text-sm text-gray-600 font-light leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 3: Etapas da Operação (Matched to HowTo JSON-LD) */}
      <section id="etapas" className="py-16 md:py-24 bg-[#f8fafc] border-b border-gray-200 scroll-mt-24">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="max-w-3xl mb-12">
            <div className="inline-flex items-center gap-2 text-[#0a1d37] uppercase tracking-widest text-xs font-semibold mb-3">
              <span className="w-1.5 h-1.5 bg-[#c59b27]" />
              {isPt ? 'Passo a Passo' : 'Transaction Roadmap'}
            </div>
            <h2 className="text-3xl sm:text-4xl font-serif text-gray-900 mb-4 font-normal">
              {isPt
                ? 'Etapas de uma operação de Sale & Leaseback'
                : 'Step-by-step stages of a Sale & Leaseback'}
            </h2>
            <p className="text-gray-600 text-sm sm:text-base font-light leading-relaxed">
              {isPt
                ? 'Da primeira conversa até o dinheiro cair na conta, o processo passa por cinco etapas feitas em sigilo e costuma levar de 60 a 120 dias.'
                : 'From first review to wired proceeds, the transaction runs through five confidential steps and typically closes in 60 to 120 days.'}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-5">
            {phases.map((phase) => (
              <div key={phase.step} className="p-6 bg-white border border-gray-200 flex flex-col">
                <div className="flex items-center justify-between mb-4 pb-3 border-b border-gray-200">
                  <span className="text-xs font-mono font-semibold text-[#0a1d37] tabular-nums">
                    {isPt ? `ETAPA ${phase.step}` : `STAGE ${phase.step}`}
                  </span>
                  <span className="w-2 h-2 bg-[#c59b27]" />
                </div>
                <h3 className="text-base font-serif text-gray-900 mb-2.5 font-normal">
                  {phase.title}
                </h3>
                <p className="text-xs text-gray-600 font-light leading-relaxed">{phase.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 4: Riscos Reais e Mitigação */}
      <section className="py-16 md:py-24 bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="max-w-3xl mb-12">
            <div className="inline-flex items-center gap-2 text-[#0a1d37] uppercase tracking-widest text-xs font-semibold mb-3">
              <span className="w-1.5 h-1.5 bg-[#c59b27]" />
              {isPt ? 'Pontos de Atenção' : 'Risk Management'}
            </div>
            <h2 className="text-3xl sm:text-4xl font-serif text-gray-900 mb-4 font-normal">
              {isPt
                ? 'Principais riscos do Sale & Leaseback e como tratar cada um'
                : 'Main Sale & Leaseback risks and how to handle each one'}
            </h2>
            <p className="text-gray-600 text-sm sm:text-base font-light leading-relaxed">
              {isPt
                ? 'Vender um imóvel onde a empresa trabalha pede conta fria. Antes de assinar qualquer documento, sócios e diretoria precisam olhar de frente os riscos jurídicos, tributários e de caixa.'
                : 'Selling an operating facility calls for clear math. Before signing anything, owners and boards need an honest view of legal, tax, and cash-flow trade-offs.'}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {risksAndMitigations.map((item, idx) => (
              <div key={idx} className="p-6 bg-[#f8fafc] border border-gray-200 flex flex-col justify-between">
                <div>
                  <div className="flex items-start gap-2.5 mb-3 pb-3 border-b border-gray-200">
                    <AlertTriangle className="w-4 h-4 text-[#c59b27] shrink-0 mt-0.5" />
                    <h3 className="text-base font-serif text-gray-900 font-normal leading-snug">
                      {item.risk}
                    </h3>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <ShieldCheck className="w-4 h-4 text-[#0a1d37] shrink-0 mt-0.5" />
                    <p className="text-xs sm:text-sm text-gray-600 font-light leading-relaxed">
                      {item.mitigation}
                    </p>
                  </div>
                </div>
              </div>
            ))}

            {/* 6th slot card */}
            <div className="p-6 bg-[#0a1d37] text-white flex flex-col justify-between">
              <div>
                <div className="inline-flex items-center gap-2 text-[#c59b27] uppercase tracking-widest text-[11px] font-semibold mb-3">
                  <Scale className="w-4 h-4" />
                  <span>{isPt ? 'Análise Sem Viés' : 'Independent View'}</span>
                </div>
                <h3 className="text-lg font-serif text-white mb-2.5 font-normal">
                  {isPt
                    ? 'Só avançamos se a conta fechar para a sua empresa'
                    : 'We only move ahead when the math works for you'}
                </h3>
                <p className="text-xs text-gray-300 font-light leading-relaxed mb-5">
                  {isPt
                    ? 'Se na conta inicial ficar claro que um CRI ou uma venda comum traz resultado melhor do que o Sale & Leaseback, falamos isso logo de saída.'
                    : 'If early numbers show that a CRI issue or an outright sale beats a Sale & Leaseback, we say so right up front.'}
                </p>
              </div>
              <Link
                to="/contato"
                state={{ servico: 'sale-and-leaseback' }}
                className="text-xs font-semibold uppercase tracking-wider text-white hover:text-[#c59b27] inline-flex items-center gap-1.5 transition-colors"
              >
                {isPt ? 'Agendar Conversa Confidencial' : 'Schedule Confidential Call'}{' '}
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Section 5: Checklist de Qualificação + Informações para Análise Inicial */}
      <section id="checklist-qualificacao" className="py-16 md:py-24 bg-[#f8fafc] border-b border-gray-200 scroll-mt-24">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="max-w-3xl mb-12">
            <div className="inline-flex items-center gap-2 text-[#0a1d37] uppercase tracking-widest text-xs font-semibold mb-3">
              <span className="w-1.5 h-1.5 bg-[#c59b27]" />
              {isPt ? 'Pré-Qualificação' : 'Pre-Qualification'}
            </div>
            <h2 className="text-3xl sm:text-4xl font-serif text-gray-900 mb-4 font-normal">
              {isPt
                ? 'Seu imóvel tem perfil para Sale & Leaseback?'
                : 'Does your property fit a Sale & Leaseback?'}
            </h2>
            <p className="text-gray-600 text-sm sm:text-base font-light leading-relaxed">
              {isPt
                ? 'Marque os pontos que batem com o seu caso e veja os dados básicos necessários para estimarmos valor de venda, faixa de cap rate e interesse de compradores.'
                : 'Check the points that match your situation and see the short list of details we need to estimate sale value, cap rate range, and buyer demand.'}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Column: Interactive Qualification Checklist */}
            <div className="lg:col-span-6 bg-white border border-gray-200 p-7">
              <div className="flex items-center justify-between gap-4 mb-5 pb-4 border-b border-gray-200">
                <div className="flex items-center gap-2.5">
                  <ClipboardCheck className="w-5 h-5 text-[#0a1d37]" />
                  <h3 className="text-xl font-serif text-gray-900 font-normal">
                    {isPt ? 'Checklist rápido de elegibilidade' : 'Quick eligibility checklist'}
                  </h3>
                </div>
                <span className="text-xs font-mono font-semibold text-[#0a1d37] bg-[#f8fafc] border border-gray-200 px-2.5 py-1 tabular-nums">
                  {checkedCount}/{qualificationChecklist.length}
                </span>
              </div>

              <div className="space-y-3 mb-6">
                {qualificationChecklist.map((item, idx) => {
                  const isChecked = checkedCriteria[idx];
                  return (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => toggleCriterion(idx)}
                      aria-pressed={isChecked}
                      className={`w-full text-left p-3.5 border transition-colors flex items-start gap-3 cursor-pointer ${
                        isChecked
                          ? 'bg-[#f8fafc] border-[#0a1d37]'
                          : 'bg-white border-gray-200 hover:border-gray-400'
                      }`}
                    >
                      <span
                        className={`w-5 h-5 shrink-0 mt-0.5 border flex items-center justify-center transition-colors ${
                          isChecked
                            ? 'bg-[#0a1d37] border-[#0a1d37] text-white'
                            : 'bg-white border-gray-300 text-transparent'
                        }`}
                      >
                        <Check className="w-3.5 h-3.5" />
                      </span>
                      <span className="text-xs sm:text-sm text-gray-700 font-light leading-relaxed">
                        {item}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="p-4 bg-[#f8fafc] border border-gray-200 text-xs text-gray-700 font-light leading-relaxed">
                <strong className="font-semibold text-[#0a1d37]">
                  {checkedCount >= 4
                    ? isPt
                      ? 'Boa aderência:'
                      : 'Strong fit:'
                    : isPt
                    ? 'Aderência inicial:'
                    : 'Preliminary fit:'}
                </strong>{' '}
                {checkedCount >= 4
                  ? isPt
                    ? 'O imóvel reúne os principais critérios que FIIs e investidores buscam em operações de SLB. Já vale rodar uma estimativa preliminar de valor e aluguel.'
                    : 'The property hits the main criteria FIIs and institutional buyers look for in SLB deals. It makes sense to run a preliminary valuation and rent estimate.'
                  : isPt
                  ? 'Mesmo atendendo 2 ou 3 itens, ou com ajustes simples de matrícula, nossa equipe avalia se vale estruturar o SLB ou partir para outra alternativa de capital.'
                  : 'Even with 2 or 3 items checked, or minor title fixes needed, our team can check whether SLB or another capital route fits better.'}
              </div>
            </div>

            {/* Right Column: Initial Review Inputs + Direct CTA */}
            <div className="lg:col-span-6 space-y-6">
              <div className="bg-white border border-gray-200 p-7">
                <div className="flex items-center gap-2.5 mb-5 pb-4 border-b border-gray-100">
                  <FileCheck2 className="w-5 h-5 text-[#c59b27]" />
                  <h3 className="text-xl font-serif text-gray-900 font-normal">
                    {isPt
                      ? 'O que precisamos para a análise inicial (em sigilo)'
                      : 'What we need for a confidential first review'}
                  </h3>
                </div>

                <ul className="space-y-3.5">
                  {initialReviewInputs.map((input, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <span className="text-xs font-mono font-semibold text-[#c59b27] mt-0.5 tabular-nums">
                        0{idx + 1}
                      </span>
                      <div>
                        <span className="text-xs sm:text-sm font-medium text-gray-900 block">
                          {input.title}
                        </span>
                        <span className="text-xs text-gray-600 font-light leading-relaxed">
                          {input.desc}
                        </span>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Direct CTA for Asset Owners */}
              <div className="bg-[#0a1d37] text-white p-7">
                <span className="text-[11px] uppercase tracking-widest font-semibold text-[#c59b27] block mb-2">
                  {isPt
                    ? 'Proprietários de Escritórios, Indústrias e Galpões'
                    : 'Owners of Offices, Plants and Warehouses'}
                </span>
                <h3 className="text-xl sm:text-2xl font-serif text-white mb-2.5 font-normal">
                  {isPt
                    ? 'Peça uma estimativa confidencial para o seu imóvel'
                    : 'Request a confidential estimate for your property'}
                </h3>
                <p className="text-xs sm:text-sm text-gray-300 font-light leading-relaxed mb-5">
                  {isPt
                    ? 'Mande os dados básicos do imóvel para montarmos uma primeira leitura de preço de venda, cap rate e interesse real de investidores, sem compromisso.'
                    : 'Share basic property details and we will prepare an initial read on sale value, cap rate range, and real buyer appetite with no obligation.'}
                </p>
                <div className="flex flex-col sm:flex-row gap-3">
                  <Link
                    to="/contato"
                    state={{ servico: 'sale-and-leaseback' }}
                    className="px-6 py-3 bg-white text-[#0a1d37] hover:bg-gray-100 font-semibold text-xs uppercase tracking-wider inline-flex items-center justify-center gap-2 transition-colors"
                  >
                    {isPt ? 'Enviar Imóvel para Análise' : 'Submit Asset for Review'}{' '}
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                  <a
                    href={`https://wa.me/5511995418189?text=${whatsappText}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-5 py-3 bg-transparent border border-white/40 text-white hover:bg-white/10 font-semibold text-xs uppercase tracking-wider inline-flex items-center justify-center gap-2 transition-colors"
                  >
                    <PhoneCall className="w-4 h-4" />
                    WhatsApp
                  </a>
                  <a
                    href="mailto:contato@octis.com.br?subject=An%C3%A1lise%20Preliminar%20de%20Sale%20%26%20Leaseback"
                    className="px-5 py-3 bg-transparent border border-white/25 text-gray-200 hover:bg-white/10 font-semibold text-xs uppercase tracking-wider inline-flex items-center justify-center gap-2 transition-colors"
                  >
                    <Mail className="w-4 h-4" />
                    E-mail
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 6: FAQ (All PAA Answers Always Rendered in DOM for Full SSG/SEO Indexing + Synced to FAQPage JSON-LD) */}
      <section id="perguntas-frequentes" className="py-16 md:py-24 bg-white border-b border-gray-200 scroll-mt-24">
        <div className="max-w-4xl mx-auto px-6 md:px-12">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 text-[#0a1d37] uppercase tracking-widest text-xs font-semibold mb-3">
              <span className="w-1.5 h-1.5 bg-[#c59b27]" />
              {isPt ? 'Perguntas Frequentes' : 'Frequently Asked Questions'}
            </div>
            <h2 className="text-3xl sm:text-4xl font-serif text-gray-900 mb-3 font-normal">
              {isPt
                ? 'Perguntas frequentes sobre Sale & Leaseback (SLB)'
                : 'Common questions about Sale & Leaseback (SLB)'}
            </h2>
            <p className="text-gray-600 text-sm font-light">
              {isPt
                ? 'Respostas diretas sobre significado de SLB, leasing back, diferenças para aluguel e financiamento, exemplos práticos, recompra e prazos.'
                : 'Straight answers on SLB, leaseback mechanics, how leasing differs from renting and loans, real examples, buybacks, and timelines.'}
            </p>
          </div>

          <div className="space-y-3">
            {faqs.map((faq, idx) => {
              const isOpen = openFaqIndex === idx;
              const panelId = `slb-faq-panel-${idx}`;
              return (
                <div key={idx} className="border border-gray-200 bg-[#f8fafc]">
                  <h3 className="m-0">
                    <button
                      type="button"
                      onClick={() => toggleFaq(idx)}
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      className="w-full text-left p-5 flex items-center justify-between gap-4 hover:bg-white transition-colors cursor-pointer bg-white"
                    >
                      <span className="text-sm sm:text-base font-serif text-gray-900 font-normal">
                        {faq.question}
                      </span>
                      <ChevronDown
                        className={`w-4 h-4 text-gray-500 shrink-0 transition-transform ${
                          isOpen ? 'rotate-180 text-[#0a1d37]' : ''
                        }`}
                      />
                    </button>
                  </h3>
                  <div
                    id={panelId}
                    className={`grid transition-all duration-200 ${
                      isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="px-5 pb-5 pt-3 text-xs sm:text-sm text-gray-700 font-light leading-relaxed border-t border-gray-100 bg-white">
                        {faq.answer}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Section 7: Final CTA + Contextual Internal Links */}
      <section className="py-16 bg-[#0a1d37] text-white">
        <div className="max-w-5xl mx-auto px-6 md:px-12 text-center">
          <div className="inline-flex items-center gap-2 text-[#c59b27] uppercase tracking-widest text-xs font-semibold mb-3">
            <TrendingUp className="w-4 h-4" />
            <span>{isPt ? 'Atendimento Direto' : 'Direct Partner Advisory'}</span>
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-serif text-white mb-4 font-normal">
            {isPt
              ? 'Quer calcular quanto caixa o seu imóvel próprio pode liberar?'
              : 'Want to see how much cash your owned property can unlock?'}
          </h2>
          <p className="text-gray-300 text-sm md:text-base font-light mb-8 max-w-2xl mx-auto leading-relaxed">
            {isPt
              ? 'Converse com a Octis Real Estate para receber uma análise preliminar confidencial de Sale & Leaseback em escritórios, galpões logísticos ou fábricas.'
              : 'Talk to Octis Real Estate for a confidential preliminary Sale & Leaseback review across corporate offices, warehouses, or industrial plants.'}
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-10">
            <Link
              to="/contato"
              state={{ servico: 'sale-and-leaseback' }}
              className="px-8 py-3.5 bg-white text-[#0a1d37] hover:bg-gray-100 font-semibold text-xs uppercase tracking-wider inline-flex items-center gap-2 transition-colors whitespace-nowrap"
            >
              {isPt ? 'Iniciar Diagnóstico Confidencial' : 'Start Confidential Assessment'}{' '}
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/reddit/como-funciona-sale-and-leaseback"
              className="px-7 py-3.5 bg-transparent border border-white/40 text-white hover:bg-white/10 font-semibold text-xs uppercase tracking-wider inline-flex items-center gap-2 transition-colors whitespace-nowrap"
            >
              <BookOpen className="w-4 h-4 text-[#c59b27]" />
              {isPt ? 'Ler Artigo: Como Funciona Sale & Leaseback' : 'Read Sale & Leaseback Guide'}
            </Link>
          </div>

          <div className="pt-8 border-t border-white/15 flex flex-wrap items-center justify-center gap-5 text-xs text-gray-300 font-light">
            <Link
              to="/servicos/funding-imobiliario-antecipacao-recebiveis-cri"
              className="hover:text-[#c59b27] transition-colors"
            >
              {isPt ? 'Funding Imobiliário & CRI' : 'Real Estate CRI Funding'}
            </Link>
            <span aria-hidden="true">·</span>
            <Link
              to="/servicos/compra-e-venda-de-imoveis"
              className="hover:text-[#c59b27] transition-colors"
            >
              {isPt ? 'Compra e Venda de Imóveis Corporativos' : 'Commercial Property Brokerage'}
            </Link>
            <span aria-hidden="true">·</span>
            <Link
              to="/servicos/tenant-representation"
              className="hover:text-[#c59b27] transition-colors"
            >
              Tenant Representation
            </Link>
            <span aria-hidden="true">·</span>
            <Link
              to="/servicos/renegociacao-de-contratos-de-aluguel"
              className="hover:text-[#c59b27] transition-colors"
            >
              {isPt ? 'Renegociação de Contratos de Aluguel' : 'Lease Renegotiation'}
            </Link>
            <span aria-hidden="true">·</span>
            <Link
              to="/alugar-galpao-logistico"
              className="hover:text-[#c59b27] transition-colors"
            >
              {isPt ? 'Galpões Logísticos' : 'Logistics Warehouses'}
            </Link>
            <span aria-hidden="true">·</span>
            <Link
              to="/alugar-escritorio-sao-paulo"
              className="hover:text-[#c59b27] transition-colors"
            >
              {isPt ? 'Escritórios em São Paulo' : 'São Paulo Offices'}
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
