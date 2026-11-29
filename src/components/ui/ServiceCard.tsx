import React from 'react';
import { ChevronRight } from 'lucide-react';
import { ServiceItem } from '../../data/services';
import { Link } from '../../lib/router';
import { ServiceIcon } from './ServiceIcon';

interface ServiceCardProps {
  service: ServiceItem;
  surface?: 'white' | 'alt';
}

export const ServiceCard: React.FC<ServiceCardProps> = ({
  service,
  surface = 'white',
}) => {
  const bgClass = surface === 'alt' ? 'bg-[#f5f5f7]' : 'bg-white';

  return (
    <Link
      to={`/services/${service.slug}`}
      className={`group block rounded-[24px] p-7 sm:p-8 ${bgClass} border border-black/[0.08] hover:border-black/[0.16] shadow-[0_4px_24px_rgba(0,0,0,0.03)] hover:shadow-[0_14px_36px_rgba(0,0,0,0.07)] hover:-translate-y-1 transition-all duration-300 ease-out flex flex-col justify-between h-full`}
    >
      <div>
        <div className="w-11 h-11 rounded-2xl bg-black/[0.04] group-hover:bg-[#0071e3]/10 flex items-center justify-center mb-6 transition-all duration-300 group-hover:scale-105">
          <ServiceIcon
            icon={service.icon}
            className="w-5 h-5 text-[#1d1d1f] group-hover:text-[#0071e3] transition-colors duration-300"
          />
        </div>
        <h3 className="text-[20px] font-semibold tracking-[-0.015em] text-[#1d1d1f] mb-2.5 group-hover:text-[#000000] transition-colors">
          {service.title}
        </h3>
        <p className="text-[15px] leading-[1.5] text-[#6e6e73]">
          {service.shortDescription}
        </p>
      </div>

      <div className="mt-6 pt-4 border-t border-black/[0.06] flex items-center justify-between">
        <span className="text-[14px] font-normal text-[#0066cc] group-hover:underline inline-flex items-center gap-0.5">
          <span>Learn more</span>
          <ChevronRight
            className="w-4 h-4 stroke-[1.75] transition-transform duration-200 ease-out group-hover:translate-x-1"
            aria-hidden="true"
          />
        </span>
      </div>
    </Link>
  );
};
