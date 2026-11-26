import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { InstituteSeal } from './InstituteSeal';

interface HeaderProps {
  onOpenDonate: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onOpenDonate }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { label: 'Who We Are', href: '#about' },
    { label: 'Programs', href: '#fieldwork' },
    { label: 'Events', href: '#events' },
    { label: 'Publications', href: '#publications' },
    { label: 'Contact', href: '#contact' },
  ];

  return (
    <header className="sticky top-0 z-40 bg-white border-b border-neutral-200">
      <div className="max-w-[1220px] mx-auto px-4 sm:px-6 lg:px-8 h-[72px] flex items-center justify-between gap-8">
        {/* Zone 1: Brand Wordmark */}
        <a
          href="#top"
          className="flex items-center gap-3 text-[#00447C] hover:text-[#00335E] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#00447C]"
        >
          <InstituteSeal className="w-11 h-11 shrink-0 text-[#222222]" />
          <span className="font-serif text-xl sm:text-[1.45rem] font-normal tracking-normal text-[#00447C] whitespace-nowrap shrink-0">
            <span className="uppercase tracking-[0.04em] text-[1.1rem] sm:text-[1.2rem]">
              Archaeological Institute
            </span>{' '}
            <em className="italic">of</em>{' '}
            <span className="uppercase tracking-[0.04em] text-[1.1rem] sm:text-[1.2rem]">
              North America
            </span>
          </span>
        </a>

        {/* Zone 2: Clean single-line navigation links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-7 text-[15px] font-normal text-[#00447C]"
        >
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="whitespace-nowrap shrink-0 py-1 hover:text-[#C4451D] hover:underline underline-offset-4 transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#00447C]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single primary action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenDonate}
            className="hidden sm:inline-flex items-center justify-center px-6 py-2.5 text-xs font-bold tracking-wider uppercase text-white bg-[#C4451D] hover:bg-[#A63815] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C4451D]"
          >
            Donate
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="lg:hidden w-11 h-11 flex items-center justify-center border border-neutral-300 text-[#1F1F1F] bg-white hover:bg-neutral-50 transition-colors"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <nav
          aria-label="Mobile Navigation"
          className="lg:hidden border-t border-neutral-200 bg-white px-4 py-4 space-y-1"
        >
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setMobileMenuOpen(false)}
              className="block py-3 px-2 text-sm font-normal text-[#00447C] border-b border-neutral-100 hover:text-[#C4451D]"
            >
              {item.label}
            </a>
          ))}
          <div className="pt-3">
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenDonate();
              }}
              className="w-full py-3 px-4 text-xs font-bold tracking-wider uppercase text-white bg-[#C4451D] hover:bg-[#A63815] transition-colors"
            >
              Donate
            </button>
          </div>
        </nav>
      )}
    </header>
  );
};
