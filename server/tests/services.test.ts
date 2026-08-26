import { describe, expect, it, vi, beforeEach, afterEach } from "vitest";
import { askGroq } from "../src/services/groq.service.js";

describe("askGroq service", () => {
  const originalEnv = process.env;

  beforeEach(() => {
    process.env = { ...originalEnv, GROQ_API_KEY: "fake_key" };
    global.fetch = vi.fn();
  });

  afterEach(() => {
    process.env = originalEnv;
    vi.restoreAllMocks();
  });

  it("should return content on successful fetch", async () => {
    (global.fetch as any).mockResolvedValue({
      ok: true,
      json: async () => ({ choices: [{ message: { content: "mock response" } }] }),
    });

    const result = await askGroq([{ role: "user", content: "test" }]);
    expect(result).toBe("mock response");
  });

  it("should throw if api key is missing", async () => {
    delete process.env.GROQ_API_KEY;
    await expect(askGroq([])).rejects.toThrow("GROQ_API_KEY is required for this action.");
  });

  it("should throw if response is not ok", async () => {
    (global.fetch as any).mockResolvedValue({
      ok: false,
      status: 400,
      json: async () => ({ error: { message: "Bad Request" } }),
    });
    await expect(askGroq([])).rejects.toThrow("Bad Request");
  });
});
