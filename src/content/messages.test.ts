import { describe, expect, it } from "vitest";
import { bn } from "@/content/bn";
import { en } from "@/content/en";
import { emptyStringLeaves } from "@/lib/i18n";
import { SCHOOLS } from "@/lib/site";

function messageShape(value: unknown, prefix = ""): string[] {
  if (Array.isArray(value)) {
    const primitive = value.every((item) => item === null || typeof item !== "object");
    if (primitive) return [prefix ? `${prefix}[]` : "[]"];
    return value.flatMap((item, index) => messageShape(item, `${prefix}[${index}]`));
  }
  if (value !== null && typeof value === "object") {
    return Object.keys(value)
      .sort()
      .flatMap((key) => {
        const next = prefix ? `${prefix}.${key}` : key;
        return messageShape((value as Record<string, unknown>)[key], next);
      });
  }
  return [prefix];
}

describe("translation completeness", () => {
  it("gives Bangla every English key", () => {
    expect(messageShape(bn)).toEqual(messageShape(en));
  });

  it("does not leave a blank string in either language", () => {
    expect(emptyStringLeaves(en)).toEqual([]);
    expect(emptyStringLeaves(bn)).toEqual([]);
  });
});

describe("landing content shape", () => {
  it("keeps the hero sentence equal to its animated words", () => {
    expect(en.hero.words.join(" ")).toBe("Run your whole school from one place.");
    expect(bn.hero.words.join(" ")).toBe("এক জায়গা থেকে পুরো স্কুল চালান।");
  });

  it("counts up the three published stats", () => {
    expect(en.hero.stats.map((stat) => stat.value)).toEqual([50, 7, 2]);
    expect(bn.hero.stats.map((stat) => stat.value)).toEqual([50, 7, 2]);
  });

  it("includes the Tuesday timeline, schools, modules, roles, and FAQ from the spec", () => {
    expect(en.tuesday.events).toHaveLength(7);
    expect(en.schools).toEqual([...SCHOOLS]);
    expect(bn.schools).toEqual([...SCHOOLS]);
    expect(en.office.tabs.map((tab) => tab.id)).toEqual(["fees", "attendance", "results", "parents"]);
    expect(bn.office.tabs.map((tab) => tab.id)).toEqual(en.office.tabs.map((tab) => tab.id));
    expect(en.ask.prompts[0]?.rows).toHaveLength(4);
    expect(en.roles.people.map((person) => person.id)).toEqual([
      "principal",
      "accountant",
      "teacher",
      "parent",
      "student",
    ]);
    expect(bn.roles.people.map((person) => person.id)).toEqual(
      en.roles.people.map((person) => person.id),
    );
    expect(en.roles.metrics.map((metric) => metric.label)).toEqual([
      "Collection",
      "Dues",
      "Attendance",
    ]);
    expect(en.modules.items).toHaveLength(10);
    expect(bn.modules.items.map((item) => item.id)).toEqual(en.modules.items.map((item) => item.id));
    expect(en.golive.steps).toHaveLength(4);
    expect(en.trust.points).toHaveLength(4);
    expect(en.quotes.items).toHaveLength(2);
    expect(en.faq.items).toHaveLength(5);
  });

  it("uses the quotes published on getankur.ai", () => {
    expect(en.quotes.items[0]?.name).toBe("Dr. Afsana Amin");
    expect(en.quotes.items[0]?.quote).toContain("student-friendly interface");
    expect(en.quotes.items[1]?.name).toBe("Taslim Alam Tuhin");
    expect(en.quotes.items[1]?.quote).toContain("incredibly fast");
  });
});
