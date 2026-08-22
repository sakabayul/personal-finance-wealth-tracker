# Architecture

## Current Data Flow

```text
Next.js Server Component
  -> appDataService / domain service
  -> repository contract
  -> mock repository
  -> mock data
```

Pages and UI components must not import `data/mock` directly. They receive typed data from a service. The current source is intentionally mock-only and contains no credentials, API calls, or database connection.

## Future API Migration

Replace the repository implementation behind the service boundary with an API repository. The page and UI contract remains unchanged:

```ts
const transactions = await transactionService.getAll();
```

API access belongs in repositories, never in individual components.

## Authentication and Ownership

Authentication is intentionally not implemented in the dummy phase. Future protected routes should live under the dashboard boundary, with `/auth` reserved for login, registration, and password recovery. Every persisted entity must carry an owner/user scope enforced by the repository and backend, not by client UI filters.

Future entities include User, Account, Category, Transaction, Budget, Investment, InvestmentHolding, Goal, GoalContribution, Debt, RecurringTransaction, and FinancialInsight.

## Data Source

`services/app-data-service.ts` exposes the current `DataSource` as `mock`. An API-backed implementation can replace its repository wiring without changing presentation components.
