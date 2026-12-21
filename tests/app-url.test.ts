import { describe, expect, it } from "vitest";
import { normalizeAppUrl } from "@/lib/app-url";

describe("APP_URL", () => {
  it("keeps a correct value", () => {
    expect(normalizeAppUrl("https://www.jobfitwise.se")).toBe("https://www.jobfitwise.se");
  });
  it("forgives common typing slips", () => {
    expect(normalizeAppUrl("www.jobfitwise.se")).toBe("https://www.jobfitwise.se");
    expect(normalizeAppUrl(" https://www.jobfitwise.se/ ")).toBe("https://www.jobfitwise.se");
    expect(normalizeAppUrl('"https://jobfitwise.se"')).toBe("https://jobfitwise.se");
    expect(normalizeAppUrl("https://www.jobfitwise.se/dashboard")).toBe("https://www.jobfitwise.se");
    expect(normalizeAppUrl("http://localhost:3000")).toBe("http://localhost:3000");
  });
  it("gives up on values that aren't an address, instead of crashing", () => {
    expect(normalizeAppUrl(undefined)).toBeNull();
    expect(normalizeAppUrl("   ")).toBeNull();
    expect(normalizeAppUrl("https://")).toBeNull();
    expect(normalizeAppUrl("ftp://jobfitwise.se")).toBeNull();
    expect(normalizeAppUrl("https://jobfit wise.se")).toBeNull();
  });
});
