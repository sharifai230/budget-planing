export interface LineItem {
  id: string;
  name: string;
  monthly: number;
  yearly: number;
}

export interface CapitalItem {
  id: string;
  name: string;
  cost: number;
  lifetime: string;
}

export interface BudgetData {
  businessInfo: {
    name: string;
    industry: string;
    year: string;
    preparedBy: string;
    date: string;
  };
  revenue: LineItem[];
  operatingExpenses: LineItem[];
  productionExpenses: LineItem[];
  capitalExpenditures: CapitalItem[];
  risks: {
    risingMaterialCost: string;
    unexpectedExpenses: string;
    cashFlowProblems: string;
    currencyFluctuations: string;
    contingencyFund: number;
  };
  goals: {
    revenueIncreasePercent: number;
    expenseReductionPercent: number;
    newMarket: string;
    newEquipment: string;
  };
  monitoring: {
    reviewFrequency: 'Weekly' | 'Monthly' | 'Quarterly';
    responsibleOfficer: 'Finance Manager' | 'Accountant' | 'Admin Officer' | string;
  };
}

export interface AIAnalysisResult {
  riskAssessment: string;
  strategicAdvice: string;
  suggestions: string[];
}
