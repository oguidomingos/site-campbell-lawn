import { Phone, Star, ArrowRight } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative flex min-h-[100dvh] items-center overflow-hidden bg-dark-950 pt-20">
      {/* Background gradient orbs */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-40 left-1/2 h-[600px] w-[600px] -translate-x-1/2 rounded-full bg-brand-600/10 blur-[128px]" />
        <div className="absolute -bottom-20 right-0 h-[400px] w-[400px] rounded-full bg-brand-500/5 blur-[100px]" />
      </div>

      {/* Grid pattern overlay */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            'linear-gradient(rgba(255,255,255,.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.1) 1px, transparent 1px)',
          backgroundSize: '64px 64px',
        }}
      />

      <div className="relative mx-auto max-w-7xl px-6 py-24 text-center md:py-32">
        {/* Badge */}
        <div
          className="mx-auto mb-8 inline-flex items-center gap-2 rounded-full border border-brand-600/30 bg-brand-600/10 px-4 py-2 text-sm font-medium text-brand-400"
          style={{ animation: 'fade-in .6s ease both' }}
        >
          <Star className="h-4 w-4 fill-brand-400 text-brand-400" />
          Neighborhood Favorite &middot; Memphis, TN
        </div>

        {/* Headline */}
        <h1
          className="mx-auto max-w-4xl text-4xl font-extrabold leading-[1.1] tracking-tight text-white sm:text-5xl md:text-7xl"
          style={{ animation: 'fade-in-up .7s ease both .1s' }}
        >
          Memphis&rsquo;s Premier{' '}
          <span className="bg-gradient-to-r from-brand-400 to-brand-600 bg-clip-text text-transparent">
            Lawn Care
          </span>
        </h1>

        {/* Sub */}
        <p
          className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-dark-400 md:text-xl"
          style={{ animation: 'fade-in-up .7s ease both .25s' }}
        >
          From weekly mowing to full-service landscaping, Campbell &amp; Co.
          keeps your property looking its best — year-round.
        </p>

        {/* CTAs */}
        <div
          className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center"
          style={{ animation: 'fade-in-up .7s ease both .4s' }}
        >
          <a
            href="tel:9013366201"
            className="inline-flex items-center gap-2 rounded-full bg-brand-600 px-8 py-4 text-base font-semibold text-white shadow-xl shadow-brand-600/25 transition-all hover:bg-brand-500 hover:shadow-brand-500/30"
          >
            <Phone className="h-5 w-5" />
            Call for a Free Quote
          </a>
          <a
            href="#services"
            className="inline-flex items-center gap-2 rounded-full border border-dark-700 bg-dark-800/60 px-8 py-4 text-base font-semibold text-dark-200 transition-all hover:border-dark-600 hover:bg-dark-800"
          >
            View Services
            <ArrowRight className="h-4 w-4" />
          </a>
        </div>

        {/* Trust badges */}
        <div
          className="mt-16 flex flex-wrap items-center justify-center gap-x-8 gap-y-4 text-sm text-dark-500"
          style={{ animation: 'fade-in .7s ease both .6s' }}
        >
          <span className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-brand-500" />
            10% Military &amp; SCS Discount
          </span>
          <span className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-brand-500" />
            Licensed &amp; Insured
          </span>
          <span className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-brand-500" />
            Nextdoor Neighborhood Favorite
          </span>
        </div>
      </div>
    </section>
  );
}
