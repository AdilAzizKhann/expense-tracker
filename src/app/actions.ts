"use server";

import { revalidatePath } from "next/cache";
import { createExpense } from "@/lib/expenses";
import { CATEGORIES, Category, ActionState } from "@/types";

export async function addExpenseAction(
  _prevState: ActionState | null,
  formData: FormData
): Promise<ActionState> {
  const title = (formData.get("title") as string | null)?.trim() ?? "";
  const amountStr = formData.get("amount") as string | null;
  const category = formData.get("category") as string | null;
  const date = formData.get("date") as string | null;

  const errors: Record<string, string> = {};

  if (!title) {
    errors.title = "Title is required";
  } else if (title.length > 100) {
    errors.title = "Title must be 100 characters or fewer";
  }

  const amount = parseFloat(amountStr ?? "");
  if (!amountStr || isNaN(amount) || amount <= 0) {
    errors.amount = "Amount must be a positive number";
  }

  if (!category || !CATEGORIES.includes(category as Category)) {
    errors.category = "Please select a valid category";
  }

  if (!date || isNaN(Date.parse(date))) {
    errors.date = "A valid date is required";
  }

  if (Object.keys(errors).length > 0) {
    return { success: false, errors };
  }

  try {
    createExpense({
      title,
      amount,
      category: category as Category,
      date: date as string,
    });
  } catch {
    return { success: false, message: "Failed to save expense. Please try again." };
  }

  revalidatePath("/");
  return { success: true };
}
