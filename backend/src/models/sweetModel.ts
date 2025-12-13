import db from "./db";

export type Sweet = {
  id?: number;
  name: string;
  category: string;
  price: number;
  quantity: number;
};

/* =========================
   HELPER: Normalize DB rows
   (Fixes price/quantity as string issue)
========================= */
function normalizeSweet(s: any) {
  if (!s) return s;
  return {
    ...s,
    price: Number(s.price),
    quantity: Number(s.quantity),
  };
}

/* =========================
   CREATE SWEET
========================= */
export async function createSweet(sweet: Sweet) {
  const res = await db.query(
    "INSERT INTO sweets (name, category, price, quantity) VALUES ($1,$2,$3,$4) RETURNING *",
    [sweet.name, sweet.category, sweet.price, sweet.quantity]
  );
  return normalizeSweet(res.rows[0]);
}

/* =========================
   LIST SWEETS
========================= */
export async function listSweets() {
  const res = await db.query("SELECT * FROM sweets ORDER BY id");
  return res.rows.map(normalizeSweet);
}

/* =========================
   GET SWEET BY ID
========================= */
export async function getSweetById(id: number) {
  const res = await db.query("SELECT * FROM sweets WHERE id = $1", [id]);
  return normalizeSweet(res.rows[0]);
}

/* =========================
   UPDATE SWEET
========================= */
export async function updateSweet(id: number, data: Partial<Sweet>) {
  const fields: string[] = [];
  const values: any[] = [];
  let idx = 1;

  for (const key of Object.keys(data)) {
    fields.push(`${key} = $${idx++}`);
    values.push((data as any)[key]);
  }

  if (values.length === 0) {
    return getSweetById(id);
  }

  values.push(id);
  const query = `
    UPDATE sweets
    SET ${fields.join(", ")}
    WHERE id = $${idx}
    RETURNING *
  `;

  const res = await db.query(query, values);
  return normalizeSweet(res.rows[0]);
}

/* =========================
   DELETE SWEET
========================= */
export async function deleteSweet(id: number) {
  await db.query("DELETE FROM sweets WHERE id = $1", [id]);
  return true;
}

/* =========================
   CHANGE QUANTITY
========================= */
export async function changeQuantity(id: number, delta: number) {
  const res = await db.query(
    `
    UPDATE sweets
    SET quantity = quantity + $1
    WHERE id = $2
    RETURNING *
    `,
    [delta, id]
  );
  return normalizeSweet(res.rows[0]);
}

/* =========================
   SEARCH SWEETS
========================= */
export async function searchSweets(q: {
  name?: string;
  category?: string;
  minPrice?: number;
  maxPrice?: number;
}) {
  const clauses: string[] = [];
  const values: any[] = [];
  let idx = 1;

  if (q.name) {
    clauses.push(`name ILIKE $${idx++}`);
    values.push(`%${q.name}%`);
  }

  if (q.category) {
    clauses.push(`category ILIKE $${idx++}`);
    values.push(`%${q.category}%`);
  }

  if (q.minPrice !== undefined) {
    clauses.push(`price >= $${idx++}`);
    values.push(q.minPrice);
  }

  if (q.maxPrice !== undefined) {
    clauses.push(`price <= $${idx++}`);
    values.push(q.maxPrice);
  }

  const where = clauses.length ? `WHERE ${clauses.join(" AND ")}` : "";
  const res = await db.query(
    `SELECT * FROM sweets ${where} ORDER BY id`,
    values
  );

  return res.rows.map(normalizeSweet);
}
