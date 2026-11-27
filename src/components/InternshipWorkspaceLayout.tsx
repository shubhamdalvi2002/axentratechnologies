import React from 'react';
import { Link, useRouter } from '../lib/router';
import { AuroraBackground } from './AuroraBackground';
import { ArrowLeft, BookOpen, Compass, Award, HelpCircle } from 'lucide-react';

interface InternshipWorkspaceLayoutProps {
  children: React.ReactNode;
}

export const InternshipWorkspaceLayout: React.FC<InternshipWorkspaceLayoutProps> = ({
  children,
}) => {
  const { pathname } = useRouter();

  const subNav = [
    { to: '/internships', label: 'Overview', icon: BookOpen, exact: true },
    { to: '/internships/domains', label: 'Domain Tracks', icon: Compass },
    { to: '/internships/certificates', label: 'Verify Certificates', icon: Award },
    { to: '/internships/how-it-works', label: 'How It Works', icon: HelpCircle },
  ];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans antialiased selection:bg-indigo-600 selection:text-white relative">
      <AuroraBackground />

      {/* Lightweight Internship Sub-Navigation */}
      <div className="relative z-20 bg-white/95 backdrop-blur-md border-b border-slate-200/80">
        <div className="max-w-[1160px] mx-auto px-4 md:px-6 h-12 flex items-center justify-between gap-4 overflow-x-auto no-scrollbar">
          <div className="flex items-center gap-1.5 sm:gap-2">
            {subNav.map((item) => {
              const Icon = item.icon;
              const active = item.exact
                ? pathname === item.to
                : pathname === item.to || pathname.startsWith(`${item.to}/`);
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  aria-current={active ? 'page' : undefined}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 transition-colors ${
                    active
                      ? 'bg-indigo-600 text-white shadow-2xs'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </div>

          <Link
            to="/"
            className="hidden sm:inline-flex items-center gap-1 text-xs font-medium text-slate-500 hover:text-slate-900 whitespace-nowrap shrink-0 transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Axentra Corporate</span>
          </Link>
        </div>
      </div>

      {/* Unchanged Internship Content Area */}
      <div className="relative z-10">{children}</div>
    </div>
  );
};
