import { jsonResponse, type CrmApiEnv } from './env';

export interface TriageInput {
  subject: string;
  fromName: string;
  fromEmail: string;
  bodyText: string;
}

export interface ExtractedEmailData {
  ticketValue?: number;
  vgvOrAssetValue?: number;
  operationType?: string;
  assetClass?: string;
  city?: string;
  state?: string;
  region?: string;
  company?: string;
  phone?: string;
  guaranteeType?: string;
  missingInfo: string[];
}

export interface TriageResult {
  classification:
    | 'proprietario_credito'
    | 'incorporador'
    | 'lead_site'
    | 'investidor'
    | 'cliente_ativo'
    | 'irrelevante';
  urgency: 'alta' | 'media' | 'baixa';
  summary: string;
  extractedData: ExtractedEmailData;
  suggestedAction: string;
  draftReply: string;
  provider: 'gemini' | 'heuristic';
}

function parseBrazilianMoney(text: string): number | undefined {
  // Matches patterns like "R$ 25 milhões", "R$ 15M", "R$ 8.500.000", "30 mi"
  const lower = text.toLowerCase();
  const millionMatch = lower.match(
    /(?:r\$\s*)?(\d+(?:[.,]\d+)?)\s*(?:milh(?:ões|oes|ão|ao)|mm|mi\b|m\b)/
  );
  if (millionMatch) {
    const num = parseFloat(millionMatch[1].replace(',', '.'));
    if (!Number.isNaN(num) && num > 0 && num < 5000) {
      return Math.round(num * 1_000_000);
    }
  }
  const fullMatch = text.match(/R\$\s*(\d{1,3}(?:\.\d{3})+(?:,\d{2})?)/i);
  if (fullMatch) {
    const cleaned = fullMatch[1].replace(/\./g, '').replace(',', '.');
    const num = parseFloat(cleaned);
    if (!Number.isNaN(num) && num >= 500_000) {
      return Math.round(num);
    }
  }
  return undefined;
}

function heuristicTriage(input: TriageInput): TriageResult {
  const full = `${input.subject}\n${input.bodyText}`.toLowerCase();
  const ticketValue = parseBrazilianMoney(`${input.subject} ${input.bodyText}`);

  let classification: TriageResult['classification'] = 'proprietario_credito';
  if (
    full.includes('lead site octis') ||
    full.includes('formulário de contato') ||
    full.includes('simulador de custos') ||
    full.includes('octis.com.br')
  ) {
    classification = 'lead_site';
  } else if (
    full.includes('fundo') ||
    full.includes('fii') ||
    full.includes('securitizadora') ||
    full.includes('mandato') ||
    full.includes('tese') ||
    full.includes('alocação') ||
    full.includes('dry powder')
  ) {
    classification = 'investidor';
  } else if (
    full.includes('incorporadora') ||
    full.includes('loteamento') ||
    full.includes('vgv') ||
    full.includes('obra') ||
    full.includes('permuta') ||
    full.includes('terreno')
  ) {
    classification = 'incorporador';
  } else if (
    full.includes('newsletter') ||
    full.includes('unsubscribe') ||
    full.includes('promoção') ||
    full.includes('nota fiscal')
  ) {
    classification = 'irrelevante';
  }

  let operationType = 'cri_obras';
  if (full.includes('sale') || full.includes('leaseback') || full.includes('slb') || full.includes('vender e alugar')) {
    operationType = 'sale_leaseback';
  } else if (full.includes('built to suit') || full.includes('bts') || full.includes('sob medida')) {
    operationType = 'built_to_suit';
  } else if (full.includes('recebíveis') || full.includes('recebiveis') || full.includes('aluguel') && full.includes('antecip')) {
    operationType = 'cri_recebiveis';
  } else if (full.includes('permuta') || full.includes('equity') || full.includes('sócio') || full.includes('socio')) {
    operationType = 'equity_permuta';
  } else if (full.includes('galpão') || full.includes('galpao') || full.includes('logístic')) {
    operationType = full.includes('venda') || full.includes('vender') ? 'compra_venda' : 'locacao_logistica';
  } else if (full.includes('escritório') || full.includes('escritorio') || full.includes('laje') || full.includes('faria lima')) {
    operationType = full.includes('renegocia') ? 'renegociacao' : 'locacao_corporativa';
  } else if (full.includes('venda') || full.includes('desmobilização') || full.includes('comprar')) {
    operationType = 'compra_venda';
  }

  let assetClass = 'residencial';
  if (full.includes('loteamento') || full.includes('gleba') || full.includes('terreno')) assetClass = 'loteamento';
  else if (full.includes('galpão') || full.includes('galpao') || full.includes('logístic')) assetClass = 'galpao_logistico';
  else if (full.includes('escritório') || full.includes('escritorio') || full.includes('laje')) assetClass = 'escritorio_corporativo';
  else if (full.includes('fábrica') || full.includes('fabrica') || full.includes('industrial') || full.includes('planta')) assetClass = 'industrial';
  else if (full.includes('varejo') || full.includes('supermercado') || full.includes('loja')) assetClass = 'varejo_renda';
  else if (full.includes('hospital') || full.includes('faculdade') || full.includes('escola')) assetClass = 'hospital_educacao';

  let state = 'SP';
  let region = 'SP Capital';
  let city = '';
  if (full.includes('são paulo') || full.includes('faria lima') || full.includes('itaim') || full.includes('berrini')) {
    city = 'São Paulo';
    state = 'SP';
    region = 'SP Capital';
  } else if (full.includes('campinas') || full.includes('jundiaí') || full.includes('sorocaba') || full.includes('cajamar') || full.includes('ribeirão')) {
    city = full.includes('campinas') ? 'Campinas' : full.includes('jundiaí') ? 'Jundiaí' : full.includes('cajamar') ? 'Cajamar' : 'Interior SP';
    state = 'SP';
    region = 'Interior SP';
  } else if (full.includes('rio de janeiro') || full.includes('barueri') === false && full.includes(' rj')) {
    city = 'Rio de Janeiro';
    state = 'RJ';
    region = 'RJ';
  } else if (full.includes('belo horizonte') || full.includes('extrema') || full.includes('minas')) {
    city = full.includes('extrema') ? 'Extrema' : 'Belo Horizonte';
    state = 'MG';
    region = 'MG';
  } else if (full.includes('curitiba') || full.includes('porto alegre') || full.includes('florianópolis') || full.includes('itajai')) {
    city = full.includes('curitiba') ? 'Curitiba' : 'Região Sul';
    state = full.includes('curitiba') ? 'PR' : 'SC';
    region = 'Sul';
  }

  const phoneMatch = input.bodyText.match(/(?:\+55\s*)?(?:\(?\d{2}\)?\s*)?9?\d{4}[-\s]?\d{4}/);
  const missingInfo: string[] = [];
  if (!ticketValue) missingInfo.push('Valor pretendido da operação (ticket)');
  if (!full.includes('matrícula') && !full.includes('matricula') && !full.includes('garantia') && !full.includes('ltv')) {
    missingInfo.push('Garantias disponíveis / valor de avaliação do imóvel (LTV)');
  }
  if (!city) missingInfo.push('Localização exata do ativo (cidade/UF)');
  if (operationType === 'cri_obras' && !full.includes('vgv')) {
    missingInfo.push('VGV estimado e percentual de obra/vendas já executados');
  }
  if (operationType === 'sale_leaseback' && !full.includes('prazo')) {
    missingInfo.push('Prazo desejado de locação (atípico) e balanço da locatária');
  }

  const urgency: TriageResult['urgency'] =
    (ticketValue && ticketValue >= 15_000_000) ||
    full.includes('urgente') ||
    full.includes('esta semana') ||
    classification === 'lead_site'
      ? 'alta'
      : classification === 'irrelevante'
      ? 'baixa'
      : 'media';

  const firstName = (input.fromName || input.fromEmail.split('@')[0] || 'Prezado(a)').split(' ')[0];
  const ticketStr = ticketValue
    ? `R$ ${(ticketValue / 1_000_000).toLocaleString('pt-BR', { maximumFractionDigits: 1 })}M`
    : 'a confirmar';

  const missingBullets =
    missingInfo.length > 0
      ? `\n\nPara avançarmos com a pré-análise e mapearmos os fundos/securitizadoras mais aderentes, poderia nos compartilhar:\n${missingInfo
          .map((item) => `• ${item}`)
          .join('\n')}`
      : '';

  const draftReply =
    classification === 'investidor'
      ? `Olá ${firstName},\n\nMuito obrigado pela atualização da tese de investimento. Já registrei os parâmetros atualizados no nosso radar aqui na Octis Real Estate.\n\nEstou revisando nosso pipeline ativo de originação e retorno ainda hoje com as operações que melhor se enquadram no mandato de vocês.\n\nFico à disposição para uma call rápida nesta semana.\n\nAtenciosamente,\nEquipe Octis Real Estate`
      : `Olá ${firstName},\n\nObrigado pelo contato com a Octis Real Estate. Recebemos sua demanda referente a "${input.subject}" e temos excelente aderência junto aos nossos parceiros institucionais (securitizadoras e fundos imobiliários) para estruturar essa operação.${missingBullets}\n\nVocê teria disponibilidade para uma breve conversa de 15 minutos amanhã para alinharmos a estrutura ideal?\n\nAtenciosamente,\nEquipe Octis Real Estate`;

  return {
    classification,
    urgency,
    summary: `Contato de ${input.fromName || input.fromEmail} sobre "${input.subject}" (ticket estimado: ${ticketStr}).`,
    extractedData: {
      ticketValue,
      operationType,
      assetClass,
      city,
      state,
      region,
      phone: phoneMatch?.[0],
      missingInfo,
    },
    suggestedAction:
      classification === 'investidor'
        ? 'Atualizar tese do investidor e verificar deals compatíveis no pipeline'
        : `Responder ${firstName} solicitando documentação inicial e converter em operação no pipeline`,
    draftReply,
    provider: 'heuristic',
  };
}

export async function triageEmailWithAI(
  input: TriageInput,
  env: CrmApiEnv
): Promise<TriageResult> {
  if (!env.GEMINI_API_KEY) {
    return heuristicTriage(input);
  }

  const model = env.GEMINI_MODEL || 'gemini-2.5-flash';
  const prompt = `Você é o analista sênior de Real Estate Capital Markets da Octis Real Estate (Brasil).
Analise o e-mail abaixo recebido no Outlook da Octis e devolva EXCLUSIVAMENTE um JSON válido seguindo o schema especificado.

Tipos de operação válidos (operationType):
"cri_obras", "cri_recebiveis", "sale_leaseback", "built_to_suit", "equity_permuta", "compra_venda", "locacao_corporativa", "locacao_logistica", "renegociacao", "outro"

Classes de ativo válidas (assetClass):
"residencial", "loteamento", "galpao_logistico", "escritorio_corporativo", "industrial", "varejo_renda", "terreno_gleba", "hospital_educacao", "misto"

Classificações válidas (classification):
"proprietario_credito", "incorporador", "lead_site", "investidor", "cliente_ativo", "irrelevante"

Regiões válidas (region):
"SP Capital", "Interior SP", "RJ", "MG", "Sul", "Nordeste", "Centro-Oeste", "Norte", "Brasil"

Schema JSON obrigatório:
{
  "classification": "...",
  "urgency": "alta" | "media" | "baixa",
  "summary": "Resumo executivo em 1-2 frases em português",
  "extractedData": {
    "ticketValue": number ou null (em reais inteiros, ex: 25000000 para R$ 25M),
    "vgvOrAssetValue": number ou null,
    "operationType": "...",
    "assetClass": "...",
    "city": "string ou vazio",
    "state": "UF de 2 letras ou vazio",
    "region": "...",
    "company": "nome da empresa/incorporadora/fundo ou vazio",
    "phone": "telefone se houver ou vazio",
    "guaranteeType": "garantia mencionada ou vazio",
    "missingInfo": ["lista objetiva de 2 a 4 informações importantes que faltam para qualificar a operação"]
  },
  "suggestedAction": "próximo passo claro para hoje",
  "draftReply": "Rascunho profissional, direto e cordial em português do Brasil, assinado pela Octis Real Estate, já pedindo educadamente as informações faltantes."
}

E-MAIL:
De: ${input.fromName} <${input.fromEmail}>
Assunto: ${input.subject}
Corpo:
${input.bodyText.slice(0, 5000)}`;

  try {
    const res = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(
        model
      )}:generateContent?key=${encodeURIComponent(env.GEMINI_API_KEY)}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }],
          generationConfig: {
            temperature: 0.2,
            responseMimeType: 'application/json',
          },
        }),
      }
    );

    if (!res.ok) {
      return heuristicTriage(input);
    }

    const data = (await res.json()) as {
      candidates?: Array<{ content?: { parts?: Array<{ text?: string }> } }>;
    };
    const rawText = data.candidates?.[0]?.content?.parts?.[0]?.text;
    if (!rawText) return heuristicTriage(input);

    const parsed = JSON.parse(rawText) as Partial<TriageResult>;
    return {
      classification: parsed.classification || 'proprietario_credito',
      urgency: parsed.urgency || 'media',
      summary: parsed.summary || `E-mail de ${input.fromName || input.fromEmail}`,
      extractedData: {
        ticketValue:
          typeof parsed.extractedData?.ticketValue === 'number'
            ? parsed.extractedData.ticketValue
            : undefined,
        vgvOrAssetValue:
          typeof parsed.extractedData?.vgvOrAssetValue === 'number'
            ? parsed.extractedData.vgvOrAssetValue
            : undefined,
        operationType: parsed.extractedData?.operationType || 'cri_obras',
        assetClass: parsed.extractedData?.assetClass || 'residencial',
        city: parsed.extractedData?.city || '',
        state: parsed.extractedData?.state || 'SP',
        region: parsed.extractedData?.region || 'SP Capital',
        company: parsed.extractedData?.company || '',
        phone: parsed.extractedData?.phone || '',
        guaranteeType: parsed.extractedData?.guaranteeType || '',
        missingInfo: Array.isArray(parsed.extractedData?.missingInfo)
          ? parsed.extractedData.missingInfo
          : [],
      },
      suggestedAction: parsed.suggestedAction || 'Qualificar lead e agendar call inicial',
      draftReply: parsed.draftReply || heuristicTriage(input).draftReply,
      provider: 'gemini',
    };
  } catch {
    return heuristicTriage(input);
  }
}

export interface TeaserDealInput {
  title: string;
  company: string;
  operationTypeLabel: string;
  assetClassLabel: string;
  ticketFormatted: string;
  vgvFormatted?: string;
  ltvPct?: number;
  city: string;
  state: string;
  region: string;
  guaranteeType: string;
  targetRate: string;
  summary: string;
  notes: string;
  blindMode: boolean;
  investorName?: string;
}

function buildFallbackTeaser(deal: TeaserDealInput): string {
  const headerTag = deal.blindMode
    ? 'BLIND TEASER CONFIDENCIAL — OCTIS REAL ESTATE'
    : 'MEMORANDO EXECUTIVO DE OPERAÇÃO — OCTIS REAL ESTATE';
  const sponsorLine = deal.blindMode
    ? 'Tomador / Originador: Grupo empresarial / incorporador consolidado (nome aberto sob NDA)'
    : `Tomador / Originador: ${deal.company || 'A informar'}`;

  return `# ${headerTag}
**Operação:** ${deal.blindMode ? `${deal.operationTypeLabel} — ${deal.assetClassLabel} (${deal.city || deal.region}/${deal.state})` : deal.title}
${deal.investorName ? `**Preparado especialmente para:** ${deal.investorName}\n` : ''}
---

## 1. Resumo da Oportunidade
${deal.summary || 'Operação estruturada originada diretamente pela Octis Real Estate com lastro imobiliário sólido e estrutura de garantias robusta.'}

## 2. Principais Termos Indicativos
- **Tipo de Operação:** ${deal.operationTypeLabel}
- **Classe do Ativo:** ${deal.assetClassLabel}
- **Volume / Ticket Alvo:** ${deal.ticketFormatted}
${deal.vgvFormatted ? `- **Valor do Ativo / VGV:** ${deal.vgvFormatted}\n` : ''}${deal.ltvPct ? `- **LTV Estimado:** ${deal.ltvPct}%\n` : ''}- **Localização:** ${deal.city ? `${deal.city}/${deal.state}` : deal.region}
- **Taxa / Retorno Indicativo:** ${deal.targetRate || 'A negociar conforme estrutura final'}
- **Pacote de Garantias:** ${deal.guaranteeType || 'Alienação Fiduciária do imóvel + Cessão Fiduciária de recebíveis (a estruturar)'}
- **${sponsorLine}**

## 3. Destaques & Observações de Análise
${deal.notes || '• Originação direta com o proprietário/incorporador.\n• Documentação preliminar em fase de consolidação para abertura de data room.'}

## 4. Próximos Passos
Caso a operação esteja aderente ao mandato atual do comitê, podemos assinar NDA e disponibilizar o data room completo (matrículas, valuation, cronograma financeiro e balanços) ainda nesta semana.

**Octis Real Estate | Capital Markets & Originação**
contato@octis.com.br • octis.com.br`;
}

export async function generateTeaserWithAI(
  deal: TeaserDealInput,
  env: CrmApiEnv
): Promise<{ teaser: string; provider: 'gemini' | 'template' }> {
  if (!env.GEMINI_API_KEY) {
    return { teaser: buildFallbackTeaser(deal), provider: 'template' };
  }

  const model = env.GEMINI_MODEL || 'gemini-2.5-flash';
  const prompt = `Você é diretor de Capital Markets da Octis Real Estate (assessoria institucional imobiliária no Brasil).
Redija um ${deal.blindMode ? 'BLIND TEASER CONFIDENCIAL (NÃO mencione o nome da empresa tomadora nem dados que a identifiquem diretamente)' : 'RESUMO EXECUTIVO DA OPERAÇÃO'} em Markdown limpo, objetivo e convincente para enviar a gestores de FIIs, Fundos de Crédito e Securitizadoras.

Dados da operação:
- Título interno: ${deal.title}
- Empresa/Tomador: ${deal.blindMode ? '[CONFIDENCIAL - OMITIR NOME]' : deal.company}
- Tipo de Operação: ${deal.operationTypeLabel}
- Classe do Ativo: ${deal.assetClassLabel}
- Ticket: ${deal.ticketFormatted}
- Valor do Ativo/VGV: ${deal.vgvFormatted || 'Não informado'}
- LTV: ${deal.ltvPct ? `${deal.ltvPct}%` : 'Não informado'}
- Localização: ${deal.city}/${deal.state} (${deal.region})
- Garantias: ${deal.guaranteeType || 'A estruturar'}
- Taxa Alvo: ${deal.targetRate || 'A mercado'}
- Resumo: ${deal.summary}
- Notas adicionais: ${deal.notes}
${deal.investorName ? `- Destinatário (Investidor): ${deal.investorName}` : ''}

Estruture em:
1. Cabeçalho Institucional Octis Real Estate
2. Resumo da Oportunidade (1 parágrafo executivo)
3. Tabela / Bullet points com Termos Indicativos
4. Pontos Fortes da Tese (3-4 bullets objetivos)
5. Próximos Passos (NDA / Data Room / Call com Octis)

Responda apenas com o Markdown final, sem blocos \`\`\`markdown.`;

  try {
    const res = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(
        model
      )}:generateContent?key=${encodeURIComponent(env.GEMINI_API_KEY)}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }],
          generationConfig: { temperature: 0.35 },
        }),
      }
    );
    if (!res.ok) {
      return { teaser: buildFallbackTeaser(deal), provider: 'template' };
    }
    const data = (await res.json()) as {
      candidates?: Array<{ content?: { parts?: Array<{ text?: string }> } }>;
    };
    const text = data.candidates?.[0]?.content?.parts?.[0]?.text?.trim();
    if (!text) return { teaser: buildFallbackTeaser(deal), provider: 'template' };
    return { teaser: text, provider: 'gemini' };
  } catch {
    return { teaser: buildFallbackTeaser(deal), provider: 'template' };
  }
}

export async function handleTriageEmailRequest(
  request: Request,
  env: CrmApiEnv
): Promise<Response> {
  let body: Partial<TriageInput>;
  try {
    body = (await request.json()) as Partial<TriageInput>;
  } catch {
    return jsonResponse({ ok: false, error: 'invalid_json' }, 400);
  }

  if (!body.subject && !body.bodyText) {
    return jsonResponse({ ok: false, error: 'missing_email_content' }, 400);
  }

  const result = await triageEmailWithAI(
    {
      subject: body.subject || '(Sem assunto)',
      fromName: body.fromName || '',
      fromEmail: body.fromEmail || 'remetente@externo.com',
      bodyText: body.bodyText || '',
    },
    env
  );

  return jsonResponse({ ok: true, triage: result });
}

export async function handleGenerateTeaserRequest(
  request: Request,
  env: CrmApiEnv
): Promise<Response> {
  let body: TeaserDealInput;
  try {
    body = (await request.json()) as TeaserDealInput;
  } catch {
    return jsonResponse({ ok: false, error: 'invalid_json' }, 400);
  }

  const result = await generateTeaserWithAI(body, env);
  return jsonResponse({ ok: true, ...result });
}
