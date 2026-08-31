export interface CompoundInterestInput {
  initialAmount: number;
  monthlyContribution: number;
  interestRate: number; // in percentage, e.g. 10.5 for 10.5%
  rateType: "annual" | "monthly";
  period: number;
  periodType: "years" | "months";
}

export interface CompoundInterestYearlyData {
  year: number;
  totalInvested: number;
  totalInterest: number;
  totalBalance: number;
  interestInYear: number;
}

export interface CompoundInterestMonthlyData {
  month: number;
  totalInvested: number;
  totalInterest: number;
  totalBalance: number;
  interestInMonth: number;
}

export interface CompoundInterestResult {
  totalInvested: number;
  totalInterest: number;
  finalBalance: number;
  monthlyBreakdown: CompoundInterestMonthlyData[];
  yearlyBreakdown: CompoundInterestYearlyData[];
}

export function calculateCompoundInterest(
  input: CompoundInterestInput
): CompoundInterestResult {
  const {
    initialAmount,
    monthlyContribution,
    interestRate,
    rateType,
    period,
    periodType,
  } = input;

  const totalMonths = periodType === "years" ? period * 12 : period;

  // Convert annual rate to effective monthly rate: (1 + i_annual)^(1/12) - 1
  const monthlyRateDecimal =
    rateType === "annual"
      ? Math.pow(1 + interestRate / 100, 1 / 12) - 1
      : interestRate / 100;

  let currentBalance = initialAmount;
  let totalInvested = initialAmount;
  let totalInterest = 0;

  const monthlyBreakdown: CompoundInterestMonthlyData[] = [];
  const yearlyBreakdown: CompoundInterestYearlyData[] = [];

  let yearlyInvestedStart = totalInvested;
  let yearlyBalanceStart = currentBalance;

  for (let month = 1; month <= totalMonths; month++) {
    // Interest earned this month on existing balance
    const interestInMonth = currentBalance * monthlyRateDecimal;
    currentBalance += interestInMonth + monthlyContribution;
    totalInvested += monthlyContribution;
    totalInterest += interestInMonth;

    monthlyBreakdown.push({
      month,
      totalInvested: Math.round(totalInvested * 100) / 100,
      totalInterest: Math.round(totalInterest * 100) / 100,
      totalBalance: Math.round(currentBalance * 100) / 100,
      interestInMonth: Math.round(interestInMonth * 100) / 100,
    });

    if (month % 12 === 0 || month === totalMonths) {
      const year = Math.ceil(month / 12);
      const interestInYear = currentBalance - yearlyBalanceStart - (totalInvested - yearlyInvestedStart);

      yearlyBreakdown.push({
        year,
        totalInvested: Math.round(totalInvested * 100) / 100,
        totalInterest: Math.round(totalInterest * 100) / 100,
        totalBalance: Math.round(currentBalance * 100) / 100,
        interestInYear: Math.round(interestInYear * 100) / 100,
      });

      yearlyBalanceStart = currentBalance;
      yearlyInvestedStart = totalInvested;
    }
  }

  return {
    totalInvested: Math.round(totalInvested * 100) / 100,
    totalInterest: Math.round(totalInterest * 100) / 100,
    finalBalance: Math.round(currentBalance * 100) / 100,
    monthlyBreakdown,
    yearlyBreakdown,
  };
}
