import { Phone, ArrowRight } from 'lucide-react';

export default function CTA() {
  return (
    <section className="relative bg-dark-950 py-24 md:py-32">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-dark-700 to-transparent" />

      {/* Background glow */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute left-1/2 top-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand-600/8 blur-[100px]" />
      </div>

      <div className="relative mx-auto max-w-4xl px-6 text-center">
        <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl md:text-5xl">
          Ready for a Yard You&rsquo;ll{' '}
          <span className="bg-gradient-to-r from-brand-400 to-brand-600 bg-clip-text text-transparent">
            Love
          </span>
          ?
        </h2>
        <p className="mx-auto mt-5 max-w-2xl text-lg text-dark-400">
          Get a free, no-obligation quote today. Call us or check out our
          services — Campbell &amp; Co. is ready to make your lawn the
          best on the block.
        </p>
        <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
          <a
            href="tel:9013366201"
            className="inline-flex items-center gap-2 rounded-full bg-brand-600 px-8 py-4 text-base font-semibold text-white shadow-xl shadow-brand-600/25 transition-all hover:bg-brand-500 hover:shadow-brand-500/30"
          >
            <Phone className="h-5 w-5" />
            Call 901-336-6201
          </a>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 rounded-full border border-dark-700 bg-dark-800/60 px-8 py-4 text-base font-semibold text-dark-200 transition-all hover:border-dark-600 hover:bg-dark-800"
          >
            Contact Info
            <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </section>
  );
}
