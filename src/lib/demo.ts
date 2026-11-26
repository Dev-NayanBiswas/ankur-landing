export type DemoRequest = {
  name: string;
  school: string;
  phone: string;
};

export type DemoField = keyof DemoRequest;

export function validateDemo(
  input: DemoRequest,
): { ok: true } | { ok: false; field: DemoField } {
  if (input.name.trim().length < 2) return { ok: false, field: "name" };
  if (input.school.trim().length < 2) return { ok: false, field: "school" };
  const digits = input.phone.replace(/\D/g, "");
  if (digits.length < 10) return { ok: false, field: "phone" };
  return { ok: true };
}
