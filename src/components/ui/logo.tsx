import Image from "next/image";

export function Logo({ onDark = true, priority = false }: { onDark?: boolean; priority?: boolean }) {
  return (
    <Image
      src={onDark ? "/brand/ankur-lockup-dark.png" : "/brand/ankur-lockup.png"}
      alt="Ankur"
      width={2172}
      height={724}
      priority={priority}
      sizes="180px"
      style={{ width: "auto", height: "2rem" }}
    />
  );
}
