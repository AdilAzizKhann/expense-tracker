# Expense Tracker

A full-stack expense tracking app built with Next.js 15, TypeScript, and SQLite.

## Tech stack

| Layer | Choice |
|---|---|
| Framework | Next.js 15 (App Router) |
| Language | TypeScript (strict mode, no `any`) |
| Database | SQLite via `better-sqlite3`, raw SQL |
| Styling | Tailwind CSS |
| State | React built-ins only (`useState`, `useOptimistic`) |

---

## Setup

```bash
git clone <your-repo-url>
cd expense-tracker
npm install
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000).

The SQLite database file (`expenses.db`) is created automatically in the project root on first run — no migrations or seeding needed.

> **Node.js requirement:** 18.17 or later (required by Next.js 15).

---

## Features

### API routes (`/api/expenses`)
- `GET /api/expenses` — returns all expenses sorted by date descending; accepts an optional `?category=` query param
- `POST /api/expenses` — creates a new expense with full server-side validation; returns `400` with field-level error messages on invalid input
- `DELETE /api/expenses/:id` — deletes an expense; returns `404` if the ID does not exist

### Frontend
- **Server Component** (`page.tsx`) fetches the expense list and computes the total spend directly from the database — no client-side fetch on initial load
- **Add expense form** uses a Next.js **Server Action** (`addExpenseAction`) — submits without a full page reload, validates server-side, and calls `revalidatePath('/')` to update the list
- **Category filter** updates the URL search param, which causes the Server Component to re-render with filtered data
- **Optimistic delete** — the row disappears immediately via React's `useOptimistic` hook before the API response arrives; the UI reconciles with real server state after `router.refresh()`
- **Empty state** shown when no expenses match the current filter
- **Spend-by-category bar chart** built with inline SVG (no charting library)

---

## Architecture notes

```
src/
├── app/
│   ├── api/expenses/        # REST API routes
│   │   └── [id]/            # DELETE /api/expenses/:id
│   ├── actions.ts           # Server Action for form submit
│   ├── page.tsx             # Server Component (data fetching)
│   └── layout.tsx
├── components/
│   ├── ExpenseClient.tsx    # Client boundary — wires child components
│   ├── AddExpenseForm.tsx   # useActionState + Server Action
│   ├── CategoryFilter.tsx   # URL-based filter, router.push
│   ├── ExpenseList.tsx      # useOptimistic delete
│   └── SpendChart.tsx       # SVG bar chart (bonus)
├── lib/
│   ├── db.ts                # better-sqlite3 singleton + table init
│   └── expenses.ts          # raw SQL query functions
└── types/index.ts           # Expense, Category, ActionState
```

The Server Component / Client Component boundary is drawn at `ExpenseClient`. Everything above it runs only on the server; everything inside it can use browser APIs and React hooks. `"use client"` is not overused — `page.tsx` and `layout.tsx` are pure Server Components.

---

## Trade-offs & what I'd improve with more time

**Trade-offs made under time pressure:**

1. **Single-user, no auth** — as specified. In a real app, every query would be scoped to a `userId`.

2. **In-memory DB singleton** — the `better-sqlite3` connection is held in a module-level variable. This works correctly in Next.js's Node.js server process but would not work in a serverless/edge environment. For production I'd use a connection-per-request pattern or a proper connection pool (e.g. Turso for serverless SQLite).

3. **No pagination** — the list fetches all rows. With large datasets I'd add cursor-based pagination to the `GET /api/expenses` route.

4. **No loading skeleton** — the Server Component suspense boundary shows nothing while streaming. Adding `<Suspense fallback={<Skeleton />}>` around the expense list would improve perceived performance.

5. **Form resets to today's date** — the date `defaultValue` is set at render time. After a Server Action re-render, the input reverts to today. With more time I'd use a controlled input and preserve the last-used date.

**What I'd add next:**

- Edit expense (inline row editing)
- Date range filter alongside the category filter
- Export to CSV
- End-to-end tests with Playwright
