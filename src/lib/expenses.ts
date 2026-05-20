import { getDb } from "./db";
import { Expense, Category, CATEGORIES } from "@/types";

/**
 * Return all expenses ordered by date descending.
 * If a valid category string is provided the results are filtered.
 */
export function getAllExpenses(category?: string): Expense[] {
  const db = getDb();

  if (category && CATEGORIES.includes(category as Category)) {
    const stmt = db.prepare(
      `SELECT * FROM expenses WHERE category = ? ORDER BY date DESC, createdAt DESC`
    );
    return stmt.all(category) as Expense[];
  }

  const stmt = db.prepare(
    `SELECT * FROM expenses ORDER BY date DESC, createdAt DESC`
  );
  return stmt.all() as Expense[];
}

/**
 * Insert a new expense row and return the created record.
 */
export function createExpense(
  data: Omit<Expense, "id" | "createdAt">
): Expense {
  const db = getDb();
  const createdAt = new Date().toISOString();

  const stmt = db.prepare(
    `INSERT INTO expenses (title, amount, category, date, createdAt)
     VALUES (?, ?, ?, ?, ?)
     RETURNING *`
  );
  return stmt.get(data.title, data.amount, data.category, data.date, createdAt) as Expense;
}

/**
 * Delete an expense by id. Returns true if a row was removed, false if not found.
 */
export function deleteExpenseById(id: number): boolean {
  const db = getDb();
  const result = db.prepare(`DELETE FROM expenses WHERE id = ?`).run(id);
  return result.changes > 0;
}
