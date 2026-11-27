import React, { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { CompanyLogo } from './CompanyLogo';
import { Link, useRouter } from '../lib/router';

interface NavLinkItem {
  to: string;
  label: string;
  matchPrefix?: string;
}

const NAV_ITEMS: NavLinkItem[] = [
  { to: '/', label: 'Home' },
  { to: '/services', label: 'Services', matchPrefix: '/services' },
  { to: '/portfolio', label: 'Portfolio', matchPrefix: '/portfolio' },
  { to: '/about', label: 'About Us', matchPrefix: '/about' },
  { to: '/internships', label: 'Internships', matchPrefix: '/internships' },
  { to: '/contact', label: 'Contact', matchPrefix: '/contact' },
];

export const CorporateHeader: React.FC = () => {
  const { pathname } = useRouter();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [mobileMenuOpen]);

  const isActive = (item: NavLinkItem) => {
    if (item.to === '/') return pathname === '/';
    return pathname === item.to || (item.matchPrefix ? pathname.startsWith(item.matchPrefix) : false);
  };

  return (
    <>
      <header className="sticky top-0 z-50 h-12 w-full bg-white/80 backdrop-blur-md border-b border-black/[0.08]">
        <nav
          aria-label="Primary navigation"
          className="max-w-[1120px] mx-auto h-full px-5 sm:px-8 flex items-center justify-between gap-8"
        >
          {/* Zone 1: Brand Wordmark & Logo */}
          <Link
            to="/"
            className="whitespace-nowrap shrink-0 flex items-center rounded-md focus-visible:outline-2 focus-visible:outline-[#0071e3]"
            aria-label="Axentra Technologies Home"
          >
            <CompanyLogo size="xs" compactText />
          </Link>

          {/* Zone 2: Primary Navigation Links */}
          <div className="hidden lg:flex items-center gap-7">
            {NAV_ITEMS.map((item) => {
              const active = isActive(item);
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  aria-current={active ? 'page' : undefined}
                  className={`text-[12.5px] leading-none tracking-[-0.01em] whitespace-nowrap shrink-0 transition-colors duration-150 py-1 ${
                    active
                      ? 'text-[#1d1d1f] font-medium'
                      : 'text-[#6e6e73] hover:text-[#1d1d1f] font-normal'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </div>

          {/* Zone 3: Single Primary Action + Mobile Menu Trigger */}
          <div className="flex items-center gap-3 shrink-0">
            <Link
              to="/contact"
              className="hidden sm:inline-flex items-center justify-center rounded-full bg-[#0071e3] hover:bg-[#0077ed] text-white text-[12px] font-medium px-3.5 py-1.5 transition-colors duration-150 whitespace-nowrap shrink-0"
            >
              Start a Project
            </Link>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-navigation-drawer"
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="lg:hidden p-2 -mr-2 rounded-lg text-[#1d1d1f] hover:bg-black/[0.05] transition-colors cursor-pointer"
            >
              {mobileMenuOpen ? (
                <X className="w-5 h-5 stroke-[1.75]" aria-hidden="true" />
              ) : (
                <Menu className="w-5 h-5 stroke-[1.75]" aria-hidden="true" />
              )}
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile Full-Screen Menu */}
      {mobileMenuOpen && (
        <div
          id="mobile-navigation-drawer"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
          className="fixed inset-0 top-12 z-40 bg-white lg:hidden overflow-y-auto px-6 py-8 flex flex-col justify-between"
        >
          <div className="flex flex-col space-y-2">
            {NAV_ITEMS.map((item) => {
              const active = isActive(item);
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  aria-current={active ? 'page' : undefined}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`py-3 border-b border-black/[0.06] text-[28px] leading-[1.2] tracking-[-0.02em] font-semibold transition-colors ${
                    active ? 'text-[#0071e3]' : 'text-[#1d1d1f] hover:text-[#0071e3]'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </div>

          <div className="pt-8 space-y-4">
            <Link
              to="/contact"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full inline-flex items-center justify-center rounded-full bg-[#0071e3] hover:bg-[#0077ed] text-white text-[17px] font-medium px-6 py-3.5 transition-colors"
            >
              Start a Project
            </Link>
          </div>
        </div>
      )}
    </>
  );
};
