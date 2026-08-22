import type { Transaction, TransactionInput } from "@/models/finance";
import type { TransactionRepository } from "@/repositories/interfaces/transaction-repository";
import { MockTransactionRepository } from "@/repositories/mock/transaction-repository";

export class TransactionService {
  constructor(private readonly repository: TransactionRepository) {}

  getAll(): Promise<Transaction[]> {
    return this.repository.getAll();
  }

  getById(id: string): Promise<Transaction | null> {
    return this.repository.getById(id);
  }

  create(data: TransactionInput): Promise<Transaction> {
    return this.repository.create(data);
  }

  update(id: string, data: TransactionInput): Promise<Transaction | null> {
    return this.repository.update(id, data);
  }

  delete(id: string): Promise<void> {
    return this.repository.delete(id);
  }
}

export const transactionService = new TransactionService(new MockTransactionRepository());
