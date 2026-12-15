import { useMemo } from 'react';
import { calculateEMI } from '../utils/emiCalculator';

// Custom hook: calculates results only when the loan inputs change.
export function useEMI({ amount, rate, tenure }) {
  return useMemo(() => {
    const principal = Number(amount);
    const annualRate = Number(rate);
    const years = Number(tenure);

    if (
      amount === '' || rate === '' || tenure === '' ||
      !Number.isFinite(principal) ||
      !Number.isFinite(annualRate) ||
      !Number.isFinite(years) ||
      principal <= 0 || annualRate < 0 ||
      years <= 0 || !Number.isInteger(years) ||
      principal > 1_000_000_000 || annualRate > 100 || years > 50
    ) {
      return null;
    }

    return calculateEMI(principal, annualRate, years);
  }, [amount, rate, tenure]);
}