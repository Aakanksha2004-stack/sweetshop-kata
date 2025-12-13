import request from "supertest";
import app from "../testApp";
import db from "../models/db";

describe("Auth Tests", () => {
  beforeAll(async () => {
    await db.query("DELETE FROM users");
  });

  afterAll(async () => {
    await db.pool.end();
  });

  test("GET / should return health check", async () => {
    const res = await request(app).get("/");
    expect(res.status).toBe(200);
    expect(res.body).toHaveProperty("message", "OK");
  });

  describe("POST /api/auth/register", () => {
    test("should register a new user", async () => {
      const res = await request(app).post("/api/auth/register").send({
        email: "test@example.com",
        password: "password123"
      });

      expect(res.status).toBe(201);
      expect(res.body).toHaveProperty("id");
      expect(res.body).toHaveProperty("email", "test@example.com");
      expect(res.body).toHaveProperty("role", "user");
      expect(res.body).not.toHaveProperty("password_hash");
    });

    test("should register admin user with role", async () => {
      const res = await request(app).post("/api/auth/register").send({
        email: "admin@example.com",
        password: "admin123",
        role: "admin"
      });

      expect(res.status).toBe(201);
      expect(res.body).toHaveProperty("role", "admin");
    });

    test("should reject registration with missing email", async () => {
      const res = await request(app).post("/api/auth/register").send({
        password: "password123"
      });

      expect(res.status).toBe(400);
      expect(res.body).toHaveProperty("error");
    });

    test("should reject registration with missing password", async () => {
      const res = await request(app).post("/api/auth/register").send({
        email: "test2@example.com"
      });

      expect(res.status).toBe(400);
      expect(res.body).toHaveProperty("error");
    });

    test("should reject duplicate email", async () => {
      await request(app).post("/api/auth/register").send({
        email: "duplicate@example.com",
        password: "password123"
      });

      const res = await request(app).post("/api/auth/register").send({
        email: "duplicate@example.com",
        password: "password123"
      });

      expect(res.status).toBe(400);
      expect(res.body.error).toContain("already exists");
    });
  });

  describe("POST /api/auth/login", () => {
    beforeEach(async () => {
      await request(app).post("/api/auth/register").send({
        email: "login@example.com",
        password: "password123"
      });
    });

    test("should login with valid credentials", async () => {
      const res = await request(app).post("/api/auth/login").send({
        email: "login@example.com",
        password: "password123"
      });

      expect(res.status).toBe(200);
      expect(res.body).toHaveProperty("token");
      expect(typeof res.body.token).toBe("string");
    });

    test("should reject login with invalid email", async () => {
      const res = await request(app).post("/api/auth/login").send({
        email: "nonexistent@example.com",
        password: "password123"
      });

      expect(res.status).toBe(401);
      expect(res.body).toHaveProperty("error", "Invalid credentials");
    });

    test("should reject login with invalid password", async () => {
      const res = await request(app).post("/api/auth/login").send({
        email: "login@example.com",
        password: "wrongpassword"
      });

      expect(res.status).toBe(401);
      expect(res.body).toHaveProperty("error", "Invalid credentials");
    });
  });
});
