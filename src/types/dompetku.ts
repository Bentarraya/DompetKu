export interface Expense {
  id: string;
  name: string;
  amount: number;
}

export interface OtherIncome {
  id: string;
  name: string;
  amount: number;
}

export interface FinanceData {
  salary: number;
  fixedExpenses: Expense[];
  variableExpenses: Expense[];
  otherIncomes: OtherIncome[];
}
