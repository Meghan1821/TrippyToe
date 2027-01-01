import React, { useEffect, useRef, useState } from 'react';
import { Check, Send, Undo2, X } from 'lucide-react';

const MAX_MESSAGE = 500;
const examplesFor = (dayCount, hasDates) => [
  dayCount > 1 ? 'Day 2 is too packed' : 'This day is too packed',
  hasDates ? 'Plan around the rain' : 'Find something to do if it rains',
  'Add one more day',
];

/** Change the open trip by asking. useTripAssistant holds the conversation. */
export default function TripAssistant({ assistant, dayCount, hasDates, onClose }) {
  const { messages, isWaiting, error, send, undo, canUndo } = assistant;
  const [text, setText] = useState('');
  const log = useRef(null);
  const input = useRef(null);

  useEffect(() => { input.current.focus({ preventScroll: true }); }, []);

  // Show the newest message from its start, without moving the page. Answers can be taller than the log
  useEffect(() => {
    const newest = log.current.lastElementChild;
    if (newest) log.current.scrollTop += newest.getBoundingClientRect().top - log.current.getBoundingClientRect().top;
  }, [messages.length, isWaiting]);

  const submit = async (message) => {
    const wanted = message.trim();
    if (!wanted || isWaiting) return;
    setText('');
    if (!await send(wanted)) setText(now => now || wanted);
  };

  return (
    <section aria-labelledby="assistant-title" className="mt-4 rounded-[22px] bg-sea p-5 text-white sm:p-7 print:hidden">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h3 id="assistant-title" className="font-display text-[30px] leading-tight">What should change?</h3>
          <p className="mt-1 max-w-[56ch] leading-relaxed text-sea-pale">
            The assistant can check the forecast, look up ideas and change your plan. You can undo what it does.
          </p>
        </div>
        <button onClick={onClose} aria-label="Close the assistant" className="btn-icon -mr-2 -mt-1 hover:bg-white/15 focus-visible:outline-white">
          <X className="h-5 w-5" />
        </button>
      </div>

      {/* Always there, so screen readers announce what gets added */}
      <div ref={log} role="log" aria-label="Conversation with the trip assistant" tabIndex={messages.length ? 0 : -1} className={`flex max-h-[340px] flex-col gap-3 overflow-y-auto focus-visible:outline-white ${messages.length ? 'mt-5' : ''}`}>
        {messages.map((m, i) => (
          <div
            key={i}
            className={`max-w-[88%] flex-none rounded-2xl px-4 py-3 leading-relaxed ${m.role === 'user' ? 'self-end bg-blush text-ink' : 'self-start bg-sea-dark'}`}
          >
            <p className="whitespace-pre-line break-words"><span className="sr-only">{m.role === 'user' ? 'You: ' : 'Assistant: '}</span>{m.text}</p>
            {m.steps?.length > 0 && (
              <ul aria-label="What the assistant did" className="mt-2.5 border-t border-sea-line pt-2.5 text-[15px] text-sea-pale">
                {m.steps.map(step => (
                  <li key={step} className="flex gap-2 py-0.5">
                    <Check className="mt-1 h-4 w-4 flex-none text-apricot" aria-hidden="true" />
                    <span className="min-w-0 break-words">{step}</span>
                  </li>
                ))}
              </ul>
            )}
            {m.isUndone && <p className="mt-2 font-bold">Undone</p>}
            {canUndo && i === messages.length - 1 && (
              <button onClick={undo} className="mt-1 inline-flex min-h-[44px] items-center gap-2 font-bold text-apricot hover:text-white focus-visible:outline-white">
                <Undo2 className="h-[18px] w-[18px]" /> Undo these changes
              </button>
            )}
          </div>
        ))}
        {isWaiting && <p className="flex-none animate-pulse self-start rounded-2xl bg-sea-dark px-4 py-3">Working on your plan…</p>}
      </div>

      {error && <p role="alert" className="mt-4 rounded-xl bg-blush px-4 py-3 font-semibold text-ink">{error}</p>}

      <form onSubmit={(e) => { e.preventDefault(); submit(text); }} className="mt-5 flex items-center gap-3 rounded-[22px] bg-white p-2 pl-5 focus-within:ring-4 focus-within:ring-apricot">
        <input
          ref={input}
          value={text}
          onChange={(e) => setText(e.target.value)}
          maxLength={MAX_MESSAGE}
          enterKeyHint="send"
          aria-label="What should change?"
          placeholder="Move lunch to 1 pm"
          className="min-w-0 flex-1 bg-transparent py-2 text-base text-ink outline-none placeholder:text-muted"
        />
        <button type="submit" disabled={isWaiting || !text.trim()} aria-label="Send" className="btn-primary flex-none !px-4 disabled:opacity-60">
          <Send className="h-5 w-5" />
        </button>
      </form>

      {!messages.length && (
        <div className="mt-4 flex flex-wrap gap-2.5">
          {examplesFor(dayCount, hasDates).map(example => (
            <button key={example} onClick={() => submit(example)} disabled={isWaiting} className="min-h-[44px] rounded-full border border-white/55 px-4 py-2 text-left text-[15px] font-semibold hover:bg-white/15 focus-visible:outline-white">
              {example}
            </button>
          ))}
        </div>
      )}
      <p className="mt-4 max-w-[75ch] text-[15px] leading-relaxed text-sea-pale">
        AI can get details wrong, so check opening times before you go. Ideas come from{' '}
        <a href="https://en.wikivoyage.org/" target="_blank" rel="noopener noreferrer" className="underline hover:text-white">Wikivoyage</a>{' '}
        (<a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noopener noreferrer" className="underline hover:text-white">CC BY-SA 4.0</a>).
        Your message, plan and notes go to Google’s Gemini, which may use them to improve its products, so leave out private details. For ages 18 and over.
      </p>
    </section>
  );
}
