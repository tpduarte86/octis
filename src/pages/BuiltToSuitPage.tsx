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
  PhoneCall,
  Mail,
  TrendingUp,
  Lock,
  CheckCircle2,
  Landmark,
  MapPin,
} from 'lucide-react';
import { SEOHead } from '../components/SEOHead';
import { useLanguage } from '../context/LanguageContext';
import { submitLead } from '../lib/leadSubmission';
import { trackLeadEvent } from '../lib/analytics';

type LeadProfile = 'ocupante' | 'terreno';

export function BuiltToSuitPage() {
  const { language } = useLanguage();
  const isPt = language === 'pt';

  const [leadProfile, setLeadProfile] = useState<LeadProfile>('ocupante');
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const [occupierChecked, setOccupierChecked] = useState<boolean[]>([
    true,
    true,
    false,
    false,
    false,
  ]);
  const [landownerChecked, setLandownerChecked] = useState<boolean[]>([
    true,
    true,
    false,
    false,
    false,
  ]);

  // Form fields
  const [assetType, setAssetType] = useState('galpao-logistico');
  const [landProfileType, setLandProfileType] = useState('terreno-logistico');
  const [cityRegion, setCityRegion] = useState('');
  const [estimatedArea, setEstimatedArea] = useState('');
  const [desiredTerm, setDesiredTerm] = useState('10-a-15-anos');
  const [landStatus, setLandStatus] = useState('preciso-buscar-terreno');
  const [landGoal, setLandGoal] = useState('bts-com-cri');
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
    if (leadProfile === 'ocupante') {
      setOccupierChecked((prev) => prev.map((v, i) => (i === idx ? !v : v)));
    } else {
      setLandownerChecked((prev) => prev.map((v, i) => (i === idx ? !v : v)));
    }
  };

  const switchToLandownerForm = () => {
    setLeadProfile('terreno');
    setSubmitStatus('idle');
    const el = document.getElementById('analise-bts');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const switchToOccupierForm = () => {
    setLeadProfile('ocupante');
    setSubmitStatus('idle');
    const el = document.getElementById('analise-bts');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const btsOperations = isPt
    ? [
        {
          icon: Warehouse,
          title: 'Galpões logísticos, CDs e operações refrigeradas',
          fit: 'Centros de distribuição com cross-docking, câmaras frias, pé-direito acima de 12 m, piso reforçado de 6 a 8 t/m² e pátio sob medida para a frota.',
          whyBts: 'Galpões prontos raramente entregam a combinação exata de docas, refrigeração, raio de giro e localização junto às rodovias que a malha logística exige.',
          specs: 'Contratos atípicos de 10 a 20 anos com FIIs logísticos, desenvolvedoras e fundos de renda.',
        },
        {
          icon: Factory,
          title: 'Fábricas, plantas industriais e laboratórios',
          fit: 'Unidades fabris com linha de produção contínua, ponte rolante, cabines de média tensão, piso especial, salas limpas ou estação de tratamento de efluentes.',
          whyBts: 'Evita gastar dezenas de milhões de reais em terreno e obra civil, deixando o capital livre para máquinas, automação e capital de giro.',
          specs: 'Exige zoneamento industrial regular, licenciamento ambiental prévio e análise de crédito da indústria.',
        },
        {
          icon: Store,
          title: 'Lojas, atacarejos, clínicas, hospitais e escolas',
          fit: 'Unidades de expansão de redes de varejo, supermercados, concessionárias, centros médicos, laboratórios e instituições de ensino em avenidas de alto fluxo.',
          whyBts: 'A rede define fachada, estacionamento, acessibilidade e planta padrão sem travar o caixa na compra de cada novo ponto.',
          specs: 'Forte procura de FIIs de renda urbana e investidores privados interessados em aluguel corrigido pelo IPCA.',
        },
        {
          icon: Building2,
          title: 'Sedes corporativas monousuário e data centers',
          fit: 'Prédios exclusivos para uma única empresa, campus corporativos, centros de pesquisa e estruturas com alta redundância elétrica e de climatização.',
          whyBts: 'Permite desenhar cada metro quadrado para a cultura da empresa, com certificação LEED, segurança dedicada e identidade própria na fachada.',
          specs: 'Viável em capitais e polos tecnológicos, com opção de terreno escolhido em conjunto ou já mapeado.',
        },
      ]
    : [
        {
          icon: Warehouse,
          title: 'Logistics warehouses, DCs, and cold storage',
          fit: 'Distribution centers with cross-docking, cold-chain rooms, 12m+ clear height, 6 to 8 t/sqm slab load, and custom truck courts.',
          whyBts: 'Speculative warehouses rarely match the exact mix of dock counts, refrigeration, yard depth, and highway access a dedicated network needs.',
          specs: 'Atypical 10 to 20-year leases with Brazilian logistics REITs (FIIs) and industrial developers.',
        },
        {
          icon: Factory,
          title: 'Factories, industrial plants, and labs',
          fit: 'Manufacturing plants with continuous lines, overhead cranes, medium-voltage power substations, cleanrooms, or wastewater treatment.',
          whyBts: 'Keeps tens of millions out of land and civil works so company capital stays focused on equipment, automation, and working capital.',
          specs: 'Requires compliant industrial zoning, environmental licensing, and solid corporate credit review.',
        },
        {
          icon: Store,
          title: 'Retail stores, cash-and-carry, clinics, and schools',
          fit: 'Rollout sites for retail chains, supermarkets, car dealerships, medical clinics, hospitals, and schools on high-traffic urban avenues.',
          whyBts: 'The brand sets its exact facade, parking ratio, and floorplan across new cities without tying up equity in every site.',
          specs: 'Strong appetite from urban-income FIIs and private investors looking for IPCA-indexed rent.',
        },
        {
          icon: Building2,
          title: 'Single-tenant headquarters and data centers',
          fit: 'Dedicated office buildings, corporate campuses, R&D centers, and facilities needing redundant power and cooling.',
          whyBts: 'Tailors every square meter to workflow, LEED targets, access control, and street-level brand presence.',
          specs: 'Structured in major capitals and tech hubs, using either newly sourced land or pre-identified sites.',
        },
      ];

  const investorPillars = isPt
    ? [
        {
          label: '01 · Projeto técnico e preço fechado de obra',
          title: 'Memorial descritivo claro antes de assinar o contrato',
          desc: 'O aluguel do Built to Suit nasce do custo total do projeto (terreno + aprovações + obra) multiplicado pela taxa de retorno acordada. Quanto mais claro o caderno técnico da sua operação, menor a gordura embutida no orçamento da construtora.',
        },
        {
          label: '02 · Crédito da empresa e cap rate',
          title: 'Balanço sólido reduz o aluguel mensal por 10 a 20 anos',
          desc: 'FIIs, gestoras e securitizadoras analisam faturamento, EBITDA, endividamento e histórico do negócio. Em contratos longos, reduzir 0,5% ou 1% ao ano no cap rate por meio de disputa competitiva gera economia milionária ao longo do prazo.',
        },
        {
          label: '03 · Terreno, zoneamento e infraestrutura',
          title: 'A escolha da área define prazo de obra e risco de aprovação',
          desc: 'A empresa não precisa chegar com o terreno pronto. Mapeamos áreas disponíveis e verificamos zoneamento, matrícula, passivo ambiental, energia elétrica, água e acesso viário antes de comprometer a operação.',
        },
        {
          label: '04 · Art. 54-A, Lucro Real e IFRS 16',
          title: 'Segurança jurídica, benefício fiscal e transparência contábil',
          desc: 'O BTS segue o Art. 54-A da Lei 8.245/91 (incluído pela Lei 12.744/2012), sem ação revisional durante o prazo combinado. No Lucro Real, o aluguel entra como despesa operacional 100% dedutível (IRPJ/CSLL). Na contabilidade, o contrato gera registro de direito de uso e passivo pelo CPC 06 / IFRS 16.',
        },
      ]
    : [
        {
          label: '01 · Engineering brief and capped build cost',
          title: 'Clear technical specifications before signing',
          desc: 'Built to Suit rent is derived from total development cost (land, permits, and construction) multiplied by the agreed yield. Clear engineering specs cut contingency padding from contractor bids.',
        },
        {
          label: '02 · Tenant credit and cap rate',
          title: 'Strong financials lower monthly rent over 10 to 20 years',
          desc: 'FIIs, fund managers, and securitizers review revenue, EBITDA, leverage, and operating history. Competitive bidding that shaves 50 to 100 bps off the cap rate saves millions over a long lease.',
        },
        {
          label: '03 · Land sourcing, zoning, and utilities',
          title: 'Site selection controls permitting time and build risk',
          desc: 'You do not need to own land up front. We source candidate sites and verify zoning, clean title, environmental history, power load, water supply, and road access before locking terms.',
        },
        {
          label: '04 · Art. 54-A, Lucro Real, and IFRS 16',
          title: 'Legal predictability, tax shield, and accounting clarity',
          desc: 'Brazilian BTS leases follow Article 54-A of Law 8,245/91 with no judicial rent resets during the locked term. Under Lucro Real, rent is 100% deductible for IRPJ/CSLL, while balance sheets record right-of-use and lease liabilities under IFRS 16 / CPC 06.',
        },
      ];

  const comparisonRows = isPt
    ? [
        {
          criteria: 'Desembolso inicial (CapEx)',
          bts: 'Zero na compra do terreno e na obra civil. O investidor banca 100% do desenvolvimento e a empresa preserva caixa para o negócio principal.',
          ownBuild: 'Alto. A empresa imobiliza capital próprio ou toma financiamento caro para comprar o terreno, aprovar e tocar a obra inteira.',
          readyLease: 'Baixo a médio. Não compra o imóvel, mas costuma gastar CapEx relevante em adaptações, piso, energia ou refrigeração.',
        },
        {
          criteria: 'Aderência técnica à operação',
          bts: 'Total. Layout, pé-direito, carga de piso, docas, utilidades e fachada nascem desenhados exatamente para o fluxo da empresa.',
          ownBuild: 'Total. A empresa controla o projeto do zero, mas assume 100% do risco de estouro de orçamento e atraso de obra.',
          readyLease: 'Parcial. A operação precisa se adaptar ao que já está construído, o que pode gerar perda de produtividade diária.',
        },
        {
          criteria: 'Prazo até começar a operar',
          bts: 'Médio a longo (geralmente de 12 a 24 meses entre terreno, aprovações e obra, conforme a complexidade do projeto).',
          ownBuild: 'Longo (14 a 28 meses), somando compra de área, contratação de projetos, licenças, obra e gestão direta do canteiro.',
          readyLease: 'Curto (30 a 180 dias), dependendo apenas da disponibilidade na região e das reformas internas de adaptação.',
        },
        {
          criteria: 'Contrato e segurança jurídica',
          bts: 'Contrato atípico de 10 a 20 anos (Art. 54-A), reajuste pelo IPCA, sem ação revisional e com vigência averbada na matrícula.',
          ownBuild: 'Propriedade definitiva do imóvel, sem aluguel mensal, mas com custo de oportunidade do capital empatado em tijolo.',
          readyLease: 'Contrato típico (3 a 5 anos), sujeito a revisional após 3 anos e risco de reajuste forte ou perda do ponto na renovação.',
        },
        {
          criteria: 'Efeito fiscal e contábil',
          bts: 'No Lucro Real, 100% do aluguel é dedutível no IRPJ e na CSLL. Contabilmente entra como direito de uso e passivo (CPC 06 / IFRS 16).',
          ownBuild: 'Depreciação lenta do imóvel (4% ao ano em geral) e juros de financiamento dedutíveis; terreno não sofre depreciação fiscal.',
          readyLease: 'Aluguel dedutível no Lucro Real; investimentos em reformas de imóvel de terceiros sofrem amortização limitada ao prazo do contrato.',
        },
        {
          criteria: 'Quando faz mais sentido',
          bts: 'Operação com horizonte de 10+ anos, exigência técnica específica e retorno sobre capital (ROIC) no negócio maior que o custo do aluguel.',
          ownBuild: 'Empresa com excesso de caixa barato, ativo altamente específico sem uso alternativo ou estratégia patrimonial declarada.',
          readyLease: 'Urgência de entrada em poucos meses, operação padrão ou incerteza sobre o tamanho da demanda nos próximos 5 anos.',
        },
      ]
    : [
        {
          criteria: 'Upfront CapEx',
          bts: 'Zero on land acquisition and civil works. The investor funds 100% of development while company cash stays in core operations.',
          ownBuild: 'High. The company ties up equity or takes costly debt to buy land, permit, and fund the full build.',
          readyLease: 'Low to medium. No asset purchase, though tenant improvements for power, slabs, or cooling can still be heavy.',
        },
        {
          criteria: 'Operational fit',
          bts: 'Exact fit. Floorplan, clear height, slab load, docks, power, and facade are engineered around daily workflow.',
          ownBuild: 'Exact fit, though the company absorbs 100% of cost-overrun and schedule-delay risk.',
          readyLease: 'Partial fit. Operations must adjust to existing column grids, docks, and ceiling heights.',
        },
        {
          criteria: 'Time to move-in',
          bts: 'Medium to long (typically 12 to 24 months across land, permitting, and construction depending on complexity).',
          ownBuild: 'Long (14 to 28 months), including land closing, engineering, permitting, bidding, and site management.',
          readyLease: 'Short (30 to 180 days), limited mainly to local stock availability and interior fit-out.',
        },
        {
          criteria: 'Lease terms and certainty',
          bts: 'Atypical 10 to 20-year lease (Art. 54-A), IPCA-indexed, no judicial rent resets, continuity registered on title.',
          ownBuild: 'Full ownership with no rent, but significant opportunity cost from capital locked in real estate.',
          readyLease: 'Standard 3 to 5-year lease exposed to judicial resets after 3 years and renewal spikes.',
        },
        {
          criteria: 'Tax and accounting impact',
          bts: 'Under Lucro Real, 100% of rent is deductible (IRPJ/CSLL). Recorded on balance sheet under IFRS 16 / CPC 06.',
          ownBuild: 'Slow building depreciation (typically 4% per year) plus interest deduction; land cannot be depreciated.',
          readyLease: 'Rent is deductible under Lucro Real; leasehold improvements amortize over the shorter lease term.',
        },
        {
          criteria: 'Best fit scenario',
          bts: '10+ year operational horizon, custom technical specs, and business ROIC higher than the implied lease yield.',
          ownBuild: 'Low-cost excess cash, ultra-specialized asset with zero reuse value, or explicit land-holding strategy.',
          readyLease: 'Immediate move-in deadline, standard specs, or uncertain space needs beyond 5 years.',
        },
      ];

  const phases = isPt
    ? [
        {
          step: '01',
          title: 'Briefing técnico e viabilidade',
          desc: 'Mapeamos área necessária, requisitos de engenharia, região alvo, orçamento indicativo de aluguel e perfil de crédito da empresa.',
        },
        {
          step: '02',
          title: 'Seleção de terreno e licenças',
          desc: 'Identificamos áreas disponíveis (ou avaliamos terreno já indicado), checando zoneamento, matrícula, ambiental e infraestrutura local.',
        },
        {
          step: '03',
          title: 'Disputa entre investidores e construtoras',
          desc: 'Organizamos concorrência fechada sob NDA entre FIIs, incorporadoras e construtoras para comparar aluguel mensal, cap rate, prazo e garantias.',
        },
        {
          step: '04',
          title: 'Contrato atípico (Art. 54-A) e aprovações',
          desc: 'Alinhamos minuta atípica, memorial descritivo, cronograma com penalidades por atraso, garantias e aprovação legal dos projetos.',
        },
        {
          step: '05',
          title: 'Obra acompanhada e entrega das chaves',
          desc: 'A obra avança com vistorias de marco técnico até o Habite-se, AVCB e início do pagamento do aluguel somente após a entrega funcional.',
        },
      ]
    : [
        {
          step: '01',
          title: 'Technical brief and feasibility',
          desc: 'We define target area, engineering specs, preferred corridors, indicative rent range, and corporate credit profile.',
        },
        {
          step: '02',
          title: 'Site sourcing and permitting check',
          desc: 'We identify candidate land (or vet your chosen site), checking zoning, clean title, environmental standing, and utilities.',
        },
        {
          step: '03',
          title: 'Competitive developer and investor RFP',
          desc: 'We run a confidential tender under NDA across FIIs, developers, and builders to compare rent, cap rate, schedule, and terms.',
        },
        {
          step: '04',
          title: 'Atypical lease (Art. 54-A) and permits',
          desc: 'We align the atypical lease, binding technical specs, delivery-delay penalties, guarantees, and municipal permit filings.',
        },
        {
          step: '05',
          title: 'Monitored build and handover',
          desc: 'Construction progresses through technical milestones until occupancy permits (Habite-se, AVCB) are issued and rent commences.',
        },
      ];

  const risksAndMitigations = isPt
    ? [
        {
          risk: 'Atraso na obra ou entrega fora do caderno técnico',
          mitigation:
            'O contrato vincula o início do aluguel à entrega efetiva com Habite-se e AVCB, prevê multa diária por atraso e fixa o memorial descritivo como anexo obrigatório.',
        },
        {
          risk: 'Pagar aluguel acima do justo por negociar com um só player',
          mitigation:
            'Montamos um processo competitivo com múltiplos FIIs, construtoras e desenvolvedores usando exatamente o mesmo caderno técnico, tornando as propostas comparáveis.',
        },
        {
          risk: 'Imóvel muito específico dificultando aprovação de investidores',
          mitigation:
            'Calibramos o que entra na estrutura base do imóvel (financiada pelo investidor) e o que fica como equipamento removível da operação, preservando liquidez futura do ativo.',
        },
        {
          risk: 'Multa pesada em caso de mudança de rota antes do prazo',
          mitigation:
            'Por ser contrato atípico, a multa costuma refletir o saldo de aluguéis vincendos. Negociamos regras claras de sublocação, cessão a empresas do grupo e opção de compra.',
        },
        {
          risk: 'Surpresa contábil no balanço (CPC 06 / IFRS 16)',
          mitigation:
            'Antes de assinar proposta vinculante, a diretoria financeira valida com a contabilidade o ganho tributário no Lucro Real junto com o efeito do passivo de arrendamento nos covenants.',
        },
      ]
    : [
        {
          risk: 'Construction delays or off-spec delivery',
          mitigation:
            'Rent starts only upon verified handover with occupancy and fire permits, backed by daily delay penalties and binding technical schedules.',
        },
        {
          risk: 'Overpaying rent by negotiating with a single developer',
          mitigation:
            'We run a structured RFP across multiple FIIs, builders, and developers using the exact same engineering brief for apples-to-apples bids.',
        },
        {
          risk: 'Over-specialized design scaring off institutional capital',
          mitigation:
            'We separate core building shell specs (investor-funded) from removable process equipment so the property retains long-term re-leasing value.',
        },
        {
          risk: 'Steep early-exit penalties if strategy changes',
          mitigation:
            'Because atypical leases tie termination fees to remaining rent, we negotiate clear subleasing, group-assignment, and purchase-option clauses upfront.',
        },
        {
          risk: 'Balance-sheet surprises under IFRS 16 / CPC 06',
          mitigation:
            'Before binding commitment, your CFO and auditors validate both Lucro Real tax savings and lease-liability impact on debt covenants.',
        },
      ];

  const occupierChecklist = isPt
    ? [
        'A empresa precisa de galpão, fábrica, loja, clínica ou sede com requisitos que imóveis prontos não entregam bem.',
        'Há clareza operacional para permanecer no endereço por um contrato atípico de 10 a 20 anos.',
        'A diretoria prefere manter o caixa no negócio principal em vez de imobilizar CapEx em terreno e obra.',
        'A empresa opera no Lucro Real (ou avalia o ganho fiscal de deduzir 100% do aluguel) e possui balanço auditado ou consistente.',
        'O cronograma comporta entre 12 e 24 meses de desenvolvimento até o início da operação no imóvel novo.',
      ]
    : [
        'Your company needs a warehouse, plant, store, clinic, or HQ with specs that ready stock cannot match.',
        'Operations support a 10 to 20-year atypical lease commitment at the chosen location.',
        'Leadership prefers keeping cash in core growth rather than locking CapEx into land and construction.',
        'The company files under Lucro Real (benefiting from 100% rent deductibility) with solid financial statements.',
        'Your rollout schedule allows 12 to 24 months for site work, permitting, and construction.',
      ];

  const landownerChecklist = isPt
    ? [
        'O terreno possui matrícula regular (ou pendências simples solucionáveis antes da escritura).',
        'A localização tem apelo real para locação: eixo rodoviário, distrito industrial ou avenida comercial consolidada.',
        'O zoneamento municipal permite a atividade pretendida (logística, industrial, varejo, serviços ou saúde).',
        'O proprietário está aberto a estruturar contrato de longo prazo (10 a 20 anos) ou sociedade com investidor/FII.',
        'Existe interesse em captar o recurso da obra via CRI (securitização do contrato) ou parceiro investidor sem colocar capital próprio na construção.',
      ]
    : [
        'The land has clean title (or minor administrative items solvable prior to closing).',
        'The site sits in a liquid corridor: highway access, industrial district, or high-traffic commercial avenue.',
        'Municipal zoning permits the intended logistics, industrial, retail, healthcare, or office use.',
        'Ownership is open to a 10 to 20-year atypical lease or joint venture with an institutional investor/FII.',
        'You want to fund construction via CRI securitization or an equity partner rather than spending your own CapEx.',
      ];

  const activeChecklist = leadProfile === 'ocupante' ? occupierChecklist : landownerChecklist;
  const activeCheckedState = leadProfile === 'ocupante' ? occupierChecked : landownerChecked;
  const checkedCount = activeCheckedState.filter(Boolean).length;

  const faqs = isPt
    ? [
        {
          question: 'O que é Built to Suit (BTS) na prática?',
          answer:
            'Built to Suit (construção sob medida) é um modelo em que um investidor, fundo imobiliário ou incorporadora compra ou aporta o terreno e constrói uma fábrica, galpão, loja ou sede exatamente no padrão técnico definido pela empresa ocupante. Em troca, a empresa assina um contrato atípico de locação de longo prazo (geralmente de 10 a 20 anos) e só começa a pagar aluguel quando recebe o imóvel pronto para operar.',
        },
        {
          question: 'Qual é o prazo típico de um contrato Built to Suit e o que diz a lei?',
          answer:
            'No Brasil, contratos de Built to Suit costumam variar entre 10 e 20 anos para permitir a amortização do investimento no terreno e na obra. A operação é regulada pelo Art. 54-A da Lei do Inquilinato (Lei 8.245/91, incluído pela Lei 12.744/2012), que assegura a prevalência das condições livremente pactuadas, a renúncia à ação revisional de aluguel durante a vigência e multa vinculada ao saldo remanescente em caso de saída antecipada.',
        },
        {
          question: 'O aluguel de Built to Suit é 100% dedutível no Imposto de Renda?',
          answer:
            'Para empresas tributadas pelo Lucro Real, o aluguel pago em contrato Built to Suit entra como despesa operacional dedutível na apuração do IRPJ e da CSLL (efeito tributário combinado que pode chegar a 34% sobre a despesa, conforme o enquadramento fiscal da empresa). Mesmo assim, a contabilidade precisa registrar o contrato pelo CPC 06 / IFRS 16 como direito de uso e passivo de arrendamento, ponto que sempre validamos junto ao contador da empresa.',
        },
        {
          question: 'Qual é a diferença entre Built to Suit, obra própria e alugar um galpão pronto?',
          answer:
            'Na obra própria, a empresa imobiliza caixa ou toma dívida para comprar terreno e construir, assumindo o risco de obra e depreciação lenta. No galpão pronto, a entrada é mais rápida, mas o layout é padronizado e o contrato costuma ser curto (3 a 5 anos). O Built to Suit entrega o imóvel desenhado sob medida como na obra própria, mas sem desembolso de CapEx na construção e com previsibilidade de 10 a 20 anos.',
        },
        {
          question: 'A empresa precisa já ter o terreno para contratar um Built to Suit?',
          answer:
            'Não. Na maioria das operações a empresa chega apenas com o briefing técnico e a região desejada. A Octis mapeia terrenos disponíveis, verifica zoneamento, infraestrutura e valor de área, e traz investidores dispostos a comprar o terreno e financiar 100% da obra. Caso a empresa já seja dona do terreno, também é possível estruturar o BTS combinando a venda ou o aporte da área.',
        },
        {
          question: 'Quanto tempo leva do briefing até a entrega das chaves?',
          answer:
            'O prazo total costuma ficar entre 12 e 24 meses, dependendo do porte e da complexidade técnica. A estruturação inicial (briefing, busca de terreno, disputa entre investidores e assinatura do contrato atípico) leva normalmente de 60 a 120 dias, seguida pelas aprovações municipais e ambientais e pelo canteiro de obras.',
        },
        {
          question: 'Qual é o tamanho mínimo para viabilizar um projeto Built to Suit?',
          answer:
            'Depende do tipo de ativo e da liquidez do ponto. Em varejo de rua, clínicas e lojas em avenidas nobres, existem operações a partir de R$ 5 milhões a R$ 10 milhões de investimento total. Em galpões logísticos e fábricas voltados a FIIs institucionais, o apetite costuma ficar mais forte a partir de 3.000 m² a 5.000 m² de área construída (ou R$ 15 milhões+ de CapEx), mas investidores privados e family offices também analisam projetos menores em boas localizações.',
        },
        {
          question: 'Sou dono de terreno: consigo estruturar um Built to Suit sem dinheiro para construir?',
          answer:
            'Sim, desde que exista uma empresa ocupante com contrato atípico assinado (ou demanda comprovada para o ponto). No mercado brasileiro, o investidor financia a obra a partir do contrato de locação: com a empresa definida, é possível captar o recurso da construção via emissão de CRI (securitização dos aluguéis futuros) ou trazer um fundo imobiliário / construtora como sócio investidor. A Octis ajuda tanto a conectar o terreno a empresas em busca de expansão quanto a estruturar o funding da obra.',
        },
      ]
    : [
        {
          question: 'How does Built to Suit (BTS) work in practice?',
          answer:
            'In a Built to Suit transaction, an investor, REIT (FII), or developer acquires or contributes the land and constructs a factory, warehouse, retail store, or headquarters tailored to the tenant\'s technical brief. The tenant signs a long-term atypical lease (typically 10 to 20 years) and starts paying rent only upon functional delivery.',
        },
        {
          question: 'What is the typical lease term and legal framework in Brazil?',
          answer:
            'Brazilian BTS contracts typically span 10 to 20 years so development costs amortize smoothly. They are governed by Article 54-A of Law 8,245/91 (added by Law 12,744/2012), which upholds freely negotiated commercial terms, waives judicial rent resets during the term, and ties early-exit penalties to remaining rent.',
        },
        {
          question: 'Is Built to Suit rent 100% tax-deductible in Brazil?',
          answer:
            'For companies taxed under Lucro Real, BTS rent qualifies as a 100% deductible operating expense for corporate income tax (IRPJ) and social contribution (CSLL). On financial statements, the lease is recognized as a right-of-use asset and lease liability under IFRS 16 / CPC 06, which should be modeled with your tax and accounting advisors.',
        },
        {
          question: 'How does Built to Suit compare to self-building or leasing a ready facility?',
          answer:
            'Self-building locks equity or debt into land and construction and exposes the company to build overruns. Leasing ready stock is faster (30 to 180 days) but forces operational compromises and shorter 3 to 5-year renewals. Built to Suit delivers custom specs with zero land/construction CapEx and 10 to 20 years of occupancy certainty.',
        },
        {
          question: 'Does our company need to own the land before starting a Built to Suit?',
          answer:
            'No. Most occupiers start with only a technical brief and target corridor. Octis sources land, checks zoning and utilities, and brings institutional investors ready to purchase the site and fund 100% of construction. If you already own land, we can structure the deal around a sale or contribution of that parcel.',
        },
        {
          question: 'How long does it take from initial brief to handover?',
          answer:
            'Total timelines usually range from 12 to 24 months depending on permitting and engineering complexity. Structuring (briefing, land sourcing, investor RFP, and signing the atypical lease) generally takes 60 to 120 days, followed by approvals and construction.',
        },
        {
          question: 'What is the minimum project size for a Built to Suit in Brazil?',
          answer:
            'Thresholds vary by asset class. Urban retail, clinics, and standalone stores can work starting around R$ 5M to R$ 10M in total CapEx. Institutional logistics warehouses and factories typically attract the broadest FII bidding from 3,000 to 5,000 sqm upward (R$ 15M+ CapEx), while family offices evaluate smaller projects in prime corridors.',
        },
        {
          question: 'I own land: can I structure a Built to Suit without funding the build myself?',
          answer:
            'Yes, once a creditworthy occupier signs the atypical lease. In Brazil, construction funding follows the tenant contract: with an anchor tenant secured, capital can be raised via a CRI (securitizing future BTS rent) or through an FII/developer partner. Octis connects strategic land to active corporate demand and coordinates CRI or investor funding.',
        },
      ];

  const whatsappText = encodeURIComponent(
    leadProfile === 'terreno'
      ? isPt
        ? 'Olá, sou proprietário de um terreno e gostaria de avaliar a viabilidade de estruturar um projeto Built to Suit com investidores ou funding via CRI.'
        : 'Hello, I own a land parcel in Brazil and would like to evaluate structuring a Built to Suit project with investors or CRI funding.'
      : isPt
      ? 'Olá, minha empresa está avaliando um projeto Built to Suit (construção sob medida) e gostaria de conversar com a Octis sobre viabilidade e captação de investidores.'
      : 'Hello, my company is evaluating a Built to Suit project in Brazil and would like to discuss feasibility and investor bidding with Octis.'
  );

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (botcheck.trim()) return;
    if (!contactName.trim() || !contactEmail.trim() || !cityRegion.trim()) return;

    setIsSubmitting(true);
    setSubmitStatus('idle');

    const isOccupier = leadProfile === 'ocupante';
    const occupierAssetLabels: Record<string, string> = {
      'galpao-logistico': isPt ? 'Galpão logístico / CD / Câmara fria' : 'Logistics warehouse / DC / Cold storage',
      'fabrica-industria': isPt ? 'Fábrica / Planta industrial / Laboratório' : 'Factory / Industrial plant / Lab',
      'varejo-saude-ensino': isPt ? 'Loja / Atacarejo / Clínica / Escola' : 'Retail / Clinic / School',
      'sede-datacenter': isPt ? 'Sede corporativa / Data center' : 'Corporate HQ / Data center',
    };
    const landTypeLabels: Record<string, string> = {
      'terreno-logistico': isPt ? 'Terreno logístico / eixo rodoviário' : 'Logistics / highway land',
      'terreno-industrial': isPt ? 'Terreno industrial' : 'Industrial land',
      'terreno-comercial': isPt ? 'Esquina / ponto comercial urbano' : 'Urban commercial corner / retail land',
      'terreno-corporativo': isPt ? 'Terreno corporativo / uso misto' : 'Corporate / mixed-use land',
    };
    const landStatusLabels: Record<string, string> = {
      'preciso-buscar-terreno': isPt ? 'Ainda precisa buscar terreno' : 'Needs site sourcing',
      'areas-mapeadas': isPt ? 'Já possui áreas mapeadas' : 'Has candidate sites',
      'terreno-proprio': isPt ? 'Empresa já possui terreno próprio' : 'Company owns land',
    };
    const landGoalLabels: Record<string, string> = {
      'bts-com-cri': isPt ? 'Estruturar BTS com funding via CRI' : 'Structure BTS with CRI funding',
      'parceria-fii': isPt ? 'Parceria com FII ou construtora' : 'Partner with FII or developer',
      'buscar-inquilino': isPt ? 'Buscar empresa ocupante âncora' : 'Source anchor corporate tenant',
      'avaliar-venda-bts': isPt ? 'Avaliar BTS ou venda direta' : 'Evaluate BTS vs. outright sale',
    };

    const profileLabel = isOccupier
      ? isPt
        ? 'Empresa Ocupante (Locatária BTS)'
        : 'Corporate Occupier (BTS Tenant)'
      : isPt
      ? 'Proprietário de Terreno'
      : 'Landowner';

    const mandateKey = isOccupier ? 'built-to-suit-ocupante' : 'built-to-suit-terreno';

    const result = await submitLead({
      source: 'contact_form',
      subject: `[Built to Suit · ${isOccupier ? 'Empresa Ocupante' : 'Proprietário de Terreno'}] ${cityRegion.trim()}`,
      replyTo: contactEmail.trim(),
      botcheck,
      lead: {
        name: contactName.trim(),
        email: contactEmail.trim(),
        company: companyName.trim() || undefined,
        phone: contactPhone.trim() || undefined,
      },
      fields: isOccupier
        ? {
            'Serviço': 'Built to Suit (BTS)',
            'Perfil do Contato': profileLabel,
            'Tipo de Operação': occupierAssetLabels[assetType] || assetType,
            'Cidade / Região Alvo': cityRegion.trim(),
            'Área Construída Estimada': estimatedArea.trim() || 'Não informada',
            'Prazo de Locação': desiredTerm,
            'Situação do Terreno': landStatusLabels[landStatus] || landStatus,
            'Checklist de Elegibilidade': `${checkedCount}/${activeChecklist.length} itens marcados`,
          }
        : {
            'Serviço': 'Built to Suit (BTS) · Terreno',
            'Perfil do Contato': profileLabel,
            'Perfil do Terreno': landTypeLabels[landProfileType] || landProfileType,
            'Cidade / Região do Terreno': cityRegion.trim(),
            'Área do Terreno (m²)': estimatedArea.trim() || 'Não informada',
            'Objetivo da Estruturação': landGoalLabels[landGoal] || landGoal,
            'Checklist de Elegibilidade': `${checkedCount}/${activeChecklist.length} itens marcados`,
          },
      metadata: {
        mandateType: mandateKey,
        leadProfile,
        assetType: isOccupier ? assetType : landProfileType,
        checkedCount,
      },
    });

    setIsSubmitting(false);

    if (result.ok) {
      setSubmitStatus('success');
      trackLeadEvent({
        method: 'contact_form',
        mandateType: mandateKey,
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
        '@id': 'https://octis.com.br/servicos/built-to-suit#service',
        name: isPt
          ? 'Built to Suit (BTS) Imobiliário para Empresas no Brasil'
          : 'Corporate Built to Suit (BTS) Real Estate Advisory in Brazil',
        alternateName: [
          'Built to Suit',
          'Build to Suit',
          'BTS Imobiliário',
          'Construção Sob Medida',
          'Galpão Built to Suit',
          'Contrato Atípico Art. 54-A',
        ],
        serviceType: 'Built to Suit Imobiliário',
        provider: {
          '@type': 'RealEstateAgent',
          '@id': 'https://octis.com.br/#organization',
          name: 'Octis Real Estate',
          url: 'https://octis.com.br',
          telephone: '+55-11-99541-8189',
        },
        description: isPt
          ? 'Assessoria de Built to Suit para empresas que precisam de fábrica, galpão logístico, loja ou sede construída sob medida sem imobilizar CapEx, com contrato atípico de 10 a 20 anos e aluguel dedutível no Lucro Real.'
          : 'Built to Suit real estate advisory in Brazil for companies commissioning custom factories, warehouses, stores, or headquarters without tying up CapEx under 10 to 20-year atypical leases.',
        areaServed: {
          '@type': 'Country',
          name: 'Brasil',
        },
        url: 'https://octis.com.br/servicos/built-to-suit',
      },
      {
        '@type': 'HowTo',
        '@id': 'https://octis.com.br/servicos/built-to-suit#howto',
        name: isPt
          ? 'Etapas para Estruturar um Projeto Built to Suit no Brasil'
          : 'Stages of a Built to Suit Real Estate Project in Brazil',
        description: isPt
          ? 'Passo a passo da contratação de um imóvel sob medida, do briefing técnico e seleção de terreno até a disputa entre investidores e entrega das chaves.'
          : 'Step-by-step Built to Suit execution from technical briefing and land sourcing to competitive investor bidding and handover.',
        step: phases.map((p, index) => ({
          '@type': 'HowToStep',
          position: index + 1,
          name: p.title,
          text: p.desc,
        })),
      },
      {
        '@type': 'FAQPage',
        '@id': 'https://octis.com.br/servicos/built-to-suit#faq',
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
            name: 'Built to Suit',
            item: 'https://octis.com.br/servicos/built-to-suit',
          },
        ],
      },
    ],
  };

  return (
    <div className="pt-20 min-h-screen bg-white text-gray-900">
      <SEOHead
        titlePt="Built to Suit (BTS): Imóvel Sob Medida Sem CapEx | Octis"
        titleEn="Built to Suit (BTS) in Brazil: Custom Facilities | Octis"
        descriptionPt="Built to Suit para fábricas, galpões, lojas e sedes sem imobilizar CapEx. Contrato atípico de 10 a 20 anos e aluguel dedutível no Lucro Real."
        descriptionEn="Built to Suit factories, warehouses, stores, and offices in Brazil without tying up CapEx. 10 to 20-year atypical leases and investor RFP."
        path="/servicos/built-to-suit"
        ogImage="/images/octis-real-estate-escritorios-corporativos-sao-paulo.jpg"
        ogImageAlt={
          isPt
            ? 'Built to Suit imobiliário de galpões logísticos, fábricas, lojas e sedes corporativas no Brasil | Octis Real Estate'
            : 'Corporate Built to Suit warehouses, factories, retail stores, and offices in Brazil | Octis Real Estate'
        }
        schemaJson={schemaJson}
      />

      {/* Hero Section: 80% Core Demand Focus (Empresas Ocupantes) */}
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
            <span className="text-[#0a1d37] font-semibold">Built to Suit</span>
          </nav>

          {/* Clean Unboxed Kicker */}
          <div className="flex items-center gap-2 text-[#0a1d37] text-xs font-semibold tracking-wide mb-4">
            <span>{isPt ? 'Built to Suit (BTS)' : 'Built to Suit (BTS)'}</span>
            <span aria-hidden="true" className="text-[#c59b27]">
              ·
            </span>
            <span className="text-gray-600 font-medium">
              {isPt
                ? 'Construção Sob Medida para Empresas Ocupantes'
                : 'Custom Corporate Development Without Tying Up CapEx'}
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-8">
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-serif text-gray-900 mb-6 leading-tight font-normal max-w-3xl [text-wrap:balance]">
                {isPt ? (
                  <>
                    Built to Suit:{' '}
                    <span className="text-[#0a1d37] italic">
                      Sua Fábrica, Galpão, Loja ou Sede Construída Sob Medida Sem Imobilizar CapEx
                    </span>
                  </>
                ) : (
                  <>
                    Built to Suit in Brazil:{' '}
                    <span className="text-[#0a1d37] italic">
                      Your Factory, Warehouse, Store, or HQ Built to Spec Without Tying Up CapEx
                    </span>
                  </>
                )}
              </h1>

              {/* Direct Executive Answer Box */}
              <div
                id="como-funciona"
                className="bg-white border border-gray-200 p-6 md:p-7 mb-6 scroll-mt-24"
              >
                <h2 className="text-xs uppercase tracking-wider font-semibold text-[#0a1d37] mb-2">
                  {isPt
                    ? 'Construção sob medida com locação de longo prazo: como funciona'
                    : 'Custom construction with long-term lease: how it works'}
                </h2>
                <p className="text-sm sm:text-base text-gray-700 font-light leading-relaxed">
                  {isPt
                    ? 'No Built to Suit (BTS), um investidor, fundo imobiliário ou incorporadora banca o terreno e constrói o imóvel seguindo exatamente o caderno técnico da sua empresa. Você assina um contrato atípico de 10 a 20 anos (Art. 54-A da Lei do Inquilinato), só passa a pagar aluguel na entrega das chaves, mantém o caixa livre para crescer e deduz 100% do aluguel como despesa operacional no Lucro Real.'
                    : 'In Built to Suit (BTS), an investor, REIT (FII), or developer funds the land and builds the facility to your exact engineering specs. Your company signs an atypical 10 to 20-year lease (Law 8,245/91, Art. 54-A), begins paying rent only at handover, keeps cash inside core operations, and deducts 100% of rent as OPEX under Lucro Real.'}
                </p>
              </div>

              {/* Clean Jump Links */}
              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 mb-7 text-xs font-medium text-gray-600">
                <a
                  href="#operacoes-bts"
                  className="hover:text-[#0a1d37] underline decoration-gray-300 hover:decoration-[#0a1d37] underline-offset-4 transition-colors"
                >
                  {isPt ? 'Operações atendidas' : 'Eligible facilities'}
                </a>
                <a
                  href="#bts-comparativo"
                  className="hover:text-[#0a1d37] underline decoration-gray-300 hover:decoration-[#0a1d37] underline-offset-4 transition-colors"
                >
                  {isPt ? 'BTS vs. Obra Própria vs. Pronto' : 'BTS vs. Self-Build vs. Ready'}
                </a>
                <a
                  href="#etapas-bts"
                  className="hover:text-[#0a1d37] underline decoration-gray-300 hover:decoration-[#0a1d37] underline-offset-4 transition-colors"
                >
                  {isPt ? 'Etapas do projeto' : 'Project stages'}
                </a>
                <a
                  href="#para-donos-de-terreno"
                  className="hover:text-[#0a1d37] underline decoration-gray-300 hover:decoration-[#0a1d37] underline-offset-4 transition-colors"
                >
                  {isPt ? 'Para donos de terreno' : 'For landowners'}
                </a>
                <a
                  href="#analise-bts"
                  className="hover:text-[#0a1d37] underline decoration-gray-300 hover:decoration-[#0a1d37] underline-offset-4 transition-colors"
                >
                  {isPt ? 'Checklist e estudo' : 'Checklist and review'}
                </a>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 items-stretch sm:items-center">
                <button
                  type="button"
                  onClick={switchToOccupierForm}
                  data-button-navy="true"
                  style={{ color: '#ffffff', WebkitTextFillColor: '#ffffff' }}
                  className="px-7 py-3.5 bg-[#0a1d37] !text-white text-white hover:bg-[#122b4f] font-semibold text-xs uppercase tracking-wider inline-flex items-center justify-center gap-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {isPt ? 'Solicitar Estudo de BTS' : 'Request BTS Feasibility'}{' '}
                  <ArrowRight className="w-4 h-4" />
                </button>
                <a
                  href={`https://wa.me/5511995418189?text=${whatsappText}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() =>
                    trackLeadEvent({
                      method: 'whatsapp',
                      mandateType: 'built-to-suit-ocupante',
                      linkUrl: `https://wa.me/5511995418189?text=${whatsappText}`,
                    })
                  }
                  className="px-6 py-3.5 bg-white border border-gray-300 text-gray-800 hover:border-[#0a1d37] font-semibold text-xs uppercase tracking-wider inline-flex items-center justify-center gap-2 transition-colors whitespace-nowrap shrink-0"
                >
                  <PhoneCall className="w-4 h-4 text-[#c59b27]" />
                  {isPt ? 'Falar por WhatsApp' : 'Chat on WhatsApp'}
                </a>
                <a
                  href="#bts-comparativo"
                  className="px-4 py-3.5 text-[#0a1d37] hover:text-[#c59b27] font-semibold text-xs uppercase tracking-wider inline-flex items-center justify-center gap-1.5 transition-colors whitespace-nowrap shrink-0"
                >
                  {isPt ? 'Comparar Modelos' : 'Compare Options'}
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
                    {isPt ? 'Assessoria ao Ocupante' : 'Occupier Advisory'}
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
                      ? 'Contrato atípico de 10 a 20 anos (Lei 8.245/91, Art. 54-A) sem revisional'
                      : 'Atypical 10 to 20-year lease (Law 8,245/91, Art. 54-A) without judicial resets'}
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-[#c59b27] shrink-0 mt-0.5" />
                  <span>
                    {isPt
                      ? 'Zero imobilização de CapEx no terreno e na obra civil'
                      : 'Zero CapEx tied up in land purchase or civil works'}
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-[#c59b27] shrink-0 mt-0.5" />
                  <span>
                    {isPt
                      ? 'Aluguel 100% dedutível como despesa operacional no Lucro Real'
                      : '100% rent deductibility as OPEX under Lucro Real'}
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-[#c59b27] shrink-0 mt-0.5" />
                  <span>
                    {isPt
                      ? 'Disputa fechada sob NDA entre FIIs, construtoras e investidores'
                      : 'Confidential RFP under NDA across FIIs, builders, and investors'}
                  </span>
                </li>
              </ul>
              <div className="mt-5 pt-4 border-t border-gray-100 text-[11px] text-gray-500 font-light leading-relaxed">
                {isPt
                  ? 'É dono de terreno bem localizado e quer estruturar um BTS? '
                  : 'Own a strategic land parcel and want to structure a BTS? '}
                <a
                  href="#para-donos-de-terreno"
                  className="text-[#0a1d37] font-medium underline underline-offset-2 hover:text-[#c59b27]"
                >
                  {isPt ? 'Veja a seção para proprietários' : 'See the landowner section'}
                </a>
                .
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 1: Quais Operações Funcionam Melhor em Built to Suit */}
      <section
        id="operacoes-bts"
        className="py-16 md:py-22 bg-white border-b border-gray-200 scroll-mt-24"
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="max-w-3xl mb-12">
            <div className="text-[#0a1d37] text-xs font-semibold tracking-wide mb-3">
              {isPt ? '01. Operações atendidas' : '01. Eligible operations'}
            </div>
            <h2 className="text-3xl sm:text-4xl font-serif text-gray-900 mb-4 font-normal [text-wrap:balance]">
              {isPt
                ? 'Onde o Built to Suit entrega mais resultado para a empresa ocupante'
                : 'Where Built to Suit makes the strongest business case for occupiers'}
            </h2>
            <p className="text-gray-600 text-sm sm:text-base font-light leading-relaxed">
              {isPt
                ? 'Construir sob medida compensa quando o imóvel faz parte direta da eficiência da operação e o estoque pronto da região obriga a empresa a gastar alto em adaptações ou aceitar gargalos diários.'
                : 'Building to spec pays off when the facility directly drives daily efficiency and ready market stock forces costly retrofits or layout compromises.'}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {btsOperations.map((op, idx) => {
              const Icon = op.icon;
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
                      {op.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-gray-700 font-light leading-relaxed mb-4">
                      {op.fit}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-gray-200 space-y-2.5 text-xs">
                    <div>
                      <span className="font-semibold text-[#0a1d37] block mb-0.5">
                        {isPt ? 'Por que optar por BTS' : 'Why Built to Suit'}
                      </span>
                      <span className="text-gray-600 font-light">{op.whyBts}</span>
                    </div>
                    <div>
                      <span className="font-semibold text-[#0a1d37] block mb-0.5">
                        {isPt ? 'Estrutura usual de mercado' : 'Typical market structure'}
                      </span>
                      <span className="text-gray-600 font-light">{op.specs}</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Section 2: Critérios de Precificação + Comparativo 3 Colunas */}
      <section
        id="criterios-bts"
        className="py-16 md:py-22 bg-[#f8fafc] border-b border-gray-200 scroll-mt-24"
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="max-w-3xl mb-12">
            <div className="text-[#0a1d37] text-xs font-semibold tracking-wide mb-3">
              {isPt ? '02. Precificação e estrutura financeira' : '02. Pricing and structure'}
            </div>
            <h2 className="text-3xl sm:text-4xl font-serif text-gray-900 mb-4 font-normal [text-wrap:balance]">
              {isPt
                ? 'O que define o valor do aluguel em um projeto Built to Suit'
                : 'What drives monthly rent in a Built to Suit lease'}
            </h2>
            <p className="text-gray-600 text-sm sm:text-base font-light leading-relaxed">
              {isPt
                ? 'Em BTS, o aluguel não sai de uma tabela genérica de metro quadrado. Ele é a conta direta do custo total do terreno e da obra somada à taxa de retorno exigida pelo investidor para o crédito da sua empresa.'
                : 'BTS rent does not come from a generic market chart. It reflects total land and construction cost multiplied by the yield investors require for your company credit.'}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16">
            {investorPillars.map((item, idx) => (
              <div key={idx} className="p-7 bg-white border border-gray-200">
                <span className="text-xs font-mono font-semibold text-[#c59b27] block mb-2">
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

          {/* 3-Column Comparison Table: BTS vs. Obra Própria vs. Imóvel Pronto */}
          <div id="bts-comparativo" className="max-w-7xl mx-auto scroll-mt-24">
            <div className="mb-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <span className="text-xs font-semibold text-[#0a1d37] block mb-1">
                  {isPt ? 'Comparativo para diretoria financeira' : 'Decision-maker comparison'}
                </span>
                <h2 className="text-2xl sm:text-3xl font-serif text-gray-900 font-normal">
                  {isPt
                    ? 'Built to Suit vs. Obra Própria vs. Galpão ou Imóvel Pronto'
                    : 'Built to Suit vs. Self-Build vs. Ready Warehouse / Office'}
                </h2>
              </div>
              <Link
                to="/servicos/sale-and-leaseback"
                className="text-xs font-semibold uppercase tracking-wider text-[#0a1d37] hover:text-[#c59b27] inline-flex items-center gap-1.5 transition-colors shrink-0"
              >
                {isPt ? 'Já tem imóvel próprio? Veja Sale & Leaseback' : 'Already own a building? See Sale & Leaseback'}{' '}
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="overflow-x-auto border border-gray-200 bg-white">
              <table className="w-full text-left border-collapse min-w-[760px]">
                <thead>
                  <tr className="bg-[#0a1d37] text-white">
                    <th className="py-4 px-5 text-xs uppercase tracking-wider font-semibold w-44">
                      {isPt ? 'Critério' : 'Criteria'}
                    </th>
                    <th className="py-4 px-5 text-xs uppercase tracking-wider font-semibold text-[#e6c45c]">
                      {isPt ? 'Built to Suit (BTS)' : 'Built to Suit (BTS)'}
                    </th>
                    <th className="py-4 px-5 text-xs uppercase tracking-wider font-semibold text-gray-200">
                      {isPt ? 'Obra Própria (CapEx)' : 'Self-Build (CapEx)'}
                    </th>
                    <th className="py-4 px-5 text-xs uppercase tracking-wider font-semibold text-gray-300">
                      {isPt ? 'Galpão ou Imóvel Pronto' : 'Ready Facility Lease'}
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200 text-xs sm:text-sm">
                  {comparisonRows.map((row, idx) => (
                    <tr key={idx} className={idx % 2 === 0 ? 'bg-white' : 'bg-[#f8fafc]'}>
                      <td className="py-4 px-5 font-medium text-gray-900 align-top">
                        {row.criteria}
                      </td>
                      <td className="py-4 px-5 text-gray-900 font-normal align-top leading-relaxed bg-[#f8fafc]/70">
                        {row.bts}
                      </td>
                      <td className="py-4 px-5 text-gray-600 font-light align-top leading-relaxed">
                        {row.ownBuild}
                      </td>
                      <td className="py-4 px-5 text-gray-600 font-light align-top leading-relaxed">
                        {row.readyLease}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Clean Hairline Legal & Tax Note (Zero thick left border) */}
            <div className="mt-6 bg-white border border-gray-200 p-6 flex items-start gap-4">
              <Scale className="w-5 h-5 text-[#c59b27] shrink-0 mt-0.5" />
              <div>
                <h3 className="text-sm sm:text-base font-serif text-gray-900 font-normal mb-1">
                  {isPt
                    ? 'Nota de revisão jurídica, tributária e contábil'
                    : 'Legal, tax, and accounting review note'}
                </h3>
                <p className="text-xs sm:text-sm text-gray-600 font-light leading-relaxed">
                  {isPt
                    ? 'Antes de assinar qualquer proposta vinculante de Built to Suit, recomendamos validar com o jurídico e a contabilidade da empresa a dedutibilidade do aluguel no Lucro Real, o reconhecimento do direito de uso e do passivo pelo CPC 06 / IFRS 16, as garantias exigidas, a cláusula de vigência na matrícula e as penalidades previstas no Art. 54-A da Lei 8.245/91.'
                    : 'Before executing any binding BTS commitment, your legal and tax teams should confirm Lucro Real deductibility, IFRS 16 / CPC 06 balance-sheet recognition, lease guarantees, title registration, and Article 54-A early-termination mechanics.'}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: Etapas de um Built to Suit (Synced with HowTo JSON-LD) */}
      <section
        id="etapas-bts"
        className="py-16 md:py-22 bg-white border-b border-gray-200 scroll-mt-24"
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="max-w-3xl mb-12">
            <div className="text-[#0a1d37] text-xs font-semibold tracking-wide mb-3">
              {isPt ? '03. Etapas da contratação' : '03. Execution stages'}
            </div>
            <h2 className="text-3xl sm:text-4xl font-serif text-gray-900 mb-4 font-normal [text-wrap:balance]">
              {isPt
                ? 'Como a Octis conduz o Built to Suit do briefing à entrega das chaves'
                : 'How Octis leads your Built to Suit from brief to handover'}
            </h2>
            <p className="text-gray-600 text-sm sm:text-base font-light leading-relaxed">
              {isPt
                ? 'Nosso papel é ficar ao lado da empresa ocupante: organizar o caderno técnico, trazer múltiplos investidores e construtoras para a mesa e garantir que o aluguel final reflita competição real de mercado.'
                : 'We sit on the occupier side: structuring the technical brief, running competitive bidding among investors and builders, and locking fair long-term lease terms.'}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-5">
            {phases.map((phase) => (
              <div
                key={phase.step}
                className="p-6 bg-[#f8fafc] border border-gray-200 flex flex-col"
              >
                <div className="flex items-center justify-between mb-4 pb-3 border-b border-gray-200">
                  <span className="text-xs font-mono font-semibold text-[#0a1d37] tabular-nums">
                    {isPt ? `ETAPA ${phase.step}` : `STAGE ${phase.step}`}
                  </span>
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
            <div className="text-[#0a1d37] text-xs font-semibold tracking-wide mb-3">
              {isPt ? '04. Pontos de atenção' : '04. Risk controls'}
            </div>
            <h2 className="text-3xl sm:text-4xl font-serif text-gray-900 mb-4 font-normal [text-wrap:balance]">
              {isPt
                ? 'Os cinco erros que encarecem um Built to Suit e como evitá-los'
                : 'Five mistakes that inflate Built to Suit costs and how to prevent them'}
            </h2>
            <p className="text-gray-600 text-sm sm:text-base font-light leading-relaxed">
              {isPt
                ? 'Um contrato de 15 anos não aceita improviso na origem. Tratar cada risco técnico e contratual antes da assinatura evita surpresas na obra e na operação.'
                : 'A 15-year lease leaves no room for loose terms upfront. Addressing technical and contractual risks before signing protects schedule and margins.'}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {risksAndMitigations.map((item, idx) => (
              <div
                key={idx}
                className="p-6 bg-white border border-gray-200 flex flex-col justify-between"
              >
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

            {/* 6th slot: Independent advisory */}
            <div className="p-6 bg-[#0a1d37] text-white flex flex-col justify-between">
              <div>
                <div className="inline-flex items-center gap-2 text-[#c59b27] text-xs font-semibold mb-3">
                  <Lock className="w-4 h-4" />
                  <span>{isPt ? 'Avaliação sem viés' : 'Conflict-free advice'}</span>
                </div>
                <h3 className="text-lg font-serif text-white mb-2.5 font-normal">
                  {isPt
                    ? 'Se um galpão pronto resolver melhor, avisamos no início'
                    : 'If ready stock beats BTS, we tell you upfront'}
                </h3>
                <p className="text-xs text-gray-300 font-light leading-relaxed mb-5">
                  {isPt
                    ? 'A Octis também atua na locação de galpões logísticos e escritórios prontos. Quando o prazo de entrada é curto ou a conta de adaptação no imóvel existente vence o BTS, colocamos as duas opções lado a lado.'
                    : 'Octis also represents tenants on ready warehouses and offices. When your timeline is tight or adapting existing stock beats a ground-up BTS, we compare both side by side.'}
                </p>
              </div>
              <button
                type="button"
                onClick={switchToOccupierForm}
                className="text-xs font-semibold uppercase tracking-wider text-white hover:text-[#c59b27] inline-flex items-center gap-1.5 transition-colors cursor-pointer w-fit"
              >
                {isPt ? 'Comparar BTS vs. Imóvel Pronto' : 'Compare BTS vs. Ready Stock'}{' '}
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Section 5 (~20% Secondary Organic Section): Para Proprietários de Terrenos */}
      <section
        id="para-donos-de-terreno"
        className="py-16 md:py-20 bg-white border-b border-gray-200 scroll-mt-24"
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="bg-[#f8fafc] border border-gray-200 p-8 md:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8">
              <div className="flex items-center gap-2 text-[#0a1d37] text-xs font-semibold tracking-wide mb-3">
                <Landmark className="w-4 h-4 text-[#c59b27]" />
                <span>
                  {isPt
                    ? 'Para Proprietários de Terrenos · Estruturação e Funding'
                    : 'For Landowners · Structuring & Funding'}
                </span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-serif text-gray-900 mb-3 font-normal [text-wrap:balance]">
                {isPt
                  ? 'Tem um terreno bem localizado e quer estruturar um Built to Suit?'
                  : 'Own a well-located land parcel and want to structure a Built to Suit?'}
              </h2>
              <p className="text-sm sm:text-base text-gray-600 font-light leading-relaxed mb-6">
                {isPt
                  ? 'No Brasil, quem destrava o financiamento de um Built to Suit é o contrato assinado com a empresa ocupante. Para donos de terrenos urbanos, comerciais, logísticos ou industriais bem posicionados, a Octis ajuda a conectar a área a empresas em expansão e a estruturar o capital da obra via CRI (securitização dos aluguéis futuros) ou parceria com FIIs e investidores.'
                  : 'In Brazil, construction funding follows a signed tenant lease. For owners of strategic commercial, logistics, or industrial land, Octis connects your site to active corporate occupiers and structures build funding via CRI securitization or FII / investor joint ventures.'}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
                <div className="p-4 bg-white border border-gray-200">
                  <span className="font-semibold text-[#0a1d37] block mb-1">
                    {isPt ? '01. Conexão com demanda real' : '01. Active occupier matching'}
                  </span>
                  <p className="text-gray-600 font-light leading-relaxed">
                    {isPt
                      ? 'Apresentamos sua área a redes varejistas, operadores logísticos, clínicas e indústrias com mandato ativo.'
                      : 'We pitch your site to retail chains, logistics operators, healthcare groups, and manufacturers expanding now.'}
                  </p>
                </div>
                <div className="p-4 bg-white border border-gray-200">
                  <span className="font-semibold text-[#0a1d37] block mb-1">
                    {isPt ? '02. Funding da obra via CRI' : '02. Construction funding via CRI'}
                  </span>
                  <p className="text-gray-600 font-light leading-relaxed">
                    {isPt
                      ? 'Com o contrato atípico assinado, antecipamos o fluxo de aluguéis via securitizadora para financiar a obra.'
                      : 'Once the atypical lease is signed, we securitize future rent flows via CRI to finance the build.'}
                  </p>
                </div>
                <div className="p-4 bg-white border border-gray-200">
                  <span className="font-semibold text-[#0a1d37] block mb-1">
                    {isPt ? '03. Parceiro investidor ou venda' : '03. Investor partner or sale'}
                  </span>
                  <p className="text-gray-600 font-light leading-relaxed">
                    {isPt
                      ? 'Estruturamos parceria com FII/construtora para renda longa ou comparamos com a venda direta do terreno.'
                      : 'We structure an FII/developer partnership for long-term income or benchmark against an outright land sale.'}
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-4 flex flex-col gap-3">
              <button
                type="button"
                onClick={switchToLandownerForm}
                data-button-navy="true"
                style={{ color: '#ffffff', WebkitTextFillColor: '#ffffff' }}
                className="w-full px-6 py-3.5 bg-[#0a1d37] !text-white text-white hover:bg-[#122b4f] font-semibold text-xs uppercase tracking-wider inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <MapPin className="w-4 h-4 text-[#c59b27]" />
                {isPt ? 'Avaliar Meu Terreno para BTS' : 'Evaluate My Land for BTS'}
              </button>
              <Link
                to="/servicos/funding-imobiliario-antecipacao-recebiveis-cri"
                className="w-full px-5 py-3 bg-white border border-gray-300 text-gray-800 hover:border-[#0a1d37] font-semibold text-xs uppercase tracking-wider inline-flex items-center justify-center gap-2 transition-colors text-center"
              >
                {isPt ? 'Entender Funding via CRI' : 'Explore CRI Funding'}
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
              <Link
                to="/vender-terreno-para-construtora"
                className="text-center text-xs font-medium text-gray-600 hover:text-[#0a1d37] underline underline-offset-4 py-1 transition-colors"
              >
                {isPt
                  ? 'Prefere vender o terreno para construtora?'
                  : 'Prefer selling land outright to a developer?'}
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Section 6: Checklist Interativo + Captura de Leads (Empresa Ocupante vs. Proprietário de Terreno) */}
      <section
        id="analise-bts"
        className="py-16 md:py-22 bg-white border-b border-gray-200 scroll-mt-24"
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="max-w-3xl mb-10">
            <div className="text-[#0a1d37] text-xs font-semibold tracking-wide mb-3">
              {isPt ? '05. Estudo preliminar em sigilo' : '05. Confidential feasibility'}
            </div>
            <h2 className="text-3xl sm:text-4xl font-serif text-gray-900 mb-4 font-normal [text-wrap:balance]">
              {isPt
                ? 'Checklist de elegibilidade e solicitação de estudo de Built to Suit'
                : 'Eligibility checklist and Built to Suit feasibility request'}
            </h2>
            <p className="text-gray-600 text-sm sm:text-base font-light leading-relaxed">
              {isPt
                ? 'Selecione seu perfil abaixo para conferir os critérios de viabilidade e enviar os dados básicos do projeto em sigilo para nossa equipe.'
                : 'Choose your role below to check eligibility criteria and share basic project details confidentially with our team.'}
            </p>
          </div>

          {/* Interactive Role Switcher (Occupier default 80% | Landowner secondary 20%) */}
          <div className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#f8fafc] border border-gray-200 mb-8">
            <button
              type="button"
              onClick={() => {
                setLeadProfile('ocupante');
                setSubmitStatus('idle');
              }}
              aria-pressed={leadProfile === 'ocupante'}
              className={`px-5 py-2.5 text-xs font-semibold uppercase tracking-wider transition-colors whitespace-nowrap cursor-pointer ${
                leadProfile === 'ocupante'
                  ? 'bg-[#0a1d37] text-white'
                  : 'text-gray-700 hover:text-[#0a1d37]'
              }`}
            >
              {isPt
                ? 'Sou Empresa Ocupante (Quero Alugar BTS)'
                : 'Corporate Occupier (Seeking BTS)'}
            </button>
            <button
              type="button"
              onClick={() => {
                setLeadProfile('terreno');
                setSubmitStatus('idle');
              }}
              aria-pressed={leadProfile === 'terreno'}
              className={`px-5 py-2.5 text-xs font-semibold uppercase tracking-wider transition-colors whitespace-nowrap cursor-pointer ${
                leadProfile === 'terreno'
                  ? 'bg-[#0a1d37] text-white'
                  : 'text-gray-700 hover:text-[#0a1d37]'
              }`}
            >
              {isPt ? 'Sou Proprietário de Terreno' : 'Landowner (Land for BTS)'}
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Column: Eligibility Checklist + Required First Inputs */}
            <div className="lg:col-span-6 space-y-6">
              <div
                id="checklist-bts"
                className="bg-white border border-gray-200 p-7 scroll-mt-24"
              >
                <div className="flex items-center justify-between gap-4 mb-5 pb-4 border-b border-gray-200">
                  <div className="flex items-center gap-2.5">
                    <ClipboardCheck className="w-5 h-5 text-[#0a1d37]" />
                    <h3 className="text-xl font-serif text-gray-900 font-normal">
                      {leadProfile === 'ocupante'
                        ? isPt
                          ? 'Checklist de elegibilidade (Empresa Ocupante)'
                          : 'Eligibility checklist (Corporate Occupier)'
                        : isPt
                        ? 'Checklist de elegibilidade (Terreno para BTS)'
                        : 'Eligibility checklist (Landowner)'}
                    </h3>
                  </div>
                  <span className="text-xs font-mono font-semibold text-[#0a1d37] tabular-nums">
                    {checkedCount}/{activeChecklist.length}
                  </span>
                </div>

                <div className="space-y-2.5 mb-5">
                  {activeChecklist.map((item, idx) => {
                    const isChecked = activeCheckedState[idx];
                    return (
                      <button
                        key={`${leadProfile}-${idx}`}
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
                        ? 'Alta aderência ao BTS:'
                        : 'Strong BTS fit:'
                      : isPt
                      ? 'Análise recomendada:'
                      : 'Initial screening:'}
                  </strong>{' '}
                  {leadProfile === 'ocupante'
                    ? checkedCount >= 4
                      ? isPt
                        ? 'Seu projeto reúne os elementos principais que FIIs e construtoras pedem para precificar um Built to Suit competitivo.'
                        : 'Your project meets the core benchmarks FIIs and developers need to price a competitive Built to Suit.'
                      : isPt
                      ? 'Mesmo com 2 ou 3 pontos marcados, vale comparar a conta do BTS com a locação e adaptação de um galpão ou imóvel pronto.'
                      : 'Even with 2 or 3 items checked, we can benchmark BTS directly against leasing and adapting an existing facility.'
                    : checkedCount >= 4
                    ? isPt
                      ? 'A área tem boas condições iniciais para prospecção de inquilinos âncora e estruturação de obra com investidor ou CRI.'
                      : 'Your land shows solid early potential for anchor-tenant outreach and investor or CRI construction funding.'
                    : isPt
                    ? 'Podemos fazer uma leitura rápida de zoneamento e vocação para indicar se o melhor caminho é BTS, permuta ou venda direta.'
                    : 'We can review zoning and market demand quickly to advise whether BTS, a joint venture, or outright sale fits best.'}
                </div>
              </div>

              <div className="bg-[#f8fafc] border border-gray-200 p-7">
                <div className="flex items-center gap-2.5 mb-4 pb-3 border-b border-gray-200">
                  <FileCheck2 className="w-5 h-5 text-[#c59b27]" />
                  <h3 className="text-lg font-serif text-gray-900 font-normal">
                    {isPt
                      ? 'O que você recebe na primeira conversa'
                      : 'What you receive from our first review'}
                  </h3>
                </div>
                <ul className="space-y-2.5 text-xs sm:text-sm text-gray-700 font-light">
                  <li className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-[#c59b27] shrink-0 mt-0.5" />
                    <span>
                      {leadProfile === 'ocupante'
                        ? isPt
                          ? 'Faixa indicativa de aluguel mensal/m² e cap rate praticados para o seu setor e região'
                          : 'Indicative monthly rent/sqm and cap rate benchmarks for your sector and corridor'
                        : isPt
                        ? 'Leitura de vocação do terreno (logística, industrial, varejo ou corporativo) e liquidez da região'
                        : 'Site vocation review (logistics, industrial, retail, or office) and local tenant demand'}
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-[#c59b27] shrink-0 mt-0.5" />
                    <span>
                      {leadProfile === 'ocupante'
                        ? isPt
                          ? 'Comparação realista de prazo e custo entre BTS e imóveis prontos disponíveis na mesma região'
                          : 'Realistic timeline and cost comparison between BTS and ready inventory in the same submarket'
                        : isPt
                        ? 'Caminhos possíveis de funding (CRI após locação, parceria com FII ou venda direta a desenvolvedor)'
                        : 'Funding routes (post-lease CRI securitization, FII joint venture, or outright developer sale)'}
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-[#c59b27] shrink-0 mt-0.5" />
                    <span>
                      {isPt
                        ? 'Atendimento direto sob confidencialidade, sem expor o nome da empresa ou do terreno ao mercado'
                        : 'Direct confidential handling without exposing your company or land identity to the open market'}
                    </span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Right Column: Segmented Lead Capture Form */}
            <div className="lg:col-span-6 bg-[#f8fafc] border border-gray-200 p-7 md:p-8">
              <div className="mb-6 pb-4 border-b border-gray-200">
                <span className="text-xs font-semibold text-[#c59b27] block mb-1.5">
                  {leadProfile === 'ocupante'
                    ? isPt
                      ? 'Demanda Corporativa · Empresa Ocupante'
                      : 'Corporate Demand · Occupier Inquiry'
                    : isPt
                    ? 'Captação de Áreas · Proprietário de Terreno'
                    : 'Land Origination · Landowner Inquiry'}
                </span>
                <h3 className="text-2xl font-serif text-gray-900 font-normal mb-2">
                  {leadProfile === 'ocupante'
                    ? isPt
                      ? 'Solicitar estudo preliminar de Built to Suit'
                      : 'Request a Built to Suit feasibility study'
                    : isPt
                    ? 'Enviar dados do terreno para avaliação de BTS'
                    : 'Submit your land for BTS evaluation'}
                </h3>
                <p className="text-xs sm:text-sm text-gray-600 font-light leading-relaxed">
                  {leadProfile === 'ocupante'
                    ? isPt
                      ? 'Informe a operação, região e metragem aproximada. Retornamos com uma leitura inicial de viabilidade, prazo e investidores aderentes.'
                      : 'Share your operation, target corridor, and approximate area. We follow up with initial feasibility, schedule, and suitable investors.'
                    : isPt
                    ? 'Informe localização, metragem e vocação do terreno. Analisamos o potencial de conexão com ocupantes e estruturação via CRI ou FII.'
                    : 'Share site location, size, and zoning profile. We review tenant matching potential and CRI or FII structuring options.'}
                </p>
              </div>

              {submitStatus === 'success' ? (
                <div className="bg-white border border-emerald-200 p-6 space-y-3">
                  <div className="flex items-center gap-2 text-emerald-700 font-semibold text-sm">
                    <CheckCircle2 className="w-5 h-5" />
                    <span>
                      {isPt
                        ? 'Solicitação recebida em sigilo'
                        : 'Confidential inquiry received'}
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm text-gray-600 font-light leading-relaxed">
                    {leadProfile === 'ocupante'
                      ? isPt
                        ? 'Recebemos o briefing do seu projeto Built to Suit. Nossa equipe vai revisar a região e retornar pelo e-mail ou telefone informado.'
                        : 'We received your Built to Suit brief. Our advisors will review the corridor and follow up via email or phone.'
                      : isPt
                      ? 'Recebemos os dados do seu terreno. Nossa equipe vai avaliar a localização e retornar com os caminhos possíveis de estruturação.'
                      : 'We received your land profile. Our team will evaluate the site and follow up with structuring options.'}
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitStatus('idle');
                      setCityRegion('');
                      setEstimatedArea('');
                    }}
                    className="text-xs font-semibold uppercase tracking-wider text-[#0a1d37] hover:text-[#c59b27] cursor-pointer"
                  >
                    {isPt ? 'Enviar outra solicitação' : 'Submit another inquiry'}
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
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

                  {leadProfile === 'ocupante' ? (
                    <>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label
                            htmlFor="bts-asset-type"
                            className="block text-[11px] uppercase tracking-wider font-semibold text-gray-700 mb-1.5"
                          >
                            {isPt ? 'Tipo de operação *' : 'Facility type *'}
                          </label>
                          <select
                            id="bts-asset-type"
                            value={assetType}
                            onChange={(e) => setAssetType(e.target.value)}
                            className="w-full px-3.5 py-2.5 bg-white border border-gray-300 text-sm text-gray-900 focus:outline-none focus:border-[#0a1d37]"
                          >
                            <option value="galpao-logistico">
                              {isPt ? 'Galpão logístico / CD / Frio' : 'Warehouse / DC / Cold storage'}
                            </option>
                            <option value="fabrica-industria">
                              {isPt ? 'Fábrica / Planta industrial' : 'Factory / Industrial plant'}
                            </option>
                            <option value="varejo-saude-ensino">
                              {isPt ? 'Loja / Varejo / Clínica / Escola' : 'Retail / Clinic / School'}
                            </option>
                            <option value="sede-datacenter">
                              {isPt ? 'Sede corporativa / Data center' : 'Corporate HQ / Data center'}
                            </option>
                          </select>
                        </div>

                        <div>
                          <label
                            htmlFor="bts-term"
                            className="block text-[11px] uppercase tracking-wider font-semibold text-gray-700 mb-1.5"
                          >
                            {isPt ? 'Prazo de contrato' : 'Target lease term'}
                          </label>
                          <select
                            id="bts-term"
                            value={desiredTerm}
                            onChange={(e) => setDesiredTerm(e.target.value)}
                            className="w-full px-3.5 py-2.5 bg-white border border-gray-300 text-sm text-gray-900 focus:outline-none focus:border-[#0a1d37]"
                          >
                            <option value="10-a-15-anos">
                              {isPt ? '10 a 15 anos' : '10 to 15 years'}
                            </option>
                            <option value="15-a-20-anos">
                              {isPt ? '15 a 20 anos' : '15 to 20 years'}
                            </option>
                            <option value="acima-20-anos">
                              {isPt ? 'Acima de 20 anos' : '20+ years'}
                            </option>
                            <option value="a-definir">
                              {isPt ? 'Ainda avaliando' : 'Still evaluating'}
                            </option>
                          </select>
                        </div>
                      </div>

                      <div>
                        <label
                          htmlFor="bts-land-status"
                          className="block text-[11px] uppercase tracking-wider font-semibold text-gray-700 mb-1.5"
                        >
                          {isPt ? 'Situação do terreno' : 'Land status'}
                        </label>
                        <select
                          id="bts-land-status"
                          value={landStatus}
                          onChange={(e) => setLandStatus(e.target.value)}
                          className="w-full px-3.5 py-2.5 bg-white border border-gray-300 text-sm text-gray-900 focus:outline-none focus:border-[#0a1d37]"
                        >
                          <option value="preciso-buscar-terreno">
                            {isPt
                              ? 'Não temos terreno (precisamos buscar junto com o investidor)'
                              : 'No land yet (need site sourcing with investor)'}
                          </option>
                          <option value="areas-mapeadas">
                            {isPt
                              ? 'Já temos 1 ou mais áreas mapeadas na região'
                              : 'We already identified candidate sites'}
                          </option>
                          <option value="terreno-proprio">
                            {isPt
                              ? 'A empresa já é dona do terreno'
                              : 'Our company already owns the land'}
                          </option>
                        </select>
                      </div>
                    </>
                  ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor="bts-land-type"
                          className="block text-[11px] uppercase tracking-wider font-semibold text-gray-700 mb-1.5"
                        >
                          {isPt ? 'Perfil do terreno *' : 'Land profile *'}
                        </label>
                        <select
                          id="bts-land-type"
                          value={landProfileType}
                          onChange={(e) => setLandProfileType(e.target.value)}
                          className="w-full px-3.5 py-2.5 bg-white border border-gray-300 text-sm text-gray-900 focus:outline-none focus:border-[#0a1d37]"
                        >
                          <option value="terreno-logistico">
                            {isPt ? 'Logístico / eixo rodoviário' : 'Logistics / highway'}
                          </option>
                          <option value="terreno-industrial">
                            {isPt ? 'Industrial' : 'Industrial'}
                          </option>
                          <option value="terreno-comercial">
                            {isPt ? 'Esquina / ponto comercial urbano' : 'Urban commercial corner'}
                          </option>
                          <option value="terreno-corporativo">
                            {isPt ? 'Corporativo / uso misto' : 'Corporate / mixed-use'}
                          </option>
                        </select>
                      </div>

                      <div>
                        <label
                          htmlFor="bts-land-goal"
                          className="block text-[11px] uppercase tracking-wider font-semibold text-gray-700 mb-1.5"
                        >
                          {isPt ? 'Modelo desejado' : 'Preferred structure'}
                        </label>
                        <select
                          id="bts-land-goal"
                          value={landGoal}
                          onChange={(e) => setLandGoal(e.target.value)}
                          className="w-full px-3.5 py-2.5 bg-white border border-gray-300 text-sm text-gray-900 focus:outline-none focus:border-[#0a1d37]"
                        >
                          <option value="bts-com-cri">
                            {isPt ? 'BTS com funding via CRI' : 'BTS funded via CRI'}
                          </option>
                          <option value="parceria-fii">
                            {isPt ? 'Parceria com FII ou construtora' : 'FII / developer joint venture'}
                          </option>
                          <option value="buscar-inquilino">
                            {isPt ? 'Conectar com inquilino âncora' : 'Match with anchor tenant'}
                          </option>
                          <option value="avaliar-venda-bts">
                            {isPt ? 'Avaliar BTS ou venda direta' : 'Evaluate BTS vs. sale'}
                          </option>
                        </select>
                      </div>
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="bts-city"
                        className="block text-[11px] uppercase tracking-wider font-semibold text-gray-700 mb-1.5"
                      >
                        {leadProfile === 'ocupante'
                          ? isPt
                            ? 'Cidade / Região desejada *'
                            : 'Target city / region *'
                          : isPt
                          ? 'Cidade / Região do terreno *'
                          : 'Land city / region *'}
                      </label>
                      <input
                        id="bts-city"
                        type="text"
                        required
                        value={cityRegion}
                        onChange={(e) => setCityRegion(e.target.value)}
                        placeholder={
                          isPt ? 'Ex.: Cajamar, Campinas ou Extrema' : 'e.g. São Paulo, Campinas, Extrema'
                        }
                        className="w-full px-3.5 py-2.5 bg-white border border-gray-300 text-sm text-gray-900 focus:outline-none focus:border-[#0a1d37]"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="bts-area"
                        className="block text-[11px] uppercase tracking-wider font-semibold text-gray-700 mb-1.5"
                      >
                        {leadProfile === 'ocupante'
                          ? isPt
                            ? 'Área construída estimada (m²)'
                            : 'Estimated built area (sqm)'
                          : isPt
                          ? 'Área total do terreno (m²)'
                          : 'Total land area (sqm)'}
                      </label>
                      <input
                        id="bts-area"
                        type="text"
                        value={estimatedArea}
                        onChange={(e) => setEstimatedArea(e.target.value)}
                        placeholder={
                          leadProfile === 'ocupante'
                            ? isPt
                              ? 'Ex.: 8.000 m²'
                              : 'e.g. 8,000 sqm'
                            : isPt
                            ? 'Ex.: 15.000 m²'
                            : 'e.g. 15,000 sqm'
                        }
                        className="w-full px-3.5 py-2.5 bg-white border border-gray-300 text-sm text-gray-900 focus:outline-none focus:border-[#0a1d37]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="bts-name"
                        className="block text-[11px] uppercase tracking-wider font-semibold text-gray-700 mb-1.5"
                      >
                        {isPt ? 'Seu nome *' : 'Your name *'}
                      </label>
                      <input
                        id="bts-name"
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
                        htmlFor="bts-company"
                        className="block text-[11px] uppercase tracking-wider font-semibold text-gray-700 mb-1.5"
                      >
                        {leadProfile === 'ocupante'
                          ? isPt
                            ? 'Empresa *'
                            : 'Company *'
                          : isPt
                          ? 'Empresa ou família (opcional)'
                          : 'Company or family (optional)'}
                      </label>
                      <input
                        id="bts-company"
                        type="text"
                        required={leadProfile === 'ocupante'}
                        value={companyName}
                        onChange={(e) => setCompanyName(e.target.value)}
                        placeholder={
                          leadProfile === 'ocupante'
                            ? isPt
                              ? 'Nome da empresa'
                              : 'Company name'
                            : isPt
                            ? 'Proprietário / Holding'
                            : 'Owner / Holding'
                        }
                        className="w-full px-3.5 py-2.5 bg-white border border-gray-300 text-sm text-gray-900 focus:outline-none focus:border-[#0a1d37]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="bts-email"
                        className="block text-[11px] uppercase tracking-wider font-semibold text-gray-700 mb-1.5"
                      >
                        {isPt ? 'E-mail *' : 'Email *'}
                      </label>
                      <input
                        id="bts-email"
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
                        htmlFor="bts-phone"
                        className="block text-[11px] uppercase tracking-wider font-semibold text-gray-700 mb-1.5"
                      >
                        {isPt ? 'Telefone / WhatsApp' : 'Phone / WhatsApp'}
                      </label>
                      <input
                        id="bts-phone"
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
                    data-button-navy="true"
                    style={{ color: '#ffffff', WebkitTextFillColor: '#ffffff' }}
                    className="w-full px-6 py-3.5 bg-[#0a1d37] !text-white text-white hover:bg-[#122b4f] disabled:opacity-60 font-semibold text-xs uppercase tracking-wider inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
                  >
                    {isSubmitting
                      ? isPt
                        ? 'Enviando em sigilo...'
                        : 'Sending confidentially...'
                      : leadProfile === 'ocupante'
                      ? isPt
                        ? 'Solicitar Estudo de Built to Suit'
                        : 'Request Built to Suit Study'
                      : isPt
                      ? 'Enviar Terreno para Avaliação'
                      : 'Submit Land for Review'}
                    <ArrowRight className="w-4 h-4" />
                  </button>

                  <div className="pt-3 border-t border-gray-200 flex flex-wrap items-center justify-between gap-3 text-xs text-gray-600">
                    <span>{isPt ? 'Prefere falar direto?' : 'Prefer direct contact?'}</span>
                    <div className="flex items-center gap-4">
                      <a
                        href={`https://wa.me/5511995418189?text=${whatsappText}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() =>
                          trackLeadEvent({
                            method: 'whatsapp',
                            mandateType:
                              leadProfile === 'ocupante'
                                ? 'built-to-suit-ocupante'
                                : 'built-to-suit-terreno',
                            linkUrl: `https://wa.me/5511995418189?text=${whatsappText}`,
                          })
                        }
                        className="font-semibold text-[#0a1d37] hover:text-[#c59b27] inline-flex items-center gap-1.5"
                      >
                        <PhoneCall className="w-3.5 h-3.5" />
                        WhatsApp
                      </a>
                      <a
                        href="mailto:contato@octis.com.br?subject=Estudo%20de%20Built%20to%20Suit"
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

      {/* Section 7: FAQ (Synced 1:1 with FAQPage JSON-LD) */}
      <section
        id="perguntas-frequentes"
        className="py-16 md:py-22 bg-[#f8fafc] border-b border-gray-200 scroll-mt-24"
      >
        <div className="max-w-4xl mx-auto px-6 md:px-12">
          <div className="text-center mb-12">
            <div className="text-[#0a1d37] text-xs font-semibold tracking-wide mb-3">
              {isPt ? 'Perguntas frequentes' : 'Frequently asked questions'}
            </div>
            <h2 className="text-3xl sm:text-4xl font-serif text-gray-900 mb-3 font-normal">
              {isPt
                ? 'Dúvidas comuns sobre Built to Suit no Brasil'
                : 'Common questions about Built to Suit in Brazil'}
            </h2>
            <p className="text-gray-600 text-sm font-light">
              {isPt
                ? 'Respostas diretas sobre prazos, Art. 54-A, dedução no Lucro Real, terreno, porte mínimo e estruturação para proprietários.'
                : 'Straight answers on lease terms, Article 54-A, Lucro Real deductibility, land sourcing, minimum scale, and landowner funding.'}
            </p>
          </div>

          <div className="space-y-3">
            {faqs.map((faq, idx) => {
              const isOpen = openFaqIndex === idx;
              const panelId = `bts-faq-panel-${idx}`;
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

      {/* Section 8: Final CTA + Contextual Internal Links */}
      <section className="py-16 bg-[#0a1d37] text-white">
        <div className="max-w-5xl mx-auto px-6 md:px-12 text-center">
          <div className="inline-flex items-center gap-2 text-[#c59b27] text-xs font-semibold tracking-wide mb-3">
            <TrendingUp className="w-4 h-4" />
            <span>{isPt ? 'Atendimento direto' : 'Direct advisory'}</span>
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-serif text-white mb-4 font-normal [text-wrap:balance]">
            {isPt
              ? 'Quer colocar o seu projeto Built to Suit na ponta do lápis?'
              : 'Ready to model your Built to Suit project in Brazil?'}
          </h2>
          <p className="text-gray-300 text-sm md:text-base font-light mb-8 max-w-2xl mx-auto leading-relaxed">
            {isPt
              ? 'Fale com a Octis Real Estate para estimar aluguel, comparar opções de terreno e organizar uma disputa confidencial entre investidores e construtoras.'
              : 'Talk to Octis Real Estate to estimate rent, compare candidate sites, and run a confidential RFP across institutional investors and builders.'}
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-10">
            <button
              type="button"
              onClick={switchToOccupierForm}
              className="px-8 py-3.5 bg-white text-[#0a1d37] hover:bg-gray-100 font-semibold text-xs uppercase tracking-wider inline-flex items-center gap-2 transition-colors whitespace-nowrap cursor-pointer"
            >
              {isPt ? 'Solicitar Estudo de BTS' : 'Request BTS Feasibility'}{' '}
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={switchToLandownerForm}
              className="px-7 py-3.5 bg-transparent border border-white/40 text-white hover:bg-white/10 font-semibold text-xs uppercase tracking-wider inline-flex items-center gap-2 transition-colors whitespace-nowrap cursor-pointer"
            >
              <MapPin className="w-4 h-4 text-[#c59b27]" />
              {isPt ? 'Sou Proprietário de Terreno' : 'I Own Land for BTS'}
            </button>
          </div>

          <div className="pt-8 border-t border-white/15 flex flex-wrap items-center justify-center gap-5 text-xs text-gray-300 font-light">
            <Link
              to="/servicos/sale-and-leaseback"
              className="hover:text-[#c59b27] transition-colors"
            >
              Sale &amp; Leaseback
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
              to="/servicos/tenant-representation"
              className="hover:text-[#c59b27] transition-colors"
            >
              Tenant Representation
            </Link>
            <span aria-hidden="true">·</span>
            <Link
              to="/alugar-galpao-logistico"
              className="hover:text-[#c59b27] transition-colors"
            >
              {isPt ? 'Galpões Logísticos Prontos' : 'Ready Logistics Warehouses'}
            </Link>
            <span aria-hidden="true">·</span>
            <Link
              to="/zona-alfandegada-industrial"
              className="hover:text-[#c59b27] transition-colors"
            >
              {isPt ? 'Zona Alfandegada Industrial' : 'Bonded Industrial Zone'}
            </Link>
            <span aria-hidden="true">·</span>
            <Link
              to="/vender-terreno-para-construtora"
              className="hover:text-[#c59b27] transition-colors"
            >
              {isPt ? 'Vender Terreno para Construtora' : 'Sell Land to Developer'}
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
