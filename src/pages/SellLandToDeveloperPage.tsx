import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
  AlertCircle,
  Check,
  CheckCircle,
  ChevronDown,
  ChevronRight,
  Loader2,
  PhoneCall,
} from 'lucide-react';
import { SEOHead } from '../components/SEOHead';
import { useLanguage } from '../context/LanguageContext';
import { submitLead } from '../lib/leadSubmission';
import { trackLeadEvent } from '../lib/analytics';

export function SellLandToDeveloperPage() {
  const { language } = useLanguage();
  const isPt = language === 'pt';

  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const [propertyType, setPropertyType] = useState<string>(
    isPt ? 'Terreno urbano' : 'Urban land lot'
  );
  const [cityNeighborhood, setCityNeighborhood] = useState<string>('');
  const [areaSqm, setAreaSqm] = useState<string>('');
  const [goalType, setGoalType] = useState<string>(
    isPt ? 'Dinheiro à vista ou parte em dinheiro' : 'Cash or cash + swap'
  );
  const [ownerName, setOwnerName] = useState<string>('');
  const [ownerPhone, setOwnerPhone] = useState<string>('');
  const [ownerEmail, setOwnerEmail] = useState<string>('');
  const [notes, setNotes] = useState<string>('');
  const [botcheck, setBotcheck] = useState<string>('');

  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [submitted, setSubmitted] = useState<boolean>(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [lastWhatsappUrl, setLastWhatsappUrl] = useState<string>('https://wa.me/5511995418189');

  const toggleFaq = (idx: number) => {
    setOpenFaqIndex(openFaqIndex === idx ? null : idx);
  };

  const defaultWhatsappText = encodeURIComponent(
    isPt
      ? 'Olá, quero avaliar a venda do meu terreno ou casa para construtora / incorporadora com a Octis Real Estate.'
      : 'Hello, I want to evaluate selling my land or house to a real estate developer with Octis Real Estate.'
  );
  const defaultWhatsappUrl = `https://wa.me/5511995418189?text=${defaultWhatsappText}`;

  const handleQuickSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (isSubmitting) return;

    const cleanName = ownerName.trim();
    const cleanEmail = ownerEmail.trim().toLowerCase();
    const cleanPhone = ownerPhone.trim();
    const cleanLocation = cityNeighborhood.trim();
    const cleanArea = areaSqm.trim();
    const cleanNotes = notes.trim();

    if (!cleanName || !cleanEmail || !cleanLocation) return;

    setIsSubmitting(true);
    setSubmitError(null);
    setSubmitted(false);

    const subject = isPt
      ? `[Venda para Construtora] ${propertyType} em ${cleanLocation} (${cleanArea || 'área a informar'}) - ${cleanName}`
      : `[Sell Land to Developer] ${propertyType} in ${cleanLocation} (${cleanArea || 'size TBD'}) - ${cleanName}`;

    const waSummary = isPt
      ? `Olá, Octis! Quero avaliar a venda de ${propertyType} para construtora.\nLocal: ${cleanLocation}\nÁrea aproximada: ${cleanArea || 'a informar'}\nObjetivo: ${goalType}${cleanNotes ? `\nDetalhes: ${cleanNotes}` : ''}`
      : `Hello Octis! I want to evaluate selling ${propertyType} to a developer.\nLocation: ${cleanLocation}\nApprox. size: ${cleanArea || 'TBD'}\nGoal: ${goalType}${cleanNotes ? `\nNotes: ${cleanNotes}` : ''}`;

    setLastWhatsappUrl(`https://wa.me/5511995418189?text=${encodeURIComponent(waSummary)}`);

    const result = await submitLead({
      source: 'contact_form',
      subject,
      replyTo: cleanEmail,
      botcheck,
      lead: {
        name: cleanName,
        email: cleanEmail,
        phone: cleanPhone,
      },
      fields: {
        Nome: cleanName,
        'E-mail': cleanEmail,
        'Telefone / WhatsApp': cleanPhone || '-',
        'Interesse Principal': 'Venda de Terreno ou Casa para Construtora',
        'Tipo de Imóvel': propertyType,
        'Cidade / Bairro': cleanLocation,
        'Área Aproximada': cleanArea || 'Não informada',
        'Condição / Prazo': goalType,
        Detalhes: cleanNotes || '-',
      },
      metadata: {
        mandateType: 'Venda para Construtora',
        propertyType,
        cityNeighborhood: cleanLocation,
        areaSqm: cleanArea,
        goalType,
        language,
      },
    });

    setIsSubmitting(false);

    if (result.ok) {
      setSubmitted(true);
      setCityNeighborhood('');
      setAreaSqm('');
      setOwnerName('');
      setOwnerPhone('');
      setOwnerEmail('');
      setNotes('');
      trackLeadEvent({
        method: 'contact_form',
        mandateType: 'Venda para Construtora',
        deliveryChannel: result.deliveryChannel,
      });
    } else {
      setSubmitError(
        isPt
          ? 'Não conseguimos enviar seus dados agora. Tente de novo ou envie direto pelo WhatsApp abaixo.'
          : 'We could not send your details right now. Please try again or reach us directly on WhatsApp below.'
      );
    }
  };

  const propertyProfiles = isPt
    ? [
        {
          number: '01',
          title: 'Terrenos urbanos e esquinas',
          meta: 'A partir de 600 m² em capitais · 3.000 m²+ para projetos econômicos',
          desc: 'Terrenos vazios, estacionamentos, lotes de esquina e glebas urbanas com boa frente (testada) e acesso a transporte público. Em São Paulo, lotes perto de metrô, trem ou corredores de ônibus (zonas ZEU) costumam ter o maior potencial construtivo.',
        },
        {
          number: '02',
          title: 'Casas antigas e sobrados em bairros verticalizados',
          meta: 'Venda isolada ou englobamento com vizinhos',
          desc: 'Uma construtora que compra casas raramente olha o acabamento interno da residência. O que conta é o terreno embaixo dela. Quando o lote é pequeno para uma torre sozinha (por exemplo, 250 m² a 500 m²), a compra costuma acontecer juntando 2 a 6 casas vizinhas no mesmo quarteirão.',
        },
        {
          number: '03',
          title: 'Galpões antigos, oficinas e prédios baixos',
          meta: 'Áreas de 800 m² a 20.000 m² em bairros em mudança',
          desc: 'Galpões comerciais, antigos estacionamentos, escolas, clínicas ou prédios antigos sem elevador despertam forte interesse de incorporadoras porque já oferecem grande área de terreno em uma única matrícula, evitando a negociação com vários donos diferentes.',
        },
        {
          number: '04',
          title: 'Áreas maiores para loteamento ou Minha Casa Minha Vida',
          meta: 'Grande SP, interior paulista e capitais do Brasil',
          desc: 'Construtoras voltadas ao segmento econômico (como MRV, Cury, Plano&Plano, Tenda e Direcional) e loteadoras buscam terrenos planos maiores, em geral acima de 3.000 m² a 10.000 m², com água, esgoto, energia e documentação regular para financiar a obra pela Caixa.',
        },
      ]
    : [
        {
          number: '01',
          title: 'Urban land lots and corner parcels',
          meta: 'From 600 sqm in São Paulo · 3,000+ sqm for affordable housing',
          desc: 'Vacant lots, parking lots, corner sites, and infill parcels with solid street frontage and transit access. In São Paulo, sites near metro, rail, or bus corridors (ZEU zoning) carry the highest allowable building area.',
        },
        {
          number: '02',
          title: 'Older houses in high-rise neighborhoods',
          meta: 'Standalone purchase or neighbor land assembly',
          desc: 'Developers buying houses rarely price interior finishes. Value sits in the land underneath. When a single house lot is too small for a tower (such as 250 to 500 sqm), developers typically assemble 2 to 6 adjacent houses on the same block.',
        },
        {
          number: '03',
          title: 'Older warehouses, workshops, and low-rise buildings',
          meta: '800 to 20,000 sqm sites in transitioning districts',
          desc: 'Single-title urban warehouses, car lots, schools, or older low-rise buildings draw fast interest from developers because one deed delivers the full footprint without coordinating several neighbors.',
        },
        {
          number: '04',
          title: 'Larger tracts for subdivisions or MCMV housing',
          meta: 'Greater SP, interior cities, and major metros',
          desc: 'Affordable housing builders (such as MRV, Cury, Plano&Plano, Tenda, and Direcional) and subdivision developers target larger flat sites, typically 3,000 to 10,000+ sqm, with utilities and clean title for Caixa construction financing.',
        },
      ];

  const developerProfiles = isPt
    ? [
        {
          segment: 'Médio e alto padrão em SP e capitais',
          examples: 'Incorporadoras regionais e de capital aberto (como Cyrela, Even, Eztec, Lavvi, Trisul, Mitre e incorporadoras boutique)',
          whatTheyBuy:
            'Terrenos e conjuntos de casas entre 800 m² e 4.000 m² em bairros consolidados de São Paulo (Pinheiros, Vila Mariana, Moema, Perdizes, Tatuapé, Santana, Brooklin, Itaim e entorno de metrô).',
          howTheyPay:
            'Costumam propor pagamento misto (parte em dinheiro e parte em permuta física ou financeira), ou 100% em dinheiro quando o terreno tem alta disputa e documentação pronta.',
        },
        {
          segment: 'Econômico e Minha Casa Minha Vida',
          examples: 'Grandes construtoras de volume (como MRV, Cury, Plano&Plano, Tenda, Direcional, Kazzas e Vivaz)',
          whatTheyBuy:
            'Terrenos e antigos galpões maiores, em geral a partir de 2.000 m² em São Paulo capital e 5.000 m² a 20.000 m²+ na Grande SP, interior paulista, MG, RJ e Sul, em zonas com permissão para habitação popular.',
          howTheyPay:
            'Normalmente condicionam o pagamento à aprovação do projeto na prefeitura e na Caixa Econômica Federal, podendo combinar sinal, parcelas em dinheiro e permuta financeira sobre as vendas.',
        },
        {
          segment: 'Galpões, varejo, loteadoras e compradores à vista',
          examples: 'Desenvolvedores logísticos, redes de supermercados e farmácias, loteadoras e fundos de terreno',
          whatTheyBuy:
            'Áreas junto a rodovias para galpões, esquinas em avenidas movimentadas para lojas e glebas periféricas para loteamento residencial ou industrial.',
          howTheyPay:
            'Dependendo do perfil do comprador, permitem compra 100% em dinheiro com prazo mais curto ou parceria com participação nas vendas dos lotes.',
        },
      ]
    : [
        {
          segment: 'Mid and high-end residential in São Paulo and capitals',
          examples: 'Public and boutique developers (including Cyrela, Even, Eztec, Lavvi, Trisul, Mitre, and local builders)',
          whatTheyBuy:
            'Land parcels and assembled houses from 800 to 4,000 sqm in established São Paulo districts (Pinheiros, Vila Mariana, Moema, Perdizes, Tatuapé, Santana, Brooklin, Itaim, and subway corridors).',
          howTheyPay:
            'Usually offer a blend of cash plus physical or financial swap, or 100% cash when the site has strong demand and clean title.',
        },
        {
          segment: 'Affordable housing (Minha Casa Minha Vida)',
          examples: 'High-volume builders (including MRV, Cury, Plano&Plano, Tenda, Direcional, Kazzas, and Vivaz)',
          whatTheyBuy:
            'Larger lots and old warehouses, generally starting at 2,000 sqm inside São Paulo city and 5,000 to 20,000+ sqm across Greater SP, interior SP, MG, RJ, and Southern Brazil.',
          howTheyPay:
            'Usually tie closing to municipal project approval and Caixa Econômica Federal financing clearance, combining cash installments and financial swap.',
        },
        {
          segment: 'Warehouses, retail corners, subdivisions, and cash buyers',
          examples: 'Logistics developers, supermarket and pharmacy chains, land subdividers, and private cash funds',
          whatTheyBuy:
            'Highway tracts for warehouses, busy avenue corners for retail stores, and suburban tracts for residential or industrial subdivisions.',
          howTheyPay:
            'Often pay 100% cash on a shorter schedule, or structure lot-sales partnerships for larger tracts.',
        },
      ];

  const paymentComparison = isPt
    ? [
        {
          model: 'Venda 100% em dinheiro',
          howItWorks: 'A construtora paga o valor total em reais, à vista na escritura ou dividido entre sinal e parcelas até a aprovação do projeto.',
          whenItFits: 'Indicado para quem precisa do dinheiro livre, quer dividir herança entre familiares ou não quer depender do sucesso de vendas do prédio.',
          watchOut: 'Em troca de pagar tudo em dinheiro, a incorporadora costuma oferecer um valor nominal menor do que na permuta.',
        },
        {
          model: 'Permuta física (apartamentos prontos)',
          howItWorks: 'Você entrega o terreno ou a casa e recebe unidades prontas no prédio que será construído no local (ou parte em dinheiro mais unidades).',
          whenItFits: 'Faz sentido quando você não tem pressa, quer formar renda de aluguel ou busca um valor total maior após a entrega das chaves (3 a 4 anos).',
          watchOut: 'Exige checar a saúde financeira da construtora, definir exatamente quais andares e plantas serão seus e prever garantias em contrato.',
        },
        {
          model: 'Permuta financeira (% do VGV)',
          howItWorks: 'Em vez de receber apartamentos, você recebe um percentual de cada parcela paga pelos compradores do futuro prédio, conforme as vendas acontecem.',
          whenItFits: 'Boa alternativa para quem quer participar do resultado do empreendimento sem ter trabalho depois para vender ou alugar apartamentos.',
          watchOut: 'O dinheiro entra aos poucos ao longo da obra e depende da velocidade de vendas do lançamento.',
        },
        {
          model: 'Venda urgente (comprador à vista ou fundo)',
          howItWorks: 'Venda direta para incorporadoras de porte médio com caixa disponível, investidores patrimoniais ou compradores de imóvel pronto.',
          whenItFits: 'Para quem precisa vender o terreno com urgência e não pode esperar meses de aprovação de projeto na prefeitura.',
          watchOut: 'Quem exige escritura rápida quase sempre negocia com algum desconto frente ao valor máximo que uma grande incorporadora pagaria com prazo longo.',
        },
      ]
    : [
        {
          model: '100% cash sale',
          howItWorks: 'The developer pays the full price in cash at deed signing or split between a down payment and installments tied to project approval.',
          whenItFits: 'Best when you need liquid funds, are splitting an estate among heirs, or prefer not to depend on future condo sales.',
          watchOut: 'In exchange for full cash, developers usually pay a lower nominal figure than in a swap deal.',
        },
        {
          model: 'Physical swap (finished apartments)',
          howItWorks: 'You transfer the lot or house and receive completed units in the future building (or a mix of cash plus finished units).',
          whenItFits: 'Works well if you are not in a rush, want rental income later, or aim for higher total value upon delivery in 3 to 4 years.',
          watchOut: 'Requires checking the developer\'s balance sheet, locking exact unit floors/layouts in contract, and setting clear guarantees.',
        },
        {
          model: 'Financial swap (% of project sales)',
          howItWorks: 'Instead of taking apartments, you receive a fixed share of each payment made by buyers of the new building as units sell.',
          whenItFits: 'Fits owners who want upside from the new building without managing or reselling finished apartments later.',
          watchOut: 'Cash arrives gradually during construction and tracks the project\'s sales pace.',
        },
        {
          model: 'Urgent sale (cash buyer or land fund)',
          howItWorks: 'Direct sale to cash-ready mid-size builders, private real estate investors, or end-user buyers.',
          whenItFits: 'For owners who need urgent cash and cannot wait several months for city hall project approvals.',
          watchOut: 'Fast closings normally come at a discount compared to the top price a major developer pays on a longer approval timeline.',
        },
      ];

  const receivedOfferChecklist = isPt
    ? [
        {
          title: 'Ouça diversas propostas antes de assinar a carta de exclusividade',
          desc: 'Assinar uma carta de exclusividade (ou opção de compra) é importante para realizar o negócio, pois dá segurança para a construtora investir em estudos técnicos, projetos e aprovações. O cuidado é não assinar logo no primeiro encontro, sem antes ouvir diversas propostas e comparar valores e condições de mercado. É exatamente nisso que a Octis ajuda: colocamos várias incorporadoras para avaliar o terreno em paralelo e só avançamos para a exclusividade com quem apresentar a melhor oferta.',
        },
        {
          title: 'Descubra se o seu lote faz parte de um englobamento com vizinhos',
          desc: 'Se uma incorporadora abordou você, há grande chance de ela estar conversando com os vizinhos do lado ou dos fundos. Quando vários lotes se juntam, o potencial construtivo cresce e o preço por m² costuma subir.',
        },
        {
          title: 'Confira o potencial real de construção (VGV e zoneamento)',
          desc: 'O preço justo de um terreno para construtora não vem do valor do IPTU nem do valor da casa antiga. Ele vem de quantos metros quadrados privativos a prefeitura deixa construir ali e do preço de venda dos apartamentos novos no bairro.',
        },
        {
          title: 'Compare propostas de mais de uma construtora lado a lado',
          desc: 'Colocar 3 a 5 incorporadoras com perfil compatível disputando a mesma área costuma melhorar tanto o preço quanto o percentual em dinheiro e as garantias contratuais.',
        },
      ]
    : [
        {
          title: 'Hear multiple offers before signing an exclusivity letter',
          desc: 'Signing an exclusivity letter (or purchase option) is an important step to close the deal, as it allows the developer to fund engineering studies, design, and city approvals with confidence. The key is not signing on the very first meeting before hearing multiple proposals and comparing market terms. That is exactly how Octis helps: we invite several qualified developers to review your site in parallel and only move into exclusivity with the strongest offer.',
        },
        {
          title: 'Check if your property is part of a neighbor assembly',
          desc: 'If a developer knocked on your door, they are often talking to your next-door or rear neighbors too. Assembling adjacent lots expands buildable area and usually lifts the land price per sqm.',
        },
        {
          title: 'Verify true buildable potential (zoning and project sales value)',
          desc: 'Fair land value for a developer does not come from property tax appraisals or old house comps. It depends on how many sellable square meters zoning permits and what new apartments sell for in the area.',
        },
        {
          title: 'Compare offers from multiple developers side by side',
          desc: 'Putting 3 to 5 suitable builders in competition for the same site typically improves total price, upfront cash share, and contract protections.',
        },
      ];

  const processSteps = isPt
    ? [
        {
          step: '01',
          title: 'Análise do terreno, zoneamento e matrícula',
          desc: 'Você envia o endereço, a metragem aproximada e, se tiver, o número do IPTU (SQL em São Paulo). Conferimos o zoneamento, o coeficiente de aproveitamento (CA), a frente do lote e se vale vender isolado ou em conjunto com vizinhos.',
        },
        {
          step: '02',
          title: 'Estimativa real de preço e formato de negócio',
          desc: 'Calculamos quanto o terreno ou a casa realmente vale para uma incorporadora, olhando o VGV estimado da obra e negócios fechados na região. Definimos com você se o foco é dinheiro à vista, permuta ou venda rápida.',
        },
        {
          step: '03',
          title: 'Apresentação em sigilo para construtoras certas',
          desc: 'Em vez de espalhar placa na frente da casa ou anunciar o terreno em portais abertos, apresentamos o estudo técnico diretamente às diretorias de novos negócios das construtoras que compram naquele bairro e naquela metragem.',
        },
        {
          step: '04',
          title: 'Disputa de propostas e revisão de condições',
          desc: 'Reunimos as propostas formais lado a lado e comparamos preço líquido, valor do sinal, prazo de aprovação na prefeitura, garantias de permuta e penalidades caso o comprador desista.',
        },
        {
          step: '05',
          title: 'Due diligence, escritura e recebimento',
          desc: 'Acompanhamos toda a conferência de certidões e documentos até a assinatura do compromisso de compra e venda e da escritura definitiva, garantindo que o combinado saia do papel sem surpresas.',
        },
      ]
    : [
        {
          step: '01',
          title: 'Site, zoning, and title review',
          desc: 'You send the address, approximate size, and property tax ID if handy. We check zoning rules, floor-area ratio, frontage, and whether selling standalone or assembling with neighbors yields more value.',
        },
        {
          step: '02',
          title: 'Realistic pricing and deal structure',
          desc: 'We estimate what developers can actually pay based on projected project revenue (VGV) and local comps, then align on cash, swap, or fast-sale priorities.',
        },
        {
          step: '03',
          title: 'Confidential outreach to matching developers',
          desc: 'Instead of hanging a public sign or posting on open portals, we bring a technical package directly to land acquisition directors at builders actively buying in that neighborhood and size bracket.',
        },
        {
          step: '04',
          title: 'Side-by-side offer comparison',
          desc: 'We benchmark formal proposals on net price, deposit size, municipal approval timeline, swap guarantees, and buyer walk-away penalties.',
        },
        {
          step: '05',
          title: 'Due diligence, closing deed, and payout',
          desc: 'We coordinate document clearance through purchase contract signing and final deed transfer so agreed terms hold through closing.',
        },
      ];

  // Synced 1:1 with FAQPage JSON-LD, explicitly answering all 4 Google PAA questions + core searches
  const faqs = isPt
    ? [
        {
          question: 'Como vender um imóvel para uma construtora?',
          answer:
            'O primeiro passo é conferir se o terreno ou a casa tem potencial para construir um novo empreendimento (tamanho do lote, largura de frente, zoneamento e documentação). Depois, faz-se uma estimativa de preço baseada no valor que a incorporadora consegue vender naquele bairro (VGV) e apresenta-se a área diretamente para a equipe de novos negócios de construtoras que atuam naquela região. Na Octis Real Estate, fazemos essa análise técnica e colocamos várias construtoras para disputar o imóvel em sigilo.',
        },
        {
          question: 'Qual o valor de uma casa pela construtora?',
          answer:
            'A construtora quase nunca paga pelo acabamento ou reforma da casa, porque a construção antiga será demolida. O valor é calculado sobre o terreno e sobre quantos metros quadrados o zoneamento permite construir ali. Em bairros valorizados onde a prefeitura libera prédios altos, uma construtora pode pagar de 20% a 80% acima do valor de venda para moradia comum. Já em ruas com restrição de altura ou terrenos muito estreitos sem vizinhos interessados, a venda para morador comum costuma pagar melhor.',
        },
        {
          question: 'Quanto a corretora ganha na venda de um imóvel?',
          answer:
            'Pela tabela de referência do CRECI-SP para imóveis urbanos, a comissão padrão na venda é de 6% sobre o valor da transação (podendo variar em grandes áreas ou permutas conforme acordo prévio). Na venda de terrenos e casas para construtoras, essa comissão costuma ser paga pela própria incorporadora ou já considerada dentro da conta da proposta, sempre combinada por escrito antes de qualquer assinatura.',
        },
        {
          question: 'Como vender meu terreno para a MRV?',
          answer:
            'A MRV compra terrenos voltados principalmente ao segmento econômico e ao programa Minha Casa Minha Vida. Em geral, ela busca áreas planas maiores (a partir de cerca de 3.000 m² a 10.000 m²+, dependendo da cidade), com infraestrutura urbana, zoneamento compatível e matrícula regular. Envie os dados do seu terreno direto para a Octis Real Estate: nós apresentamos a área para a MRV e para diversos outros incorporadores do mesmo perfil (como Cury, Plano&Plano, Tenda e Direcional) ao mesmo tempo, trazendo propostas lado a lado para você comparar preço e prazo de pagamento.',
        },
        {
          question: 'É possível vender terreno para a Caixa Econômica Federal?',
          answer:
            'A Caixa Econômica Federal não compra terrenos ou casas particulares diretamente para construir prédios. O que acontece na prática são duas situações: construtoras compram o terreno de pessoas físicas para erguer empreendimentos financiados pela Caixa (como o Minha Casa Minha Vida), ou um comprador particular usa financiamento da Caixa para adquirir um lote urbanizado ou uma casa pronta com documentação regularizada.',
        },
        {
          question: 'Uma construtora quer comprar meu imóvel: devo aceitar a primeira proposta?',
          answer:
            'Não vale a pena fechar na primeira oferta sem referência. Quem procura você primeiro normalmente tenta comprar o terreno pelo menor custo possível ou garantir exclusividade longa antes de conversar com os vizinhos. Antes de assinar qualquer papel, confira o potencial construtivo real no zoneamento, verifique se há englobamento de lotes na quadra e compare a proposta com outras incorporadoras.',
        },
        {
          question: 'Quero vender meu terreno urgente: quanto tempo leva para receber da construtora?',
          answer:
            'Incorporadoras maiores costumam levar de 60 a 180 dias (e às vezes mais, quando a compra depende da aprovação do projeto na prefeitura) para liberar o pagamento principal. Se você precisa vender o terreno com urgência e receber em menos tempo, o melhor caminho é filtrar compradores que pagam à vista sem depender de aprovação prévia, como incorporadoras menores com caixa livre, fundos de terreno ou investidores privados, sabendo que a rapidez costuma pedir algum ajuste no preço.',
        },
        {
          question: 'Vale mais a pena vender em dinheiro, permuta física ou permuta financeira?',
          answer:
            'Depende da sua necessidade de caixa e da sua paciência para esperar a obra. A venda 100% em dinheiro dá liquidez imediata e zero risco de obra, mas costuma ter valor nominal menor. A permuta física (receber apartamentos prontos) e a permuta financeira (receber um percentual das vendas do prédio) tendem a gerar um retorno total maior em 3 a 4 anos, desde que a construtora seja sólida e o contrato tenha garantias claras. Também é muito comum combinar parte em dinheiro na entrada e o saldo em permuta.',
        },
      ]
    : [
        {
          question: 'How do I sell a property to a real estate developer?',
          answer:
            'Start by checking whether your lot or house supports a new building (lot size, street frontage, zoning rules, and clean title). Next, estimate fair land value based on the revenue a new building generates in that neighborhood (VGV) and present the site directly to land acquisition teams active in that area. At Octis Real Estate, we prepare this review and invite competing developers to bid confidentially.',
        },
        {
          question: 'How much does a developer pay for a house?',
          answer:
            'Developers rarely pay extra for house finishes or renovations because the old structure will be demolished. Pricing depends on the land underneath and how much area local zoning allows them to build. In high-density districts near transit, a developer can pay 20% to 80% more than a regular homebuyer. On low-density streets or narrow isolated lots without neighbor participation, selling to an end-user buyer usually brings a better price.',
        },
        {
          question: 'How much commission does a brokerage earn on a property sale?',
          answer:
            'Under the CRECI-SP reference table for urban properties in São Paulo, standard sales brokerage is 6% of the deal value (adjustable by prior written agreement on large tracts or swaps). In sales to developers, brokerage is often paid by the developer or factored into the formal offer, always agreed in writing upfront.',
        },
        {
          question: 'How can I sell my land to MRV?',
          answer:
            'MRV buys land mainly for affordable housing under Brazil\'s Minha Casa Minha Vida program. They typically seek larger flat tracts (roughly 3,000 to 10,000+ sqm depending on the city) with utilities, compatible zoning, and clean title. Submit your site directly to Octis Real Estate: we present your land to MRV and several competing developers (such as Cury, Plano&Plano, Tenda, and Direcional) at the same time so you receive side-by-side proposals to compare price and payment terms.',
        },
        {
          question: 'Can I sell land directly to Caixa Econômica Federal?',
          answer:
            'Caixa Econômica Federal does not buy private lots or houses directly to develop them. In practice, either a construction company buys your land to build a Minha Casa Minha Vida project financed by Caixa, or an individual buyer uses a Caixa mortgage to purchase a regular titled lot or house.',
        },
        {
          question: 'A developer wants to buy my property: should I take the first offer?',
          answer:
            'Avoid signing the first offer without market context. The first builder at your door usually aims to lock in the lowest cost or a long exclusivity period before negotiating with neighbors. Check zoning capacity, verify whether your block is being assembled, and compare competing proposals before signing anything.',
        },
        {
          question: 'I need to sell my land urgently: how fast do developers pay?',
          answer:
            'Large developers typically take 60 to 180 days (or longer when closing depends on municipal project approval) to release the main payout. If you need cash urgently, we focus on buyers who close without waiting on city approvals, such as cash-ready mid-size builders, land funds, or private investors, keeping in mind that faster closings usually trade off part of the top price.',
        },
        {
          question: 'Is cash, physical swap, or financial swap better?',
          answer:
            'It depends on your cash timeline and risk tolerance. A 100% cash sale gives immediate liquidity with no construction risk, usually at a lower nominal figure. Physical swaps (finished apartments) and financial swaps (a share of project sales) tend to pay more over 3 to 4 years when backed by a financially strong developer and solid contract protections. Mixed deals combining upfront cash and swap are also very common.',
        },
      ];

  const schemaJson = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Service',
        '@id': 'https://octis.com.br/vender-terreno-para-construtora#service',
        name: isPt
          ? 'Venda de Terreno e Casa para Construtora e Incorporadora'
          : 'Selling Land and Houses to Real Estate Developers in Brazil',
        alternateName: [
          'Construtora que compra terreno',
          'Vender terreno para construtora',
          'Vender casa para construtora',
          'Construtora que compra casas',
          'Vender imóvel para incorporadora',
          'Venda de terrenos para construtoras em SP',
          'Permuta de terreno com incorporadora',
        ],
        serviceType: 'Land Brokerage & Developer Advisory',
        provider: {
          '@type': 'RealEstateAgent',
          '@id': 'https://octis.com.br/#organization',
          name: 'Octis Real Estate',
          url: 'https://octis.com.br',
          telephone: '+55-11-99541-8189',
        },
        description: isPt
          ? 'Assessoria para proprietários que desejam vender terreno, casa, conjunto de casas ou galpão para construtoras e incorporadoras em São Paulo e no Brasil, em dinheiro ou permuta.'
          : 'Advisory for property owners looking to sell land, houses, assembled blocks, or older warehouses to real estate developers across São Paulo and Brazil for cash or swap.',
        areaServed: [
          { '@type': 'State', name: 'São Paulo' },
          { '@type': 'Country', name: 'Brasil' },
        ],
        url: 'https://octis.com.br/vender-terreno-para-construtora',
      },
      {
        '@type': 'HowTo',
        '@id': 'https://octis.com.br/vender-terreno-para-construtora#howto',
        name: isPt
          ? 'Como vender terreno ou casa para uma construtora passo a passo'
          : 'Step-by-step guide to selling land or a house to a developer',
        description: isPt
          ? 'Etapas práticas para avaliar o potencial construtivo, comparar propostas de construtoras e fechar a venda em dinheiro ou permuta com segurança.'
          : 'Practical stages to verify zoning potential, compare developer bids, and close a cash or swap sale safely.',
        step: processSteps.map((s, idx) => ({
          '@type': 'HowToStep',
          position: idx + 1,
          name: s.title,
          text: s.desc,
        })),
      },
      {
        '@type': 'FAQPage',
        '@id': 'https://octis.com.br/vender-terreno-para-construtora#faq',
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
            name: isPt
              ? 'Vender Terreno e Casa para Construtora'
              : 'Sell Land & House to Developer',
            item: 'https://octis.com.br/vender-terreno-para-construtora',
          },
        ],
      },
    ],
  };

  return (
    <div className="pt-20 min-h-screen bg-white text-gray-900">
      <SEOHead
        titlePt="Vender para Construtora que Compra Terreno e Casa | Octis"
        titleEn="Sell Land or a House to a Developer in Brazil | Octis"
        descriptionPt="Procurando construtora que compra terreno ou casa em SP e no Brasil? Avaliamos zoneamento, juntamos propostas em dinheiro ou permuta e negociamos por você."
        descriptionEn="Looking to sell land or a house to a real estate developer in São Paulo or Brazil? We check zoning, compare cash and swap offers, and negotiate for you."
        path="/vender-terreno-para-construtora"
        ogImage="/images/venda-terreno-casa-construtora-sao-paulo.jpg"
        ogImageAlt={
          isPt
            ? 'Vista aérea de casas e terrenos urbanos ao lado de edifícios residenciais em São Paulo para venda a construtoras e incorporadoras'
            : 'Aerial view of urban houses and corner lots beside modern residential towers in São Paulo for sale to real estate developers'
        }
        schemaJson={schemaJson}
      />

      {/* Hero Section */}
      <section className="py-14 md:py-20 bg-[#f8fafc] border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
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
              {isPt ? 'Vender Terreno e Casa para Construtora' : 'Sell Land & House to Developer'}
            </span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
            <div className="lg:col-span-7 flex flex-col justify-between">
              <div>
                <p className="text-xs uppercase tracking-widest text-[#0a1d37] font-semibold mb-4">
                  {isPt
                    ? 'Terrenos, Casas e Áreas para Incorporação · SP e Brasil'
                    : 'Land, Houses & Development Sites · São Paulo & Brazil'}
                </p>

                <h1 className="text-3xl sm:text-4xl md:text-5xl font-serif text-gray-900 mb-6 leading-tight font-normal text-balance">
                  {isPt ? (
                    <>
                      Vender Terreno ou Casa para{' '}
                      <span className="text-[#0a1d37] italic">Construtora e Incorporadora</span>
                    </>
                  ) : (
                    <>
                      Sell Your Land or House to a{' '}
                      <span className="text-[#0a1d37] italic">Real Estate Developer</span>
                    </>
                  )}
                </h1>

                {/* Direct Answer Box */}
                <div className="bg-white border border-gray-200 p-6 mb-6">
                  <h2 className="text-xs uppercase tracking-widest font-semibold text-[#0a1d37] mb-2">
                    {isPt
                      ? 'Como funciona a venda de terreno ou casa para construtora?'
                      : 'How does selling land or a house to a developer work?'}
                  </h2>
                  <p className="text-sm sm:text-base text-gray-700 font-light leading-relaxed">
                    {isPt
                      ? 'Se você procura uma construtora que compra terreno, casa ou conjunto de casas vizinhas, saiba que o preço é calculado pelo prédio que a prefeitura permite erguer ali, não pelo estado da casa atual. Na Octis Real Estate, analisamos o zoneamento do seu imóvel, estimamos o valor real de mercado e apresentamos a área em sigilo para incorporadoras de São Paulo e do Brasil, comparando ofertas em dinheiro ou permuta.'
                      : 'When a developer buys a lot, a house, or adjacent houses, they price the building local zoning allows on that site rather than the old house itself. At Octis Real Estate, we review zoning, estimate fair development value, and present your property confidentially to builders across São Paulo and Brazil to compare cash and swap offers.'}
                  </p>
                </div>

                {/* Quick Jump Links */}
                <div className="flex flex-wrap gap-2 mb-7 text-xs font-medium text-gray-600">
                  <a
                    href="#avaliar-imovel"
                    className="px-3 py-1.5 bg-white border border-gray-200 hover:border-[#0a1d37] hover:text-[#0a1d37] transition-colors whitespace-nowrap shrink-0"
                  >
                    {isPt ? 'Enviar meu terreno ou casa' : 'Submit my property'}
                  </a>
                  <a
                    href="#construtoras-que-compram"
                    className="px-3 py-1.5 bg-white border border-gray-200 hover:border-[#0a1d37] hover:text-[#0a1d37] transition-colors whitespace-nowrap shrink-0"
                  >
                    {isPt ? 'Construtoras que compram' : 'Who buys'}
                  </a>
                  <a
                    href="#dinheiro-ou-permuta"
                    className="px-3 py-1.5 bg-white border border-gray-200 hover:border-[#0a1d37] hover:text-[#0a1d37] transition-colors whitespace-nowrap shrink-0"
                  >
                    {isPt ? 'Dinheiro, permuta ou urgente' : 'Cash, swap or urgent'}
                  </a>
                  <a
                    href="#recebi-proposta"
                    className="px-3 py-1.5 bg-white border border-gray-200 hover:border-[#0a1d37] hover:text-[#0a1d37] transition-colors whitespace-nowrap shrink-0"
                  >
                    {isPt ? 'Recebi proposta de construtora' : 'Already have an offer'}
                  </a>
                  <a
                    href="#perguntas-frequentes"
                    className="px-3 py-1.5 bg-white border border-gray-200 hover:border-[#0a1d37] hover:text-[#0a1d37] transition-colors whitespace-nowrap shrink-0"
                  >
                    {isPt ? 'Dúvidas (MRV, Caixa, comissão)' : 'FAQ (MRV, Caixa, fees)'}
                  </a>
                </div>
              </div>

              <div className="flex flex-wrap gap-3 items-center">
                <a
                  href="#avaliar-imovel"
                  data-button-navy="true"
                  style={{ color: '#ffffff', WebkitTextFillColor: '#ffffff' }}
                  className="px-7 py-3.5 bg-[#0a1d37] hover:bg-[#122b4f] !text-white text-white font-semibold text-xs uppercase tracking-wider inline-flex items-center justify-center gap-2 transition-colors whitespace-nowrap shrink-0"
                >
                  {isPt ? 'Avaliar Meu Imóvel' : 'Evaluate My Property'}
                  <ArrowRight className="w-4 h-4" />
                </a>
                <a
                  href={defaultWhatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() =>
                    trackLeadEvent({
                      method: 'whatsapp',
                      pagePath: '/vender-terreno-para-construtora',
                      mandateType: 'Venda para Construtora',
                      linkUrl: defaultWhatsappUrl,
                    })
                  }
                  className="px-6 py-3.5 bg-white border border-gray-300 text-gray-800 hover:border-[#0a1d37] font-semibold text-xs uppercase tracking-wider inline-flex items-center justify-center gap-2 transition-colors whitespace-nowrap shrink-0"
                >
                  <PhoneCall className="w-4 h-4 text-[#c59b27]" />
                  {isPt ? 'Falar por WhatsApp' : 'Chat on WhatsApp'}
                </a>
              </div>
            </div>

            {/* Editorial Visual Panel */}
            <div className="lg:col-span-5 flex flex-col">
              <div className="relative bg-slate-200 border border-gray-200 overflow-hidden flex-1 min-h-[280px]">
                <img
                  src="/images/venda-terreno-casa-construtora-sao-paulo.jpg"
                  alt={
                    isPt
                      ? 'Bairro residencial em São Paulo com casas e terrenos de esquina ao lado de torres novas de construtoras e incorporadoras'
                      : 'São Paulo residential neighborhood with houses and corner lots beside modern residential towers built by developers'
                  }
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#061224]/90 via-[#061224]/55 to-transparent p-6 text-white">
                  <p className="text-xs uppercase tracking-wider text-[#e6c768] font-semibold mb-1">
                    {isPt ? 'Atendimento em Sigilo' : 'Confidential Outreach'}
                  </p>
                  <p className="text-sm font-light leading-relaxed text-gray-100">
                    {isPt
                      ? 'Sem placa na frente da casa e sem anunciar seu terreno em portais abertos. Apresentamos a área apenas a construtoras com interesse real no bairro.'
                      : 'No public lawn signs or open portal listings. We present your site only to builders actively buying in your neighborhood.'}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Key Figures Strip */}
      <section className="py-8 bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 tabular-nums">
            <div className="border-t border-gray-200 pt-4">
              <p className="text-xs text-gray-500 uppercase tracking-wider mb-1">
                {isPt ? 'Imóveis avaliados' : 'Properties reviewed'}
              </p>
              <p className="text-lg font-serif text-[#0a1d37]">
                {isPt ? 'Terrenos, casas e galpões' : 'Lots, houses & warehouses'}
              </p>
            </div>
            <div className="border-t border-gray-200 pt-4">
              <p className="text-xs text-gray-500 uppercase tracking-wider mb-1">
                {isPt ? 'Formas de pagamento' : 'Payment structures'}
              </p>
              <p className="text-lg font-serif text-[#0a1d37]">
                {isPt ? 'Dinheiro, permuta ou misto' : 'Cash, swap, or mixed'}
              </p>
            </div>
            <div className="border-t border-gray-200 pt-4">
              <p className="text-xs text-gray-500 uppercase tracking-wider mb-1">
                {isPt ? 'Abrangência' : 'Geographic coverage'}
              </p>
              <p className="text-lg font-serif text-[#0a1d37]">
                {isPt ? 'São Paulo (Capital, Grande SP) e Brasil' : 'São Paulo & Major Brazilian Cities'}
              </p>
            </div>
            <div className="border-t border-gray-200 pt-4">
              <p className="text-xs text-gray-500 uppercase tracking-wider mb-1">
                {isPt ? 'Análise inicial de zoneamento' : 'Initial zoning review'}
              </p>
              <p className="text-lg font-serif text-[#0a1d37]">
                {isPt ? 'Sem custo para o proprietário' : 'Free for property owners'}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Section 1: What properties developers buy */}
      <section className="py-16 md:py-24 bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="max-w-3xl mb-12">
            <p className="text-xs uppercase tracking-widest text-[#0a1d37] font-semibold mb-3">
              {isPt ? 'O que as incorporadoras procuram' : 'What developers look for'}
            </p>
            <h2 className="text-3xl sm:text-4xl font-serif text-gray-900 mb-4 font-normal text-balance">
              {isPt
                ? 'Que tipo de terreno e casa as construtoras compram'
                : 'Which lots and houses developers actually buy'}
            </h2>
            <p className="text-sm sm:text-base text-gray-600 font-light leading-relaxed">
              {isPt
                ? 'Não é só terreno grande e vazio que entra no radar das incorporadoras. Em São Paulo e nas grandes capitais, a maior parte dos terrenos novos nasce da compra de casas antigas, oficinas, estacionamentos e galpões bem localizados.'
                : 'Developers do not buy only big empty tracts. In São Paulo and major cities, most new apartment sites come from purchasing older houses, workshops, parking lots, and urban warehouses.'}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {propertyProfiles.map((item) => (
              <div
                key={item.number}
                className="p-7 bg-[#f8fafc] border border-gray-200 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-baseline justify-between gap-4 mb-3 pb-3 border-b border-gray-200">
                    <span className="text-sm font-serif text-[#0a1d37] tabular-nums">
                      {item.number}.
                    </span>
                    <span className="text-xs text-gray-500 text-right">{item.meta}</span>
                  </div>
                  <h3 className="text-xl font-serif text-gray-900 mb-3 font-normal leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-sm text-gray-600 font-light leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 2: Which builders buy in SP and Brazil + Caixa clarification */}
      <section
        id="construtoras-que-compram"
        className="py-16 md:py-24 bg-[#f8fafc] border-b border-gray-200 scroll-mt-24"
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="max-w-3xl mb-12">
            <p className="text-xs uppercase tracking-widest text-[#0a1d37] font-semibold mb-3">
              {isPt ? 'Quem compra em São Paulo e no Brasil' : 'Active buyers in São Paulo & Brazil'}
            </p>
            <h2 className="text-3xl sm:text-4xl font-serif text-gray-900 mb-4 font-normal text-balance">
              {isPt
                ? 'Construtora que compra terreno e casa em SP e outros estados'
                : 'Developers buying land and houses in São Paulo and across Brazil'}
            </h2>
            <p className="text-sm sm:text-base text-gray-600 font-light leading-relaxed">
              {isPt
                ? 'Cada incorporadora compra um perfil bem definido de metragem, bairro e preço de venda. Mandar um terreno de 1.000 m² em Pinheiros para quem só faz condomínios populares de 10.000 m² faz perder tempo. O segredo é levar a área para o grupo certo de compradores.'
                : 'Each builder targets a narrow range of lot sizes, neighborhoods, and price points. Sending a 1,000 sqm Pinheiros lot to a mass-housing builder wastes months. Matching the site to the right buyers drives real bids.'}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-10">
            {developerProfiles.map((dev) => (
              <div
                key={dev.segment}
                className="p-7 bg-white border border-gray-200 flex flex-col justify-between"
              >
                <div>
                  <h3 className="text-xl font-serif text-[#0a1d37] mb-3 font-normal leading-snug">
                    {dev.segment}
                  </h3>
                  <p className="text-xs text-gray-500 mb-4 pb-4 border-b border-gray-100 leading-relaxed">
                    {dev.examples}
                  </p>
                  <div className="space-y-3 text-sm text-gray-600 font-light leading-relaxed">
                    <p>
                      <span className="font-medium text-gray-900">
                        {isPt ? 'O que compram: ' : 'What they buy: '}
                      </span>
                      {dev.whatTheyBuy}
                    </p>
                    <p>
                      <span className="font-medium text-gray-900">
                        {isPt ? 'Como pagam: ' : 'How they pay: '}
                      </span>
                      {dev.howTheyPay}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Honest Clarification: Caixa Econômica Federal & MRV */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-7 bg-white border border-gray-200">
              <h3 className="text-lg font-serif text-gray-900 mb-2 font-normal">
                {isPt
                  ? 'Dá para vender terreno para a Caixa Econômica?'
                  : 'Can you sell land directly to Caixa Econômica Federal?'}
              </h3>
              <p className="text-sm text-gray-600 font-light leading-relaxed">
                {isPt
                  ? 'Muita gente procura como vender terreno para a Caixa Econômica, mas o banco não compra lotes ou casas particulares para construir. Na prática, quem compra o terreno é uma construtora parceira (para erguer prédios do Minha Casa Minha Vida com financiamento da Caixa), ou um comprador pessoa física que financia a compra do seu lote ou casa usando crédito habitacional da Caixa.'
                  : 'Many owners search how to sell land to Caixa Econômica Federal, yet the bank does not buy private land to develop buildings. Instead, a construction company buys your land to build Minha Casa Minha Vida apartments financed by Caixa, or an individual buyer uses a Caixa mortgage to buy your titled lot or house.'}
              </p>
            </div>

            <div className="p-7 bg-white border border-gray-200">
              <h3 className="text-lg font-serif text-gray-900 mb-2 font-normal">
                {isPt
                  ? 'Como vender terreno para a MRV e construtoras econômicas?'
                  : 'How to sell land to MRV and affordable housing builders?'}
              </h3>
              <p className="text-sm text-gray-600 font-light leading-relaxed">
                {isPt
                  ? 'Construtoras como MRV, Cury, Plano&Plano, Tenda e Direcional avaliam terrenos planos, com rede de água, esgoto, energia e transporte próximo, geralmente acima de 3.000 m² a 10.000 m². Em vez de enviar para uma só empresa e esperar resposta sem referência de preço, podemos apresentar sua área para todas as construtoras econômicas ativas na sua cidade ao mesmo tempo.'
                  : 'Builders like MRV, Cury, Plano&Plano, Tenda, and Direcional look for flat tracts with utilities and public transit, typically above 3,000 to 10,000 sqm. Instead of submitting to just one company with no benchmark, we can present your site to all active affordable builders in your city at once.'}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: Cash vs Swap vs Urgent Sale */}
      <section
        id="dinheiro-ou-permuta"
        className="py-16 md:py-24 bg-white border-b border-gray-200 scroll-mt-24"
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="max-w-3xl mb-10">
            <p className="text-xs uppercase tracking-widest text-[#0a1d37] font-semibold mb-3">
              {isPt ? 'Formas de receber pela venda' : 'How you get paid'}
            </p>
            <h2 className="text-3xl sm:text-4xl font-serif text-gray-900 mb-4 font-normal text-balance">
              {isPt
                ? 'Dinheiro à vista, permuta ou venda urgente: o que muda na prática'
                : 'Cash, property swap, or urgent sale: how each option works'}
            </h2>
            <p className="text-sm sm:text-base text-gray-600 font-light leading-relaxed">
              {isPt
                ? 'Antes de abrir conversa com incorporadoras, vale decidir o que pesa mais para a sua família ou empresa: receber o valor em dinheiro mais rápido, ou aceitar permuta para buscar um patrimônio maior quando o prédio ficar pronto.'
                : 'Before talking to developers, decide what matters more for your family or company: receiving cash sooner, or taking a swap to aim for higher total value when the building finishes.'}
            </p>
          </div>

          <div className="overflow-x-auto bg-white border border-gray-200">
            <table className="w-full text-left border-collapse min-w-[760px]">
              <thead>
                <tr className="border-b border-gray-200 bg-[#f8fafc]">
                  <th className="p-4 text-xs uppercase tracking-wider font-semibold text-[#0a1d37] w-[22%]">
                    {isPt ? 'Formato' : 'Deal Type'}
                  </th>
                  <th className="p-4 text-xs uppercase tracking-wider font-semibold text-gray-600 w-[28%]">
                    {isPt ? 'Como funciona' : 'How it works'}
                  </th>
                  <th className="p-4 text-xs uppercase tracking-wider font-semibold text-gray-600 w-[25%]">
                    {isPt ? 'Quando faz sentido' : 'When it fits'}
                  </th>
                  <th className="p-4 text-xs uppercase tracking-wider font-semibold text-gray-600 w-[25%]">
                    {isPt ? 'Ponto de atenção' : 'What to watch'}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200 text-xs sm:text-sm">
                {paymentComparison.map((row) => (
                  <tr key={row.model} className="hover:bg-gray-50/70 transition-colors">
                    <td className="p-4 font-serif text-base text-[#0a1d37] align-top">
                      {row.model}
                    </td>
                    <td className="p-4 text-gray-700 font-light leading-relaxed align-top">
                      {row.howItWorks}
                    </td>
                    <td className="p-4 text-gray-700 font-light leading-relaxed align-top">
                      {row.whenItFits}
                    </td>
                    <td className="p-4 text-gray-600 font-light leading-relaxed align-top">
                      {row.watchOut}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Section 4: Already got approached by a developer */}
      <section
        id="recebi-proposta"
        className="py-16 md:py-24 bg-[#f8fafc] border-b border-gray-200 scroll-mt-24"
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5">
              <p className="text-xs uppercase tracking-widest text-[#0a1d37] font-semibold mb-3">
                {isPt ? 'Proteção ao proprietário' : 'Seller protection'}
              </p>
              <h2 className="text-3xl sm:text-4xl font-serif text-gray-900 mb-4 font-normal text-balance">
                {isPt
                  ? 'Uma construtora quer comprar meu imóvel: o que conferir antes de assinar'
                  : 'A developer wants to buy my property: what to check before signing'}
              </h2>
              <p className="text-sm sm:text-base text-gray-600 font-light leading-relaxed mb-6">
                {isPt
                  ? 'Se um captador ou diretor de incorporadora já bateu à sua porta, é sinal de que a sua quadra tem demanda real. A pressa para assinar uma carta de intenção ou exclusividade quase sempre favorece quem está comprando.'
                  : 'If a land scout or developer has already approached you, your block has genuine demand. Rushing into a letter of intent or exclusivity agreement almost always favors the buyer.'}
              </p>
              <a
                href="#avaliar-imovel"
                className="px-6 py-3 bg-[#0a1d37] text-white hover:bg-[#122b4f] text-xs font-semibold uppercase tracking-wider inline-flex items-center gap-2 transition-colors whitespace-nowrap shrink-0"
              >
                {isPt ? 'Revisar Proposta em Sigilo' : 'Review Offer Confidentially'}
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>

            <div className="lg:col-span-7 space-y-4">
              {receivedOfferChecklist.map((item, idx) => (
                <div key={item.title} className="p-6 bg-white border border-gray-200">
                  <div className="flex items-start gap-4">
                    <span className="text-sm font-serif text-[#c59b27] tabular-nums shrink-0 mt-0.5">
                      0{idx + 1}.
                    </span>
                    <div>
                      <h3 className="text-lg font-serif text-gray-900 mb-2 font-normal leading-snug">
                        {item.title}
                      </h3>
                      <p className="text-sm text-gray-600 font-light leading-relaxed">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Section 5: 5-step process */}
      <section className="py-16 md:py-24 bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="max-w-3xl mb-12">
            <p className="text-xs uppercase tracking-widest text-[#0a1d37] font-semibold mb-3">
              {isPt ? 'Como trabalhamos' : 'How we work'}
            </p>
            <h2 className="text-3xl sm:text-4xl font-serif text-gray-900 mb-4 font-normal text-balance">
              {isPt
                ? 'Passo a passo para vender seu terreno ou casa para construtora'
                : 'Step-by-step process to sell your land or house to a developer'}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-5">
            {processSteps.map((st) => (
              <div
                key={st.step}
                className="p-6 bg-[#f8fafc] border border-gray-200 flex flex-col justify-between"
              >
                <div>
                  <span className="text-2xl font-serif text-[#c59b27] block mb-3 tabular-nums">
                    {st.step}
                  </span>
                  <h3 className="text-base font-serif text-gray-900 mb-2 font-normal leading-snug">
                    {st.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-gray-600 font-light leading-relaxed">
                    {st.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 6: Interactive Property Evaluation Form */}
      <section
        id="avaliar-imovel"
        className="py-16 md:py-24 bg-[#f8fafc] border-b border-gray-200 scroll-mt-24"
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5">
            <p className="text-xs uppercase tracking-widest text-[#0a1d37] font-semibold mb-3">
              {isPt ? 'Análise preliminar gratuita' : 'Free preliminary review'}
            </p>
            <h2 className="text-3xl sm:text-4xl font-serif text-gray-900 mb-4 font-normal text-balance">
              {isPt
                ? 'Quero vender meu terreno ou casa para uma construtora'
                : 'Submit your lot or house for developer review'}
            </h2>
            <p className="text-sm sm:text-base text-gray-600 font-light leading-relaxed mb-6">
              {isPt
                ? 'Envie os dados básicos do imóvel abaixo. Nossa equipe confere o zoneamento, verifica quais construtoras compram na sua região e retorna com uma leitura clara sobre preço, prazo e melhor formato de venda.'
                : 'Share basic details below. Our team checks zoning, identifies active buyers in your area, and gets back to you with a clear view of price, timeline, and deal structure.'}
            </p>

            <div className="bg-white border border-gray-200 p-6 space-y-3 text-sm text-gray-700 font-light">
              <p className="text-xs uppercase tracking-wider font-semibold text-[#0a1d37] mb-2">
                {isPt ? 'O que ajuda a agilizar o estudo:' : 'Helpful details to include:'}
              </p>
              <div className="flex items-start gap-2.5">
                <Check className="w-4 h-4 text-[#c59b27] shrink-0 mt-0.5" />
                <span>
                  {isPt
                    ? 'Endereço ou bairro e cidade onde o imóvel está localizado'
                    : 'Street address or neighborhood and city'}
                </span>
              </div>
              <div className="flex items-start gap-2.5">
                <Check className="w-4 h-4 text-[#c59b27] shrink-0 mt-0.5" />
                <span>
                  {isPt
                    ? 'Metragem aproximada do terreno (e se há vizinhos que também querem vender)'
                    : 'Approximate land area in sqm (and whether neighbors may join)'}
                </span>
              </div>
              <div className="flex items-start gap-2.5">
                <Check className="w-4 h-4 text-[#c59b27] shrink-0 mt-0.5" />
                <span>
                  {isPt
                    ? 'Se você já recebeu proposta de alguma incorporadora ou tem urgência para vender'
                    : 'Whether you already received a developer offer or need a quick closing'}
                </span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 bg-white border border-gray-200 p-8 md:p-10">
            <h3 className="text-2xl font-serif text-gray-900 mb-2 font-normal">
              {isPt ? 'Dados do imóvel para avaliação' : 'Property details for evaluation'}
            </h3>
            <p className="text-sm text-gray-600 font-light mb-6">
              {isPt
                ? 'Suas informações ficam em sigilo. Não publicamos nem anunciamos o imóvel sem sua autorização.'
                : 'Your information stays confidential. We never publish or list your property without permission.'}
            </p>

            {submitted && (
              <div
                className="mb-6 p-4 bg-emerald-50 border border-emerald-200 text-emerald-950 text-sm space-y-2.5"
                role="status"
              >
                <div className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5" />
                  <span>
                    {isPt
                      ? 'Recebemos os dados do seu imóvel. Vamos analisar o zoneamento e retornar em breve.'
                      : 'We received your property details. Our team will check zoning and get back to you shortly.'}
                  </span>
                </div>
                <a
                  href={lastWhatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#0a1d37] hover:text-[#c59b27] transition-colors pl-8"
                >
                  <PhoneCall className="w-3.5 h-3.5 text-[#c59b27]" />
                  {isPt ? 'Enviar localização ou IPTU pelo WhatsApp' : 'Share location on WhatsApp'}
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            )}

            {submitError && (
              <div
                className="mb-6 p-4 bg-red-50 border border-red-200 text-red-900 text-sm space-y-2.5"
                role="alert"
              >
                <div className="flex items-start gap-3">
                  <AlertCircle className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
                  <span>{submitError}</span>
                </div>
                <div className="pl-8">
                  <a
                    href={lastWhatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#0a1d37] hover:text-[#c59b27]"
                  >
                    <PhoneCall className="w-3.5 h-3.5 text-[#c59b27]" />
                    {isPt ? 'Enviar pelo WhatsApp' : 'Send via WhatsApp'}
                  </a>
                </div>
              </div>
            )}

            <form className="space-y-4" onSubmit={handleQuickSubmit}>
              <input
                type="text"
                name="botcheck"
                value={botcheck}
                onChange={(e) => setBotcheck(e.target.value)}
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
                className="hidden"
              />

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="land-type"
                    className="block text-xs uppercase tracking-wider text-gray-700 mb-1 font-semibold"
                  >
                    {isPt ? 'Tipo de imóvel' : 'Property type'}
                  </label>
                  <select
                    id="land-type"
                    value={propertyType}
                    onChange={(e) => setPropertyType(e.target.value)}
                    className="w-full bg-white border border-gray-300 px-4 py-2.5 text-gray-900 focus:outline-none focus:border-[#0a1d37] focus:ring-1 focus:ring-[#0a1d37] text-sm cursor-pointer"
                  >
                    {isPt ? (
                      <>
                        <option value="Terreno urbano">Terreno urbano</option>
                        <option value="Casa para construtora">Casa ou sobrado</option>
                        <option value="Conjunto de casas / lotes vizinhos">
                          Conjunto de casas / lotes vizinhos
                        </option>
                        <option value="Galpão ou prédio antigo">Galpão ou prédio antigo</option>
                        <option value="Gleba / área grande (3.000 m²+)">
                          Gleba / área grande (3.000 m²+)
                        </option>
                      </>
                    ) : (
                      <>
                        <option value="Urban land lot">Urban land lot</option>
                        <option value="House for redevelopment">House for redevelopment</option>
                        <option value="Adjacent houses / land assembly">
                          Adjacent houses / land assembly
                        </option>
                        <option value="Old warehouse or low-rise building">
                          Old warehouse or low-rise building
                        </option>
                        <option value="Large tract (3,000+ sqm)">Large tract (3,000+ sqm)</option>
                      </>
                    )}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="land-goal"
                    className="block text-xs uppercase tracking-wider text-gray-700 mb-1 font-semibold"
                  >
                    {isPt ? 'Preferência ou situação' : 'Preference or status'}
                  </label>
                  <select
                    id="land-goal"
                    value={goalType}
                    onChange={(e) => setGoalType(e.target.value)}
                    className="w-full bg-white border border-gray-300 px-4 py-2.5 text-gray-900 focus:outline-none focus:border-[#0a1d37] focus:ring-1 focus:ring-[#0a1d37] text-sm cursor-pointer"
                  >
                    {isPt ? (
                      <>
                        <option value="Dinheiro à vista ou parte em dinheiro">
                          Dinheiro à vista ou parte em dinheiro
                        </option>
                        <option value="Aceito permuta física ou financeira">
                          Aceito permuta física ou financeira
                        </option>
                        <option value="Quero vender urgente">Quero vender urgente</option>
                        <option value="Já recebi proposta de construtora">
                          Já recebi proposta de construtora
                        </option>
                      </>
                    ) : (
                      <>
                        <option value="Cash or cash + swap">Cash or cash + swap</option>
                        <option value="Open to physical or financial swap">
                          Open to physical or financial swap
                        </option>
                        <option value="Need urgent sale">Need urgent sale</option>
                        <option value="Already received a developer offer">
                          Already received a developer offer
                        </option>
                      </>
                    )}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="land-location"
                    className="block text-xs uppercase tracking-wider text-gray-700 mb-1 font-semibold"
                  >
                    {isPt ? 'Cidade e bairro *' : 'City and neighborhood *'}
                  </label>
                  <input
                    id="land-location"
                    type="text"
                    required
                    value={cityNeighborhood}
                    onChange={(e) => setCityNeighborhood(e.target.value)}
                    placeholder={isPt ? 'Ex.: São Paulo, Tatuapé' : 'e.g., São Paulo, Pinheiros'}
                    className="w-full bg-white border border-gray-300 px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:outline-none focus:border-[#0a1d37] focus:ring-1 focus:ring-[#0a1d37] text-sm"
                  />
                </div>

                <div>
                  <label
                    htmlFor="land-area"
                    className="block text-xs uppercase tracking-wider text-gray-700 mb-1 font-semibold"
                  >
                    {isPt ? 'Área aproximada do terreno' : 'Approx. land area'}
                  </label>
                  <input
                    id="land-area"
                    type="text"
                    value={areaSqm}
                    onChange={(e) => setAreaSqm(e.target.value)}
                    placeholder={isPt ? 'Ex.: 1.200 m²' : 'e.g., 1,200 sqm'}
                    className="w-full bg-white border border-gray-300 px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:outline-none focus:border-[#0a1d37] focus:ring-1 focus:ring-[#0a1d37] text-sm"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label
                    htmlFor="land-name"
                    className="block text-xs uppercase tracking-wider text-gray-700 mb-1 font-semibold"
                  >
                    {isPt ? 'Seu nome *' : 'Your name *'}
                  </label>
                  <input
                    id="land-name"
                    type="text"
                    required
                    value={ownerName}
                    onChange={(e) => setOwnerName(e.target.value)}
                    placeholder={isPt ? 'Nome completo' : 'Full name'}
                    className="w-full bg-white border border-gray-300 px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:outline-none focus:border-[#0a1d37] focus:ring-1 focus:ring-[#0a1d37] text-sm"
                  />
                </div>

                <div>
                  <label
                    htmlFor="land-phone"
                    className="block text-xs uppercase tracking-wider text-gray-700 mb-1 font-semibold"
                  >
                    {isPt ? 'WhatsApp / Telefone' : 'WhatsApp / Phone'}
                  </label>
                  <input
                    id="land-phone"
                    type="tel"
                    value={ownerPhone}
                    onChange={(e) => setOwnerPhone(e.target.value)}
                    placeholder="(11) 99999-9999"
                    className="w-full bg-white border border-gray-300 px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:outline-none focus:border-[#0a1d37] focus:ring-1 focus:ring-[#0a1d37] text-sm"
                  />
                </div>

                <div>
                  <label
                    htmlFor="land-email"
                    className="block text-xs uppercase tracking-wider text-gray-700 mb-1 font-semibold"
                  >
                    {isPt ? 'E-mail *' : 'Email *'}
                  </label>
                  <input
                    id="land-email"
                    type="email"
                    required
                    value={ownerEmail}
                    onChange={(e) => setOwnerEmail(e.target.value)}
                    placeholder="voce@email.com"
                    className="w-full bg-white border border-gray-300 px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:outline-none focus:border-[#0a1d37] focus:ring-1 focus:ring-[#0a1d37] text-sm"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="land-notes"
                  className="block text-xs uppercase tracking-wider text-gray-700 mb-1 font-semibold"
                >
                  {isPt
                    ? 'Detalhes adicionais (opcional: rua, IPTU/SQL, proposta recebida)'
                    : 'Additional notes (optional: street, tax ID, existing offer)'}
                </label>
                <textarea
                  id="land-notes"
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder={
                    isPt
                      ? 'Conte se o imóvel tem matrícula única, se há vizinhos interessados ou se já recebeu oferta.'
                      : 'Mention single title status, interested neighbors, or any offer received.'
                  }
                  className="w-full bg-white border border-gray-300 px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:outline-none focus:border-[#0a1d37] focus:ring-1 focus:ring-[#0a1d37] text-sm resize-none"
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                data-button-navy="true"
                style={{ color: '#ffffff', WebkitTextFillColor: '#ffffff' }}
                className="w-full bg-[#0a1d37] hover:bg-[#122b4f] disabled:opacity-70 disabled:cursor-not-allowed !text-white text-white py-3.5 text-xs font-semibold uppercase tracking-wider transition-colors cursor-pointer inline-flex items-center justify-center gap-2"
              >
                {isSubmitting && <Loader2 className="w-4 h-4 animate-spin" />}
                {isSubmitting
                  ? isPt
                    ? 'Enviando...'
                    : 'Sending...'
                  : isPt
                    ? 'Solicitar Análise Gratuita do Imóvel'
                    : 'Request Free Property Review'}
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Section 7: FAQ Accordion (Synced 1:1 with FAQPage Schema) */}
      <section
        id="perguntas-frequentes"
        className="py-16 md:py-24 bg-white border-b border-gray-200 scroll-mt-24"
      >
        <div className="max-w-4xl mx-auto px-6 md:px-12">
          <p className="text-xs uppercase tracking-widest text-[#0a1d37] font-semibold mb-3">
            {isPt ? 'Dúvidas comuns de proprietários' : 'Common owner questions'}
          </p>
          <h2 className="text-3xl sm:text-4xl font-serif text-gray-900 mb-8 font-normal text-balance">
            {isPt
              ? 'Perguntas frequentes sobre vender terreno ou casa para construtora'
              : 'Frequently asked questions about selling land or a house to a developer'}
          </h2>

          <div className="space-y-3">
            {faqs.map((item, idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <div key={item.question} className="bg-[#f8fafc] border border-gray-200">
                  <button
                    type="button"
                    onClick={() => toggleFaq(idx)}
                    aria-expanded={isOpen}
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
                    <div className="px-6 pb-5 text-sm text-gray-600 font-light leading-relaxed border-t border-gray-200 pt-4 bg-white">
                      {item.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Related Services */}
      <section className="py-14 bg-[#f8fafc] border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <h2 className="text-xl sm:text-2xl font-serif text-gray-900 mb-1 font-normal">
                {isPt ? 'Outras soluções para proprietários de imóveis' : 'Related services for property owners'}
              </h2>
              <p className="text-sm text-gray-600 font-light">
                {isPt
                  ? 'Veja também como estruturamos permutas com sócios investidores, compra e venda direta e Sale & Leaseback.'
                  : 'Explore equity land swaps, direct property brokerage, and Sale & Leaseback.'}
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <Link
                to="/servicos/socios-investidores-e-parcerias"
                className="px-4 py-2.5 bg-white border border-gray-300 text-gray-800 hover:border-[#0a1d37] text-xs font-semibold uppercase tracking-wider inline-flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0"
              >
                {isPt ? 'Sócios e Permutas' : 'Partners & Swaps'}
                <ArrowRight className="w-3.5 h-3.5 text-[#c59b27]" />
              </Link>
              <Link
                to="/servicos/compra-e-venda-de-imoveis"
                className="px-4 py-2.5 bg-white border border-gray-300 text-gray-800 hover:border-[#0a1d37] text-xs font-semibold uppercase tracking-wider inline-flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0"
              >
                {isPt ? 'Compra e Venda' : 'Property Brokerage'}
                <ArrowRight className="w-3.5 h-3.5 text-[#c59b27]" />
              </Link>
              <Link
                to="/servicos/sale-and-leaseback"
                className="px-4 py-2.5 bg-white border border-gray-300 text-gray-800 hover:border-[#0a1d37] text-xs font-semibold uppercase tracking-wider inline-flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0"
              >
                Sale &amp; Leaseback
                <ArrowRight className="w-3.5 h-3.5 text-[#c59b27]" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="py-16 bg-[#0a1d37] text-white">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-2xl md:text-3xl font-serif text-white mb-4 font-normal">
            {isPt
              ? 'Quer saber quanto uma construtora paga pelo seu terreno ou casa?'
              : 'Want to know what a developer will pay for your lot or house?'}
          </h2>
          <p className="text-gray-200 text-sm md:text-base font-light mb-8 max-w-xl mx-auto">
            {isPt
              ? 'Fale direto com a Octis Real Estate. Conferimos o potencial construtivo do seu imóvel sem compromisso e em total sigilo.'
              : 'Speak directly with Octis Real Estate. We check your site\'s development potential confidentially with no upfront commitment.'}
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="#avaliar-imovel"
              className="px-8 py-3.5 bg-white text-[#0a1d37] hover:bg-gray-100 font-semibold text-xs uppercase tracking-wider inline-flex items-center gap-2 transition-colors whitespace-nowrap shrink-0"
            >
              {isPt ? 'Enviar Dados do Imóvel' : 'Submit Property Details'}
              <ArrowRight className="w-4 h-4" />
            </a>
            <a
              href={defaultWhatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() =>
                trackLeadEvent({
                  method: 'whatsapp',
                  pagePath: '/vender-terreno-para-construtora',
                  mandateType: 'Venda para Construtora',
                  linkUrl: defaultWhatsappUrl,
                })
              }
              className="px-7 py-3.5 bg-transparent border border-white/40 text-white hover:bg-white/10 font-semibold text-xs uppercase tracking-wider inline-flex items-center gap-2 transition-colors whitespace-nowrap shrink-0"
            >
              <PhoneCall className="w-4 h-4" />
              {isPt ? 'Chamar no WhatsApp' : 'Chat on WhatsApp'}
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
