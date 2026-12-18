import { NextResponse } from "next/server";
import { getPool, sql } from "@/lib/db";

// DELETE /api/products/:id
export async function DELETE(_request, { params }) {
  const id = Number(params.id);
  if (!Number.isInteger(id)) return NextResponse.json({ error: "Invalid id." }, { status: 400 });
  try {
    const pool = await getPool();
    const result = await pool
      .request()
      .input("id", sql.Int, id)
      .query("DELETE FROM products WHERE id = @id");
    if (result.rowsAffected[0] === 0) return NextResponse.json({ error: "Product not found." }, { status: 404 });
    return NextResponse.json({ deleted: id });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: "Could not delete the product." }, { status: 500 });
  }
}
