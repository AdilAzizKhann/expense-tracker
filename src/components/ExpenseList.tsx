"use client";

import { useOptimistic, useTransition } from "react";
import type { Expense } from "@/types";

const CATEGORY_STYLES: Record<string, string> = {
  food: "bg-orange-100 text-orange-700",
  transport: "bg-blue-100 text-blue-700",
  utilities: "bg-purple-100 text-purple-700",
  other: "bg-gray-100 text-gray-600",
};

function formatAmount(amount: number): string {
  return new Intl.NumberFormat("en-PK", {
    style: "currency",
    currency: "PKR",
    maximumFractionDigits: 0,
  }).format(amount);
}

function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

interface ExpenseListProps {
  expenses: Expense[];
  onDeleteError: (message: string) => void;
}

export default function ExpenseList({ expenses, onDeleteError }: ExpenseListProps) {
  const [, startTransition] = useTransition();

  // Optimistic state: immediately removes the row before the API responds
  const [optimisticExpenses, removeOptimistic] = useOptimistic(
    expenses,
    (current: Expense[], deletedId: number) =>
      current.filter((e) => e.id !== deletedId)
  );

  function handleDelete(id: number) {
    startTransition(async () => {
      removeOptimistic(id);

      const res = await fetch(`/api/expenses/${id}`, { method: "DELETE" });
      if (!res.ok) {
        // The optimistic update will revert once the transition settles;
        // show an error message to the user
        const data = (await res.json()) as { error?: string };
        onDeleteError(data.error ?? "Failed to delete expense");
      }
    });
  }

  if (optimisticExpenses.length === 0) {
    return (
      <div className="text-center py-16 text-gray-400">
        <svg
          className="mx-auto mb-3 h-10 w-10 text-gray-300"
          fill="none"
          stroke="currentColor"
          strokeWidth={1.5}
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M2.25 18.75a60.07 60.07 0 0115.797 2.101c.727.198 1.453-.342 1.453-1.096V18.75M3.75 4.5v.75A.75.75 0 013 6h-.75m0 0v-.375c0-.621.504-1.125 1.125-1.125H20.25M2.25 6v9m18-10.5v.75c0 .414.336.75.75.75h.75m-1.5-1.5h.375c.621 0 1.125.504 1.125 1.125v9.75c0 .621-.504 1.125-1.125 1.125h-.375m1.5-1.5H21a.75.75 0 00-.75.75v.75m0 0H3.75m0 0h-.375a1.125 1.125 0 01-1.125-1.125V15m1.5 1.5v-.75A.75.75 0 003 15h-.75"
          />
        </svg>
        <p className="text-sm font-medium">No expenses yet</p>
        <p className="text-xs mt-1">Add your first expense using the form above.</p>
      </div>
    );
  }

  return (
    <ul className="divide-y divide-gray-100">
      {optimisticExpenses.map((expense) => (
        <li
          key={expense.id}
          className="flex items-center justify-between py-3 gap-4 group"
        >
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-gray-900 truncate">{expense.title}</p>
            <p className="text-xs text-gray-400 mt-0.5">{formatDate(expense.date)}</p>
          </div>

          <span
            className={`hidden sm:inline-flex shrink-0 rounded-full px-2.5 py-0.5 text-xs font-medium capitalize ${
              CATEGORY_STYLES[expense.category] ?? CATEGORY_STYLES.other
            }`}
          >
            {expense.category}
          </span>

          <span className="shrink-0 text-sm font-semibold text-gray-800 tabular-nums">
            {formatAmount(expense.amount)}
          </span>

          <button
            onClick={() => handleDelete(expense.id)}
            aria-label={`Delete ${expense.title}`}
            className="shrink-0 opacity-0 group-hover:opacity-100 focus:opacity-100 rounded-md p-1 text-gray-400 hover:text-red-500 hover:bg-red-50 transition-all duration-100"
          >
            <svg className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </li>
      ))}
    </ul>
  );
}
