import React from 'react';
import { getTechLogo } from '../../utils/getTechLogo';
import { Reveal } from '../ui/Reveal';

export interface TechCategory {
  category: string;
  description: string;
  items: string[];
}

export const CORE_TECH_CATEGORIES: TechCategory[] = [
  {
    category: 'Frontend',
    description: 'Accessible, responsive web interfaces and component systems.',
    items: ['React', 'TypeScript', 'JavaScript', 'Tailwind CSS', 'HTML5 / CSS3', 'Figma'],
  },
  {
    category: 'Backend',
    description: 'Reliable APIs, business logic, and service architectures.',
    items: ['Node.js', 'Express', 'Java', 'Python', '.NET Core'],
  },
  {
    category: 'Mobile',
    description: 'Native and cross-platform experiences for Android and iOS.',
    items: ['Flutter', 'React Native', 'Android', 'iOS'],
  },
  {
    category: 'Database',
    description: 'Structured relational and document data storage at scale.',
    items: ['PostgreSQL', 'MongoDB', 'MySQL', 'SQL Server'],
  },
  {
    category: 'AI & ML',
    description: 'Intelligent automation, model pipelines, and data analytics.',
    items: ['Python', 'Machine Learning', 'AI Automation', 'Data Analytics'],
  },
  {
    category: 'Cloud / DevOps',
    description: 'Automated delivery pipelines, containers, and cloud hosting.',
    items: ['AWS', 'Google Cloud', 'Docker', 'CI/CD', 'Linux'],
  },
];

interface TechGridProps {
  categories?: TechCategory[];
  heading?: string;
  subheading?: string;
  className?: string;
}

export const TechGrid: React.FC<TechGridProps> = ({
  categories = CORE_TECH_CATEGORIES,
  heading = 'Core Technical Competencies',
  subheading = 'Structured engineering capabilities across every layer of modern software delivery.',
  className = '',
}) => {
  return (
    <div className={className}>
      {heading && (
        <Reveal direction="up" className="mb-8 flex flex-col sm:flex-row sm:items-end justify-between gap-3">
          <div>
            <h3 className="text-[22px] sm:text-[26px] font-semibold tracking-[-0.02em] text-[#1d1d1f]">
              {heading}
            </h3>
            {subheading && (
              <p className="mt-1.5 text-[15px] text-[#6e6e73] max-w-2xl">
                {subheading}
              </p>
            )}
          </div>
        </Reveal>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {categories.map((group, idx) => {
          const direction =
            idx % 3 === 0 ? 'left' : idx % 3 === 1 ? 'up' : 'right';

          return (
            <Reveal key={group.category} direction={direction} delay={idx * 0.05} className="h-full">
              <div className="rounded-[24px] bg-white border border-black/[0.08] hover:border-black/[0.16] shadow-[0_4px_24px_rgba(0,0,0,0.03)] hover:shadow-[0_12px_34px_rgba(0,0,0,0.06)] hover:-translate-y-1 transition-all duration-300 ease-out p-7 h-full flex flex-col justify-between">
                <div>
                  <div className="pb-4 mb-5 border-b border-black/[0.06]">
                    <h4 className="text-[18px] font-semibold tracking-[-0.015em] text-[#1d1d1f]">
                      {group.category}
                    </h4>
                    <p className="mt-1 text-[13.5px] leading-[1.5] text-[#6e6e73]">
                      {group.description}
                    </p>
                  </div>

                  <ul className="grid grid-cols-2 gap-x-4 gap-y-3.5">
                    {group.items.map((techName) => {
                      const tech = getTechLogo(techName);
                      return (
                        <li
                          key={`${group.category}-${techName}`}
                          className="group/item flex items-center gap-2.5 text-[14px] font-medium text-[#1d1d1f]"
                        >
                          <span
                            className="w-8 h-8 rounded-xl bg-[#f5f5f7] border border-black/[0.06] flex items-center justify-center shrink-0 transition-transform duration-200 group-hover/item:scale-110 group-hover/item:border-black/[0.14]"
                            aria-hidden="true"
                          >
                            {tech.icon}
                          </span>
                          <span className="truncate transition-colors duration-150 group-hover/item:text-[#0066cc]">
                            {techName}
                          </span>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              </div>
            </Reveal>
          );
        })}
      </div>
    </div>
  );
};
