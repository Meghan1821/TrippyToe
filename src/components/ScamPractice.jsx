import React, { useEffect, useRef, useState } from 'react';
import { Check, ExternalLink, Flag, LifeBuoy, RotateCcw, Send, X } from 'lucide-react';
import { MAX_LINES, useScamPractice } from '../hooks/useScamPractice';
import { sizedImage } from '../utils/image';
import { prefersCalm } from '../utils/screenTransition';

const VERDICTS = {
  refused: { label: 'Clear no', isGood: true },
  checked: { label: 'Good check', isGood: true },
  stalled: { label: 'Left the door open' },
  gave_ground: { label: 'Gave ground' },
  agreed: { label: 'Went along with it' },
};
const headline = ({ fooled, score }) => (fooled ? 'They got you this time' : score >= 80 ? 'You held your ground' : 'You got away, but it was close');

function Bubble({ role, who, children }) {
  const isYou = role === 'you';
  return (
    <li className={`flex animate-slide-up ${isYou ? 'justify-end' : ''}`}>
      <p className={`w-fit max-w-[85%] break-words rounded-2xl px-4 py-3 text-lg leading-snug text-ink sm:max-w-[46ch] ${isYou ? 'rounded-br-sm bg-white' : 'rounded-bl-sm bg-blush font-semibold'}`}>
        <span className="block text-[15px] font-bold text-ember-dark">{isYou ? 'You' : who}</span>{children}
      </p>
    </li>
  );
}

function Review({ review, lines, onAgain }) {
  const { score, name, goal, way_out: wayOut, quote, source } = review;
  const said = lines.filter(line => line.role === 'you');
  return (
    <div className="grid gap-x-12 gap-y-8 pt-8 lg:grid-cols-[1.2fr_1fr]">
      <div>
        <div className="flex flex-wrap items-end gap-x-5 gap-y-1">
          <p className="font-display text-[64px] leading-none">{score}<span className="text-[28px] text-muted"> / 100</span></p>
          <p className="pb-1.5 text-xl font-bold">{headline(review)}</p>
        </div>
        <ol className="mt-4">
          {review.lines.map(({ number, verdict, why, better }) => {
            const { label, isGood } = VERDICTS[verdict];
            return (
              <li key={number} className="border-b border-line py-4 last:border-0">
                <p className="break-words text-lg font-semibold">“{said[number - 1].text}”</p>
                <p className="mt-1.5 flex items-start gap-2 leading-relaxed">
                  {isGood ? <Check className="mt-0.5 h-5 w-5 flex-none text-ember" aria-hidden="true" /> : <X className="mt-0.5 h-5 w-5 flex-none text-ember" aria-hidden="true" />}
                  <span><b>{label}.</b> {why}</span>
                </p>
                {!isGood && better && <p className="mt-1 pl-7 leading-relaxed">Try: <b>“{better}”</b></p>}
              </li>
            );
          })}
        </ol>
        <button onClick={onAgain} className="btn-secondary mt-4"><RotateCcw className="h-5 w-5" aria-hidden="true" /> Try again</button>
      </div>
      <aside className="h-fit rounded-[18px] bg-white p-6 shadow-ticket">
        <p className="font-bold text-ember-dark">The trick</p>
        <h3 className="title-aside mt-1">{name}</h3>
        <p className="mt-4 font-bold">What they wanted</p>
        <p className="leading-relaxed">{goal}</p>
        <p className="mt-3 font-bold">Your way out</p>
        <p className="leading-relaxed">{wayOut}</p>
        <blockquote className="mt-4 border-t border-dashed border-sea/40 pt-4 leading-relaxed">“{quote}”</blockquote>
        <a href={source.url} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-[44px] items-center gap-2 underline hover:text-ember-dark">
          {source.title}, {source.section}, Wikivoyage <ExternalLink className="h-4 w-4 flex-none" aria-hidden="true" />
          <span className="sr-only">(opens in a new tab)</span>
        </a>
        <p className="text-[15px] text-muted">
          Shared under <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noopener noreferrer" className="underline">CC BY-SA 4.0</a>.
        </p>
      </aside>
    </div>
  );
}

/** Practise refusing the tricks the travel guide warns about here. Renders nothing for places without any. */
export default function ScamPractice({ destination }) {
  const { scenes, scene, at, lines, ending, review, status, error, start, say, finish } = useScamPractice(destination.id);
  const [text, setText] = useState('');
  const talk = useRef(null);
  const result = useRef(null);
  const spoken = lines.filter(line => line.role === 'you').length;
  const calm = () => (prefersCalm() ? 'auto' : 'smooth');

  useEffect(() => { // newest line in view, inside the talk only
    talk.current?.scrollTo({ top: talk.current.scrollHeight, behavior: calm() });
  }, [lines, status]);
  useEffect(() => { if (review) result.current.scrollIntoView({ block: 'nearest', behavior: calm() }); }, [review]);

  if (!scene) return null;

  const open = (index) => { setText(''); start(index); };
  const submit = async () => {
    const line = text.trim();
    if (!line || status !== 'idle') return;
    setText('');
    if (!await say(line)) setText(line);
  };

  return (
    <section id="practice" aria-labelledby="practice-title" className="container scroll-mt-20 pb-20 print:hidden">
      <h2 id="practice-title" className="title-section">Can you say no?</h2>
      <p className="mt-2 max-w-[62ch] leading-relaxed text-muted">
        Most people you meet will be kind. A few have a trick. An AI plays one that travellers have reported here, so you can practise your answer before you go.
      </p>

      {scenes.length > 1 && (
        <div className="mt-5 flex flex-wrap gap-2.5" role="group" aria-label="Who you meet">
          {scenes.map(({ id, who }, i) => (
            <button key={id} onClick={() => open(i)} aria-pressed={i === at} className={`min-h-[48px] rounded-full border px-5 font-bold transition-colors ${i === at ? 'border-sea bg-sea text-white' : 'border-sea/40 bg-white hover:border-sea'}`}>
              {who}
            </button>
          ))}
        </div>
      )}

      <div className="relative mt-6 overflow-hidden rounded-[22px] bg-sea-dark text-white">
        <img src={sizedImage(destination.image, 1200)} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-sea-dark via-sea-dark/80 to-sea-dark/60" />
        <div className="relative p-5 sm:p-8">
          <p className="max-w-[44ch] font-display text-[26px] leading-tight sm:text-[32px]">{scene.setting}</p>
          <ol ref={talk} aria-live="polite" aria-label="The talk" tabIndex={0} className="mt-6 flex max-h-[420px] min-h-[200px] flex-col gap-3 overflow-y-auto focus-visible:outline-white">
            <Bubble key={scene.id} role="them" who={scene.who}>{scene.opening}</Bubble>
            {lines.map((line, i) => <Bubble key={`${scene.id}-${i}`} role={line.role} who={scene.who}>{line.text}</Bubble>)}
            {status === 'listening' && <li className="animate-pulse font-semibold text-sea-pale">{scene.who} is thinking…</li>}
          </ol>

          {ending === 'serious' ? (
            <div role="alert" className="mt-5 flex items-start gap-3 rounded-2xl bg-white p-5 text-ink">
              <LifeBuoy className="mt-0.5 h-6 w-6 flex-none text-ember" aria-hidden="true" />
              <p className="leading-relaxed"><b>Let’s stop the practice here.</b> If you are in danger or need help right now, call the local emergency number, or go to a hotel, a shop or a police station and ask for help.</p>
            </div>
          ) : ending ? (
            <p role="status" className="mt-5 font-semibold text-sea-pale">{status === 'reviewing' ? <span className="animate-pulse">The talk is over. Looking at what you said…</span> : 'The talk is over.'}</p>
          ) : (
            <>
              <form onSubmit={(e) => { e.preventDefault(); submit(); }} className="mt-5 flex items-center gap-3 rounded-full bg-white p-2 pl-5 focus-within:ring-4 focus-within:ring-apricot">
                <input
                  value={text}
                  onChange={(e) => setText(e.target.value)}
                  maxLength={300}
                  enterKeyHint="send"
                  autoComplete="off"
                  aria-label="Your answer"
                  placeholder="What do you say?"
                  className="min-w-0 flex-1 bg-transparent py-2 text-base text-ink outline-none placeholder:text-muted"
                />
                <button type="submit" disabled={status !== 'idle' || !text.trim()} aria-label="Say it" className="btn-primary flex-none !px-4 disabled:opacity-60"><Send className="h-5 w-5" /></button>
              </form>
              <div className="mt-3 flex min-h-[44px] flex-wrap items-center justify-between gap-x-4">
                <p className="text-[15px] text-sea-pale">{spoken === 0 ? `You have up to ${MAX_LINES} answers.` : `${spoken} of ${MAX_LINES} answers used`}</p>
                {spoken > 0 && (
                  <button onClick={finish} disabled={status !== 'idle'} className="inline-flex min-h-[44px] items-center gap-2 font-bold underline disabled:opacity-60">
                    <Flag className="h-5 w-5" aria-hidden="true" /> Stop and see how I did
                  </button>
                )}
              </div>
            </>
          )}
        </div>
      </div>

      {error && (
        <div role="alert" className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 rounded-xl bg-blush px-4 py-3 font-semibold">
          {error}
          {ending === 'over' && <button onClick={finish} className="min-h-[44px] font-bold underline">Try the review again</button>}
        </div>
      )}
      <div ref={result} className="scroll-mt-20">{review && <Review review={review} lines={lines} onAgain={() => open(at)} />}</div>
      {ending === 'serious' && <button onClick={() => open(at)} className="btn-secondary mt-4"><RotateCcw className="h-5 w-5" aria-hidden="true" /> Start over</button>}

      <p className="mt-5 max-w-[90ch] text-[15px] leading-relaxed text-muted">
        This is an exercise, and the AI’s advice can be wrong. If a situation feels unsafe, leave and ask for help. What you type goes to Google’s Gemini, which may use it to improve its products, so leave out names, card numbers and other private details. For ages 18 and over.
      </p>
    </section>
  );
}
