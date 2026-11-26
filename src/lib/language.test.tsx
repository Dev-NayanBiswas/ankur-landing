import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { LanguageToggle } from "@/components/ui/language-toggle";
import { LanguageProvider } from "@/lib/language";

const refresh = vi.hoisted(() => vi.fn());

vi.mock("next/navigation", () => ({
  useRouter: () => ({ refresh }),
}));

describe("LanguageProvider", () => {
  afterEach(() => {
    cleanup();
  });

  beforeEach(() => {
    refresh.mockClear();
    document.cookie = "ankur_lang=; Path=/; Max-Age=0";
  });

  it("renders the English dictionary from the server locale", () => {
    render(
      <LanguageProvider locale="en">
        <LanguageToggle />
      </LanguageProvider>,
    );
    expect(screen.getByRole("button", { name: "EN", pressed: true })).toBeTruthy();
    expect(screen.getByRole("button", { name: "বাংলা", pressed: false })).toBeTruthy();
  });

  it("stores Bangla in the cookie and asks the server to render it", () => {
    render(
      <LanguageProvider locale="en">
        <LanguageToggle />
      </LanguageProvider>,
    );
    fireEvent.click(screen.getByRole("button", { name: "বাংলা" }));
    expect(document.cookie).toContain("ankur_lang=bn");
    expect(refresh).toHaveBeenCalledOnce();
  });

  it("does not refresh when the chosen language is already active", () => {
    render(
      <LanguageProvider locale="bn">
        <LanguageToggle />
      </LanguageProvider>,
    );
    fireEvent.click(screen.getByRole("button", { name: "বাংলা" }));
    expect(refresh).not.toHaveBeenCalled();
  });
});
