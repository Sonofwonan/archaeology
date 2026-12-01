import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { InstituteSeal } from './InstituteSeal';

interface HeaderProps {
  onOpenContact: (topic?: string) => void;
  onOpenMagazine: () => void;
  onNavigateHomeSection: (anchorId?: string) => void;
}

export const Header: React.FC<HeaderProps> = ({
  onOpenContact,
  onOpenMagazine,
  onNavigateHomeSection,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { label: 'Who We Are', href: '#about', anchorId: 'about' },
    { label: 'News & Grants', href: '#dispatches', anchorId: 'dispatches' },
    { label: 'Archaeologists', href: '#archaeologists', anchorId: 'archaeologists' },
    { label: 'Events', href: '#events', anchorId: 'events' },
    { label: 'Publications', href: '#publications', anchorId: 'publications' },
    { label: 'Contact', href: '#contact', anchorId: 'contact' },
  ];

  return (
    <header className="sticky top-0 z-40 bg-white border-b border-neutral-200 w-full">
      <div className="w-full max-w-[1680px] mx-auto px-3 sm:px-6 lg:px-10 xl:px-14 h-14 sm:h-[72px] flex items-center justify-between gap-3 sm:gap-8">
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            onNavigateHomeSection('top');
          }}
          className="flex items-center gap-2 sm:gap-3 text-[#00447C] hover:text-[#00335E] transition-colors min-w-0 shrink focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#00447C]"
        >
          <InstituteSeal className="w-8 h-8 sm:w-11 sm:h-11 shrink-0 text-[#222222]" />
          <span className="font-serif text-[15px] sm:text-[1.25rem] xl:text-[1.35rem] font-normal text-[#00447C] truncate">
            <span className="uppercase tracking-[0.03em]">Archaeological Institute</span>{' '}
            <em className="italic">of</em>{' '}
            <span className="uppercase tracking-[0.03em]">North America</span>
          </span>
        </a>

        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-6 xl:gap-8 text-[15px] font-normal text-[#00447C]"
        >
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={(e) => {
                e.preventDefault();
                onNavigateHomeSection(item.anchorId);
              }}
              className="whitespace-nowrap shrink-0 py-1 hover:text-[#C4451D] hover:underline underline-offset-4 transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#00447C]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => onOpenContact('General Inquiry & Support')}
            className="hidden sm:inline-flex items-center justify-center px-5 lg:px-6 py-2.5 text-xs font-bold tracking-wider uppercase text-white bg-[#C4451D] hover:bg-[#A63815] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C4451D]"
          >
            Contact Us
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="lg:hidden w-10 h-10 flex items-center justify-center border border-neutral-300 text-[#1F1F1F] bg-white hover:bg-neutral-50 transition-colors shrink-0"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <nav
          aria-label="Mobile Navigation"
          className="lg:hidden border-t border-neutral-200 bg-white px-4 py-3 space-y-1 shadow-lg"
        >
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={(e) => {
                e.preventDefault();
                setMobileMenuOpen(false);
                onNavigateHomeSection(item.anchorId);
              }}
              className="block py-2.5 px-2 text-sm font-normal text-[#00447C] border-b border-neutral-100 hover:text-[#C4451D]"
            >
              {item.label}
            </a>
          ))}
          <div className="pt-2 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenMagazine();
              }}
              className="flex-1 py-2.5 px-3 text-xs font-bold tracking-wider uppercase text-[#00447C] border border-[#00447C]"
            >
              Magazine Issue
            </button>
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenContact('General Inquiry & Support');
              }}
              className="flex-1 py-2.5 px-3 text-xs font-bold tracking-wider uppercase text-white bg-[#C4451D]"
            >
              Contact Us
            </button>
          </div>
        </nav>
      )}
    </header>
  );
};
