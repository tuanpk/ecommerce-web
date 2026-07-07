/**
 * Money utilities — luôn thao tác trên integer minor units (VND).
 * Không dùng float cho tính toán tiền (coding-standard).
 */

/** Định dạng số tiền VND (minor unit = 1 đồng) sang chuỗi hiển thị. */
export function formatVnd(amountVnd: number): string {
  return new Intl.NumberFormat("vi-VN", {
    style: "currency",
    currency: "VND",
    maximumFractionDigits: 0,
  }).format(amountVnd);
}

/** Tính subtotal của danh sách dòng hàng (integer, an toàn số nguyên). */
export function calcSubtotalVnd(
  lines: ReadonlyArray<{ unitPriceVnd: number; quantity: number }>,
): number {
  return lines.reduce(
    (sum, line) => sum + line.unitPriceVnd * line.quantity,
    0,
  );
}
