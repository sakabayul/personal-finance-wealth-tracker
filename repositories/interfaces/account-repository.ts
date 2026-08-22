import type { Account, AccountType } from "@/models/finance";

export type AccountInput = Pick<Account, "name" | "type" | "balance" | "currency">;

export interface AccountRepository {
  getAll(): Promise<Account[]>;
  getById(id: string): Promise<Account | null>;
  create(data: AccountInput): Promise<Account>;
  update(id: string, data: AccountInput): Promise<Account | null>;
  delete(id: string): Promise<void>;
  getByType(type: AccountType): Promise<Account[]>;
}
