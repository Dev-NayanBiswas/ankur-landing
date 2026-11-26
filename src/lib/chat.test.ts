import { describe, expect, it } from "vitest";
import { matchPrompt } from "@/lib/chat";

const questions = [
  "Who was absent 3 days this week?",
  "How much is still due for November?",
  "Which students are slipping in Maths?",
];

describe("matchPrompt", () => {
  it("matches the sample question exactly, ignoring case and space", () => {
    expect(matchPrompt("  who was absent 3 days this week? ", questions)).toBe(0);
  });

  it("matches a distinctive fragment of a question", () => {
    expect(matchPrompt("november", questions)).toBe(1);
    expect(matchPrompt("maths", questions)).toBe(2);
  });

  it("returns null for an empty box or a question the sample cannot answer", () => {
    expect(matchPrompt("   ", questions)).toBeNull();
    expect(matchPrompt("ab", questions)).toBeNull();
    expect(matchPrompt("what is the weather", questions)).toBeNull();
  });
});
