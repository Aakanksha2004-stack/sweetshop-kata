import db from './db';
export type User = { id?: number; email: string; password_hash?: string; role?: string };

export async function createUser(email: string, password_hash: string, role='user') {
  const res = await db.query('INSERT INTO users (email, password_hash, role) VALUES ($1,$2,$3) RETURNING id, email, role', [email, password_hash, role]);
  return res.rows[0];
}

export async function findUserByEmail(email: string) {
  const res = await db.query('SELECT id, email, password_hash, role FROM users WHERE email = $1', [email]);
  return res.rows[0];
}
