export const conversionRates = {
  USD: { rate: 1, symbol: '$', name: 'US Dollar' },
  INR: { rate: 83, symbol: '₹', name: 'Indian Rupee' },
  EUR: { rate: 0.92, symbol: '€', name: 'Euro' },
  GBP: { rate: 0.79, symbol: '£', name: 'British Pound' },
  JPY: { rate: 150, symbol: '¥', name: 'Japanese Yen' }
};

export const regionToCurrency = {
  'India': 'INR',
  'Global': 'USD',
  'Europe': 'EUR',
  'United Kingdom': 'GBP',
  'Japan': 'JPY'
};

export function convertAndFormat(amountInUSD, targetCurrency) {
  const currency = conversionRates[targetCurrency] || conversionRates.USD;
  const converted = Math.round(amountInUSD * currency.rate);
  // Rupees group as 1,54,380 whatever the browser's language
  return `${currency.symbol}${converted.toLocaleString(currency.symbol === '₹' ? 'en-IN' : undefined)}`;
}
