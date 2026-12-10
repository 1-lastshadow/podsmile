/** Client-side hinting — UAE primary. Server is authoritative. */

export function normalizePhoneInput(value: string): string {
  return value.replace(/[^\d+]/g, "").slice(0, 16);
}

export function phoneLooksPlausible(value: string): boolean {
  const digits = value.replace(/\D/g, "");
  if (digits.startsWith("971") && digits.length === 12) return true;
  if (digits.startsWith("965") && digits.length === 11) return true;
  if (digits.startsWith("966") && digits.length === 12) return true;
  if (digits.startsWith("00")) {
    const rest = digits.slice(2);
    return (
      (rest.startsWith("971") && rest.length === 12) ||
      (rest.startsWith("965") && rest.length === 11) ||
      (rest.startsWith("966") && rest.length === 12)
    );
  }
  // UAE 05xxxxxxxx or bare 5xxxxxxxx
  if (digits.length === 10 && digits.startsWith("05")) return true;
  if (digits.length === 9 && digits.startsWith("5")) return true;
  // Kuwait bare
  if (digits.length === 8) return true;
  return false;
}
