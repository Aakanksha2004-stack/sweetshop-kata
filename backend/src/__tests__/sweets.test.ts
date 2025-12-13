import request from "supertest";
import app from "../testApp";
import db from "../models/db";

describe("Sweets API Tests", () => {
  let userToken: string;
  let adminToken: string;

  beforeAll(async () => {
    await db.query("DELETE FROM sweets");
    await db.query("DELETE FROM users");

    // USER
    await request(app).post("/api/auth/register").send({
      email: "user@example.com",
      password: "password123",
    });

    const userLogin = await request(app).post("/api/auth/login").send({
      email: "user@example.com",
      password: "password123",
    });

    userToken = userLogin.body.token;

    // ADMIN
    await request(app).post("/api/auth/register").send({
      email: "admin@example.com",
      password: "admin123",
      role: "admin",
    });

    const adminLogin = await request(app).post("/api/auth/login").send({
      email: "admin@example.com",
      password: "admin123",
    });

    adminToken = adminLogin.body.token;
  });

  afterAll(async () => {
    await db.pool.end();
  });

  /* ================= GET SWEETS ================= */

  describe("GET /api/sweets", () => {
    test("requires authentication", async () => {
      const res = await request(app).get("/api/sweets");
      expect(res.status).toBe(401);
      expect(res.body.error).toBe("Missing token");
    });

    test("returns empty list initially", async () => {
      await db.query("DELETE FROM sweets");

      const res = await request(app)
        .get("/api/sweets")
        .set("Authorization", `Bearer ${userToken}`);

      expect(res.status).toBe(200);
      expect(res.body).toEqual([]);
    });
  });

  /* ================= CREATE SWEET ================= */

  describe("POST /api/sweets", () => {
    test("user cannot create sweet", async () => {
      const res = await request(app)
        .post("/api/sweets")
        .set("Authorization", `Bearer ${userToken}`)
        .send({
          name: "Test",
          category: "Test",
          price: 10,
          quantity: 5,
        });

      expect(res.status).toBe(403);
      expect(res.body.error).toBe("Admin only");
    });

    test("admin can create sweet", async () => {
      const res = await request(app)
        .post("/api/sweets")
        .set("Authorization", `Bearer ${adminToken}`)
        .send({
          name: "Gummy Bears",
          category: "Candy",
          price: 30,
          quantity: 10,
        });

      expect(res.status).toBe(201);
      expect(res.body.name).toBe("Gummy Bears");
      expect(res.body.price).toBe(30);
      expect(res.body.quantity).toBe(10);
    });
  });

  /* ================= SEARCH SWEETS ================= */

  describe("GET /api/sweets/search", () => {
    beforeEach(async () => {
      await db.query("DELETE FROM sweets");

      await db.query(
        `
        INSERT INTO sweets (name, category, price, quantity)
        VALUES
          ($1, $2, $3, $4),
          ($5, $6, $7, $8),
          ($9, $10, $11, $12)
        `,
        [
          "Chocolate Bar", "Candy", 50, 10,
          "Gummy Bears", "Candy", 30, 15,
          "Dark Chocolate", "Chocolate", 70, 5
        ]
      );
    });

    test("search by name", async () => {
      const res = await request(app)
        .get("/api/sweets/search?name=Chocolate")
        .set("Authorization", `Bearer ${userToken}`);

      expect(res.status).toBe(200);
      expect(res.body.length).toBeGreaterThan(0);
      res.body.forEach((s: any) =>
        expect(s.name.toLowerCase()).toContain("chocolate")
      );
    });

    test("search by category", async () => {
      const res = await request(app)
        .get("/api/sweets/search?category=Candy")
        .set("Authorization", `Bearer ${userToken}`);

      expect(res.status).toBe(200);
      res.body.forEach((s: any) =>
        expect(s.category).toBe("Candy")
      );
    });

    test("search by price range", async () => {
      const res = await request(app)
        .get("/api/sweets/search?minPrice=40&maxPrice=60")
        .set("Authorization", `Bearer ${userToken}`);

      expect(res.status).toBe(200);
      res.body.forEach((s: any) => {
        expect(s.price).toBeGreaterThanOrEqual(40);
        expect(s.price).toBeLessThanOrEqual(60);
      });
    });
  });

  /* ================= UPDATE SWEET ================= */

  describe("PUT /api/sweets/:id", () => {
    let sweetId: number;

    beforeEach(async () => {
      const res = await db.query(
        "INSERT INTO sweets (name, category, price, quantity) VALUES ($1,$2,$3,$4) RETURNING id",
        ["Update Test", "Test", 100, 5]
      );
      sweetId = res.rows[0].id;
    });

    test("user cannot update sweet", async () => {
      const res = await request(app)
        .put(`/api/sweets/${sweetId}`)
        .set("Authorization", `Bearer ${userToken}`)
        .send({ price: 200 });

      expect(res.status).toBe(403);
    });

    test("admin can update sweet", async () => {
      const res = await request(app)
        .put(`/api/sweets/${sweetId}`)
        .set("Authorization", `Bearer ${adminToken}`)
        .send({ price: 200, quantity: 10 });

      expect(res.status).toBe(200);
      expect(res.body.price).toBe(200);
      expect(res.body.quantity).toBe(10);
    });
  });

  /* ================= DELETE SWEET ================= */

  describe("DELETE /api/sweets/:id", () => {
    let sweetId: number;

    beforeEach(async () => {
      const res = await db.query(
        "INSERT INTO sweets (name, category, price, quantity) VALUES ($1,$2,$3,$4) RETURNING id",
        ["Delete Test", "Test", 50, 5]
      );
      sweetId = res.rows[0].id;
    });

    test("admin can delete sweet", async () => {
      const res = await request(app)
        .delete(`/api/sweets/${sweetId}`)
        .set("Authorization", `Bearer ${adminToken}`);

      expect(res.status).toBe(200);

      const check = await db.query(
        "SELECT * FROM sweets WHERE id=$1",
        [sweetId]
      );
      expect(check.rows.length).toBe(0);
    });
  });

  /* ================= PURCHASE ================= */

  describe("POST /api/sweets/:id/purchase", () => {
    let sweetId: number;

    beforeEach(async () => {
      const res = await db.query(
        "INSERT INTO sweets (name, category, price, quantity) VALUES ($1,$2,$3,$4) RETURNING id",
        ["Purchase Test", "Test", 20, 2]
      );
      sweetId = res.rows[0].id;
    });

    test("purchase reduces quantity", async () => {
      const res = await request(app)
        .post(`/api/sweets/${sweetId}/purchase`)
        .set("Authorization", `Bearer ${userToken}`);

      expect(res.status).toBe(200);
      expect(res.body.quantity).toBe(1);
    });
  });

  /* ================= RESTOCK ================= */

  describe("POST /api/sweets/:id/restock", () => {
    let sweetId: number;

    beforeEach(async () => {
      const res = await db.query(
        "INSERT INTO sweets (name, category, price, quantity) VALUES ($1,$2,$3,$4) RETURNING id",
        ["Restock Test", "Test", 10, 5]
      );
      sweetId = res.rows[0].id;
    });

    test("user cannot restock", async () => {
      const res = await request(app)
        .post(`/api/sweets/${sweetId}/restock`)
        .set("Authorization", `Bearer ${userToken}`)
        .send({ amount: 10 });

      expect(res.status).toBe(403);
    });

    test("admin can restock", async () => {
      const res = await request(app)
        .post(`/api/sweets/${sweetId}/restock`)
        .set("Authorization", `Bearer ${adminToken}`)
        .send({ amount: 10 });

      expect(res.status).toBe(200);
      expect(res.body.quantity).toBe(15);
    });

    test("restock requires amount", async () => {
      const res = await request(app)
        .post(`/api/sweets/${sweetId}/restock`)
        .set("Authorization", `Bearer ${adminToken}`)
        .send({});

      expect(res.status).toBe(400);
      expect(res.body.error).toBe("amount required");
    });
  });
});
