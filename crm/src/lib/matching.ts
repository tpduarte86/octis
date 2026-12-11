import type {
  Deal,
  DealMatchEvaluation,
  Investor,
  MatchEvaluation,
} from '../types/crm';
import {
  ASSET_CLASS_LABELS,
  formatCurrencyBRL,
  OPERATION_SHORT_LABELS,
} from './constants';

function evaluatePair(deal: Deal, investor: Investor): {
  score: number;
  tier: 'forte' | 'moderado' | 'parcial';
  matchedCriteria: string[];
  gaps: string[];
} {
  let score = 0;
  const matchedCriteria: string[] = [];
  const gaps: string[] = [];

  // 1. Tipo de Operação (35 pts) — critério mais forte
  const opMatch = investor.operationTypes.includes(deal.operationType);
  if (opMatch) {
    score += 35;
    matchedCriteria.push(`Opera ${OPERATION_SHORT_LABELS[deal.operationType]}`);
  } else {
    gaps.push(`Fora do escopo de ${OPERATION_SHORT_LABELS[deal.operationType]}`);
  }

  // 2. Ticket Mínimo / Máximo (25 pts)
  if (deal.ticketValue > 0) {
    if (deal.ticketValue >= investor.minTicket && deal.ticketValue <= investor.maxTicket) {
      score += 25;
      matchedCriteria.push(
        `Ticket na faixa (${formatCurrencyBRL(investor.minTicket)} – ${formatCurrencyBRL(
          investor.maxTicket
        )})`
      );
    } else if (
      deal.ticketValue >= investor.minTicket * 0.8 &&
      deal.ticketValue <= investor.maxTicket * 1.2
    ) {
      score += 12;
      gaps.push(
        `Ticket próximo da borda (alvo ${formatCurrencyBRL(investor.minTicket)}–${formatCurrencyBRL(
          investor.maxTicket
        )})`
      );
    } else if (deal.ticketValue < investor.minTicket) {
      gaps.push(`Abaixo do ticket mínimo (${formatCurrencyBRL(investor.minTicket)})`);
    } else {
      gaps.push(`Acima do ticket máximo (${formatCurrencyBRL(investor.maxTicket)})`);
    }
  } else {
    score += 10;
    gaps.push('Ticket da operação ainda não confirmado');
  }

  // 3. Classe de Ativo (20 pts)
  const assetMatch =
    investor.assetClasses.includes(deal.assetClass) ||
    investor.assetClasses.includes('misto');
  if (assetMatch) {
    score += 20;
    matchedCriteria.push(`Ativo: ${ASSET_CLASS_LABELS[deal.assetClass]}`);
  } else {
    gaps.push(`Não prioriza ${ASSET_CLASS_LABELS[deal.assetClass]}`);
  }

  // 4. Região / Geografia (10 pts)
  const regionMatch =
    investor.targetRegions.includes('Brasil') ||
    investor.targetRegions.includes(deal.region);
  if (regionMatch) {
    score += 10;
    matchedCriteria.push(`Região: ${deal.region}`);
  } else {
    gaps.push(`Região ${deal.region} fora do foco (${investor.targetRegions.join(', ')})`);
  }

  // 5. LTV Máximo (10 pts)
  if (deal.ltvPct && investor.maxLtvPct) {
    if (deal.ltvPct <= investor.maxLtvPct) {
      score += 10;
      matchedCriteria.push(`LTV ${deal.ltvPct}% ≤ limite ${investor.maxLtvPct}%`);
    } else if (deal.ltvPct <= investor.maxLtvPct + 10) {
      score += 4;
      gaps.push(`LTV ${deal.ltvPct}% pouco acima do teto (${investor.maxLtvPct}%)`);
    } else {
      gaps.push(`LTV ${deal.ltvPct}% acima do teto (${investor.maxLtvPct}%)`);
    }
  } else {
    score += 6;
  }

  // If operation type doesn't match at all, cap score so irrelevant funds never rank as "forte"
  if (!opMatch) {
    score = Math.min(score, 45);
  }

  // Slight penalty if investor is currently paused
  if (investor.status === 'pausado') {
    score = Math.max(0, score - 15);
    gaps.push('Investidor pausado para novas alocações');
  }

  const tier: 'forte' | 'moderado' | 'parcial' =
    score >= 75 ? 'forte' : score >= 55 ? 'moderado' : 'parcial';

  return { score, tier, matchedCriteria, gaps };
}

export function matchInvestorsForDeal(
  deal: Deal,
  investors: Investor[]
): MatchEvaluation[] {
  return investors
    .map((investor) => ({
      investor,
      ...evaluatePair(deal, investor),
    }))
    .filter((item) => item.score >= 40)
    .sort((a, b) => b.score - a.score);
}

export function matchDealsForInvestor(
  investor: Investor,
  deals: Deal[]
): DealMatchEvaluation[] {
  return deals
    .filter((d) => d.stage !== 'fechado' && d.stage !== 'perdido')
    .map((deal) => ({
      deal,
      ...evaluatePair(deal, investor),
    }))
    .filter((item) => item.score >= 50)
    .sort((a, b) => b.score - a.score);
}
