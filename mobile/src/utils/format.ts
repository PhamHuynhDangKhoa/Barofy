/**
 * Formats a number into Vietnamese Dong (VND) currency format.
 * E.g., 450000 -> "450.000 ₫"
 */
export function formatVND(amount: number | null | undefined): string {
  if (amount == null || isNaN(amount)) {
    return "0 ₫";
  }

  return `${amount.toLocaleString("vi-VN")} ₫`;
}
