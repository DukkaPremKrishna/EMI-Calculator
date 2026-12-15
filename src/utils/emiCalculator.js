// Keeps the EMI calculation separate from the UI.
export function calculateEMI(principal, annualRate, tenureYears) {
  const months = tenureYears * 12;
  const monthlyRate = annualRate / 12 / 100;

  if (monthlyRate === 0) {
    const emi = principal / months;
    return {
      emi,
      totalPayment: principal,
      totalInterest: 0,
    };
  }

  const rateFactor = Math.pow(1 + monthlyRate, months);
  const emi =
    (principal * monthlyRate * rateFactor) / (rateFactor - 1);
  const totalPayment = emi * months;

  return {
    emi,
    totalPayment,
    totalInterest: totalPayment - principal,
  };
}