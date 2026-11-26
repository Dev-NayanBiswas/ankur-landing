import { describe, expect, it } from "vitest";
import { SCHOOLS } from "@/lib/site";
import { schoolInitials } from "@/lib/schools";

describe("schoolInitials", () => {
  it("uses the first letter of the first two words, matching the live badges", () => {
    expect(SCHOOLS.map(schoolInitials)).toEqual(["CI", "CB", "CL", "DB", "MP", "WP"]);
  });
});
