export function formatVND(amount: number | string | null | undefined): string {
  if (amount == null) {
    return "0\u00A0₫";
  }

  const num = typeof amount === "number" ? amount : Number(amount);
  if (isNaN(num)) {
    return "0\u00A0₫";
  }

  return `${num.toLocaleString("vi-VN")}\u00A0₫`;
}
