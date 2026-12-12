import { describe, expect, it } from "vitest";
import { MAX_BODY_BYTES, createRateLimiter, isBodyTooLarge } from "./rateLimit";

describe("createRateLimiter", () => {
  it("allows up to max requests per key, then blocks", () => {
    const limiter = createRateLimiter({ max: 3, windowMs: 1000, now: () => 0 });
    expect([1, 2, 3].map(() => limiter.allow("a"))).toEqual([true, true, true]);
    expect(limiter.allow("a")).toBe(false);
  });

  it("tracks keys independently", () => {
    const limiter = createRateLimiter({ max: 1, windowMs: 1000, now: () => 0 });
    expect(limiter.allow("a")).toBe(true);
    expect(limiter.allow("b")).toBe(true);
    expect(limiter.allow("a")).toBe(false);
  });

  it("allows again after the window passes", () => {
    let t = 0;
    const limiter = createRateLimiter({ max: 1, windowMs: 1000, now: () => t });
    expect(limiter.allow("a")).toBe(true);
    expect(limiter.allow("a")).toBe(false);
    t = 1001;
    expect(limiter.allow("a")).toBe(true);
  });

  it("does not grow without bound: expired keys are dropped", () => {
    let t = 0;
    const limiter = createRateLimiter({ max: 1, windowMs: 1000, now: () => t });
    for (let i = 0; i < 50; i++) limiter.allow(`k${i}`);
    t = 5000;
    limiter.allow("fresh");
    expect(limiter.size()).toBe(1);
  });
});

describe("isBodyTooLarge", () => {
  it("rejects bodies over the limit and accepts bodies at it", () => {
    expect(isBodyTooLarge("x".repeat(MAX_BODY_BYTES + 1))).toBe(true);
    expect(isBodyTooLarge("x".repeat(MAX_BODY_BYTES))).toBe(false);
  });

  it("counts bytes, not characters", () => {
    expect(isBodyTooLarge("é".repeat(MAX_BODY_BYTES))).toBe(true);
  });
});
