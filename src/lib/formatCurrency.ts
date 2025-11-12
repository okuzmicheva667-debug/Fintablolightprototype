export function formatCurrency(amount: number, showDecimals: boolean = true): string {
  const formatted = amount.toLocaleString('ru-RU', {
    minimumFractionDigits: showDecimals ? 2 : 0,
    maximumFractionDigits: showDecimals ? 2 : 0,
  });
  
  return `${formatted} ₽`;
}