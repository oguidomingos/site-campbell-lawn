import { Leaf } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="border-t border-dark-800/60 bg-dark-950 py-12">
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex flex-col items-center gap-6 sm:flex-row sm:justify-between">
          {/* Logo */}
          <div className="flex items-center gap-2 text-white">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-600">
              <Leaf className="h-4 w-4 text-white" />
            </div>
            <span className="text-base font-bold tracking-tight">
              Campbell &amp; Co. Lawn Care
            </span>
          </div>

          {/* Links */}
          <nav className="flex flex-wrap justify-center gap-6 text-sm text-dark-500">
            <a href="#services" className="transition-colors hover:text-white">
              Services
            </a>
            <a href="#about" className="transition-colors hover:text-white">
              About
            </a>
            <a href="#testimonials" className="transition-colors hover:text-white">
              Reviews
            </a>
            <a href="#contact" className="transition-colors hover:text-white">
              Contact
            </a>
          </nav>
        </div>

        <div className="mt-8 border-t border-dark-800/60 pt-8 text-center text-xs text-dark-600">
          &copy; {new Date().getFullYear()} Campbell &amp; Co. Lawn Care.
          All rights reserved. Memphis, TN.
        </div>
      </div>
    </footer>
  );
}
