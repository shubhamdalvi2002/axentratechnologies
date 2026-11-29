import React, { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { AnimatePresence, motion, useScroll, useMotionValueEvent } from 'motion/react';
import { CompanyLogo } from './CompanyLogo';
import { Link, useRouter } from '../lib/router';
import { ScrollProgressBar } from './motion/MotionPrimitives';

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
  const [scrolled, setScrolled] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, 'change', (latest) => {
    setScrolled(latest > 16);
  });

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
      <motion.header
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
        className={`sticky top-0 z-50 h-12 w-full backdrop-blur-xl border-b transition-[background-color,box-shadow,border-color] duration-300 ${
          scrolled
            ? 'bg-white/92 border-black/[0.1] shadow-[0_4px_20px_rgba(0,0,0,0.04)]'
            : 'bg-white/75 border-black/[0.06]'
        }`}
      >
        <ScrollProgressBar />
        <nav
          aria-label="Primary navigation"
          className="max-w-[1120px] mx-auto h-full px-5 sm:px-8 flex items-center justify-between gap-8"
        >
          {/* Zone 1: Brand Wordmark & Logo */}
          <Link
            to="/"
            className="whitespace-nowrap shrink-0 flex items-center rounded-md transition-opacity duration-150 hover:opacity-80 focus-visible:outline-2 focus-visible:outline-[#0071e3]"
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
                  className={`relative text-[12.5px] leading-none tracking-[-0.01em] whitespace-nowrap shrink-0 transition-colors duration-150 py-2 ${
                    active
                      ? 'text-[#1d1d1f] font-medium'
                      : 'text-[#6e6e73] hover:text-[#1d1d1f] font-normal'
                  }`}
                >
                  <span>{item.label}</span>
                  {active && (
                    <motion.span
                      layoutId="corp-nav-indicator"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      aria-hidden="true"
                      className="absolute inset-x-0 -bottom-[11px] h-[2px] rounded-full bg-[#1d1d1f]"
                    />
                  )}
                </Link>
              );
            })}
          </div>

          {/* Zone 3: Single Primary Action + Mobile Menu Trigger */}
          <div className="flex items-center gap-3 shrink-0">
            <Link
              to="/contact"
              className="hidden sm:inline-flex items-center justify-center rounded-full bg-[#0071e3] hover:bg-[#0077ed] text-white text-[12px] font-medium px-3.5 py-1.5 shadow-[0_1px_6px_rgba(0,113,227,0.22)] hover:shadow-[0_4px_12px_rgba(0,113,227,0.3)] hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98] transition-all duration-200 whitespace-nowrap shrink-0"
            >
              Start a Project
            </Link>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-navigation-drawer"
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="lg:hidden p-2 -mr-2 rounded-lg text-[#1d1d1f] hover:bg-black/[0.05] active:scale-95 transition-all cursor-pointer"
            >
              {mobileMenuOpen ? (
                <X className="w-5 h-5 stroke-[1.75]" aria-hidden="true" />
              ) : (
                <Menu className="w-5 h-5 stroke-[1.75]" aria-hidden="true" />
              )}
            </button>
          </div>
        </nav>
      </motion.header>

      {/* Mobile Full-Screen Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            id="mobile-navigation-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 top-12 z-40 bg-white lg:hidden overflow-y-auto px-6 py-8 flex flex-col justify-between"
          >
            <div className="flex flex-col space-y-2">
              {NAV_ITEMS.map((item, idx) => {
                const active = isActive(item);
                return (
                  <motion.div
                    key={item.to}
                    initial={{ opacity: 0, x: -16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{
                      duration: 0.28,
                      delay: 0.04 + idx * 0.04,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                  >
                    <Link
                      to={item.to}
                      aria-current={active ? 'page' : undefined}
                      onClick={() => setMobileMenuOpen(false)}
                      className={`block py-3 border-b border-black/[0.06] text-[28px] leading-[1.2] tracking-[-0.02em] font-semibold transition-colors ${
                        active ? 'text-[#0071e3]' : 'text-[#1d1d1f] hover:text-[#0071e3]'
                      }`}
                    >
                      {item.label}
                    </Link>
                  </motion.div>
                );
              })}
            </div>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="pt-8 space-y-4"
            >
              <Link
                to="/contact"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full inline-flex items-center justify-center rounded-full bg-[#0071e3] hover:bg-[#0077ed] text-white text-[17px] font-medium px-6 py-3.5 shadow-[0_4px_16px_rgba(0,113,227,0.22)] transition-all"
              >
                Start a Project
              </Link>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
