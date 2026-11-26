export function matchPrompt(query: string, questions: readonly string[]): number | null {
  const normalized = query.trim().toLowerCase();
  if (!normalized) return null;
  const exact = questions.findIndex((question) => question.toLowerCase() === normalized);
  if (exact >= 0) return exact;
  if (normalized.length < 4) return null;
  const partial = questions.findIndex((question) => question.toLowerCase().includes(normalized));
  return partial >= 0 ? partial : null;
}
