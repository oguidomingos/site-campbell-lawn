import { Star, BadgePercent, Wrench, Clock } from 'lucide-react';

const reasons = [
  {
    icon: Star,
    title: 'Neighborhood Favorite',
    desc: 'Voted Neighborhood Favorite in 3 Memphis communities on Nextdoor — trusted by the people who know us best.',
  },
  {
    icon: BadgePercent,
    title: 'Military &amp; SCS Discount',
    desc: '10% off for all active military, veterans, and Shelby County Schools employees. Our way of saying thanks.',
  },
  {
    icon: Wrench,
    title: 'Full-Service Care',
    desc: 'Mowing, cleanup, fencing, pressure washing, weed control — one call covers it all.',
  },
  {
    icon: Clock,
    title: 'Reliable &amp; Professional',
    desc: 'On-time service, clear communication, and a commitment to leaving your property looking its absolute best.',
  },
];

export default function WhyUs() {
  return (
    <section className="relative bg-dark-900/40 py-24 md:py-32">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-dark-700 to-transparent" />

      <div className="mx-auto max-w-7xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-brand-500">
            Why Campbell &amp; Co.
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            The Memphis Difference
          </h2>
        </div>

        <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {reasons.map((r, i) => (
            <div
              key={r.title}
              className="text-center"
              style={{ animation: `fade-in-up .5s ease both ${i * 0.1 + 0.1}s` }}
            >
              <div className="mx-auto mb-5 inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-600/10 text-brand-400">
                <r.icon className="h-7 w-7" />
              </div>
              <h3
                className="mb-2 text-lg font-semibold text-white"
                dangerouslySetInnerHTML={{ __html: r.title }}
              />
              <p
                className="text-sm leading-relaxed text-dark-400"
                dangerouslySetInnerHTML={{ __html: r.desc }}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
