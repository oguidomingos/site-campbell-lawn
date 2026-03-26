import { Leaf, MapPin } from 'lucide-react';

export default function About() {
  return (
    <section id="about" className="relative bg-dark-950 py-24 md:py-32">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-dark-700 to-transparent" />

      <div className="mx-auto max-w-7xl px-6">
        <div className="mx-auto grid max-w-5xl items-center gap-12 lg:grid-cols-2">
          {/* Visual side */}
          <div
            className="relative flex items-center justify-center"
            style={{ animation: 'fade-in-up .6s ease both .1s' }}
          >
            <div className="relative h-72 w-72 sm:h-80 sm:w-80">
              {/* Outer ring */}
              <div className="absolute inset-0 rounded-full border-2 border-dashed border-brand-600/20" />
              {/* Inner circle */}
              <div className="absolute inset-6 flex items-center justify-center rounded-full bg-gradient-to-br from-brand-600/20 to-brand-800/20 backdrop-blur-sm">
                <Leaf className="h-24 w-24 text-brand-500/80" />
              </div>
              {/* Floating badge */}
              <div className="absolute -right-2 top-8 rounded-xl border border-dark-700 bg-dark-800/90 px-4 py-2.5 shadow-xl backdrop-blur-sm">
                <p className="text-xs font-medium text-dark-400">Founded in</p>
                <p className="text-lg font-bold text-white">Memphis, TN</p>
              </div>
              <div className="absolute -left-2 bottom-8 rounded-xl border border-dark-700 bg-dark-800/90 px-4 py-2.5 shadow-xl backdrop-blur-sm">
                <p className="text-xs font-medium text-dark-400">Owner</p>
                <p className="text-lg font-bold text-white">Demario Campbell</p>
              </div>
            </div>
          </div>

          {/* Text side */}
          <div style={{ animation: 'fade-in-up .6s ease both .25s' }}>
            <p className="text-sm font-semibold uppercase tracking-widest text-brand-500">
              About Us
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Built on Hard Work &amp; Memphis Pride
            </h2>
            <p className="mt-5 text-base leading-relaxed text-dark-400">
              Campbell &amp; Co. Lawn Care was founded by{' '}
              <span className="font-semibold text-white">Demario Campbell</span>{' '}
              with a simple mission: provide reliable, high-quality lawn and
              property care to the Memphis community. What started as a
              one-man operation has grown into a trusted name across multiple
              neighborhoods.
            </p>
            <p className="mt-4 text-base leading-relaxed text-dark-400">
              We believe every yard deserves professional attention — whether
              it&rsquo;s a weekly mow or a complete seasonal overhaul. Our 10%
              discount for military and SCS employees is just one way we give
              back to the community that supports us.
            </p>
            <div className="mt-8 flex items-center gap-2 text-sm font-medium text-brand-400">
              <MapPin className="h-4 w-4" />
              Proudly serving Memphis, TN &amp; surrounding areas
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
