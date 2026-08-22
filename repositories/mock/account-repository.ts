import { accounts } from "@/data/mock";
import type { Account } from "@/models/finance";
import type { AccountInput, AccountRepository } from "@/repositories/interfaces/account-repository";

export class MockAccountRepository implements AccountRepository {
  private readonly items = [...accounts];

  async getAll(): Promise<Account[]> { return [...this.items]; }
  async getById(id: string): Promise<Account | null> { return this.items.find((item) => item.id === id) ?? null; }
  async getByType(type: Account["type"]): Promise<Account[]> { return this.items.filter((item) => item.type === type); }
  async create(data: AccountInput): Promise<Account> {
    const item: Account = { id: crypto.randomUUID(), ...data, isActive: true, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() };
    this.items.unshift(item);
    return item;
  }
  async update(id: string, data: AccountInput): Promise<Account | null> {
    const index = this.items.findIndex((item) => item.id === id);
    if (index === -1) return null;
    const item = { ...this.items[index], ...data, updatedAt: new Date().toISOString() };
    this.items[index] = item;
    return item;
  }
  async delete(id: string): Promise<void> {
    const index = this.items.findIndex((item) => item.id === id);
    if (index !== -1) this.items.splice(index, 1);
  }
}
