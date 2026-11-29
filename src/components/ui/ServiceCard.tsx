import React from 'react';
import { ChevronRight } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { ServiceItem } from '../../data/services';
import { Link } from '../../lib/router';
import { ServiceIcon } from './ServiceIcon';
import { SpotlightCard, PREMIUM_EASE } from '../motion/MotionPrimitives';

interface ServiceCardProps {
  service: ServiceItem;
  surface?: 'white' | 'alt';
}

export const ServiceCard: React.FC<ServiceCardProps> = ({
  service,
  surface = 'white',
}) => {
  const prefersReduced = useReducedMotion();
  const bgClass = surface === 'alt' ? 'bg-[#f5f5f7]' : 'bg-white';

  return (
    <motion.div
      whileHover={prefersReduced ? undefined : { y: -6 }}
      transition={{ duration: 0.28, ease: PREMIUM_EASE }}
      className="h-full"
    >
      <SpotlightCard className="rounded-[24px] h-full">
        <Link
          to={`/services/${service.slug}`}
          className={`group relative overflow-hidden rounded-[24px] p-7 sm:p-8 ${bgClass} border border-black/[0.08] hover:border-[#0071e3]/30 shadow-[0_4px_24px_rgba(0,0,0,0.03)] hover:shadow-[0_18px_42px_rgba(0,0,0,0.08)] transition-all duration-300 ease-out flex flex-col justify-between h-full`}
        >
          <div className="relative z-10">
            <div className="w-11 h-11 rounded-2xl bg-black/[0.04] group-hover:bg-[#0071e3] flex items-center justify-center mb-6 transition-all duration-300 ease-out group-hover:scale-110 group-hover:-rotate-3 group-hover:shadow-[0_6px_18px_rgba(0,113,227,0.28)]">
              <ServiceIcon
                icon={service.icon}
                className="w-5 h-5 text-[#1d1d1f] group-hover:text-white transition-colors duration-300"
              />
            </div>
            <h3 className="text-[20px] font-semibold tracking-[-0.015em] text-[#1d1d1f] mb-2.5 group-hover:text-[#000000] transition-colors">
              {service.title}
            </h3>
            <p className="text-[15px] leading-[1.5] text-[#6e6e73]">
              {service.shortDescription}
            </p>
          </div>

          <div className="relative z-10 mt-6 pt-4 border-t border-black/[0.06] group-hover:border-black/[0.12] flex items-center justify-between transition-colors">
            <span className="text-[14px] font-medium text-[#0066cc] inline-flex items-center gap-1">
              <span>Learn more</span>
              <ChevronRight
                className="w-4 h-4 stroke-[1.75] transition-transform duration-200 ease-out group-hover:translate-x-1.5"
                aria-hidden="true"
              />
            </span>
          </div>
        </Link>
      </SpotlightCard>
    </motion.div>
  );
};
