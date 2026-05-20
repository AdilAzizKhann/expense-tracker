import { getAllExpenses } from "@/lib/expenses";
import ExpenseClient from "@/components/ExpenseClient";

interface PageProps {
  searchParams: Promise<{ category?: string }>;
}

export default async function Home({ searchParams }: PageProps) {
  // In Next.js 15, searchParams is a Promise
  const { category } = await searchParams;

  // Fetch directly from the database — no extra network hop
  const expenses = getAllExpenses(category);

  // Total spend calculated server-side from the fetched data
  const total = expenses.reduce((sum, e) => sum + e.amount, 0);

  return (
    <main className="min-h-screen bg-gray-50">
      <div className="max-w-3xl mx-auto py-10 px-4 sm:px-6">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-2xl font-semibold tracking-tight text-gray-900">
            Expense Tracker
          </h1>
          <p className="mt-1 text-sm text-gray-500">
            Log and manage your personal expenses
          </p>
        </div>

        {/* All interactive UI lives in the Client Component boundary */}
        <ExpenseClient
          initialExpenses={expenses}
          total={total}
          activeCategory={category ?? ""}
        />
      </div>
    </main>
  );
}
