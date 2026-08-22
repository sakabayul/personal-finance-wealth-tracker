import type { Account } from "@/models/finance";
import { MockAccountRepository } from "@/repositories/mock/account-repository";
import type { AccountInput, AccountRepository } from "@/repositories/interfaces/account-repository";

export class AccountService {
  constructor(private readonly repository: AccountRepository) {}
  getAll(): Promise<Account[]> { return this.repository.getAll(); }
  getById(id: string): Promise<Account | null> { return this.repository.getById(id); }
  getByType(type: Account["type"]): Promise<Account[]> { return this.repository.getByType(type); }
  create(data: AccountInput): Promise<Account> { return this.repository.create(data); }
  update(id: string, data: AccountInput): Promise<Account | null> { return this.repository.update(id, data); }
  delete(id: string): Promise<void> { return this.repository.delete(id); }
}

export const accountService = new AccountService(new MockAccountRepository());
