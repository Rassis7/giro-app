import { describe, it, expect, beforeEach } from "vitest";
import { loadEnv, getEnv } from "../src/config/env.js";

describe("env", () => {
  beforeEach(() => {
    // Reset cached env between tests
    delete process.env.DATABASE_URL;
    delete process.env.REDIS_URL;
    delete process.env.JWT_ACCESS_SECRET;
    delete process.env.JWT_REFRESH_SECRET;
    process.env.NODE_ENV = "test";
    process.env.PORT = "3001";
    process.env.HOST = "127.0.0.1";
    process.env.CORS_ORIGIN = "http://localhost:5173";
    process.env.LOG_LEVEL = "error";
  });

  it("throws when required env vars are missing", () => {
    expect(() => loadEnv()).toThrow();
  });

  it("parses valid env with defaults", () => {
    process.env.DATABASE_URL = "postgresql://test:test@localhost:5432/test";
    process.env.REDIS_URL = "redis://localhost:6379";
    process.env.JWT_ACCESS_SECRET = "a".repeat(32);
    process.env.JWT_REFRESH_SECRET = "b".repeat(32);

    const env = loadEnv();
    expect(env.NODE_ENV).toBe("test");
    expect(env.PORT).toBe(3001);
    expect(env.JWT_ACCESS_TTL).toBe("15m");
    expect(env.JWT_REFRESH_TTL_DAYS).toBe(7);

    // Cached call returns same instance
    const cached = getEnv();
    expect(cached).toBe(env);
  });
});
