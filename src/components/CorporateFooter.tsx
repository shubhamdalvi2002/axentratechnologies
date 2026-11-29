import React from 'react';
import { Linkedin, Instagram, Mail } from 'lucide-react';
import { COMPANY } from '../data/company';
import { SERVICES } from '../data/services';
import { Link } from '../lib/router';
import { CompanyLogo } from './CompanyLogo';
import { Container } from './ui/Container';
import { Reveal } from './ui/Reveal';

export const CorporateFooter: React.FC = () => {
  return (
    <footer className="overflow-x-clip bg-[#f5f5f7] text-[#6e6e73] border-t border-black/[0.08]">
      <Container className="py-14 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-black/[0.08]">
          {/* Brand Summary */}
          <Reveal direction="left" className="md:col-span-4 space-y-4">
            <Link
              to="/"
              className="inline-block transition-opacity duration-150 hover:opacity-80"
              aria-label="Axentra Technologies Home"
            >
              <CompanyLogo size="sm" compactText />
            </Link>
            <p className="text-[13px] leading-[1.6] text-[#6e6e73] max-w-xs">
              {COMPANY.shortTagline}
            </p>
            <div className="space-y-1.5 pt-1 text-[13px]">
              <a
                href={`mailto:${COMPANY.email}`}
                className="group inline-flex items-center gap-2 text-[#1d1d1f] hover:text-[#0066cc] transition-colors"
              >
                <Mail
                  className="w-4 h-4 stroke-[1.5] transition-transform duration-200 group-hover:scale-110"
                  aria-hidden="true"
                />
                <span>{COMPANY.email}</span>
              </a>
              {COMPANY.phone && (
                <p className="text-[#6e6e73]">{COMPANY.phone}</p>
              )}
              {COMPANY.address && (
                <p className="text-[#6e6e73]">{COMPANY.address}</p>
              )}
            </div>
            <div className="flex items-center gap-3 pt-1">
              <a
                href={COMPANY.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Axentra Technologies on LinkedIn"
                className="w-8 h-8 rounded-full bg-white border border-black/[0.08] flex items-center justify-center text-[#1d1d1f] hover:text-[#0066cc] hover:border-black/20 hover:-translate-y-0.5 hover:shadow-sm transition-all duration-200"
              >
                <Linkedin className="w-4 h-4 stroke-[1.5]" aria-hidden="true" />
              </a>
              <a
                href={COMPANY.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Axentra Technologies on Instagram"
                className="w-8 h-8 rounded-full bg-white border border-black/[0.08] flex items-center justify-center text-[#1d1d1f] hover:text-[#0066cc] hover:border-black/20 hover:-translate-y-0.5 hover:shadow-sm transition-all duration-200"
              >
                <Instagram className="w-4 h-4 stroke-[1.5]" aria-hidden="true" />
              </a>
            </div>
          </Reveal>

          {/* Link Columns */}
          <div className="md:col-span-8 grid grid-cols-2 sm:grid-cols-4 gap-8 text-[12.5px]">
            <Reveal direction="up" delay={0.05} className="space-y-2.5">
              <h3 className="font-semibold text-[#1d1d1f] text-[12px] tracking-[0.01em]">
                Services
              </h3>
              <ul className="space-y-2">
                {SERVICES.slice(0, 4).map((s) => (
                  <li key={s.id}>
                    <Link
                      to={`/services/${s.slug}`}
                      className="inline-block hover:text-[#1d1d1f] hover:translate-x-0.5 hover:underline transition-all duration-150"
                    >
                      {s.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal direction="up" delay={0.1} className="space-y-2.5">
              <h3 className="font-semibold text-[#1d1d1f] text-[12px] tracking-[0.01em]">
                Solutions
              </h3>
              <ul className="space-y-2">
                {SERVICES.slice(4).map((s) => (
                  <li key={s.id}>
                    <Link
                      to={`/services/${s.slug}`}
                      className="inline-block hover:text-[#1d1d1f] hover:translate-x-0.5 hover:underline transition-all duration-150"
                    >
                      {s.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal direction="up" delay={0.15} className="space-y-2.5">
              <h3 className="font-semibold text-[#1d1d1f] text-[12px] tracking-[0.01em]">
                Company
              </h3>
              <ul className="space-y-2">
                <li>
                  <Link
                    to="/"
                    className="inline-block hover:text-[#1d1d1f] hover:translate-x-0.5 hover:underline transition-all duration-150"
                  >
                    Home
                  </Link>
                </li>
                <li>
                  <Link
                    to="/services"
                    className="inline-block hover:text-[#1d1d1f] hover:translate-x-0.5 hover:underline transition-all duration-150"
                  >
                    All Services
                  </Link>
                </li>
                <li>
                  <Link
                    to="/portfolio"
                    className="inline-block hover:text-[#1d1d1f] hover:translate-x-0.5 hover:underline transition-all duration-150"
                  >
                    Portfolio
                  </Link>
                </li>
                <li>
                  <Link
                    to="/about"
                    className="inline-block hover:text-[#1d1d1f] hover:translate-x-0.5 hover:underline transition-all duration-150"
                  >
                    About Us
                  </Link>
                </li>
                <li>
                  <Link
                    to="/contact"
                    className="inline-block hover:text-[#1d1d1f] hover:translate-x-0.5 hover:underline transition-all duration-150"
                  >
                    Start a Project
                  </Link>
                </li>
              </ul>
            </Reveal>

            <Reveal direction="up" delay={0.2} className="space-y-2.5">
              <h3 className="font-semibold text-[#1d1d1f] text-[12px] tracking-[0.01em]">
                Internships
              </h3>
              <ul className="space-y-2">
                <li>
                  <Link
                    to="/internships"
                    className="inline-block hover:text-[#1d1d1f] hover:translate-x-0.5 hover:underline transition-all duration-150"
                  >
                    Program Overview
                  </Link>
                </li>
                <li>
                  <Link
                    to="/internships/domains"
                    className="inline-block hover:text-[#1d1d1f] hover:translate-x-0.5 hover:underline transition-all duration-150"
                  >
                    Domain Tracks
                  </Link>
                </li>
                <li>
                  <Link
                    to="/internships/certificates"
                    className="inline-block hover:text-[#1d1d1f] hover:translate-x-0.5 hover:underline transition-all duration-150"
                  >
                    Verify Certificate
                  </Link>
                </li>
                <li>
                  <Link
                    to="/internships/how-it-works"
                    className="inline-block hover:text-[#1d1d1f] hover:translate-x-0.5 hover:underline transition-all duration-150"
                  >
                    How It Works
                  </Link>
                </li>
              </ul>
            </Reveal>
          </div>
        </div>

        {/* Bottom Copyright & Legal */}
        <Reveal direction="fade" delay={0.1}>
          <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-[12px] text-[#6e6e73]">
            <p>Copyright © {new Date().getFullYear()} {COMPANY.legalName} All rights reserved.</p>
            <div className="flex items-center gap-5">
              <Link to="/privacy" className="hover:text-[#1d1d1f] hover:underline transition-colors">
                Privacy Policy
              </Link>
              <span className="text-black/15" aria-hidden="true">|</span>
              <Link to="/terms" className="hover:text-[#1d1d1f] hover:underline transition-colors">
                Terms of Service
              </Link>
            </div>
          </div>
        </Reveal>
      </Container>
    </footer>
  );
};
