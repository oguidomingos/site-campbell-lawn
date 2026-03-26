import { Star } from 'lucide-react';

const reviews = [
  {
    name: 'Marcus T.',
    location: 'Cordova, TN',
    text: "Best lawn service I've used in Memphis. Demario and his crew are always on time, and my yard has never looked better. Highly recommend!",
  },
  {
    name: 'Patricia W.',
    location: 'Bartlett, TN',
    text: 'Campbell & Co. did a full spring cleanup and pressure washed my driveway. The difference is night and day. Professional, affordable, and friendly.',
  },
  {
    name: 'James R.',
    location: 'Southaven, MS',
    text: "As a veteran, I appreciate the military discount — but honestly, I'd pay full price for this quality. They treat my lawn like it's their own.",
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="relative bg-dark-900/40 py-24 md:py-32">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-dark-700 to-transparent" />

      <div className="mx-auto max-w-7xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-brand-500">
            Testimonials
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            What Memphis Is Saying
          </h2>
        </div>

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {reviews.map((r, i) => (
            <div
              key={r.name}
              className="rounded-2xl border border-dark-800 bg-dark-900/50 p-8"
              style={{ animation: `scale-in .5s ease both ${i * 0.1 + 0.1}s` }}
            >
              {/* Stars */}
              <div className="mb-4 flex gap-1">
                {[...Array(5)].map((_, j) => (
                  <Star
                    key={j}
                    className="h-4 w-4 fill-brand-400 text-brand-400"
                  />
                ))}
              </div>
              <p className="mb-6 text-sm leading-relaxed text-dark-300">
                &ldquo;{r.text}&rdquo;
              </p>
              <div>
                <p className="text-sm font-semibold text-white">{r.name}</p>
                <p className="text-xs text-dark-500">{r.location}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
