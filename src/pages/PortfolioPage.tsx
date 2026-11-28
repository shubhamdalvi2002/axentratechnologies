import React from 'react';
import { FolderKanban, Layers } from 'lucide-react';
import { PORTFOLIO_PROJECTS } from '../data/projects';
import { PageMeta } from '../components/PageMeta';
import { Container } from '../components/ui/Container';
import { Section } from '../components/ui/Section';
import { SectionHeading } from '../components/ui/SectionHeading';
import { Button } from '../components/ui/Button';
import { Reveal } from '../components/ui/Reveal';
import { ProjectGallery } from '../components/portfolio/ProjectGallery';

export const PortfolioPage: React.FC = () => {
  return (
    <>
      <PageMeta
        title="Our Work & Portfolio — Axentra Technologies"
        description="Explore completed software systems engineered by Axentra Technologies, including the Family Chicken Shop (FCS) multi-shop POS, billing, and reporting platform."
      />

      {/* Page Header */}
      <Section variant="white" className="pt-16 pb-12 md:pt-24 md:pb-16">
        <Container>
          <Reveal>
            <SectionHeading
              eyebrow="Our Work"
              title="Real software built for everyday business operations."
              subtitle="Explore completed platforms engineered by Axentra Technologies—shown through actual application screens across admin and operational workflows."
              as="h1"
            />
          </Reveal>
        </Container>
      </Section>

      {PORTFOLIO_PROJECTS.length === 0 ? (
        <Section variant="white" className="pt-0 pb-24">
          <Container>
            <Reveal delay={0.1}>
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
        PORTFOLIO_PROJECTS.map((project, index) => (
          <Section
            key={project.id}
            id={project.slug}
            variant={index % 2 === 0 ? 'white' : 'alt'}
            className="pt-4 pb-20 md:pb-28"
          >
            <Container>
              {/* Project Overview Header Card */}
              <Reveal>
                <div className="rounded-[28px] bg-[#f5f5f7] border border-black/[0.08] p-7 sm:p-10 mb-10">
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                    <div className="lg:col-span-7 space-y-4">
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
                    </div>

                    <div className="lg:col-span-5 lg:border-l lg:border-black/[0.08] lg:pl-8 space-y-3">
                      <div className="inline-flex items-center gap-2 text-[12.5px] font-medium text-[#1d1d1f]">
                        <Layers className="w-4 h-4 text-[#0071e3] stroke-[1.75]" aria-hidden="true" />
                        <span>Core Modules Included</span>
                      </div>
                      <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2 text-[14px] text-[#1d1d1f]">
                        {project.modules.map((mod) => (
                          <li key={mod} className="flex items-center gap-2">
                            <span
                              className="w-1.5 h-1.5 rounded-full bg-[#0071e3] shrink-0"
                              aria-hidden="true"
                            />
                            <span>{mod}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </Reveal>

              {/* Organized Project Screenshot Gallery */}
              <Reveal delay={0.05}>
                <ProjectGallery
                  screenshots={project.screenshots}
                  projectTitle={project.title}
                />
              </Reveal>
            </Container>
          </Section>
        ))
      )}

      {/* Bottom CTA Band */}
      <Section variant="alt">
        <Container size="narrow">
          <Reveal className="text-center space-y-5">
            <SectionHeading
              eyebrow="Start a Project"
              title="Need a custom web or business system for your company?"
              subtitle="Tell us about your operational workflow and requirements. We will outline a clear architecture and timeline."
            />
            <div className="pt-2 flex flex-wrap items-center justify-center gap-5">
              <Button to="/contact" variant="primary" size="lg">
                Start Your Project
              </Button>
              <Button to="/services" variant="link" size="lg">
                Explore Our Services
              </Button>
            </div>
          </Reveal>
        </Container>
      </Section>
    </>
  );
};
