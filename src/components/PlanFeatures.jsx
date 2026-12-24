import React from 'react';

const PHOTO = 'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&q=75';

const FEATURES = [
  { title: 'Your days, mapped out', desc: 'Morning, afternoon and evening, shaped by your budget and dates.' },
  { title: 'Somewhere good to stay', desc: 'Hotel picks for eco, mid-range and luxury trips.' },
  { title: 'The way there', desc: 'Transport options and local tips for each destination.' },
];

export default function PlanFeatures() {
  return (
    <section className="mt-16 grid bg-sea text-white sm:mt-24 lg:grid-cols-2">
      <img
        src={`${PHOTO}&w=1200`}
        srcSet={`${PHOTO}&w=700 700w, ${PHOTO}&w=1200 1200w, ${PHOTO}&w=1800 1800w`}
        sizes="(max-width: 1023px) 100vw, 50vw"
        alt="A houseboat on the Kerala backwaters"
        loading="lazy"
        className="h-[320px] w-full object-cover sm:h-[420px] lg:h-full lg:max-h-[620px]"
      />
      <div className="px-5 py-12 sm:px-10 lg:px-20 lg:py-20">
        <h2 className="title-section mb-3">In every plan</h2>
        {FEATURES.map(f => (
          <div key={f.title} className="border-b border-sea-line py-5 last:border-0 last:pb-0">
            <h3 className="text-xl font-bold">{f.title}</h3>
            <p className="mt-1 text-sea-pale">{f.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
