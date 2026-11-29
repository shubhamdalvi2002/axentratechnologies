import React from 'react';
import { ExternalLink, FolderKanban, Layers } from 'lucide-react';
import { PORTFOLIO_PROJECTS } from '../data/projects';
import { PageMeta } from '../components/PageMeta';
import { Container } from '../components/ui/Container';
import { Section } from '../components/ui/Section';
import { SectionHeading } from '../components/ui/SectionHeading';
import { Button } from '../components/ui/Button';
import { Reveal, RevealGroup, RevealItem } from '../components/ui/Reveal';
import { SpotlightCard } from '../components/motion/MotionPrimitives';
import { ProjectGallery } from '../components/portfolio/ProjectGallery';

export const PortfolioPage: React.FC = () => {
  return (
    <>
      <PageMeta
        title="Our Work & Portfolio — Axentra Technologies"
        description="Explore completed software systems engineered by Axentra Technologies, including Family Chicken Shop (FCS) and Finnaura Capital."
      />

      {/* Page Header */}
      <Section variant="white" className="pt-16 pb-12 md:pt-24 md:pb-16 border-b border-black/[0.08]">
        <Container>
          <Reveal direction="fade" immediate>
            <SectionHeading
              eyebrow="Our Work"
              title="Real software built for everyday business operations."
              subtitle="Explore completed platforms engineered by Axentra Technologies—shown through actual application screens across client builds."
              as="h1"
              wordReveal
              immediate
            />
          </Reveal>
        </Container>
      </Section>

      {PORTFOLIO_PROJECTS.length === 0 ? (
        <Section variant="white" className="pt-12 pb-24">
          <Container>
            <Reveal direction="scale" delay={0.1}>
              <div className="max-w-3xl mx-auto rounded-[28px] bg-[#f5f5f7] border border-black/[0.08] p-10 sm:p-16 text-center space-y-5">
                <div className="w-14 h-14 rounded-2xl bg-white border border-black/[0.08] flex items-center justify-center mx-auto">
                  <FolderKanban className="w-6 h-6 text-[#1d1d1f] stroke-[1.5]" aria-hidden="true" />
                </div>
                <h2 className="text-[24px] sm:text-[28px] font-semibold tracking-[-0.02em] text-[#1d1d1f]">
                  Our project showcase is being prepared
                </h2>
                <p className="text-[16px] leading-[1.6] text-[#6e6e73] max-w-xl mx-auto">
                  We are documenting verified project breakdowns and architectural highlights.
                </p>
                <div className="pt-3 flex flex-wrap items-center justify-center gap-5">
                  <Button to="/contact" variant="primary" size="lg">
                    Tell Us About Your Idea
                  </Button>
                  <Button to="/services" variant="link" size="lg">
                    Explore Our Services
                  </Button>
                </div>
              </div>
            </Reveal>
          </Container>
        </Section>
      ) : (
        PORTFOLIO_PROJECTS.map((project, index) => {
          const isAltSection = index % 2 === 1;
          const cardSurface = isAltSection ? 'white' : 'alt';
          const overviewCardBg = isAltSection ? 'bg-white' : 'bg-[#f5f5f7]';

          return (
            <Section
              key={project.id}
              id={project.slug}
              variant={isAltSection ? 'alt' : 'white'}
              className="py-16 md:py-24"
            >
              <Container>
                {/* Project Overview Header Card */}
                <SpotlightCard
                  className={`rounded-[28px] ${overviewCardBg} border border-black/[0.08] hover:border-black/[0.14] transition-colors duration-300 mb-10`}
                >
                  <div className="relative z-10 p-7 sm:p-10">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                      <Reveal
                        direction="left"
                        immediate={index === 0}
                        delay={0.08}
                        className="lg:col-span-7 space-y-4"
                      >
                        <div className="flex flex-wrap items-center gap-2 text-[13px] text-[#6e6e73]">
                          <span className="font-medium text-[#0066cc]">
                            {project.category}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span>{project.screenshots.length} Application Screens</span>
                        </div>

                        <h2 className="text-[26px] sm:text-[34px] font-semibold tracking-[-0.025em] leading-[1.12] text-[#1d1d1f]">
                          {project.title}
                        </h2>

                        <p className="text-[16px] leading-[1.6] text-[#6e6e73]">
                          {project.summary}
                        </p>

                        {project.liveUrl && (
                          <div className="pt-1">
                            <a
                              href={project.liveUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="group inline-flex items-center gap-1.5 text-[14.5px] font-medium text-[#0066cc] hover:underline"
                            >
                              <span>Visit Live Website</span>
                              <ExternalLink
                                className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                                aria-hidden="true"
                              />
                            </a>
                          </div>
                        )}
                      </Reveal>

                      <Reveal
                        direction="right"
                        immediate={index === 0}
                        delay={0.14}
                        className="lg:col-span-5 lg:border-l lg:border-black/[0.08] lg:pl-8 space-y-3"
                      >
                        <div className="inline-flex items-center gap-2 text-[12.5px] font-medium text-[#1d1d1f]">
                          <Layers className="w-4 h-4 text-[#0071e3] stroke-[1.75]" aria-hidden="true" />
                          <span>Core Modules Included</span>
                        </div>
                        <RevealGroup
                          stagger={0.04}
                          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2 text-[14px] text-[#1d1d1f]"
                        >
                          {project.modules.map((mod) => (
                            <RevealItem key={mod} direction="left" distance={12}>
                              <div className="flex items-center gap-2">
                                <span
                                  className="w-1.5 h-1.5 rounded-full bg-[#0071e3] shrink-0"
                                  aria-hidden="true"
                                />
                                <span>{mod}</span>
                              </div>
                            </RevealItem>
                          ))}
                        </RevealGroup>
                      </Reveal>
                    </div>
                  </div>
                </SpotlightCard>

                {/* Organized Project Screenshot Gallery */}
                <ProjectGallery
                  screenshots={project.screenshots}
                  projectTitle={project.title}
                  cardSurface={cardSurface}
                />
              </Container>
            </Section>
          );
        })
      )}

      {/* Bottom CTA Band */}
      <Section variant={PORTFOLIO_PROJECTS.length % 2 === 1 ? 'alt' : 'white'}>
        <Container size="narrow">
          <div className="text-center space-y-5">
            <Reveal direction="scale">
              <SectionHeading
                eyebrow="Start a Project"
                title="Need a custom web or business system for your company?"
                subtitle="Tell us about your operational workflow and requirements. We will outline a clear architecture and timeline."
              />
            </Reveal>
            <div className="pt-2 flex flex-wrap items-center justify-center gap-5">
              <Reveal direction="up" delay={0.08}>
                <Button to="/contact" variant="primary" size="lg">
                  Start Your Project
                </Button>
              </Reveal>
              <Reveal direction="up" delay={0.14}>
                <Button to="/services" variant="link" size="lg">
                  Explore Our Services
                </Button>
              </Reveal>
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
};
