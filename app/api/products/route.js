import { NextResponse } from "next/server";
import { pool } from "@/lib/db";

// node-postgres returns NUMERIC as a string, so convert it to a number.
const toProduct = (row) => ({ ...row, price: Number(row.price) });

export const dynamic = "force-dynamic";

// GET /api/products -> all products as JSON
export async function GET() {
  try {
    const { rows } = await pool.query(
      "SELECT id, name, category, price, created_at FROM products ORDER BY id DESC"
    );
    return NextResponse.json(rows.map(toProduct));
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: "Could not load products." }, { status: 500 });
  }
}

// POST /api/products -> create one, 201 on success, 400 on bad input
export async function POST(request) {
  let body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Request body must be valid JSON." }, { status: 400 });
  }

  const name = typeof body.name === "string" ? body.name.trim() : "";
  const category = typeof body.category === "string" ? body.category.trim() : "";
  const price = Number(body.price);

  if (!name) return NextResponse.json({ error: "Name is required." }, { status: 400 });
  if (!category) return NextResponse.json({ error: "Category is required." }, { status: 400 });
  if (body.price === undefined || body.price === null || body.price === "" || Number.isNaN(price))
    return NextResponse.json({ error: "Price must be a number." }, { status: 400 });
  if (price < 0) return NextResponse.json({ error: "Price cannot be negative." }, { status: 400 });
  if (name.length > 100)
    return NextResponse.json({ error: "Name must be 100 characters or fewer." }, { status: 400 });
  if (category.length > 50)
    return NextResponse.json({ error: "Category must be 50 characters or fewer." }, { status: 400 });

  try {
    const { rows } = await pool.query(
      "INSERT INTO products (name, category, price) VALUES ($1, $2, $3) RETURNING id, name, category, price, created_at",
      [name, category, price]
    );
    return NextResponse.json(toProduct(rows[0]), { status: 201 });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: "Could not save the product." }, { status: 500 });
  }
}
