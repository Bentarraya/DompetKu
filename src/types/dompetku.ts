export interface Expense {
  id: string;
  name: string;
  amount: number;
}

export interface FinanceData {
  salary: number;
  fixedExpenses: Expense[];
  variableExpenses: Expense[];
}
