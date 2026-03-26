import { Phone, Mail, MapPin, Clock } from 'lucide-react';

const details = [
  {
    icon: Phone,
    label: 'Phone',
    value: '901-336-6201',
    href: 'tel:9013366201',
  },
  {
    icon: Mail,
    label: 'Email',
    value: 'demariocampbell247@gmail.com',
    href: 'mailto:demariocampbell247@gmail.com',
  },
  {
    icon: MapPin,
    label: 'Service Area',
    value: 'Memphis, TN & surrounding areas',
    href: undefined,
  },
  {
    icon: Clock,
    label: 'Hours',
    value: 'Mon – Sat · 7 AM – 7 PM',
    href: undefined,
  },
];

export default function Contact() {
  return (
    <section id="contact" className="relative bg-dark-900/40 py-24 md:py-32">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-dark-700 to-transparent" />

      <div className="mx-auto max-w-7xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-brand-500">
            Get in Touch
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Contact Campbell &amp; Co.
          </h2>
          <p className="mt-4 text-lg text-dark-400">
            Call or email for a free estimate. We typically respond within the
            hour.
          </p>
        </div>

        <div className="mx-auto mt-16 grid max-w-3xl gap-6 sm:grid-cols-2">
          {details.map((d, i) => {
            const Inner = (
              <div className="flex items-start gap-4 rounded-2xl border border-dark-800 bg-dark-900/50 p-6 transition-all duration-300 hover:border-brand-600/30 hover:bg-dark-800/60">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-600/10 text-brand-400">
                  <d.icon className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs font-medium uppercase tracking-wider text-dark-500">
                    {d.label}
                  </p>
                  <p className="mt-1 text-base font-semibold text-white">
                    {d.value}
                  </p>
                </div>
              </div>
            );

            return d.href ? (
              <a
                key={d.label}
                href={d.href}
                className="block"
                style={{ animation: `fade-in-up .5s ease both ${i * 0.08 + 0.1}s` }}
              >
                {Inner}
              </a>
            ) : (
              <div
                key={d.label}
                style={{ animation: `fade-in-up .5s ease both ${i * 0.08 + 0.1}s` }}
              >
                {Inner}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
