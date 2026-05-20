"use client";

import { useState } from "react";
import type { Expense } from "@/types";
import AddExpenseForm from "./AddExpenseForm";
import CategoryFilter from "./CategoryFilter";
import ExpenseList from "./ExpenseList";
import SpendChart from "./SpendChart";

interface ExpenseClientProps {
  /** Expenses fetched by the Server Component (may be filtered by category) */
  initialExpenses: Expense[];
  /** Pre-computed total from the server */
  total: number;
  /** Currently active category filter string (empty = all) */
  activeCategory: string;
}

function formatCurrency(value: number): string {
  return new Intl.NumberFormat("en-PK", {
    style: "currency",
    currency: "PKR",
    maximumFractionDigits: 0,
  }).format(value);
}

export default function ExpenseClient({
  initialExpenses,
  total,
  activeCategory,
}: ExpenseClientProps) {
  const [deleteError, setDeleteError] = useState<string | null>(null);

  return (
    <div className="space-y-6">
      {/* Summary card */}
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
        <div className="col-span-2 sm:col-span-1 bg-white rounded-xl border border-gray-200 p-5">
          <p className="text-xs font-medium text-gray-500 uppercase tracking-wide">Total Spend</p>
          <p className="mt-1 text-2xl font-semibold text-gray-900 tabular-nums">
            {formatCurrency(total)}
          </p>
          <p className="mt-1 text-xs text-gray-400">
            {initialExpenses.length} expense{initialExpenses.length !== 1 ? "s" : ""}
            {activeCategory ? ` · ${activeCategory}` : ""}
          </p>
        </div>
      </div>

      {/* Add form (Server Action) */}
      <AddExpenseForm />

      {/* Chart (bonus) */}
      <SpendChart expenses={initialExpenses} />

      {/* Expense list */}
      <div className="bg-white rounded-xl border border-gray-200 px-5 py-4">
        <div className="flex items-center justify-between mb-4 gap-3 flex-wrap">
          <h2 className="text-sm font-semibold text-gray-700 uppercase tracking-wide">
            Expenses
          </h2>
          <CategoryFilter activeCategory={activeCategory} />
        </div>

        {deleteError && (
          <div className="mb-3 flex items-center justify-between rounded-lg bg-red-50 border border-red-200 px-3 py-2">
            <p className="text-xs text-red-600">{deleteError}</p>
            <button
              onClick={() => setDeleteError(null)}
              className="ml-2 text-red-400 hover:text-red-600"
              aria-label="Dismiss error"
            >
              ×
            </button>
          </div>
        )}

        <ExpenseList
          expenses={initialExpenses}
          onDeleteError={(msg) => setDeleteError(msg)}
        />
      </div>
    </div>
  );
}
