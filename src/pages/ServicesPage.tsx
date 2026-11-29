import React, { useEffect } from 'react';
import { Check } from 'lucide-react';
import { LayoutGroup, motion, useReducedMotion } from 'motion/react';
import { SERVICES, ServiceItem } from '../data/services';
import { PageMeta } from '../components/PageMeta';
import { Container } from '../components/ui/Container';
import { Section } from '../components/ui/Section';
import { SectionHeading } from '../components/ui/SectionHeading';
import { Button } from '../components/ui/Button';
import { Reveal } from '../components/ui/Reveal';
import { ServiceIcon } from '../components/ui/ServiceIcon';
import { SpotlightCard } from '../components/motion/MotionPrimitives';
import { Link } from '../lib/router';

interface ServicesPageProps {
  selectedSlug?: string;
}

export const ServicesPage: React.FC<ServicesPageProps> = ({ selectedSlug }) => {
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    if (!selectedSlug) return;
    const el = document.getElementById(`service-${selectedSlug}`);
    if (el) {
      const y = el.getBoundingClientRect().top + window.scrollY - 72;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  }, [selectedSlug]);

  const activeService: ServiceItem | undefined = selectedSlug
    ? SERVICES.find((s) => s.slug === selectedSlug)
    : undefined;

  return (
    <>
      <PageMeta
        title={
          activeService
            ? `${activeService.title} — Axentra Technologies`
            : 'Services — Axentra Technologies'
        }
        description={
          activeService
            ? activeService.description
            : 'Custom software development, web & mobile applications, AI automation, ERP/CRM systems, UI/UX design, cloud infrastructure, and IT consulting.'
        }
      />

      {/* Page Hero */}
      <Section variant="white" className="pt-16 pb-14 md:pt-24 md:pb-20 border-b border-black/[0.08]">
        <Container>
          <Reveal direction="fade" immediate>
            <SectionHeading
              eyebrow="Capabilities & Services"
              title="Technology built for real operational needs."
              subtitle="From custom software and digital transformation to mobile products, AI workflows, and cloud infrastructure—explore how we help organizations ship dependable systems."
              as="h1"
              wordReveal
              immediate
            />
          </Reveal>

          {/* Quick Jump Anchors */}
          <Reveal direction="up" immediate delay={0.14} className="mt-10">
            <LayoutGroup id="services-quick-jump">
              <div className="flex flex-wrap items-center justify-center gap-2">
                {SERVICES.map((service) => {
                  const isSelected = selectedSlug === service.slug;
                  return (
                    <Link
                      key={service.id}
                      to={`/services/${service.slug}`}
                      className={`relative px-3.5 py-1.5 rounded-full text-[13px] whitespace-nowrap transition-colors duration-200 border ${
                        isSelected
                          ? 'text-white border-[#1d1d1f]'
                          : 'bg-[#f5f5f7] text-[#1d1d1f] border-black/[0.06] hover:bg-[#e8e8ed]'
                      }`}
                    >
                      {isSelected && (
                        <motion.span
                          layoutId={prefersReduced ? undefined : 'services-jump-pill'}
                          transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                          className="absolute inset-0 rounded-full bg-[#1d1d1f] shadow-sm"
                          aria-hidden="true"
                        />
                      )}
                      <span className="relative z-10">{service.title}</span>
                    </Link>
                  );
                })}
              </div>
            </LayoutGroup>
          </Reveal>
        </Container>
      </Section>

      {/* Detailed Service Sections */}
      <div>
        {SERVICES.map((service, index) => {
          const isAlt = index % 2 === 1;
          const isHighlighted = selectedSlug === service.slug;

          return (
            <Section
              key={service.id}
              id={`service-${service.slug}`}
              variant={isAlt ? 'alt' : 'white'}
              compact
              className={isHighlighted ? 'ring-1 ring-inset ring-[#0071e3]/20' : ''}
            >
              <Container>
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
                  {/* Left Column: Summary & CTA */}
                  <Reveal direction="left" className="lg:col-span-5 space-y-5">
                    <div className="flex items-center gap-3">
                      <div className="w-11 h-11 rounded-2xl bg-black/[0.05] flex items-center justify-center shrink-0 transition-transform duration-300 hover:scale-105">
                        <ServiceIcon icon={service.icon} className="w-5 h-5 text-[#1d1d1f]" />
                      </div>
                      <span className="text-[13px] font-medium text-[#6e6e73] tabular-nums">
                        0{index + 1}
                      </span>
                    </div>

                    <h2 className="text-[28px] sm:text-[34px] font-semibold tracking-[-0.02em] leading-[1.12] text-[#1d1d1f]">
                      {service.title}
                    </h2>

                    <p className="text-[16px] leading-[1.6] text-[#6e6e73]">
                      {service.description}
                    </p>

                    <div className="pt-2">
                      <Button
                        to={`/contact?service=${encodeURIComponent(service.slug)}`}
                        variant="primary"
                        showChevron
                      >
                        Discuss a Project
                      </Button>
                    </div>
                  </Reveal>

                  {/* Right Column: Benefits, Deliverables, Technologies */}
                  <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <Reveal direction="up" delay={0.05} className="h-full">
                      <SpotlightCard className="rounded-[24px] h-full">
                        <div
                          className={`relative z-10 rounded-[24px] p-7 border border-black/[0.08] hover:border-[#0071e3]/25 hover:shadow-[0_12px_34px_rgba(0,0,0,0.05)] hover:-translate-y-0.5 transition-all duration-300 h-full ${
                            isAlt ? 'bg-white' : 'bg-[#f5f5f7]'
                          }`}
                        >
                          <h3 className="text-[15px] font-semibold text-[#1d1d1f] mb-4">
                            Business Benefits
                          </h3>
                          <ul className="space-y-3 text-[14px] leading-[1.55] text-[#6e6e73]">
                            {service.benefits.map((benefit) => (
                              <li key={benefit} className="flex items-start gap-2.5">
                                <Check
                                  className="w-4 h-4 text-[#0071e3] shrink-0 mt-0.5 stroke-[2]"
                                  aria-hidden="true"
                                />
                                <span>{benefit}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </SpotlightCard>
                    </Reveal>

                    <Reveal direction="right" delay={0.1} className="h-full">
                      <SpotlightCard className="rounded-[24px] h-full">
                        <div
                          className={`relative z-10 rounded-[24px] p-7 border border-black/[0.08] hover:border-[#0071e3]/25 hover:shadow-[0_12px_34px_rgba(0,0,0,0.05)] hover:-translate-y-0.5 transition-all duration-300 h-full ${
                            isAlt ? 'bg-white' : 'bg-[#f5f5f7]'
                          }`}
                        >
                          <h3 className="text-[15px] font-semibold text-[#1d1d1f] mb-4">
                            What We Deliver
                          </h3>
                          <ul className="space-y-3 text-[14px] leading-[1.55] text-[#6e6e73]">
                            {service.deliverables.map((item) => (
                              <li key={item} className="flex items-start gap-2.5">
                                <span
                                  className="w-1.5 h-1.5 rounded-full bg-[#1d1d1f] shrink-0 mt-2"
                                  aria-hidden="true"
                                />
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </SpotlightCard>
                    </Reveal>

                    <Reveal direction="fade" delay={0.14} className="sm:col-span-2">
                      <div
                        className={`rounded-[20px] px-7 py-5 border border-black/[0.08] ${
                          isAlt ? 'bg-white' : 'bg-[#f5f5f7]'
                        }`}
                      >
                        <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-[13px]">
                          <span className="font-semibold text-[#1d1d1f]">
                            Relevant Technologies:
                          </span>
                          <span className="text-[#6e6e73]">
                            {service.technologies.join(' · ')}
                          </span>
                        </div>
                      </div>
                    </Reveal>
                  </div>
                </div>
              </Container>
            </Section>
          );
        })}
      </div>

      {/* Bottom CTA */}
      <Section variant="dark" compact>
        <Container size="narrow">
          <Reveal direction="scale" className="text-center space-y-6">
            <SectionHeading
              eyebrow="Need a Tailored Scope?"
              title="Combine engineering, design, and AI in one delivery team."
              subtitle="Tell us what you are building and we will recommend an architecture and timeline that fits."
              dark
            />
            <Button to="/contact" variant="primary" size="lg">
              Start Your Project
            </Button>
          </Reveal>
        </Container>
      </Section>
    </>
  );
};
