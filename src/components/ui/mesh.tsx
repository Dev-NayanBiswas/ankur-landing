export function Mesh({ variant = "dark" }: { variant?: "dark" | "light" }) {
  if (variant === "light") {
    return (
      <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="orb orb-mint animate-drift -left-24 top-0 opacity-80" />
        <div
          className="orb orb-amber animate-drift -right-16 bottom-0"
          style={{ animationDelay: "-7s" }}
        />
      </div>
    );
  }
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className="orb orb-teal animate-drift -right-32 -top-40 opacity-95" />
      <div
        className="orb orb-sprout animate-drift -left-28 bottom-[-8rem] opacity-60"
        style={{ animationDelay: "-8s" }}
      />
    </div>
  );
}
