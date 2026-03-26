import {
  Scissors,
  TreePine,
  Wind,
  Fence,
  Droplets,
  Sprout,
} from 'lucide-react';

const services = [
  {
    icon: Scissors,
    title: 'Mowing',
    desc: 'Weekly and biweekly mowing packages tailored to your yard. Consistent cuts, clean lines, every time.',
  },
  {
    icon: TreePine,
    title: 'Spring &amp; Fall Cleanup',
    desc: 'Seasonal debris removal, leaf cleanup, and flowerbed cutting to keep your property pristine.',
  },
  {
    icon: Wind,
    title: 'Edging &amp; Blowing',
    desc: 'Precision edging along walkways and driveways, plus thorough blowing for a polished finish.',
  },
  {
    icon: Fence,
    title: 'Privacy Fence Install',
    desc: 'Quality privacy fence installation to add security, curb appeal, and value to your property.',
  },
  {
    icon: Droplets,
    title: 'Pressure Washing',
    desc: 'Driveways, patios, siding, and more — restore surfaces to like-new condition.',
  },
  {
    icon: Sprout,
    title: 'Weed Control',
    desc: 'Targeted weed treatment and prevention so your lawn stays thick, green, and healthy.',
  },
];

export default function Services() {
  return (
    <section id="services" className="relative bg-dark-950 py-24 md:py-32">
      {/* Subtle top divider */}
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-dark-700 to-transparent" />

      <div className="mx-auto max-w-7xl px-6">
        {/* Section header */}
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-brand-500">
            What We Do
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Full-Service Lawn &amp; Property Care
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-dark-400">
            Everything your yard needs under one roof — from routine maintenance
            to major upgrades.
          </p>
        </div>

        {/* Cards */}
        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => (
            <div
              key={s.title}
              className="group relative rounded-2xl border border-dark-800 bg-dark-900/50 p-8 transition-all duration-300 hover:border-brand-600/40 hover:bg-dark-800/60"
              style={{ animation: `fade-in-up .5s ease both ${i * 0.08 + 0.1}s` }}
            >
              {/* Glow on hover */}
              <div className="pointer-events-none absolute inset-0 rounded-2xl bg-brand-600/5 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

              <div className="relative">
                <div className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-brand-600/10 text-brand-400 transition-colors group-hover:bg-brand-600/20">
                  <s.icon className="h-6 w-6" />
                </div>
                <h3
                  className="mb-2 text-lg font-semibold text-white"
                  dangerouslySetInnerHTML={{ __html: s.title }}
                />
                <p
                  className="text-sm leading-relaxed text-dark-400"
                  dangerouslySetInnerHTML={{ __html: s.desc }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
