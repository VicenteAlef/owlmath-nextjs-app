export interface LoanInput {
  loanAmount: number;
  monthlyInterestRate: number; // e.g. 2.5 for 2.5% a.m.
  termMonths: number;
  administrativeFee?: number; // Tarifa de cadastro / TAC (ex: 50 ou 0)
  insuranceFeeMonthly?: number; // Seguro mensal opcional (ex: 15 ou 0)
  iofRate?: number; // IOF estimado (ex: 0.38% fixo + 0.0082% ao dia ~ 1.5% a 3%)
}

export interface LoanScheduleItem {
  month: number;
  installment: number;
  principal: number;
  interest: number;
  fees: number;
  balance: number;
}

export interface LoanResult {
  requestedAmount: number;
  netDisbursedAmount: number; // Após descontar TAC/tarifas iniciais
  monthlyInstallment: number;
  totalPaid: number;
  totalInterest: number;
  totalFees: number;
  cetMonthly: number; // Custo Efetivo Total mensal (%)
  cetAnnual: number; // CET anualizado (%)
  schedule: LoanScheduleItem[];
}

export function calculateLoan(input: LoanInput): LoanResult {
  const {
    loanAmount,
    monthlyInterestRate,
    termMonths,
    administrativeFee = 0,
    insuranceFeeMonthly = 0,
    iofRate = 1.5, // % aproximada média do IOF
  } = input;

  if (loanAmount <= 0 || termMonths <= 0) {
    return {
      requestedAmount: 0,
      netDisbursedAmount: 0,
      monthlyInstallment: 0,
      totalPaid: 0,
      totalInterest: 0,
      totalFees: 0,
      cetMonthly: 0,
      cetAnnual: 0,
      schedule: [],
    };
  }

  const iofAmount = loanAmount * (iofRate / 100);
  const totalFinanced = loanAmount + iofAmount + administrativeFee;

  const i = monthlyInterestRate / 100;
  let baseInstallment = 0;

  if (i === 0) {
    baseInstallment = totalFinanced / termMonths;
  } else {
    baseInstallment =
      (totalFinanced * (i * Math.pow(1 + i, termMonths))) /
      (Math.pow(1 + i, termMonths) - 1);
  }

  const totalMonthlyInstallment = baseInstallment + insuranceFeeMonthly;
  const schedule: LoanScheduleItem[] = [];

  let balance = totalFinanced;
  let totalPaid = 0;
  let totalInterest = 0;
  const totalFees = iofAmount + administrativeFee + insuranceFeeMonthly * termMonths;

  for (let m = 1; m <= termMonths; m++) {
    const interest = balance * i;
    const principal = Math.min(balance, baseInstallment - interest);
    balance = Math.max(0, balance - principal);

    totalPaid += totalMonthlyInstallment;
    totalInterest += interest;

    schedule.push({
      month: m,
      installment: Math.round(totalMonthlyInstallment * 100) / 100,
      principal: Math.round(principal * 100) / 100,
      interest: Math.round(interest * 100) / 100,
      fees: Math.round(insuranceFeeMonthly * 100) / 100,
      balance: Math.round(balance * 100) / 100,
    });
  }

  // Estimativa do CET mensal e anual
  let cetMonthly = i;
  if (totalFees > 0) {
    const factor = totalPaid / loanAmount;
    cetMonthly = Math.pow(factor, 1 / termMonths) - 1;
    if (cetMonthly < i) cetMonthly = i * 1.05;
  }
  const cetAnnual = Math.pow(1 + cetMonthly, 12) - 1;

  return {
    requestedAmount: Math.round(loanAmount * 100) / 100,
    netDisbursedAmount: Math.round(loanAmount * 100) / 100,
    monthlyInstallment: Math.round(totalMonthlyInstallment * 100) / 100,
    totalPaid: Math.round(totalPaid * 100) / 100,
    totalInterest: Math.round(totalInterest * 100) / 100,
    totalFees: Math.round(totalFees * 100) / 100,
    cetMonthly: Math.round(cetMonthly * 10000) / 100,
    cetAnnual: Math.round(cetAnnual * 10000) / 100,
    schedule,
  };
}
