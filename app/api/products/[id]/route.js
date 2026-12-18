import { NextResponse } from "next/server";
import { pool } from "@/lib/db";

// DELETE /api/products/:id
export async function DELETE(_request, { params }) {
  const id = Number(params.id);
  if (!Number.isInteger(id)) return NextResponse.json({ error: "Invalid id." }, { status: 400 });
  try {
    const { rowCount } = await pool.query("DELETE FROM products WHERE id = $1", [id]);
    if (rowCount === 0) return NextResponse.json({ error: "Product not found." }, { status: 404 });
    return NextResponse.json({ deleted: id });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: "Could not delete the product." }, { status: 500 });
  }
}
