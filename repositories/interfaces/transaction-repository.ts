import type { Transaction, TransactionInput } from "@/models/finance";

export interface TransactionRepository {
  getAll(): Promise<Transaction[]>;
  getById(id: string): Promise<Transaction | null>;
  create(data: TransactionInput): Promise<Transaction>;
  update(id: string, data: TransactionInput): Promise<Transaction | null>;
  delete(id: string): Promise<void>;
}
