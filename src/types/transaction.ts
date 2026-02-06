export type TransactionType = "income" | "expense";

export interface Transaction {
  id: string;
  uid: string;
  amount: number;
  type: TransactionType;
  category: string;
  note?: string;
  date: string; // ISO string
  createdAt: number; // Date.now()
}
