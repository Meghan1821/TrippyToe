import React, { useEffect, useRef, useState } from 'react';
import { ExternalLink, Search } from 'lucide-react';
import { postJSON } from '../utils/api';
import { sizedImage } from '../utils/image';

const MAX_QUESTION = 300;
const ANYWHERE = [
  { question: 'Where can I see the northern lights?', image: '/photos/northern-lights-ice.jpg' },
  { question: 'What should I wear when visiting temples in Bali?', image: '/photos/uluwatu-temple.jpg' },
  { question: 'Which scams should I watch out for in Delhi?', image: '/photos/red-fort-delhi.jpg' },
];
const HERE = ['How do I get around?', 'What food should I try?', 'Is it safe for tourists?'];

const examplesFor = (destination) => (destination
  ? HERE.map((question, i) => ({ question, image: destination.places[i % destination.places.length].image }))
  : ANYWHERE);

/** The answer, with each [1] in it as a link to that source */
function AnswerText({ text, sources }) {
  return text.split(/\s*(\[\d+\])/).map((part, i) => {
    const source = sources.find(({ number }) => part === `[${number}]`);
    return source
      ? (
        <sup key={i}>
          <a href={source.url} target="_blank" rel="noopener noreferrer" aria-label={`Source ${source.number}, opens in a new tab`} className="px-1 py-2 font-bold text-ember-dark underline">{source.number}</a>
        </sup>
      )
      : <React.Fragment key={i}>{part}</React.Fragment>;
  });
}

function Answer({ question, answer, found, sources }) {
  return (
    <article className="mt-8 border-t border-line pt-6">
      <h3 className="break-words text-xl font-bold">{question}</h3>
      <p className="mt-3 max-w-[70ch] break-words text-lg leading-relaxed"><AnswerText text={answer} sources={sources} /></p>
      {found && (
        <>
          <h4 className="mt-5 font-bold">Sources</h4>
          <ol className="mt-1">
            {sources.map(({ number, title, section, url }) => (
              <li key={number}>
                <a href={url} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-[44px] items-center gap-2 underline hover:text-ember-dark">
                  {number}. {title}, {section} <ExternalLink className="h-4 w-4 flex-none" aria-hidden="true" />
                  <span className="sr-only">(opens in a new tab)</span>
                </a>
              </li>
            ))}
          </ol>
          <p className="text-[15px] leading-relaxed text-muted">
            Based on articles by <a href="https://en.wikivoyage.org/" target="_blank" rel="noopener noreferrer" className="underline">Wikivoyage</a> contributors,
            shared under <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noopener noreferrer" className="underline">CC BY-SA 4.0</a> and summarised by AI.
          </p>
        </>
      )}
    </article>
  );
}

/** Ask the travel guide a question, about one destination or about all of them */
export default function AskGuide({ destination = null }) {
  const [text, setText] = useState('');
  const [result, setResult] = useState(null);
  const [isWaiting, setIsWaiting] = useState(false);
  const [error, setError] = useState(null);
  const isHere = useRef(true); // an answer that arrives after leaving the page is ignored
  useEffect(() => {
    isHere.current = true;
    return () => { isHere.current = false; };
  }, []);

  const ask = async (wanted) => {
    const question = wanted.trim();
    if (question.length < 3 || isWaiting) return;
    setText(question);
    setError(null);
    setResult(null);
    setIsWaiting(true);
    try {
      const answer = await postJSON('/api/guide', { question, destination_id: destination?.id ?? null });
      if (isHere.current) setResult({ question, ...answer });
    } catch (e) {
      if (isHere.current) setError(e.message);
    }
    if (isHere.current) setIsWaiting(false);
  };

  return (
    <section id="guide" className={`container scroll-mt-20 print:hidden ${destination ? 'pb-20' : 'pt-16 sm:pt-24'}`} aria-labelledby="guide-title">
      <div className="grid gap-x-12 gap-y-5 lg:grid-cols-2 lg:items-end">
        <div>
          <h2 id="guide-title" className="title-section">{destination ? `Ask about ${destination.name}` : 'Ask the travel guide'}</h2>
          <p className="mt-2 max-w-[52ch] leading-relaxed text-muted">
            Answers come from Wikivoyage, the travel guide written by travellers, with a link to every article used.
          </p>
        </div>
        <form onSubmit={(e) => { e.preventDefault(); ask(text); }} className="flex items-center gap-3 rounded-full bg-white p-2 pl-6 shadow-ticket focus-within:ring-4 focus-within:ring-apricot">
          <input
            value={text}
            onChange={(e) => setText(e.target.value)}
            maxLength={MAX_QUESTION}
            enterKeyHint="search"
            aria-label="Your question"
            placeholder="What would you like to know?"
            className="min-w-0 flex-1 bg-transparent py-2 text-base text-ink outline-none placeholder:text-muted"
          />
          <button type="submit" disabled={isWaiting || text.trim().length < 3} aria-label="Ask" className="btn-primary flex-none !px-4 disabled:opacity-60">
            <Search className="h-5 w-5" />
          </button>
        </form>
      </div>

      {/* Always there, so screen readers announce the answer */}
      <div aria-live="polite">
        {isWaiting && <p className="mt-8 animate-pulse text-muted">Looking through the articles…</p>}
        {result && <Answer {...result} />}
      </div>
      {error && <p role="alert" className="mt-6 rounded-xl bg-blush px-4 py-3 font-semibold">{error}</p>}

      <div className="rail -mx-5 mt-8 flex snap-x scroll-pl-5 gap-[18px] px-5 lg:mx-0 lg:grid lg:grid-cols-3 lg:overflow-visible lg:px-0">
        {examplesFor(destination).map(({ question, image }) => (
          <button
            key={question}
            onClick={() => ask(question)}
            disabled={isWaiting}
            className="group relative h-[230px] w-[260px] flex-none snap-start overflow-hidden rounded-[18px] bg-sea text-left text-white focus-visible:-outline-offset-4 focus-visible:outline-white lg:w-auto"
          >
            <img src={sizedImage(image, 800)} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
            <span className="absolute inset-0 bg-gradient-to-b from-sea-dark/10 from-20% to-sea-dark/95" />
            <span className="absolute inset-x-5 bottom-5 text-lg font-bold leading-snug">{question}</span>
          </button>
        ))}
      </div>

      <p className="mt-5 max-w-[90ch] text-[15px] leading-relaxed text-muted">
        AI can get details wrong and articles go out of date, so check prices, opening times, visas and safety before you go. Questions go to Google’s Gemini, which may use them to improve its products. Leave out names and other private details. For ages 18 and over.
      </p>
    </section>
  );
}
