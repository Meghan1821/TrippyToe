/**
 * Food, sights and local transport for one person for a day, in USD, without the hotel.
 *
 * Eco and Mid follow published on-the-ground budgets for 2026, less the 40% or so that goes on
 * the room: https://withautopilot.com/blog/daily-travel-budget-by-country
 * Countries not in that list are placed next to similar ones. Luxe is a rougher guess.
 */
const LEVELS = {
  low:    { budget: 15, midRange: 35,  luxury: 180 },
  fair:   { budget: 22, midRange: 50,  luxury: 220 },
  medium: { budget: 35, midRange: 80,  luxury: 320 },
  high:   { budget: 60, midRange: 120, luxury: 450 },
};

// Typed-in destinations bring the place lookup's own country names, so some have two.
// Anywhere not listed counts as medium.
const COUNTRIES = {
  low: [
    'Bangladesh', 'Bhutan', 'Bolivia', 'Cambodia', 'India', 'Laos', 'Nepal', 'Pakistan', 'Sri Lanka', 'Vietnam',
  ],
  fair: [
    'Argentina', 'Brazil', 'Bulgaria', 'Chile', 'China', 'Colombia', 'Cuba', 'Egypt', 'Fiji', 'Georgia', 'Hungary',
    'Indonesia', 'Jordan', 'Kenya', 'Malaysia', 'Mauritius', 'Mexico', 'Morocco', 'Namibia', 'Peru', 'Philippines',
    'Poland', 'Romania', 'South Africa', 'Tanzania', 'Thailand', 'Turkey', 'Türkiye',
  ],
  high: [
    'Australia', 'Canada', 'Denmark', 'Finland', 'France', 'Iceland', 'Ireland', 'Netherlands', 'New Zealand',
    'Norway', 'Sweden', 'Switzerland', 'United Kingdom', 'United States',
  ],
};

const levelOf = new Map(Object.entries(COUNTRIES).flatMap(([level, names]) => names.map(name => [name, level])));

export const dailySpendUSD = (country, budgetTier) => LEVELS[levelOf.get(country) || 'medium'][budgetTier];
