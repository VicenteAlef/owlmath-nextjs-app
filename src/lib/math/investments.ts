export interface InvestmentInput {
  initialAmount: number;
  monthlyContribution: number;
  periodMonths: number;
  selicRate: number; // e.g. 10.75 for 10.75% a.a.
  cdiRate?: number; // default is selicRate - 0.10
  cdbPercentCdi: number; // e.g. 100 or 110 for 110% CDI
  lciPercentCdi: number; // e.g. 90 for 90% CDI
  ipcaRate?: number; // e.g. 4.0 for 4% a.a.
}

export interface InvestmentAssetResult {
  id: string;
  name: string;
  badge: string;
  description: string;
  grossAmount: number;
  totalInvested: number;
  grossProfit: number;
  taxRate: number; // in percentage e.g. 15 for 15%
  taxAmount: number;
  otherFees: number; // e.g. B3 fee for Selic
  netProfit: number;
  netAmount: number;
  monthlyYieldNet: number;
  effectiveAnnualYield: number;
}

export interface InvestmentComparisonResult {
  totalInvested: number;
  periodMonths: number;
  assets: InvestmentAssetResult[];
  monthlyEvolution: {
    month: number;
    selic: number;
    cdb: number;
    lciLca: number;
    poupanca: number;
    invested: number;
  }[];
}

/**
 * Retorna a alíquota de IR regressivo da Renda Fixa conforme o prazo em dias / meses
 */
export function getIncomeTaxRate(months: number): number {
  const days = months * 30;
  if (days <= 180) return 0.225; // 22.5%
  if (days <= 360) return 0.2; // 20.0%
  if (days <= 720) return 0.175; // 17.5%
  return 0.15; // 15.0%
}

export function calculateInvestments(
  input: InvestmentInput
): InvestmentComparisonResult {
  const {
    initialAmount,
    monthlyContribution,
    periodMonths,
    selicRate,
    cdbPercentCdi,
    lciPercentCdi,
  } = input;

  const cdiRate = input.cdiRate ?? Math.max(0, selicRate - 0.1);
  const irRate = getIncomeTaxRate(periodMonths);

  // Annual nominal rates
  const cdbAnnualRate = (cdiRate * (cdbPercentCdi / 100)) / 100;
  const lciAnnualRate = (cdiRate * (lciPercentCdi / 100)) / 100;
  const selicAnnualRate = selicRate / 100;

  // Poupança rule: If Selic > 8.5%, returns 0.5% a.m. + TR (approx 6.17% a.a.)
  const poupancaAnnualRate =
    selicRate > 8.5 ? 0.0617 : (selicRate * 0.7) / 100;

  // Monthly effective rates
  const monthlyRateCdb = Math.pow(1 + cdbAnnualRate, 1 / 12) - 1;
  const monthlyRateLci = Math.pow(1 + lciAnnualRate, 1 / 12) - 1;
  const monthlyRateSelic = Math.pow(1 + selicAnnualRate, 1 / 12) - 1;
  const monthlyRatePoupanca = Math.pow(1 + poupancaAnnualRate, 1 / 12) - 1;

  // Simulate monthly progression
  let balanceCdb = initialAmount;
  let balanceLci = initialAmount;
  let balanceSelic = initialAmount;
  let balancePoupanca = initialAmount;
  let totalInvested = initialAmount;

  const monthlyEvolution: InvestmentComparisonResult["monthlyEvolution"] = [];

  for (let m = 1; m <= periodMonths; m++) {
    balanceCdb = balanceCdb * (1 + monthlyRateCdb) + monthlyContribution;
    balanceLci = balanceLci * (1 + monthlyRateLci) + monthlyContribution;
    balanceSelic = balanceSelic * (1 + monthlyRateSelic) + monthlyContribution;
    balancePoupanca =
      balancePoupanca * (1 + monthlyRatePoupanca) + monthlyContribution;
    totalInvested += monthlyContribution;

    // Estimate current net for graph
    const currIr = getIncomeTaxRate(m);
    const profitCdb = Math.max(0, balanceCdb - totalInvested);
    const netCdb = totalInvested + profitCdb * (1 - currIr);

    const profitSelic = Math.max(0, balanceSelic - totalInvested);
    const netSelic = totalInvested + profitSelic * (1 - currIr);

    monthlyEvolution.push({
      month: m,
      cdb: Math.round(netCdb * 100) / 100,
      lciLca: Math.round(balanceLci * 100) / 100, // Isento de IR
      selic: Math.round(netSelic * 100) / 100,
      poupanca: Math.round(balancePoupanca * 100) / 100, // Isento de IR
      invested: Math.round(totalInvested * 100) / 100,
    });
  }

  // Final tax and B3 custody fee calculations
  // 1. CDB
  const grossProfitCdb = Math.max(0, balanceCdb - totalInvested);
  const taxCdb = grossProfitCdb * irRate;
  const netAmountCdb = balanceCdb - taxCdb;
  const netProfitCdb = netAmountCdb - totalInvested;

  // 2. LCI / LCA (Isento de IR)
  const grossProfitLci = Math.max(0, balanceLci - totalInvested);
  const netAmountLci = balanceLci;
  const netProfitLci = grossProfitLci;

  // 3. Tesouro Selic (Taxa B3 de 0.20% a.a. sobre o que excede R$ 10.000)
  const grossProfitSelic = Math.max(0, balanceSelic - totalInvested);
  const b3TaxRatePerYear = 0.002; // 0.20%
  const years = periodMonths / 12;
  const taxableCustody = Math.max(0, balanceSelic - 10000);
  const b3Fee = taxableCustody * b3TaxRatePerYear * years;
  const taxSelic = (grossProfitSelic - b3Fee > 0 ? grossProfitSelic - b3Fee : 0) * irRate;
  const netAmountSelic = balanceSelic - taxSelic - b3Fee;
  const netProfitSelic = netAmountSelic - totalInvested;

  // 4. Poupança (Isento)
  const grossProfitPoupanca = Math.max(0, balancePoupanca - totalInvested);
  const netAmountPoupanca = balancePoupanca;
  const netProfitPoupanca = grossProfitPoupanca;

  const assets: InvestmentAssetResult[] = [
    {
      id: "cdb",
      name: `CDB (${cdbPercentCdi}% do CDI)`,
      badge: "Garantia FGC",
      description: "Certificado de Depósito Bancário tributado com IR regressivo.",
      grossAmount: Math.round(balanceCdb * 100) / 100,
      totalInvested: Math.round(totalInvested * 100) / 100,
      grossProfit: Math.round(grossProfitCdb * 100) / 100,
      taxRate: Math.round(irRate * 1000) / 10,
      taxAmount: Math.round(taxCdb * 100) / 100,
      otherFees: 0,
      netProfit: Math.round(netProfitCdb * 100) / 100,
      netAmount: Math.round(netAmountCdb * 100) / 100,
      monthlyYieldNet:
        periodMonths > 0 ? (netProfitCdb / totalInvested / periodMonths) * 100 : 0,
      effectiveAnnualYield:
        periodMonths > 0
          ? (Math.pow(netAmountCdb / totalInvested, 12 / periodMonths) - 1) * 100
          : 0,
    },
    {
      id: "lci_lca",
      name: `LCI / LCA (${lciPercentCdi}% do CDI)`,
      badge: "Isento de IR",
      description: "Letras de Crédito Imobiliário e do Agronegócio 100% isentas de IR para PF.",
      grossAmount: Math.round(balanceLci * 100) / 100,
      totalInvested: Math.round(totalInvested * 100) / 100,
      grossProfit: Math.round(grossProfitLci * 100) / 100,
      taxRate: 0,
      taxAmount: 0,
      otherFees: 0,
      netProfit: Math.round(netProfitLci * 100) / 100,
      netAmount: Math.round(netAmountLci * 100) / 100,
      monthlyYieldNet:
        periodMonths > 0 ? (netProfitLci / totalInvested / periodMonths) * 100 : 0,
      effectiveAnnualYield:
        periodMonths > 0
          ? (Math.pow(netAmountLci / totalInvested, 12 / periodMonths) - 1) * 100
          : 0,
    },
    {
      id: "tesouro_selic",
      name: "Tesouro Selic",
      badge: "Risco Soberano",
      description: "Título público federal emitido pelo Tesouro Nacional com liquidez diária.",
      grossAmount: Math.round(balanceSelic * 100) / 100,
      totalInvested: Math.round(totalInvested * 100) / 100,
      grossProfit: Math.round(grossProfitSelic * 100) / 100,
      taxRate: Math.round(irRate * 1000) / 10,
      taxAmount: Math.round(taxSelic * 100) / 100,
      otherFees: Math.round(b3Fee * 100) / 100,
      netProfit: Math.round(netProfitSelic * 100) / 100,
      netAmount: Math.round(netAmountSelic * 100) / 100,
      monthlyYieldNet:
        periodMonths > 0
          ? (netProfitSelic / totalInvested / periodMonths) * 100
          : 0,
      effectiveAnnualYield:
        periodMonths > 0
          ? (Math.pow(netAmountSelic / totalInvested, 12 / periodMonths) - 1) * 100
          : 0,
    },
    {
      id: "poupanca",
      name: "Poupança Tradicional",
      badge: "Referência",
      description: "Caderneta de poupança clássica para efeito comparativo.",
      grossAmount: Math.round(balancePoupanca * 100) / 100,
      totalInvested: Math.round(totalInvested * 100) / 100,
      grossProfit: Math.round(grossProfitPoupanca * 100) / 100,
      taxRate: 0,
      taxAmount: 0,
      otherFees: 0,
      netProfit: Math.round(netProfitPoupanca * 100) / 100,
      netAmount: Math.round(netAmountPoupanca * 100) / 100,
      monthlyYieldNet:
        periodMonths > 0
          ? (netProfitPoupanca / totalInvested / periodMonths) * 100
          : 0,
      effectiveAnnualYield:
        periodMonths > 0
          ? (Math.pow(netAmountPoupanca / totalInvested, 12 / periodMonths) - 1) * 100
          : 0,
    },
  ];

  // Ordena por maior patrimônio líquido
  assets.sort((a, b) => b.netAmount - a.netAmount);

  return {
    totalInvested: Math.round(totalInvested * 100) / 100,
    periodMonths,
    assets,
    monthlyEvolution,
  };
}
