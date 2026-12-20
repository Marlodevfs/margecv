/**
 * MargeCV Pro Module
 * Isolated subscription management & price configuration
 */

export const PRO_CONFIG = {
  priceMonthlyUsd: 5,
  priceMonthlyEur: 5,
  priceLabelUsd: '$5',
  priceLabelEur: '5 €',
  interval: 'month' as const,
  priceYearlyEur: 30,
  priceLabelYearlyEur: '30 €',
};

export interface ProStatus {
  isPro: boolean;
  proSince?: string;
  source?: 'paddle' | 'test_mode';
}

const PRO_STORAGE_KEY = 'margecv_pro_status_v1';

export function getLocalProStatus(): ProStatus {
  if (typeof window === 'undefined') return { isPro: false };
  try {
    const raw = localStorage.getItem(PRO_STORAGE_KEY);
    if (raw) return JSON.parse(raw);
  } catch (e) {
    // ignore
  }
  return { isPro: false };
}

export function setLocalProStatus(status: ProStatus): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(PRO_STORAGE_KEY, JSON.stringify(status));
  } catch (e) {
    // ignore
  }
}
