/**
 * Writes backend/catalogue.json, the list of destinations the AI planner may pick from.
 * Run `npm run catalogue` after changing anything in src/data.
 */
import { writeFileSync } from 'node:fs';
import { build } from 'esbuild';

const { outputFiles } = await build({
  stdin: {
    contents: `
      export { allDestinations } from './src/data';
      export { tripCosts } from './src/utils/costs';
      export { TIERS } from './src/utils/tiers';`,
    resolveDir: process.cwd(),
  },
  bundle: true, format: 'esm', write: false,
});
const { allDestinations, tripCosts, TIERS } = await import(
  `data:text/javascript;base64,${Buffer.from(outputFiles[0].contents).toString('base64')}`);

// What the app itself would charge two people sharing a room, without getting there
const DAYS = 5;
const perDayUSD = (destination, budgetTier) => Math.round(
  tripCosts({ destination, days: DAYS, budgetTier, travellers: 2, country: destination.country, ways: null }).perPerson / DAYS);

const catalogue = allDestinations.map((d) => ({
  id: d.id,
  name: d.name,
  country: d.country,
  best_time: d.bestTime,
  usd_per_person_per_day: Object.fromEntries(TIERS.map(({ key }) => [key, perDayUSD(d, key)])),
  places: d.places.map(({ id, name, duration }) => ({ id, name, duration })),
}));
writeFileSync('backend/catalogue.json', `${JSON.stringify(catalogue, null, 1)}\n`);
console.log(`Wrote ${catalogue.length} destinations`);
