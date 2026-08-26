import { describe, expect, it } from "vitest";
import { ingestRequestSchema } from "../src/utils/validation.js";

describe("MERN ingestion validation", () => {
  it("accepts a real documentation source and supported timeline", () => {
    const payload = ingestRequestSchema.parse({ learningTarget: "Learn practical REST API development", sources: ["https://example.com/docs"], timeline: "8 weeks" });
    expect(payload.sources).toEqual(["https://example.com/docs"]);
  });
  it("rejects unsupported timelines", () => expect(() => ingestRequestSchema.parse({ learningTarget: "Learn practical REST API development", sources: ["https://example.com/docs"], timeline: "9 years" })).toThrow());
});
