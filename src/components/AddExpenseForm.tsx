"use client";

import { useActionState, useEffect, useRef } from "react";
import { addExpenseAction } from "@/app/actions";
import { CATEGORIES } from "@/types";
import type { ActionState } from "@/types";

const INITIAL_STATE: ActionState | null = null;

export default function AddExpenseForm() {
  const [state, formAction, isPending] = useActionState(
    addExpenseAction,
    INITIAL_STATE
  );
  const formRef = useRef<HTMLFormElement>(null);

  // Reset the form on successful submission
  useEffect(() => {
    if (state?.success) {
      formRef.current?.reset();
    }
  }, [state]);

  return (
    <div className="bg-white rounded-xl border border-gray-200 p-5">
      <h2 className="text-sm font-semibold text-gray-700 uppercase tracking-wide mb-4">
        Add Expense
      </h2>

      {state?.message && !state.success && (
        <p className="mb-3 text-sm text-red-600 bg-red-50 border border-red-200 rounded-lg px-3 py-2">
          {state.message}
        </p>
      )}

      {state?.success && (
        <p className="mb-3 text-sm text-green-700 bg-green-50 border border-green-200 rounded-lg px-3 py-2">
          Expense added successfully.
        </p>
      )}

      <form ref={formRef} action={formAction} noValidate>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {/* Title */}
          <div className="sm:col-span-2">
            <label htmlFor="title" className="block text-xs font-medium text-gray-600 mb-1">
              Title
            </label>
            <input
              id="title"
              name="title"
              type="text"
              placeholder="e.g. Grocery run"
              className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
            {state?.errors?.title && (
              <p className="mt-1 text-xs text-red-500">{state.errors.title}</p>
            )}
          </div>

          {/* Amount */}
          <div>
            <label htmlFor="amount" className="block text-xs font-medium text-gray-600 mb-1">
              Amount (PKR)
            </label>
            <input
              id="amount"
              name="amount"
              type="number"
              step="0.01"
              min="0.01"
              placeholder="0.00"
              className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
            {state?.errors?.amount && (
              <p className="mt-1 text-xs text-red-500">{state.errors.amount}</p>
            )}
          </div>

          {/* Category */}
          <div>
            <label htmlFor="category" className="block text-xs font-medium text-gray-600 mb-1">
              Category
            </label>
            <select
              id="category"
              name="category"
              defaultValue=""
              className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white"
            >
              <option value="" disabled>
                Select category
              </option>
              {CATEGORIES.map((c) => (
                <option key={c} value={c}>
                  {c.charAt(0).toUpperCase() + c.slice(1)}
                </option>
              ))}
            </select>
            {state?.errors?.category && (
              <p className="mt-1 text-xs text-red-500">{state.errors.category}</p>
            )}
          </div>

          {/* Date */}
          <div>
            <label htmlFor="date" className="block text-xs font-medium text-gray-600 mb-1">
              Date
            </label>
            <input
              id="date"
              name="date"
              type="date"
              defaultValue={new Date().toISOString().slice(0, 10)}
              className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
            {state?.errors?.date && (
              <p className="mt-1 text-xs text-red-500">{state.errors.date}</p>
            )}
          </div>

          {/* Submit */}
          <div className="flex items-end">
            <button
              type="submit"
              disabled={isPending}
              className="w-full rounded-lg bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white text-sm font-medium px-4 py-2 transition-colors duration-150"
            >
              {isPending ? "Adding…" : "Add Expense"}
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}
