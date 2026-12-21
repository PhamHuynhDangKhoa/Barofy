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

export function formatDateTime(isoString?: string | null): string | null {
  if (!isoString) return null;
  const date = new Date(isoString);
  if (isNaN(date.getTime())) return null;

  return date.toLocaleDateString("vi-VN", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export function formatTime(isoString?: string | null): string {
  if (!isoString) return "";
  const date = new Date(isoString);
  if (isNaN(date.getTime())) return "";

  return date.toLocaleTimeString("vi-VN", {
    hour: "2-digit",
    minute: "2-digit",
  });
}
