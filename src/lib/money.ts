const currencyFormatter = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' });

export function formatCentsAsCurrency(cents: number) {
  return currencyFormatter.format(cents / 100);
}

export function centsToDecimalInput(cents: number) {
  return (cents / 100).toFixed(2).replace('.', ',');
}

export function parseDecimalInputToCents(text: string): number | null {
  const match = /^(-?)(\d+)(?:[.,](\d{1,2}))?$/.exec(text.trim());
  if (!match) return null;
  const [, sign, integerPart, fractionPart = ''] = match;
  const cents = Number(integerPart) * 100 + Number(fractionPart.padEnd(2, '0'));
  return sign && cents > 0 ? -cents : cents;
}
