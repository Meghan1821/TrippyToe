import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowRight, RotateCcw, Send } from 'lucide-react';
import { tripFromDraft } from '../utils/chatTrip';
import { count, tripCosts } from '../utils/costs';
import { convertAndFormat } from '../utils/currency';
import { formatRange } from '../utils/dates';
import { sizedImage } from '../utils/image';
import { tierLabel } from '../utils/tiers';

const EXAMPLES = [
  '5 relaxed days in Kerala with my parents, under ₹40,000',
  'A weekend in Goa with friends, mostly beaches and food',
  'One week in Japan, first time, from Mumbai',
];
const MAX_MESSAGE = 1000;
const SAMPLE = ['Senso-ji and old Asakusa', 'Harajuku, then Tokyo Skytree', 'Train to Kyoto, bamboo grove'];

/** Shows what the planner does, until someone tries it. Only a picture: the examples below can be pressed */
function Sample() {
  return (
    <div aria-hidden="true" className="relative min-h-[250px] overflow-hidden lg:min-h-0 lg:flex-1">
      <img src="/photos/arashiyama-bamboo.jpg" alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
      <div className="absolute inset-0 bg-gradient-to-t from-sea-dark/80 to-sea-dark/10" />
      <div className="absolute inset-x-5 bottom-5 flex flex-col gap-3 sm:inset-x-8 sm:bottom-8">
        <p className="self-end rounded-2xl rounded-br-sm bg-blush px-4 py-2.5 font-semibold text-ink shadow-ticket">One week in Japan, first time</p>
        <ol className="w-full max-w-[330px] rounded-2xl rounded-bl-sm bg-white px-5 py-1.5 text-[15px] text-ink shadow-ticket">
          {SAMPLE.map((stops, i) => (
            <li key={stops} className={`flex gap-4 border-b border-line py-2.5 last:border-0 ${i === 2 ? 'hidden sm:flex' : ''}`}>
              <b className="flex-none">Day {i + 1}</b><span className="text-muted">{stops}</span>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}

/** What the AI planner has come up with so far, and the way into the full trip page */
function DraftCard({ draft, selectedCurrency, onOpen, disabled }) {
  const trip = useMemo(() => tripFromDraft(draft), [draft]);
  const { destination, days, travellers, budgetTier, customBudget, start } = trip;
  const money = (usd) => convertAndFormat(usd, selectedCurrency);
  const { perPerson } = tripCosts({ destination, days, budgetTier, travellers, country: draft.country, ways: null });

  return (
    <div className="ticket animate-slide-up overflow-hidden text-ink">
      <div className="min-w-0 flex-1 p-6 sm:p-7">
        <div className="flex items-center gap-4">
          <img src={sizedImage(destination.image, 240)} alt="" className="h-[72px] w-[72px] flex-none rounded-2xl bg-sea-pale object-cover" />
          <div className="min-w-0">
            <h3 className="break-words font-display text-[32px] leading-tight">{destination.name}</h3>
            <p className="text-muted">
              {[count(days, 'day'), count(travellers, 'person', 'people'), `${tierLabel(budgetTier)} style`, start && formatRange(start, days)].filter(Boolean).join(' · ')}
            </p>
          </div>
        </div>
        <ol className="mt-4">
          {draft.days.map(({ stops }, i) => (
            <li key={i} className="grid grid-cols-[60px_minmax(0,1fr)] gap-3 border-t border-line py-3 leading-relaxed">
              <span className="font-bold">Day {i + 1}</span>
              <span className="break-words text-muted">{stops.map(s => s.title).join(', ')}</span>
            </li>
          ))}
        </ol>
      </div>
      <div className="ticket-stub flex flex-col justify-between gap-5 text-[#5a4a44]">
        <div>
          <div className="text-[15px]">Estimate per person</div>
          <div className="font-display text-[38px] leading-tight text-ink">{money(perPerson)}</div>
          <p className="text-[15px]">Without getting there.</p>
          {customBudget && (
            <p className={`mt-2 font-bold ${perPerson <= customBudget ? 'text-ink' : 'text-ember-dark'}`}>
              {perPerson <= customBudget ? 'Within' : 'Over'} your {money(customBudget)}{travellers > 1 ? ' each' : ''}
            </p>
          )}
        </div>
        <button onClick={() => onOpen(trip)} disabled={disabled} className="btn-primary min-h-[56px] w-full justify-center text-lg disabled:opacity-60">
          Open this trip <ArrowRight className="h-5 w-5" />
        </button>
      </div>
    </div>
  );
}

/** Plan a trip by describing it. usePlanChat holds the conversation. */
export default function TripChat({ chat, selectedCurrency, onOpen }) {
  const { messages, draft, isWaiting, error, send, clear } = chat;
  const [text, setText] = useState('');
  const log = useRef(null);
  const input = useRef(null);
  const hasStarted = messages.length > 0;

  // Keep the newest message in view, without moving the page
  useEffect(() => {
    if (log.current) log.current.scrollTop = log.current.scrollHeight;
  }, [messages, isWaiting]);

  const submit = async (message) => {
    const wanted = message.trim();
    if (!wanted || isWaiting) return;
    setText('');
    if (!await send(wanted)) setText(now => now || wanted);
  };

  const startAgain = () => {
    clear();
    setText('');
    input.current.focus();
  };

  return (
    <section className="container pt-16 sm:pt-24" aria-labelledby="chat-title">
      <div className="flex flex-col-reverse overflow-hidden rounded-[22px] bg-sea text-white lg:flex-row">
      <div className="min-w-0 p-6 sm:p-10 lg:flex-[1.35]">
        <div className="flex flex-wrap items-start justify-between gap-x-6 gap-y-2">
          <div>
            <h2 id="chat-title" className="title-section">Or just describe your trip</h2>
            <p className="mt-2 max-w-[56ch] leading-relaxed text-sea-pale">
              Say where, how long, who’s coming and what you can spend. The AI planner writes the days, and you can ask it for changes.
            </p>
          </div>
          {hasStarted && (
            <button onClick={startAgain} className="inline-flex min-h-[48px] items-center gap-2 font-bold hover:text-apricot focus-visible:outline-white">
              <RotateCcw className="h-5 w-5" /> Start again
            </button>
          )}
        </div>

        {/* Always there, so screen readers announce what gets added */}
        <div ref={log} role="log" aria-label="Conversation with the AI planner" tabIndex={hasStarted ? 0 : -1} className={`flex max-h-[420px] flex-col gap-3 overflow-y-auto focus-visible:outline-white ${hasStarted ? 'mt-6' : ''}`}>
          {messages.map((m, i) => (
            <p
              key={i}
              className={`max-w-[85%] flex-none whitespace-pre-line break-words rounded-2xl px-4 py-3 leading-relaxed ${
                m.role === 'user' ? 'self-end bg-blush text-ink' : 'self-start bg-sea-dark'
              }`}
            >
              <span className="sr-only">{m.role === 'user' ? 'You: ' : 'AI planner: '}</span>{m.text}
            </p>
          ))}
          {isWaiting && <p className="flex-none animate-pulse self-start rounded-2xl bg-sea-dark px-4 py-3">Planning… this usually takes a few seconds.</p>}
        </div>

        {draft && (
          <div className="mt-6">
            <DraftCard draft={draft} selectedCurrency={selectedCurrency} onOpen={onOpen} disabled={isWaiting} />
          </div>
        )}

        {error && <p role="alert" className="mt-5 rounded-xl bg-blush px-4 py-3 font-semibold text-ink">{error}</p>}

        <form onSubmit={(e) => { e.preventDefault(); submit(text); }} className="mt-6 flex items-end gap-3 rounded-[22px] bg-white p-2.5 pl-5 focus-within:ring-4 focus-within:ring-apricot">
          <textarea
            ref={input}
            value={text}
            onChange={(e) => setText(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && !e.shiftKey && !e.nativeEvent.isComposing) { e.preventDefault(); submit(text); }
            }}
            rows={2}
            maxLength={MAX_MESSAGE}
            aria-label="Describe your trip"
            placeholder={draft ? 'Ask for a change, like “make day 2 slower”' : 'Where do you want to go?'}
            className="min-w-0 flex-1 resize-none bg-transparent py-2 text-base leading-relaxed text-ink outline-none placeholder:text-muted"
          />
          <button type="submit" disabled={isWaiting || !text.trim()} aria-label="Send" className="btn-primary flex-none !px-4 disabled:opacity-60">
            <Send className="h-5 w-5" />
          </button>
        </form>

        {!hasStarted && (
          <div className="mt-4 flex flex-wrap gap-2.5">
            {EXAMPLES.map(example => (
              <button key={example} onClick={() => submit(example)} disabled={isWaiting} className="min-h-[44px] rounded-full border border-white/55 px-4 py-2 text-left text-[15px] font-semibold hover:bg-white/15 focus-visible:outline-white">
                {example}
              </button>
            ))}
          </div>
        )}
        <p className="mt-4 max-w-[75ch] text-[15px] leading-relaxed text-sea-pale">
          AI can get details wrong, so check opening times and prices. Messages go to Google’s Gemini, which may use them to improve its products. Leave out names and other private details. For ages 18 and over.
        </p>
      </div>
      {!hasStarted && <Sample />}
      </div>
    </section>
  );
}
