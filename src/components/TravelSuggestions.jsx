import React from 'react';
import { convertAndFormat } from '../utils/currency';
import { count } from '../utils/costs';
import { formatHours } from '../utils/travel';

const Way = ({ name, detail, price, isCounted }) => (
  <div className="flex justify-between gap-4 border-b border-line py-4">
    <div className="min-w-0">
      <h3 className="text-lg font-bold leading-snug">{name}</h3>
      <p className="text-[15px] text-muted">{detail}</p>
      {isCounted && <p className="text-[15px] font-bold text-ember-dark">Counted in your total</p>}
    </div>
    <div className="flex-none text-lg font-bold">{price}</div>
  </div>
);

export default function TravelSuggestions({ destination, route, travellers, selectedCurrency }) {
  const { status, from, to, ways } = route;
  const money = (usd) => convertAndFormat(usd, selectedCurrency);

  return (
    <section id="getting-there" className="scroll-mt-20">
      <h2 className="title-aside mb-1">Getting there</h2>

      {status === 'idle' && (
        <>
          <p className="text-muted">Add your starting city at the top to see costs for your own trip.</p>
          {(destination.travelModes || []).map((mode) => (
            <Way key={mode.type} name={mode.type} detail={`${mode.duration}, ${mode.frequency}`} price={money(mode.price)} />
          ))}
        </>
      )}
      {status === 'loading' && <p className="text-muted">Working out the way from {from.name}…</p>}
      {status === 'error' && (
        <p className="text-muted">
          We couldn’t find {destination.name} on the map, so the cost of getting there from {from.name} isn’t in your total.
        </p>
      )}
      {status === 'ready' && !ways.length && (
        <p className="text-muted">Your trip starts in {from.name}, so there is no long journey to pay for.</p>
      )}
      {status === 'ready' && ways.length > 0 && (
        <>
          <p className="text-muted">
            {from.name} to {to.label} and back, for {count(travellers, 'person', 'people')}.
          </p>
          {ways.map((way) => (
            <Way key={way.type} name={way.type} detail={`${formatHours(way.hours)} each way`} price={money(way.groupUSD)} isCounted={way.isCounted} />
          ))}
          <p className="mt-4 text-[15px] text-muted">
            Estimated from the distance. Holiday and last-minute fares can be much higher
            {from.country !== to.country && ', and visas are extra'}.
          </p>
        </>
      )}
    </section>
  );
}
