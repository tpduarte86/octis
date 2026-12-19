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
  CheckCircle2,
} from 'lucide-react';
import { SEOHead } from '../components/SEOHead';
import { useLanguage } from '../context/LanguageContext';
import { submitLead } from '../lib/leadSubmission';
import { trackLeadEvent } from '../lib/analytics';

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

  // Inline preliminary analysis form state
  const [assetType, setAssetType] = useState('galpao-logistico');
  const [cityRegion, setCityRegion] = useState('');
  const [estimatedSizeOrValue, setEstimatedSizeOrValue] = useState('');
  const [desiredTerm, setDesiredTerm] = useState('10-anos');
  const [contactName, setContactName] = useState('');
  const [companyName, setCompanyName] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [contactPhone, setContactPhone] = useState('');
  const [botcheck, setBotcheck] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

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
          fit: 'Lajes inteiras, edifícios monousuários e sedes próprias em capitais e centros empresariais consolidados.',
          liquidity: 'Procura de FIIs de lajes, family offices e investidores de renda em bairros com liquidez de locação.',
          criteria: 'Localização urbana consolidada, matrícula e Habite-se regulares e uso corporativo contínuo.',
        },
        {
          icon: Warehouse,
          title: 'Galpões logísticos e centros de distribuição',
          fit: 'CDs próprios, operações de cross-docking e galpões em rodovias ou anéis metropolitanos.',
          liquidity: 'Forte demanda de fundos imobiliários logísticos em busca de contratos atípicos de longo prazo.',
          criteria: 'Acesso direto às rodovias, docas, pé-direito funcional, pátio de manobra e AVCB válido.',
        },
        {
          icon: Factory,
          title: 'Fábricas e plantas industriais',
          fit: 'Unidades fabris em atividade que concentram grande parte do patrimônio da empresa em terreno e construção.',
          liquidity: 'FIIs industriais e investidores patrimoniais com mandato para contratos geralmente de 10 a 20 anos.',
          criteria: 'Histórico operacional consistente, licenças ambientais em dia e possibilidade real de reuso do imóvel.',
        },
        {
          icon: Store,
          title: 'Imóveis comerciais consolidados',
          fit: 'Lojas de rua, supermercados, hospitais, clínicas, faculdades, escolas e concessionárias em pontos maduros.',
          liquidity: 'FIIs de renda urbana e investidores interessados em aluguel mensal corrigido pelo IPCA.',
          criteria: 'Ponto comercial de boa liquidez, facilidade de nova locação no futuro e operação já estabelecida.',
        },
      ]
    : [
        {
          icon: Building2,
          title: 'Corporate headquarters and office buildings',
          fit: 'Full floorplates, single-tenant towers, and owned offices in established business districts.',
          liquidity: 'Active demand from office REITs (FIIs), family offices, and income buyers in liquid submarkets.',
          criteria: 'Solid urban location, clean title and occupancy permits, and ongoing corporate use.',
        },
        {
          icon: Warehouse,
          title: 'Logistics warehouses and distribution centers',
          fit: 'Owned fulfillment centers, cross-docking hubs, and warehouses along primary highway corridors.',
          liquidity: 'Strong appetite from Brazilian logistics FIIs looking for long atypical leases.',
          criteria: 'Direct highway access, loading docks, practical clear height, truck court, and valid fire permit.',
        },
        {
          icon: Factory,
          title: 'Factories and industrial plants',
          fit: 'Operating manufacturing sites where significant company equity sits locked in land and buildings.',
          liquidity: 'Industrial FIIs and institutional buyers focused on leases typically spanning 10 to 20 years.',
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

  const evaluationCriteria = isPt
    ? [
        {
          label: '01 · Valor de mercado e liquidez de relocação',
          title: 'Preço lastreado no imóvel real, sem inflar o aluguel',
          desc: 'O comprador analisa laudo técnico, vendas recentes da região e o valor de locação caso precise realugar o imóvel no futuro. Inflar o aluguel só para empurrar o preço de venda para cima costuma travar o crédito e afastar fundos imobiliários.',
        },
        {
          label: '02 · Crédito do ocupante e cap rate',
          title: 'Aluguel mensal compatível com o EBITDA da empresa',
          desc: 'Investidores verificam balanço, faturamento e geração de caixa para confirmar que o aluguel cabe com folga na operação. Quanto mais sólido o crédito da empresa e melhor o ponto do imóvel, menor tende a ser o cap rate exigido.',
        },
        {
          label: '03 · Regularidade jurídica, técnica e ambiental',
          title: 'Matrícula, Habite-se, AVCB e licenças sem pendências graves',
          desc: 'Na análise inicial conferimos matrícula atualizada, área averbada, Habite-se, AVCB e situação ambiental. Pendências simples podem ser tratadas antes da escritura; passivos ambientais abertos ou restrições graves de matrícula reduzem a liquidez.',
        },
        {
          label: '04 · Contrato atípico, imposto e contabilidade',
          title: 'Art. 54-A, ganho de capital e reflexo no CPC 06 / IFRS 16',
          desc: 'A venda com locação de volta usa contrato atípico (Lei 8.245/91, Art. 54-A), geralmente de 5 a 20 anos, corrigido pelo IPCA, podendo prever opção de recompra (buyback). Antes de assinar, a conta precisa incluir imposto sobre ganho de capital, dedução do aluguel no Lucro Real e reconhecimento contábil pelo CPC 06 / IFRS 16.',
        },
      ]
    : [
        {
          label: '01 · Market value and re-leasing liquidity',
          title: 'Pricing anchored in real property value, not inflated rent',
          desc: 'Buyers check technical appraisals, closed local comps, and re-leasing demand in case the tenant leaves later. Inflating rent just to push up the sale price weakens credit comfort and turns institutional funds away.',
        },
        {
          label: '02 · Tenant credit and cap rate',
          title: 'Monthly rent backed by healthy EBITDA coverage',
          desc: 'Investors inspect financial statements, revenue stability, and cash generation to verify rent fits comfortably. Stronger tenant credit and prime locations generally support tighter cap rates.',
        },
        {
          label: '03 · Legal, technical, and environmental standing',
          title: 'Clean title, occupancy permits, fire code, and environmental status',
          desc: 'We review title records, registered built area, Habite-se, fire permits (AVCB), and environmental standing early. Minor items can be fixed before closing, while open environmental liabilities or title blocks restrict buyer appetite.',
        },
        {
          label: '04 · Atypical lease, tax, and accounting',
          title: 'Art. 54-A terms, capital gains tax, and IFRS 16 / CPC 06',
          desc: 'Real estate SLB uses an atypical lease (Law 8,245/91, Art. 54-A), typically for 5 to 20 years, indexed to IPCA, with an optional buyback clause. Before committing, companies must model capital gains tax, OPEX deductibility under Lucro Real, and lease-liability accounting under IFRS 16 / CPC 06.',
        },
      ];

  const comparisonRows = isPt
    ? [
        {
          criteria: 'Propriedade do imóvel',
          slb: 'A propriedade passa ao comprador na escritura. O contrato pode incluir direito de preferência e opção de recompra (buyback) com regra clara de preço.',
          debt: 'O imóvel continua no nome da empresa, mas fica gravado em alienação fiduciária como garantia até a quitação total do empréstimo.',
        },
        {
          criteria: 'Caixa liberado na operação',
          slb: 'Até 100% do valor de mercado do imóvel à vista na assinatura, descontados custos de transação e eventual imposto sobre ganho de capital.',
          debt: 'Em geral libera de 50% a 70% do valor avaliado (limite de garantia / LTV) e consome limites de crédito nos bancos.',
        },
        {
          criteria: 'Aluguel futuro vs. parcela',
          slb: 'Cria compromisso mensal de aluguel corrigido anualmente pelo IPCA (formato triple-net, com IPTU, seguro e manutenção sob responsabilidade do ocupante).',
          debt: 'Exige pagamento mensal de amortização do principal mais juros (CDI ou IPCA), com peso maior no fluxo de caixa nos primeiros anos.',
        },
        {
          criteria: 'Prazo e previsibilidade',
          slb: 'Contrato atípico geralmente de 5 a 20 anos (Art. 54-A), sem ação revisional durante a vigência e com cláusula de vigência averbável na matrícula.',
          debt: 'Prazos costumam ser mais curtos e sujeitos a covenants financeiros, renovação de limites ou exigência de garantias adicionais.',
        },
        {
          criteria: 'Tratamento fiscal e contábil',
          slb: 'No Lucro Real, o aluguel entra como despesa operacional dedutível (IRPJ/CSLL). No balanço, exige registro de direito de uso e passivo de arrendamento (CPC 06 / IFRS 16).',
          debt: 'Apenas os juros geram dedução fiscal; a amortização do principal não deduz e entra integralmente como dívida financeira no balanço.',
        },
        {
          criteria: 'Principais riscos',
          slb: 'Imposto sobre ganho de capital na venda, perda de eventual valorização futura do imóvel e multa vinculada ao saldo restante em caso de saída antecipada.',
          debt: 'Risco de execução da garantia em atraso, travamento de linhas bancárias para capital de giro e pressão de taxas de juros elevadas.',
        },
      ]
    : [
        {
          criteria: 'Property ownership',
          slb: 'Ownership transfers to the buyer at closing. The lease can include statutory right of first refusal and an agreed buyback option.',
          debt: 'The company keeps legal title, but the property sits under fiduciary lien as collateral until the loan is fully repaid.',
        },
        {
          criteria: 'Cash unlocked at closing',
          slb: 'Up to 100% of market value paid in cash at closing, net of transaction costs and applicable capital gains tax.',
          debt: 'Usually releases 50% to 70% of appraised value (LTV cap) and uses up available bank credit lines.',
        },
        {
          criteria: 'Future rent vs. debt service',
          slb: 'Creates a long-term monthly rent obligation adjusted annually by IPCA (triple-net: tenant pays property tax, insurance, and upkeep).',
          debt: 'Requires monthly principal amortization plus interest (CDI or IPCA), creating heavier cash-flow pressure early on.',
        },
        {
          criteria: 'Term and predictability',
          slb: 'Atypical lease typically spanning 5 to 20 years (Art. 54-A) without judicial rent resets, with continuity registrable on property title.',
          debt: 'Typically shorter maturities subject to financial covenants, credit-line renewals, or extra collateral requests.',
        },
        {
          criteria: 'Tax and accounting impact',
          slb: 'Under Lucro Real, rent is deductible as OPEX. On financial statements, the lease creates a right-of-use asset and lease liability (IFRS 16 / CPC 06).',
          debt: 'Only interest is tax-deductible; principal repayments are non-deductible and sit directly as bank debt.',
        },
        {
          criteria: 'Main risks',
          slb: 'Capital gains tax on sale, giving up future real estate appreciation, and early-termination penalties tied to the remaining term.',
          debt: 'Collateral foreclosure risk on default, reduced bank borrowing capacity for working capital, and high interest-rate exposure.',
        },
      ];

  const phases = isPt
    ? [
        {
          step: '01',
          title: 'Análise preliminar do imóvel',
          desc: 'Conferimos localização, metragem, matrícula, faixa de valor de mercado e capacidade de pagamento para testar se a venda com locação de volta faz sentido.',
        },
        {
          step: '02',
          title: 'Estrutura do contrato e premissas',
          desc: 'Definimos aluguel sustentável, prazo geralmente de 5 a 20 anos, reajuste pelo IPCA, garantias e eventual opção de recompra, alinhando a conta com o jurídico e a contabilidade da empresa.',
        },
        {
          step: '03',
          title: 'Teaser cego e abordagem sob NDA',
          desc: 'Preparamos o material técnico sem expor o nome da empresa e apresentamos a operação sob acordo de confidencialidade a FIIs, gestoras e investidores aderentes ao ativo.',
        },
        {
          step: '04',
          title: 'Propostas (LOI) e due diligence',
          desc: 'Comparamos propostas lado a lado em preço, cap rate e garantias, e coordenamos a auditoria imobiliária, jurídica, técnica e ambiental com os advogados das partes.',
        },
        {
          step: '05',
          title: 'Escritura e locação simultâneas',
          desc: 'A venda e o contrato atípico são assinados no mesmo ato, com averbação da vigência na matrícula. O caixa entra na conta e a empresa segue trabalhando no imóvel.',
        },
      ]
    : [
        {
          step: '01',
          title: 'Preliminary property review',
          desc: 'We check location, size, title records, market value range, and rent coverage to test whether selling and leasing back makes sense.',
        },
        {
          step: '02',
          title: 'Lease structure and assumptions',
          desc: 'We set sustainable monthly rent, a term typically ranging from 5 to 20 years, IPCA adjustment, guarantees, and optional buyback terms alongside your legal and tax advisors.',
        },
        {
          step: '03',
          title: 'Blind teaser and NDA outreach',
          desc: 'We prepare an anonymized technical package and approach FIIs, fund managers, and institutional buyers strictly under NDA.',
        },
        {
          step: '04',
          title: 'Binding offers (LOI) and due diligence',
          desc: 'We compare offers side by side on price, cap rate, and security, and coordinate title, legal, technical, and environmental due diligence.',
        },
        {
          step: '05',
          title: 'Simultaneous deed and lease closing',
          desc: 'Sale deed and atypical lease are signed together with title registration. Net proceeds reach your account while daily operations continue.',
        },
      ];

  const risksAndMitigations = isPt
    ? [
        {
          risk: 'Segurança de permanência se o comprador revender o imóvel',
          mitigation:
            'O contrato atípico (Art. 54-A) leva cláusula de vigência averbada na matrícula do imóvel. Mesmo se o fundo vender o prédio no futuro, o novo dono precisa respeitar o prazo combinado.',
        },
        {
          risk: 'Aluguel mensal pesado demais para a margem futura',
          mitigation:
            'Calibramos o aluguel dentro dos valores reais da região e da folga de EBITDA da empresa, sem inflar o valor de venda às custas de um aluguel caro nos anos seguintes.',
        },
        {
          risk: 'Imposto sobre ganho de capital e reflexo contábil',
          mitigation:
            'Antes de assinar qualquer proposta vinculante, a empresa valida com sua contabilidade o ganho de capital na venda, a dedução no Lucro Real e o registro no balanço pelo CPC 06 / IFRS 16.',
        },
        {
          risk: 'Despesas de manutenção, seguro e benfeitorias',
          mitigation:
            'O contrato define de forma clara o formato triple-net (IPTU, seguro patrimonial e manutenção rotineira) e as regras para reformas ou ampliações feitas pelo ocupante.',
        },
        {
          risk: 'Perder o controle sobre um imóvel importante no longo prazo',
          mitigation:
            'Além do direito de preferência legal, negociamos quando viável uma cláusula de opção de recompra (buyback) com critério objetivo de preço e janela de exercício.',
        },
      ]
    : [
        {
          risk: 'Occupancy protection if the buyer later sells the building',
          mitigation:
            'The atypical lease (Art. 54-A) includes a continuity clause registered on property title, binding future owners through the agreed lease term.',
        },
        {
          risk: 'Monthly rent weighing down future operating margins',
          mitigation:
            'We anchor rent to real local lease comps and conservative EBITDA coverage rather than inflating the sale price with unsustainable rent.',
        },
        {
          risk: 'Capital gains tax and balance-sheet treatment',
          mitigation:
            'Before any binding offer, your tax and accounting teams model capital gains tax, Lucro Real deductibility, and IFRS 16 / CPC 06 lease recognition.',
        },
        {
          risk: 'Unclear split on repairs, insurance, and improvements',
          mitigation:
            'The contract spells out triple-net duties (property tax, insurance, routine upkeep) and clear rules for tenant improvements or expansions.',
        },
        {
          risk: 'Giving up long-term control of a core site',
          mitigation:
            'Alongside statutory right of first refusal, we structure an agreed buyback clause with a clear pricing formula and exercise window where feasible.',
        },
      ];

  const qualificationChecklist = isPt
    ? [
        'A empresa (ou os sócios / holding patrimonial) já é dona do imóvel onde opera.',
        'O ativo é sede corporativa, galpão logístico, fábrica ou ponto comercial consolidado.',
        'A matrícula está regular, ou possui pendências simples que podem ser resolvidas antes da escritura.',
        'A empresa pretende continuar no endereço por um prazo longo (geralmente de 5 a 20 anos).',
        'Existe um uso claro para o caixa: expansão, máquinas, novas unidades, M&A ou quitação de dívida cara.',
      ]
    : [
        'The company (or its holding/shareholders) owns the building where it operates.',
        'The property is an office headquarters, warehouse, factory, or established commercial site.',
        'Property title and permits are clean, or have minor items that can be fixed before closing.',
        'The company plans to keep operating at the address over a long term (typically 5 to 20 years).',
        'There is a clear plan for the cash: expansion, machinery, new branches, M&A, or paying down expensive debt.',
      ];

  const initialReviewInputs = isPt
    ? [
        {
          title: 'Localização e tipo de imóvel',
          desc: 'Cidade, bairro ou eixo rodoviário e uso atual: escritório, galpão logístico, indústria ou ponto comercial.',
        },
        {
          title: 'Área aproximada e especificações',
          desc: 'Tamanho do terreno e área construída em m², além de docas, pé-direito, vagas ou características relevantes.',
        },
        {
          title: 'Matrícula, IPTU ou faixa de valor estimada',
          desc: 'Não precisa de laudo pronto para começar; uma referência inicial já permite calibrar o estudo preliminar.',
        },
        {
          title: 'Prazo de locação e destino do capital',
          desc: 'Horizonte desejado (geralmente de 5 a 20 anos), interesse em opção de recompra e objetivo principal do caixa.',
        },
        {
          title: 'Perfil da empresa ocupante',
          desc: 'Setor de atuação, tempo de operação e porte aproximado para filtrar FIIs e investidores aderentes.',
        },
      ]
    : [
        {
          title: 'Location and property profile',
          desc: 'City, district, or highway corridor and current use: office, warehouse, plant, or retail.',
        },
        {
          title: 'Approximate area and specs',
          desc: 'Land and built area (sqm), plus loading docks, clear height, parking, or key technical features.',
        },
        {
          title: 'Title deed, tax bill, or rough value range',
          desc: 'You do not need a finished appraisal to start; a rough reference is enough for a preliminary check.',
        },
        {
          title: 'Lease horizon and use of proceeds',
          desc: 'Target lease term (typically 5 to 20 years), interest in a buyback clause, and main goal for the liquidity.',
        },
        {
          title: 'Tenant company profile',
          desc: 'Industry, years in business, and approximate size to match suitable FIIs and institutional buyers.',
        },
      ];

  const faqs = isPt
    ? [
        {
          question: 'O que é Sale and Leaseback imobiliário?',
          answer:
            'Sale and Leaseback imobiliário (ou SLB) é a venda do imóvel próprio com locação de volta no mesmo ato. A empresa vende a sede, o galpão, a fábrica ou a loja para um fundo imobiliário ou investidor e assina, na mesma escritura, um contrato atípico de locação, geralmente de 5 a 20 anos, para seguir trabalhando no local sem interromper a operação.',
        },
        {
          question: 'Qual é a diferença entre Sale & Leaseback e financiamento bancário?',
          answer:
            'No financiamento com garantia real, o imóvel continua com a empresa sob alienação fiduciária, o banco costuma liberar 50% a 70% do valor avaliado e a operação consome limites de crédito. No Sale & Leaseback, a propriedade passa ao comprador, o caixa liberado pode chegar a 100% do valor de mercado e o pagamento passa a ser um aluguel mensal corrigido pelo IPCA, dedutível no Lucro Real.',
        },
        {
          question: 'Sale & Leaseback é o mesmo que aluguel comum ou leasing de equipamentos?',
          answer:
            'Não. No aluguel comercial comum, o contrato segue regras típicas de locação e revisão judicial. No leasing financeiro de veículos ou máquinas, aplica-se a legislação de arrendamento mercantil. Já o Sale & Leaseback imobiliário usa contrato atípico de locação previsto no Art. 54-A da Lei 8.245/91, com prazo longo, renúncia à ação revisional e possibilidade de cláusula de recompra.',
        },
        {
          question: 'Como o preço de venda e o aluguel mensal são definidos?',
          answer:
            'A conta cruza o valor de mercado do imóvel (laudo técnico e negócios comparáveis da região), o cap rate exigido pelo comprador conforme o risco do imóvel e do inquilino, e a capacidade do caixa da empresa pagar esse aluguel com folga. A referência de mercado é Preço de Venda = Aluguel Anual / Cap Rate.',
        },
        {
          question: 'Quando o Sale & Leaseback vale a pena e quando não compensa?',
          answer:
            'Costuma compensar quando a empresa consegue investir o caixa em expansão, maquinário, novas unidades ou quitação de dívidas caras com retorno acima do custo implícito do aluguel. Pode não compensar quando o imposto sobre ganho de capital na venda é muito alto ou quando a empresa já tem crédito bancário ou CRI mais barato sem abrir mão da propriedade.',
        },
        {
          question: 'Quais pontos jurídicos e financeiros precisam ser revisados antes de assinar?',
          answer:
            'Antes de firmar qualquer proposta vinculante, a empresa deve revisar com seus advogados e contadores o cálculo do imposto sobre ganho de capital, o impacto no Lucro Real, o reconhecimento do passivo de arrendamento pelo CPC 06 / IFRS 16, as garantias locatícias, as multas de saída antecipada e a averbação da cláusula de vigência na matrícula.',
        },
        {
          question: 'É possível colocar opção de recompra (buyback) no contrato?',
          answer:
            'Sim. Quando comprador e vendedor concordam, o contrato pode incluir opção de recompra (buyback) em datas combinadas ou no término da locação, com regra objetiva de preço (como correção por IPCA ou avaliação de mercado), além do direito de preferência caso o comprador decida vender o imóvel antes.',
        },
        {
          question: 'Quanto tempo leva para fechar e como funciona o sigilo?',
          answer:
            'Uma operação bem organizada costuma levar de 60 a 120 dias entre a análise preliminar e a escritura, dependendo da regularidade documental do imóvel e da due diligence. Todo o contato com FIIs e investidores começa com teaser cego e só avança com identificação sob acordo de confidencialidade (NDA).',
        },
      ]
    : [
        {
          question: 'What is corporate real estate Sale and Leaseback?',
          answer:
            'Real estate Sale and Leaseback (SLB) means selling an owned operating property and leasing it back at the exact same closing. The company sells its office, warehouse, plant, or retail site to a REIT or investor and signs an atypical lease on the spot, typically for 5 to 20 years, so operations continue uninterrupted.',
        },
        {
          question: 'How does Sale & Leaseback differ from traditional bank financing?',
          answer:
            'In secured bank financing, the company keeps ownership under a fiduciary lien, typically borrows 50% to 70% of appraised value, and consumes bank credit lines. In Sale & Leaseback, ownership transfers to the buyer, proceeds can reach up to 100% of market value, and the company pays IPCA-indexed rent deductible as OPEX under Lucro Real.',
        },
        {
          question: 'Is Sale & Leaseback the same as standard renting or equipment leasing?',
          answer:
            'No. Standard commercial leases allow judicial rent revisions, and equipment leasing follows financial leasing rules. Real estate Sale & Leaseback in Brazil uses an atypical lease under Article 54-A of Law 8,245/91 with a long locked term, waiver of judicial rent resets, and an optional buyback clause.',
        },
        {
          question: 'How are sale price and monthly rent calculated?',
          answer:
            'Pricing balances three elements: real property value (appraisal and local comps), the buyer\'s required cap rate based on property and tenant risk, and healthy rent coverage against company EBITDA. The market formula is Sale Price = Annual Rent / Cap Rate.',
        },
        {
          question: 'When does Sale & Leaseback make sense, and when does it not?',
          answer:
            'It works best when deploying cash into growth, equipment, new sites, or retiring costly debt beats the implied cap rate of the lease. It may not fit when capital gains tax on the sale is too steep or when cheaper debt or a CRI issue is available without transferring ownership.',
        },
        {
          question: 'Which legal and financial points must be reviewed before signing?',
          answer:
            'Before binding execution, legal and tax advisors should confirm capital gains tax exposure, Lucro Real deductibility, IFRS 16 / CPC 06 lease-liability accounting, lease guarantees, early-exit penalties, and title registration of the continuity clause.',
        },
        {
          question: 'Can the contract include a buyback option?',
          answer:
            'Yes. When both sides align on it, the lease can include a buyback clause exercisable at agreed dates or at maturity using a clear pricing formula, alongside statutory right of first refusal if the buyer sells the asset earlier.',
        },
        {
          question: 'How long does closing take, and how is confidentiality handled?',
          answer:
            'Most deals close in 60 to 120 days from preliminary review to deed signing, depending on title standing and due diligence pace. Investor outreach starts with a blind teaser and only shares identity under NDA.',
        },
      ];

  const checkedCount = checkedCriteria.filter(Boolean).length;

  const whatsappText = encodeURIComponent(
    isPt
      ? 'Olá, gostaria de solicitar uma análise preliminar confidencial de Sale & Leaseback para um imóvel próprio da nossa empresa.'
      : 'Hello, I would like to request a confidential preliminary Sale & Leaseback review for our company-owned property.'
  );

  const handlePreliminarySubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (botcheck.trim()) return;
    if (!contactName.trim() || !contactEmail.trim() || !cityRegion.trim()) return;

    setIsSubmitting(true);
    setSubmitStatus('idle');

    const assetLabels: Record<string, string> = {
      'galpao-logistico': isPt ? 'Galpão logístico / CD' : 'Logistics warehouse / DC',
      'sede-escritorio': isPt ? 'Sede corporativa / Escritório' : 'Corporate office / HQ',
      'fabrica-industria': isPt ? 'Fábrica / Planta industrial' : 'Factory / Industrial plant',
      'comercial-varejo': isPt ? 'Imóvel comercial / Varejo / Saúde / Ensino' : 'Commercial / Retail / Healthcare',
    };

    const result = await submitLead({
      source: 'contact_form',
      subject: `[Sale & Leaseback] Análise Preliminar - ${cityRegion.trim()}`,
      replyTo: contactEmail.trim(),
      botcheck,
      lead: {
        name: contactName.trim(),
        email: contactEmail.trim(),
        company: companyName.trim() || undefined,
        phone: contactPhone.trim() || undefined,
      },
      fields: {
        'Serviço': 'Sale & Leaseback (Análise Preliminar)',
        'Tipo de Imóvel': assetLabels[assetType] || assetType,
        'Cidade / Região': cityRegion.trim(),
        'Área ou Valor Estimado': estimatedSizeOrValue.trim() || 'Não informado',
        'Prazo de Locação Desejado': desiredTerm,
        'Checklist de Aderência': `${checkedCount}/${qualificationChecklist.length} itens marcados`,
      },
      metadata: {
        mandateType: 'sale-and-leaseback',
        assetType,
        desiredTerm,
        checkedCount,
      },
    });

    setIsSubmitting(false);

    if (result.ok) {
      setSubmitStatus('success');
      trackLeadEvent({
        method: 'contact_form',
        mandateType: 'sale-and-leaseback',
        deliveryChannel: result.deliveryChannel,
      });
    } else {
      setSubmitStatus('error');
    }
  };

  const schemaJson = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Service',
        '@id': 'https://octis.com.br/servicos/sale-and-leaseback#service',
        name: isPt
          ? 'Sale and Leaseback Imobiliário (SLB) no Brasil'
          : 'Corporate Real Estate Sale and Leaseback (SLB) in Brazil',
        alternateName: [
          'Sale and Leaseback',
          'Sale & Leaseback',
          'Sale Leaseback Imobiliário',
          'Venda do Imóvel com Locação de Volta',
          'SLB Imobiliário',
        ],
        serviceType: 'Sale & Leaseback Imobiliário',
        provider: {
          '@type': 'RealEstateAgent',
          '@id': 'https://octis.com.br/#organization',
          name: 'Octis Real Estate',
          url: 'https://octis.com.br',
          telephone: '+55-11-99541-8189',
        },
        description: isPt
          ? 'Assessoria de Sale and Leaseback imobiliário para empresas que buscam liquidez com a venda do imóvel próprio e locação de volta, geralmente por 5 a 20 anos.'
          : 'Corporate real estate Sale and Leaseback advisory in Brazil for companies unlocking liquidity from owned offices, warehouses, industrial plants, and commercial properties.',
        areaServed: {
          '@type': 'Country',
          name: 'Brasil',
        },
        url: 'https://octis.com.br/servicos/sale-and-leaseback',
      },
      {
        '@type': 'HowTo',
        '@id': 'https://octis.com.br/servicos/sale-and-leaseback#howto',
        name: isPt
          ? 'Etapas de uma Operação de Sale and Leaseback Imobiliário'
          : 'Stages of a Corporate Sale and Leaseback Transaction',
        description: isPt
          ? 'Passo a passo da venda do imóvel com locação de volta, da análise preliminar até a escritura e o contrato atípico simultâneos.'
          : 'Step-by-step Sale and Leaseback process from preliminary property review through simultaneous deed and lease closing.',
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
        titlePt="Sale and Leaseback Imobiliário: Análise Preliminar | Octis"
        titleEn="Corporate Sale and Leaseback in Brazil | Octis Real Estate"
        descriptionPt="Sale and Leaseback imobiliário: venda do imóvel com locação de volta. Veja ativos aceitos, riscos, prazos e solicite uma análise preliminar."
        descriptionEn="Corporate Sale and Leaseback in Brazil: sell owned property and lease it back. See eligible assets, risks, terms, and request a first review."
        path="/servicos/sale-and-leaseback"
        ogImage="/images/octis-real-estate-escritorios-corporativos-sao-paulo.jpg"
        ogImageAlt={
          isPt
            ? 'Sale and Leaseback imobiliário de escritórios, galpões logísticos e fábricas no Brasil | Octis Real Estate'
            : 'Corporate Sale and Leaseback of offices, warehouses, and plants in Brazil | Octis Real Estate'
        }
        schemaJson={schemaJson}
      />

      {/* Hero Section */}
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
            <span className="text-[#0a1d37] font-semibold">Sale &amp; Leaseback</span>
          </nav>

          {/* Kicker */}
          <div className="inline-flex items-center gap-2 text-[#0a1d37] uppercase tracking-widest text-xs font-semibold mb-4">
            <span className="w-1.5 h-1.5 bg-[#c59b27]" />
            <span>
              {isPt
                ? 'Sale & Leaseback Imobiliário · Assessoria para Empresas'
                : 'Corporate Real Estate Sale & Leaseback Advisory'}
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-8">
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-serif text-gray-900 mb-6 leading-tight font-normal max-w-3xl">
                {isPt ? (
                  <>
                    Sale &amp; Leaseback Imobiliário:{' '}
                    <span className="text-[#0a1d37] italic">
                      Libere Caixa com Seu Imóvel Próprio Sem Sair do Endereço
                    </span>
                  </>
                ) : (
                  <>
                    Corporate Sale &amp; Leaseback:{' '}
                    <span className="text-[#0a1d37] italic">
                      Unlock Cash From Owned Real Estate Without Moving Out
                    </span>
                  </>
                )}
              </h1>

              {/* Direct Executive Answer Box */}
              <div id="como-funciona" className="bg-white border border-gray-200 p-6 md:p-7 mb-6 scroll-mt-24">
                <h2 className="text-xs uppercase tracking-widest font-semibold text-[#0a1d37] mb-2">
                  {isPt
                    ? 'Venda do imóvel com locação de volta: como funciona na prática'
                    : 'Selling and leasing back: how it works in practice'}
                </h2>
                <p className="text-sm sm:text-base text-gray-700 font-light leading-relaxed">
                  {isPt
                    ? 'No Sale & Leaseback imobiliário (SLB), a empresa vende a sede corporativa, o galpão, a fábrica ou o ponto comercial próprio para um fundo imobiliário (FII) ou investidor e assina, na mesma escritura, um contrato atípico de locação, geralmente de 5 a 20 anos. O caixa entra à vista para financiar expansão ou reduzir dívidas caras, enquanto a operação continua no mesmo imóvel.'
                    : 'In corporate real estate Sale & Leaseback (SLB), a company sells its owned office, warehouse, plant, or retail property to a REIT (FII) or institutional buyer and signs an atypical lease at the same closing, typically for 5 to 20 years. Cash enters the balance sheet for growth or debt reduction while operations remain at the address.'}
                </p>
              </div>

              {/* Jump Links */}
              <div className="flex flex-wrap gap-2 mb-7 text-[11px] font-medium text-gray-600">
                <a
                  href="#ativos-elegiveis"
                  className="px-3 py-1.5 bg-white border border-gray-200 hover:border-[#0a1d37] hover:text-[#0a1d37] transition-colors"
                >
                  {isPt ? 'Ativos avaliados' : 'Eligible assets'}
                </a>
                <a
                  href="#criterios-analise"
                  className="px-3 py-1.5 bg-white border border-gray-200 hover:border-[#0a1d37] hover:text-[#0a1d37] transition-colors"
                >
                  {isPt ? 'Critérios de análise' : 'Evaluation criteria'}
                </a>
                <a
                  href="#slb-vs-financiamento"
                  className="px-3 py-1.5 bg-white border border-gray-200 hover:border-[#0a1d37] hover:text-[#0a1d37] transition-colors"
                >
                  {isPt ? 'SLB vs. Financiamento' : 'SLB vs. Financing'}
                </a>
                <a
                  href="#etapas"
                  className="px-3 py-1.5 bg-white border border-gray-200 hover:border-[#0a1d37] hover:text-[#0a1d37] transition-colors"
                >
                  {isPt ? 'Etapas da operação' : 'Stages'}
                </a>
                <a
                  href="#analise-preliminar"
                  className="px-3 py-1.5 bg-white border border-gray-200 hover:border-[#0a1d37] hover:text-[#0a1d37] transition-colors"
                >
                  {isPt ? 'Solicitar análise preliminar' : 'Preliminary review'}
                </a>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 items-stretch sm:items-center">
                <a
                  href="#analise-preliminar"
                  className="px-7 py-3.5 bg-[#0a1d37] text-white hover:bg-[#081528] font-semibold text-xs uppercase tracking-wider inline-flex items-center justify-center gap-2 transition-colors whitespace-nowrap shrink-0"
                >
                  {isPt ? 'Solicitar Análise Preliminar' : 'Request Preliminary Review'}{' '}
                  <ArrowRight className="w-4 h-4" />
                </a>
                <a
                  href={`https://wa.me/5511995418189?text=${whatsappText}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() =>
                    trackLeadEvent({
                      method: 'whatsapp',
                      mandateType: 'sale-and-leaseback',
                      linkUrl: `https://wa.me/5511995418189?text=${whatsappText}`,
                    })
                  }
                  className="px-6 py-3.5 bg-white border border-gray-300 text-gray-800 hover:border-gray-900 font-semibold text-xs uppercase tracking-wider inline-flex items-center justify-center gap-2 transition-colors whitespace-nowrap shrink-0"
                >
                  <PhoneCall className="w-4 h-4 text-[#c59b27]" />
                  {isPt ? 'Falar por WhatsApp' : 'Chat on WhatsApp'}
                </a>
                <a
                  href="#slb-vs-financiamento"
                  className="px-5 py-3.5 text-[#0a1d37] hover:text-[#c59b27] font-semibold text-xs uppercase tracking-wider inline-flex items-center justify-center gap-1.5 transition-colors whitespace-nowrap shrink-0"
                >
                  {isPt ? 'Comparar com Financiamento' : 'Compare With Debt'}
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
                    {isPt ? 'Estruturação em Sigilo' : 'Confidential Advisory'}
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
                      ? 'Contratos atípicos geralmente de 5 a 20 anos (Art. 54-A da Lei 8.245/91)'
                      : 'Atypical leases typically spanning 5 to 20 years (Law 8,245/91, Art. 54-A)'}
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
                      ? 'Abordagem direta a FIIs, gestoras e family offices sob NDA'
                      : 'Direct placement with FIIs, fund managers, and family offices under NDA'}
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-[#c59b27] shrink-0 mt-0.5" />
                  <span>
                    {isPt
                      ? 'Alinhamento com revisão jurídica, tributária e contábil (CPC 06 / IFRS 16)'
                      : 'Aligned with legal, tax, and accounting review (IFRS 16 / CPC 06)'}
                  </span>
                </li>
              </ul>
              <div className="mt-5 pt-4 border-t border-gray-100 text-[11px] text-gray-500 font-light leading-relaxed">
                {isPt
                  ? 'Referências de operações sigilosas são apresentadas apenas em reunião mediante NDA, quando autorizadas pelas partes.'
                  : 'References to confidential transactions are shared only in private NDA meetings when authorized by the parties.'}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 1: Quais Ativos Podem Ser Avaliados */}
      <section id="ativos-elegiveis" className="py-16 md:py-22 bg-white border-b border-gray-200 scroll-mt-24">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="max-w-3xl mb-12">
            <div className="inline-flex items-center gap-2 text-[#0a1d37] uppercase tracking-widest text-xs font-semibold mb-3">
              <span className="w-1.5 h-1.5 bg-[#c59b27]" />
              {isPt ? 'Ativos Avaliados' : 'Eligible Assets'}
            </div>
            <h2 className="text-3xl sm:text-4xl font-serif text-gray-900 mb-4 font-normal">
              {isPt
                ? 'Quais imóveis podem entrar em uma operação de Sale & Leaseback?'
                : 'Which properties can be evaluated for Sale & Leaseback?'}
            </h2>
            <p className="text-gray-600 text-sm sm:text-base font-light leading-relaxed">
              {isPt
                ? 'Compradores institucionais olham primeiro para imóveis próprios já em atividade, bem localizados, com documentação regular e demanda real de relocação. Imóveis muito específicos sem uso alternativo ou com pendências ambientais e registrais graves costumam exigir ajuste prévio ou outra linha de capital.'
                : 'Institutional buyers look first at owned operating properties in liquid districts with clean permits and practical re-leasing demand. Highly specialized facilities with no alternative use or open environmental liabilities usually need prior remediation or a different funding route.'}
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
                        {isPt ? 'O Que Mais Pesa na Avaliação' : 'Key Screening Points'}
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

      {/* Section 2: Critérios de Análise + Comparativo SLB vs. Financiamento Tradicional */}
      <section id="criterios-analise" className="py-16 md:py-22 bg-[#f8fafc] border-b border-gray-200 scroll-mt-24">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="max-w-3xl mb-12">
            <div className="inline-flex items-center gap-2 text-[#0a1d37] uppercase tracking-widest text-xs font-semibold mb-3">
              <span className="w-1.5 h-1.5 bg-[#c59b27]" />
              {isPt ? 'Critérios de Análise' : 'Evaluation Criteria'}
            </div>
            <h2 className="text-3xl sm:text-4xl font-serif text-gray-900 mb-4 font-normal">
              {isPt
                ? 'O que compradores e fundos olham antes de precificar o ativo'
                : 'What buyers and funds check before pricing the property'}
            </h2>
            <p className="text-gray-600 text-sm sm:text-base font-light leading-relaxed">
              {isPt
                ? 'A operação só fecha em boas condições quando preço de venda, aluguel mensal, crédito do ocupante e situação documental caminham juntos.'
                : 'A transaction closes on solid terms only when sale price, monthly rent, tenant credit, and property documentation align.'}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16">
            {evaluationCriteria.map((item, idx) => (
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

          {/* Comparison Table: Sale & Leaseback vs. Financiamento Tradicional */}
          <div id="slb-vs-financiamento" className="max-w-6xl mx-auto scroll-mt-24">
            <div className="mb-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <span className="text-[11px] uppercase tracking-wider font-semibold text-[#0a1d37] block mb-1">
                  {isPt ? 'Comparativo para Decisores' : 'Decision-Maker Comparison'}
                </span>
                <h2 className="text-2xl sm:text-3xl font-serif text-gray-900 font-normal">
                  {isPt
                    ? 'Sale & Leaseback vs. financiamento bancário tradicional'
                    : 'Sale & Leaseback vs. traditional bank financing'}
                </h2>
              </div>
              <Link
                to="/servicos/funding-imobiliario-antecipacao-recebiveis-cri"
                className="text-xs font-semibold uppercase tracking-wider text-[#0a1d37] hover:text-[#c59b27] inline-flex items-center gap-1.5 transition-colors shrink-0"
              >
                {isPt ? 'Comparar também com Funding via CRI' : 'Compare With CRI Funding'}{' '}
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="overflow-x-auto border border-gray-200 bg-white">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-[#0a1d37] text-white">
                    <th className="py-4 px-5 text-xs uppercase tracking-wider font-semibold w-48">
                      {isPt ? 'Ponto de Decisão' : 'Decision Factor'}
                    </th>
                    <th className="py-4 px-5 text-xs uppercase tracking-wider font-semibold">
                      {isPt ? 'Sale & Leaseback (venda com locação de volta)' : 'Sale & Leaseback (sell and lease back)'}
                    </th>
                    <th className="py-4 px-5 text-xs uppercase tracking-wider font-semibold text-gray-300">
                      {isPt ? 'Financiamento tradicional com garantia' : 'Traditional secured bank loan'}
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200 text-xs sm:text-sm">
                  {comparisonRows.map((row, idx) => (
                    <tr key={idx} className={idx % 2 === 0 ? 'bg-white' : 'bg-[#f8fafc]'}>
                      <td className="py-4 px-5 font-medium text-gray-900 align-top">
                        {row.criteria}
                      </td>
                      <td className="py-4 px-5 text-gray-800 font-light align-top leading-relaxed">
                        {row.slb}
                      </td>
                      <td className="py-4 px-5 text-gray-600 font-light align-top leading-relaxed">
                        {row.debt}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Mandatory Legal & Financial Review Callout */}
            <div className="mt-6 bg-white border border-gray-200 border-l-4 border-l-[#0a1d37] p-6 flex items-start gap-4">
              <Scale className="w-5 h-5 text-[#c59b27] shrink-0 mt-0.5" />
              <div>
                <h3 className="text-sm sm:text-base font-serif text-gray-900 font-normal mb-1">
                  {isPt
                    ? 'Nota obrigatória de revisão jurídica e financeira'
                    : 'Required legal and financial review note'}
                </h3>
                <p className="text-xs sm:text-sm text-gray-600 font-light leading-relaxed">
                  {isPt
                    ? 'Cada empresa tem um custo tributário e uma estrutura societária diferentes. Antes de assinar qualquer proposta vinculante de Sale & Leaseback, o cálculo do ganho de capital, o efeito no Lucro Real ou Lucro Presumido, o enquadramento contábil no CPC 06 / IFRS 16, as garantias locatícias e a averbação da vigência na matrícula devem ser validados pelos assessores jurídicos e contábeis da empresa.'
                    : 'Tax exposure and balance-sheet impact vary by company. Before signing any binding Sale & Leaseback document, capital gains tax, Lucro Real deductibility, IFRS 16 / CPC 06 accounting, lease guarantees, and title registration must be validated with your legal and accounting counsel.'}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: Etapas da Operação (Matched to HowTo JSON-LD) */}
      <section id="etapas" className="py-16 md:py-22 bg-white border-b border-gray-200 scroll-mt-24">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="max-w-3xl mb-12">
            <div className="inline-flex items-center gap-2 text-[#0a1d37] uppercase tracking-widest text-xs font-semibold mb-3">
              <span className="w-1.5 h-1.5 bg-[#c59b27]" />
              {isPt ? 'Etapas da Operação' : 'Transaction Stages'}
            </div>
            <h2 className="text-3xl sm:text-4xl font-serif text-gray-900 mb-4 font-normal">
              {isPt
                ? 'Como a operação avança da análise preliminar à escritura'
                : 'How the deal moves from preliminary review to closing'}
            </h2>
            <p className="text-gray-600 text-sm sm:text-base font-light leading-relaxed">
              {isPt
                ? 'O processo passa por cinco etapas em sigilo e costuma levar de 60 a 120 dias, conforme o estado da documentação e o ritmo da auditoria.'
                : 'The process runs through five confidential stages and typically closes in 60 to 120 days, depending on title readiness and due diligence speed.'}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-5">
            {phases.map((phase) => (
              <div key={phase.step} className="p-6 bg-[#f8fafc] border border-gray-200 flex flex-col">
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
      <section className="py-16 md:py-22 bg-[#f8fafc] border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="max-w-3xl mb-12">
            <div className="inline-flex items-center gap-2 text-[#0a1d37] uppercase tracking-widest text-xs font-semibold mb-3">
              <span className="w-1.5 h-1.5 bg-[#c59b27]" />
              {isPt ? 'Gestão de Riscos' : 'Risk Management'}
            </div>
            <h2 className="text-3xl sm:text-4xl font-serif text-gray-900 mb-4 font-normal">
              {isPt
                ? 'Principais riscos do Sale & Leaseback e como tratar cada ponto'
                : 'Main Sale & Leaseback risks and how to address each one'}
            </h2>
            <p className="text-gray-600 text-sm sm:text-base font-light leading-relaxed">
              {isPt
                ? 'Vender um imóvel onde a empresa trabalha exige conta fria. Antes de decidir, sócios e diretoria precisam enxergar os compromissos de longo prazo sem filtro.'
                : 'Selling an operating facility calls for clear math. Before deciding, owners and boards need an honest view of long-term obligations.'}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {risksAndMitigations.map((item, idx) => (
              <div key={idx} className="p-6 bg-white border border-gray-200 flex flex-col justify-between">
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

            {/* 6th slot card: Independent view + NDA confidentiality on real cases */}
            <div className="p-6 bg-[#0a1d37] text-white flex flex-col justify-between">
              <div>
                <div className="inline-flex items-center gap-2 text-[#c59b27] uppercase tracking-widest text-[11px] font-semibold mb-3">
                  <Lock className="w-4 h-4" />
                  <span>{isPt ? 'Sigilo e Critério' : 'Confidentiality & Fit'}</span>
                </div>
                <h3 className="text-lg font-serif text-white mb-2.5 font-normal">
                  {isPt
                    ? 'Só avançamos quando a conta fecha para a sua empresa'
                    : 'We only move ahead when the math works for you'}
                </h3>
                <p className="text-xs text-gray-300 font-light leading-relaxed mb-4">
                  {isPt
                    ? 'Se o estudo preliminar mostrar que um CRI ou uma venda tradicional entrega resultado melhor do que o Sale & Leaseback, apontamos isso logo no início.'
                    : 'If preliminary numbers show that a CRI issue or an outright sale beats a Sale & Leaseback, we say so right up front.'}
                </p>
                <p className="text-[11px] text-gray-400 font-light leading-relaxed mb-5">
                  {isPt
                    ? 'Por contrato de confidencialidade, não publicamos nomes ou valores de clientes na página. Referências autorizadas são discutidas apenas em reunião sob NDA.'
                    : 'Due to confidentiality obligations, we do not publish client names or deal figures online. Authorized references are shared only in NDA meetings.'}
                </p>
              </div>
              <a
                href="#analise-preliminar"
                className="text-xs font-semibold uppercase tracking-wider text-white hover:text-[#c59b27] inline-flex items-center gap-1.5 transition-colors"
              >
                {isPt ? 'Solicitar Análise Preliminar' : 'Request Preliminary Review'}{' '}
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Section 5: Informações para Análise Preliminar + Checklist + Formulário Direto */}
      <section id="analise-preliminar" className="py-16 md:py-22 bg-white border-b border-gray-200 scroll-mt-24">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="max-w-3xl mb-12">
            <div className="inline-flex items-center gap-2 text-[#0a1d37] uppercase tracking-widest text-xs font-semibold mb-3">
              <span className="w-1.5 h-1.5 bg-[#c59b27]" />
              {isPt ? 'Análise Preliminar em Sigilo' : 'Confidential Preliminary Review'}
            </div>
            <h2 className="text-3xl sm:text-4xl font-serif text-gray-900 mb-4 font-normal">
              {isPt
                ? 'O que precisamos para avaliar o seu imóvel'
                : 'What we need to run a preliminary review'}
            </h2>
            <p className="text-gray-600 text-sm sm:text-base font-light leading-relaxed">
              {isPt
                ? 'Confira a aderência inicial do imóvel, veja os cinco dados usados na primeira leitura e envie o resumo para receber uma estimativa de faixa de preço, cap rate e interesse de compradores.'
                : 'Check initial asset fit, see the five inputs used in our first screening, and send the summary for an initial estimate of price range, cap rate, and buyer demand.'}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Column: Inputs + Quick Eligibility Checklist */}
            <div className="lg:col-span-6 space-y-6">
              <div className="bg-[#f8fafc] border border-gray-200 p-7">
                <div className="flex items-center gap-2.5 mb-5 pb-4 border-b border-gray-200">
                  <FileCheck2 className="w-5 h-5 text-[#c59b27]" />
                  <h3 className="text-xl font-serif text-gray-900 font-normal">
                    {isPt
                      ? 'Informações para a análise preliminar'
                      : 'Information needed for a preliminary review'}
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

              <div id="checklist-qualificacao" className="bg-white border border-gray-200 p-7 scroll-mt-24">
                <div className="flex items-center justify-between gap-4 mb-5 pb-4 border-b border-gray-200">
                  <div className="flex items-center gap-2.5">
                    <ClipboardCheck className="w-5 h-5 text-[#0a1d37]" />
                    <h3 className="text-xl font-serif text-gray-900 font-normal">
                      {isPt ? 'Checklist rápido de aderência' : 'Quick fit checklist'}
                    </h3>
                  </div>
                  <span className="text-xs font-mono font-semibold text-[#0a1d37] bg-[#f8fafc] border border-gray-200 px-2.5 py-1 tabular-nums">
                    {checkedCount}/{qualificationChecklist.length}
                  </span>
                </div>

                <div className="space-y-2.5 mb-5">
                  {qualificationChecklist.map((item, idx) => {
                    const isChecked = checkedCriteria[idx];
                    return (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => toggleCriterion(idx)}
                        aria-pressed={isChecked}
                        className={`w-full text-left p-3 border transition-colors flex items-start gap-3 cursor-pointer ${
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
                      : 'Initial fit:'}
                  </strong>{' '}
                  {checkedCount >= 4
                    ? isPt
                      ? 'O imóvel reúne os principais critérios que FIIs e investidores buscam. Vale solicitar a estimativa preliminar de valor e aluguel.'
                      : 'The property hits the main criteria FIIs and institutional buyers look for. It makes sense to request a preliminary valuation and rent estimate.'
                    : isPt
                    ? 'Mesmo com 2 ou 3 itens marcados, avaliamos se o Sale & Leaseback fecha a conta ou se um CRI ou venda tradicional atende melhor.'
                    : 'Even with 2 or 3 items checked, we can test whether Sale & Leaseback or a CRI / outright sale fits better.'}
                </div>
              </div>
            </div>

            {/* Right Column: Direct Preliminary Analysis Request Form */}
            <div className="lg:col-span-6 bg-[#f8fafc] border border-gray-200 p-7 md:p-8">
              <div className="mb-6 pb-4 border-b border-gray-200">
                <span className="text-[11px] uppercase tracking-widest font-semibold text-[#c59b27] block mb-1.5">
                  {isPt ? 'Retorno Direto e Confidencial' : 'Direct Confidential Review'}
                </span>
                <h3 className="text-2xl font-serif text-gray-900 font-normal mb-2">
                  {isPt
                    ? 'Solicitar análise preliminar do imóvel'
                    : 'Request a preliminary property review'}
                </h3>
                <p className="text-xs sm:text-sm text-gray-600 font-light leading-relaxed">
                  {isPt
                    ? 'Envie os dados básicos abaixo. Nossa equipe retorna com uma primeira leitura de liquidez, faixa de cap rate e próximos passos, sem expor o imóvel ao mercado.'
                    : 'Share the basic details below. Our team replies with an initial read on liquidity, cap rate range, and next steps without exposing the asset.'}
                </p>
              </div>

              {submitStatus === 'success' ? (
                <div className="bg-white border border-emerald-200 p-6 space-y-3">
                  <div className="flex items-center gap-2 text-emerald-700 font-semibold text-sm">
                    <CheckCircle2 className="w-5 h-5" />
                    <span>
                      {isPt
                        ? 'Pedido de análise preliminar recebido'
                        : 'Preliminary review request received'}
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm text-gray-600 font-light leading-relaxed">
                    {isPt
                      ? 'Recebemos os dados em sigilo. Nossa equipe vai revisar o perfil do imóvel e retornar pelo e-mail ou telefone informado.'
                      : 'We received your details confidentially. Our team will review the property profile and follow up via email or phone.'}
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitStatus('idle');
                      setCityRegion('');
                      setEstimatedSizeOrValue('');
                    }}
                    className="text-xs font-semibold uppercase tracking-wider text-[#0a1d37] hover:text-[#c59b27] cursor-pointer"
                  >
                    {isPt ? 'Enviar outro imóvel' : 'Submit another property'}
                  </button>
                </div>
              ) : (
                <form onSubmit={handlePreliminarySubmit} className="space-y-4">
                  {/* Honeypot */}
                  <input
                    type="text"
                    name="botcheck"
                    value={botcheck}
                    onChange={(e) => setBotcheck(e.target.value)}
                    tabIndex={-1}
                    autoComplete="off"
                    className="hidden"
                    aria-hidden="true"
                  />

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="slb-asset-type"
                        className="block text-[11px] uppercase tracking-wider font-semibold text-gray-700 mb-1.5"
                      >
                        {isPt ? 'Tipo de imóvel *' : 'Property type *'}
                      </label>
                      <select
                        id="slb-asset-type"
                        value={assetType}
                        onChange={(e) => setAssetType(e.target.value)}
                        className="w-full px-3.5 py-2.5 bg-white border border-gray-300 text-sm text-gray-900 focus:outline-none focus:border-[#0a1d37]"
                      >
                        <option value="galpao-logistico">
                          {isPt ? 'Galpão logístico / CD' : 'Logistics warehouse / DC'}
                        </option>
                        <option value="sede-escritorio">
                          {isPt ? 'Sede corporativa / Escritório' : 'Corporate office / HQ'}
                        </option>
                        <option value="fabrica-industria">
                          {isPt ? 'Fábrica / Planta industrial' : 'Factory / Industrial plant'}
                        </option>
                        <option value="comercial-varejo">
                          {isPt ? 'Imóvel comercial / Varejo / Saúde' : 'Commercial / Retail / Healthcare'}
                        </option>
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="slb-term"
                        className="block text-[11px] uppercase tracking-wider font-semibold text-gray-700 mb-1.5"
                      >
                        {isPt ? 'Prazo de locação desejado' : 'Target lease term'}
                      </label>
                      <select
                        id="slb-term"
                        value={desiredTerm}
                        onChange={(e) => setDesiredTerm(e.target.value)}
                        className="w-full px-3.5 py-2.5 bg-white border border-gray-300 text-sm text-gray-900 focus:outline-none focus:border-[#0a1d37]"
                      >
                        <option value="5-a-10-anos">{isPt ? '5 a 10 anos' : '5 to 10 years'}</option>
                        <option value="10-anos">{isPt ? '10 a 15 anos' : '10 to 15 years'}</option>
                        <option value="15-a-20-anos">{isPt ? '15 a 20 anos' : '15 to 20 years'}</option>
                        <option value="a-definir">{isPt ? 'Outro prazo / ainda avaliando' : 'Other term / still evaluating'}</option>
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="slb-city"
                        className="block text-[11px] uppercase tracking-wider font-semibold text-gray-700 mb-1.5"
                      >
                        {isPt ? 'Cidade / Região do imóvel *' : 'Property city / region *'}
                      </label>
                      <input
                        id="slb-city"
                        type="text"
                        required
                        value={cityRegion}
                        onChange={(e) => setCityRegion(e.target.value)}
                        placeholder={isPt ? 'Ex.: Guarulhos - SP ou Itaim Bibi' : 'e.g. São Paulo or Campinas'}
                        className="w-full px-3.5 py-2.5 bg-white border border-gray-300 text-sm text-gray-900 focus:outline-none focus:border-[#0a1d37]"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="slb-size-value"
                        className="block text-[11px] uppercase tracking-wider font-semibold text-gray-700 mb-1.5"
                      >
                        {isPt ? 'Área (m²) ou valor estimado' : 'Area (sqm) or estimated value'}
                      </label>
                      <input
                        id="slb-size-value"
                        type="text"
                        value={estimatedSizeOrValue}
                        onChange={(e) => setEstimatedSizeOrValue(e.target.value)}
                        placeholder={isPt ? 'Ex.: 4.500 m² ou R$ 25 mi' : 'e.g. 4,500 sqm or R$ 25M'}
                        className="w-full px-3.5 py-2.5 bg-white border border-gray-300 text-sm text-gray-900 focus:outline-none focus:border-[#0a1d37]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="slb-name"
                        className="block text-[11px] uppercase tracking-wider font-semibold text-gray-700 mb-1.5"
                      >
                        {isPt ? 'Seu nome *' : 'Your name *'}
                      </label>
                      <input
                        id="slb-name"
                        type="text"
                        required
                        value={contactName}
                        onChange={(e) => setContactName(e.target.value)}
                        placeholder={isPt ? 'Nome e cargo' : 'Name and role'}
                        className="w-full px-3.5 py-2.5 bg-white border border-gray-300 text-sm text-gray-900 focus:outline-none focus:border-[#0a1d37]"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="slb-company"
                        className="block text-[11px] uppercase tracking-wider font-semibold text-gray-700 mb-1.5"
                      >
                        {isPt ? 'Empresa (opcional)' : 'Company (optional)'}
                      </label>
                      <input
                        id="slb-company"
                        type="text"
                        value={companyName}
                        onChange={(e) => setCompanyName(e.target.value)}
                        placeholder={isPt ? 'Nome da empresa ou setor' : 'Company or sector'}
                        className="w-full px-3.5 py-2.5 bg-white border border-gray-300 text-sm text-gray-900 focus:outline-none focus:border-[#0a1d37]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="slb-email"
                        className="block text-[11px] uppercase tracking-wider font-semibold text-gray-700 mb-1.5"
                      >
                        {isPt ? 'E-mail corporativo *' : 'Work email *'}
                      </label>
                      <input
                        id="slb-email"
                        type="email"
                        required
                        value={contactEmail}
                        onChange={(e) => setContactEmail(e.target.value)}
                        placeholder="voce@empresa.com.br"
                        className="w-full px-3.5 py-2.5 bg-white border border-gray-300 text-sm text-gray-900 focus:outline-none focus:border-[#0a1d37]"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="slb-phone"
                        className="block text-[11px] uppercase tracking-wider font-semibold text-gray-700 mb-1.5"
                      >
                        {isPt ? 'Telefone / WhatsApp' : 'Phone / WhatsApp'}
                      </label>
                      <input
                        id="slb-phone"
                        type="tel"
                        value={contactPhone}
                        onChange={(e) => setContactPhone(e.target.value)}
                        placeholder="(11) 99999-9999"
                        className="w-full px-3.5 py-2.5 bg-white border border-gray-300 text-sm text-gray-900 focus:outline-none focus:border-[#0a1d37]"
                      />
                    </div>
                  </div>

                  {submitStatus === 'error' && (
                    <p className="text-xs text-red-700 bg-red-50 border border-red-200 p-3">
                      {isPt
                        ? 'Não foi possível enviar pelo formulário agora. Fale diretamente pelo WhatsApp ou e-mail abaixo.'
                        : 'Could not send the form right now. Please contact us via WhatsApp or email below.'}
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full px-6 py-3.5 bg-[#0a1d37] text-white hover:bg-[#122b4f] disabled:opacity-60 font-semibold text-xs uppercase tracking-wider inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
                  >
                    {isSubmitting
                      ? isPt
                        ? 'Enviando em sigilo...'
                        : 'Sending confidentially...'
                      : isPt
                      ? 'Solicitar Análise Preliminar'
                      : 'Request Preliminary Review'}
                    <ArrowRight className="w-4 h-4" />
                  </button>

                  <div className="pt-3 border-t border-gray-200 flex flex-wrap items-center justify-between gap-3 text-xs text-gray-600">
                    <span>
                      {isPt ? 'Prefere falar direto?' : 'Prefer direct contact?'}
                    </span>
                    <div className="flex items-center gap-4">
                      <a
                        href={`https://wa.me/5511995418189?text=${whatsappText}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-semibold text-[#0a1d37] hover:text-[#c59b27] inline-flex items-center gap-1.5"
                      >
                        <PhoneCall className="w-3.5 h-3.5" />
                        WhatsApp
                      </a>
                      <a
                        href="mailto:contato@octis.com.br?subject=An%C3%A1lise%20Preliminar%20de%20Sale%20%26%20Leaseback"
                        className="font-semibold text-[#0a1d37] hover:text-[#c59b27] inline-flex items-center gap-1.5"
                      >
                        <Mail className="w-3.5 h-3.5" />
                        contato@octis.com.br
                      </a>
                    </div>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Section 6: FAQ (Synced 1:1 with FAQPage JSON-LD) */}
      <section id="perguntas-frequentes" className="py-16 md:py-22 bg-[#f8fafc] border-b border-gray-200 scroll-mt-24">
        <div className="max-w-4xl mx-auto px-6 md:px-12">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 text-[#0a1d37] uppercase tracking-widest text-xs font-semibold mb-3">
              <span className="w-1.5 h-1.5 bg-[#c59b27]" />
              {isPt ? 'Perguntas Frequentes' : 'Frequently Asked Questions'}
            </div>
            <h2 className="text-3xl sm:text-4xl font-serif text-gray-900 mb-3 font-normal">
              {isPt
                ? 'Dúvidas comuns sobre Sale & Leaseback imobiliário'
                : 'Common questions about real estate Sale & Leaseback'}
            </h2>
            <p className="text-gray-600 text-sm font-light">
              {isPt
                ? 'Respostas objetivas sobre funcionamento, comparação com financiamento, revisão jurídica e contábil, opção de recompra e prazos.'
                : 'Direct answers on mechanics, bank-loan comparison, legal and accounting review, buyback options, and closing timelines.'}
            </p>
          </div>

          <div className="space-y-3">
            {faqs.map((faq, idx) => {
              const isOpen = openFaqIndex === idx;
              const panelId = `slb-faq-panel-${idx}`;
              return (
                <div key={idx} className="border border-gray-200 bg-white">
                  <h3 className="m-0">
                    <button
                      type="button"
                      onClick={() => toggleFaq(idx)}
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      className="w-full text-left p-5 flex items-center justify-between gap-4 hover:bg-gray-50/70 transition-colors cursor-pointer bg-white"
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
            <span>{isPt ? 'Atendimento Direto' : 'Direct Advisory'}</span>
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-serif text-white mb-4 font-normal">
            {isPt
              ? 'Quer testar quanto caixa o seu imóvel próprio pode liberar?'
              : 'Want to test how much cash your owned property can unlock?'}
          </h2>
          <p className="text-gray-300 text-sm md:text-base font-light mb-8 max-w-2xl mx-auto leading-relaxed">
            {isPt
              ? 'Converse com a Octis Real Estate para uma análise preliminar confidencial de Sale & Leaseback em escritórios, galpões logísticos, fábricas ou imóveis comerciais.'
              : 'Talk to Octis Real Estate for a confidential preliminary Sale & Leaseback review across corporate offices, warehouses, plants, or commercial buildings.'}
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-10">
            <a
              href="#analise-preliminar"
              className="px-8 py-3.5 bg-white text-[#0a1d37] hover:bg-gray-100 font-semibold text-xs uppercase tracking-wider inline-flex items-center gap-2 transition-colors whitespace-nowrap"
            >
              {isPt ? 'Solicitar Análise Preliminar' : 'Request Preliminary Review'}{' '}
              <ArrowRight className="w-4 h-4" />
            </a>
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
              to="/servicos/built-to-suit"
              className="hover:text-[#c59b27] transition-colors"
            >
              Built to Suit (BTS)
            </Link>
            <span aria-hidden="true">·</span>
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
