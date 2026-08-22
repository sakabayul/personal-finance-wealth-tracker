export function calculateNetWorth(totalAssets: number, totalLiabilities: number): number {
  return totalAssets - totalLiabilities;
}

export function calculateMonthlySavings(income: number, expenses: number): number {
  return income - expenses;
}

export function calculateSavingRate(savings: number, income: number): number {
  return income === 0 ? 0 : (savings / income) * 100;
}

export function calculateBudgetUsage(actualSpending: number, budget: number): number {
  return budget <= 0 ? 0 : (actualSpending / budget) * 100;
}

export function calculateGoalProgress(currentAmount: number, targetAmount: number): number {
  return targetAmount <= 0 ? 0 : Math.min((currentAmount / targetAmount) * 100, 100);
}

export function calculateInvestmentRoi(currentValue: number, investedAmount: number): number {
  return investedAmount === 0 ? 0 : ((currentValue - investedAmount) / investedAmount) * 100;
}

export function calculateDebtToIncomeRatio(monthlyDebtPayment: number, monthlyIncome: number): number {
  return monthlyIncome === 0 ? 0 : (monthlyDebtPayment / monthlyIncome) * 100;
}

export interface FinancialHealthInputs {
  savingRate: number;
  budgetAdherence: number;
  emergencyFund: number;
  debtRatio: number;
  netWorthGrowth: number;
  investmentAllocation: number;
}

export function calculateFinancialHealthScore(inputs: FinancialHealthInputs): number {
  const score = inputs.savingRate * 0.25 + inputs.budgetAdherence * 0.2 + inputs.emergencyFund * 0.2 + inputs.debtRatio * 0.15 + inputs.netWorthGrowth * 0.1 + inputs.investmentAllocation * 0.1;
  return Math.round(Math.max(0, Math.min(score, 100)));
}

export function financialHealthLabel(score: number): string {
  if (score >= 90) return "Excellent";
  if (score >= 75) return "Good";
  if (score >= 60) return "Fair";
  if (score >= 40) return "Needs Attention";
  return "Critical";
}
