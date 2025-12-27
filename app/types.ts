export interface Transaction {
  id: string; // Unique ID for editing/deleting
  date: string; // YYYY-MM-DD format
  amount: number; // Positive = income, Negative = expense
  note?: string;
}

export interface FinanceData {
  currentBalance: number; // Starting balance
  transactions: Transaction[];
}
