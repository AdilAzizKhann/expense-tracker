import { NextRequest, NextResponse } from "next/server";
import { getAllExpenses, createExpense } from "@/lib/expenses";
import { CATEGORIES, Category } from "@/types";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const category = searchParams.get("category") ?? undefined;

  const expenses = getAllExpenses(category);
  return NextResponse.json(expenses);
}

export async function POST(request: NextRequest) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  const { title, amount, category, date } = body as Record<string, unknown>;
  const errors: Record<string, string> = {};

  // Validate title
  if (!title || typeof title !== "string" || title.trim() === "") {
    errors.title = "Title is required";
  }

  // Validate amount
  if (amount === undefined || amount === null || typeof amount !== "number" || !Number.isFinite(amount) || amount <= 0) {
    errors.amount = "Amount must be a positive number";
  }

  // Validate category
  if (!category || !CATEGORIES.includes(category as Category)) {
    errors.category = `Category must be one of: ${CATEGORIES.join(", ")}`;
  }

  // Validate date
  if (!date || typeof date !== "string" || isNaN(Date.parse(date))) {
    errors.date = "Date must be a valid ISO string";
  }

  if (Object.keys(errors).length > 0) {
    return NextResponse.json({ errors }, { status: 400 });
  }

  const expense = createExpense({
    title: (title as string).trim(),
    amount: amount as number,
    category: category as Category,
    date: date as string,
  });

  return NextResponse.json(expense, { status: 201 });
}
