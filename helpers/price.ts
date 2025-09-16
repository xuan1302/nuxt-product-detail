export function formatPrice(
  value: number | null | undefined,
  currency: string = "USD"
): string {
  if (value == null || isNaN(value)) return "";

  const amount = value / 100;

  return amount.toLocaleString("en-US", {
    style: "currency",
    currency,
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
}
