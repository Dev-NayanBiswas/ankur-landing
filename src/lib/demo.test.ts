import { describe, expect, it } from "vitest";
import { validateDemo } from "@/lib/demo";

describe("validateDemo", () => {
  it("accepts a name, a school, and a reachable phone", () => {
    expect(
      validateDemo({ name: "Nusrat", school: "Greenfield", phone: "+880 1975-053808" }),
    ).toEqual({ ok: true });
  });

  it("asks for a real name before a school or phone", () => {
    expect(validateDemo({ name: " ", school: "Greenfield", phone: "01700000000" })).toEqual({
      ok: false,
      field: "name",
    });
  });

  it("asks which school the demo is for", () => {
    expect(validateDemo({ name: "Nusrat", school: "A", phone: "01700000000" })).toEqual({
      ok: false,
      field: "school",
    });
  });

  it("rejects a phone that does not have ten digits", () => {
    expect(validateDemo({ name: "Nusrat", school: "Greenfield", phone: "12345" })).toEqual({
      ok: false,
      field: "phone",
    });
  });
});
