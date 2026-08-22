import { transactions } from "@/data/mock";
import type { Transaction, TransactionInput } from "@/models/finance";
import type { TransactionRepository } from "@/repositories/interfaces/transaction-repository";

export class MockTransactionRepository implements TransactionRepository {
  private readonly items = [...transactions];

  async getAll(): Promise<Transaction[]> {
    return [...this.items];
  }

  async getById(id: string): Promise<Transaction | null> {
    return this.items.find((item) => item.id === id) ?? null;
  }

  async create(data: TransactionInput): Promise<Transaction> {
    const item: Transaction = { id: crypto.randomUUID(), ...data, createdAt: new Date().toISOString() };
    this.items.unshift(item);
    return item;
  }

  async update(id: string, data: TransactionInput): Promise<Transaction | null> {
    const index = this.items.findIndex((item) => item.id === id);
    if (index === -1) return null;
    const item = { id, ...data, createdAt: this.items[index].createdAt };
    this.items[index] = item;
    return item;
  }

  async delete(id: string): Promise<void> {
    const index = this.items.findIndex((item) => item.id === id);
    if (index !== -1) this.items.splice(index, 1);
  }
}
