export function formatVND(amount: number): string {
  return Math.round(amount)
    .toString()
    .replace(/\B(?=(\d{3})+(?!\d))/g, '.');
}

export function formatVNDCurrency(amount: number): string {
  return `${formatVND(amount)}đ`;
}

export function parseVNDInput(text: string): number {
  const digits = text.replace(/\D/g, '');
  return digits ? parseInt(digits, 10) : 0;
}

export function formatVNDInput(text: string): string {
  const value = parseVNDInput(text);
  if (value === 0) return '';
  return formatVND(value);
}
