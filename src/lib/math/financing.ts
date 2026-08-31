export interface FinancingInput {
  propertyValue: number;
  downPayment: number;
  annualInterestRate: number; // in percentage e.g. 10.5
  termMonths: number;
  system: "SAC" | "PRICE";
}

export interface FinancingInstallment {
  month: number;
  installment: number;
  amortization: number;
  interest: number;
  balance: number;
}

export interface FinancingResult {
  financedAmount: number;
  firstInstallment: number;
  lastInstallment: number;
  totalPaid: number;
  totalInterest: number;
  totalAmortization: number;
  schedule: FinancingInstallment[];
}

export function calculateFinancing(input: FinancingInput): FinancingResult {
  const { propertyValue, downPayment, annualInterestRate, termMonths, system } =
    input;

  const financedAmount = Math.max(0, propertyValue - downPayment);
  if (financedAmount <= 0 || termMonths <= 0) {
    return {
      financedAmount: 0,
      firstInstallment: 0,
      lastInstallment: 0,
      totalPaid: 0,
      totalInterest: 0,
      totalAmortization: 0,
      schedule: [],
    };
  }

  // Monthly interest rate
  const monthlyRate = Math.pow(1 + annualInterestRate / 100, 1 / 12) - 1;
  const schedule: FinancingInstallment[] = [];

  let balance = financedAmount;
  let totalPaid = 0;
  let totalInterest = 0;
  let totalAmortization = 0;

  if (system === "SAC") {
    // Amortização constante
    const fixedAmortization = financedAmount / termMonths;

    for (let month = 1; month <= termMonths; month++) {
      const interest = balance * monthlyRate;
      const installment = fixedAmortization + interest;
      balance = Math.max(0, balance - fixedAmortization);

      totalPaid += installment;
      totalInterest += interest;
      totalAmortization += fixedAmortization;

      schedule.push({
        month,
        installment: Math.round(installment * 100) / 100,
        amortization: Math.round(fixedAmortization * 100) / 100,
        interest: Math.round(interest * 100) / 100,
        balance: Math.round(balance * 100) / 100,
      });
    }
  } else {
    // Tabela PRICE (Sistema Francês): Parcela fixa
    let fixedInstallment = 0;
    if (monthlyRate === 0) {
      fixedInstallment = financedAmount / termMonths;
    } else {
      fixedInstallment =
        (financedAmount *
          (monthlyRate * Math.pow(1 + monthlyRate, termMonths))) /
        (Math.pow(1 + monthlyRate, termMonths) - 1);
    }

    for (let month = 1; month <= termMonths; month++) {
      const interest = balance * monthlyRate;
      const amortization = Math.min(balance, fixedInstallment - interest);
      balance = Math.max(0, balance - amortization);

      totalPaid += fixedInstallment;
      totalInterest += interest;
      totalAmortization += amortization;

      schedule.push({
        month,
        installment: Math.round(fixedInstallment * 100) / 100,
        amortization: Math.round(amortization * 100) / 100,
        interest: Math.round(interest * 100) / 100,
        balance: Math.round(balance * 100) / 100,
      });
    }
  }

  return {
    financedAmount: Math.round(financedAmount * 100) / 100,
    firstInstallment: schedule[0]?.installment ?? 0,
    lastInstallment: schedule[schedule.length - 1]?.installment ?? 0,
    totalPaid: Math.round(totalPaid * 100) / 100,
    totalInterest: Math.round(totalInterest * 100) / 100,
    totalAmortization: Math.round(totalAmortization * 100) / 100,
    schedule,
  };
}
