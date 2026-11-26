import { describe, expect, it } from "vitest";
import {
  LANG_COOKIE,
  LANG_MAX_AGE,
  emptyStringLeaves,
  flattenLeaves,
  parseLocale,
  serializeLangCookie,
} from "@/lib/i18n";

describe("parseLocale", () => {
  it("defaults missing and unknown values to English", () => {
    expect(parseLocale(undefined)).toBe("en");
    expect(parseLocale(null)).toBe("en");
    expect(parseLocale("")).toBe("en");
    expect(parseLocale("fr")).toBe("en");
    expect(parseLocale("BN")).toBe("en");
  });

  it("accepts Bangla, including a decoded cookie value", () => {
    expect(parseLocale("bn")).toBe("bn");
    expect(parseLocale(" bn ")).toBe("bn");
    expect(parseLocale("%62n")).toBe("bn");
  });

  it("keeps English when the cookie value is not valid encoding", () => {
    expect(parseLocale("%")).toBe("en");
  });
});

describe("serializeLangCookie", () => {
  it("writes a year-long SameSite cookie the server can read", () => {
    const header = serializeLangCookie("bn");
    expect(header.startsWith(`${LANG_COOKIE}=bn`)).toBe(true);
    expect(header).toContain("Path=/");
    expect(header).toContain(`Max-Age=${LANG_MAX_AGE}`);
    expect(header).toContain("SameSite=Lax");
    expect(LANG_MAX_AGE).toBe(31536000);
  });
});

describe("flattenLeaves", () => {
  it("lists nested keys and array indexes in a stable order", () => {
    expect(flattenLeaves({ b: "two", a: { c: "one" }, list: ["x"] })).toEqual([
      "a.c",
      "b",
      "list[0]",
    ]);
  });

  it("finds empty strings", () => {
    expect(emptyStringLeaves({ title: "ok", body: "  " })).toEqual(["body"]);
  });
});
