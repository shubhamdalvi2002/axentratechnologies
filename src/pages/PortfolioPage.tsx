import React from 'react';
import { ExternalLink, FolderKanban } from 'lucide-react';
import { PORTFOLIO_PROJECTS } from '../data/projects';
import { PageMeta } from '../components/PageMeta';
import { Container } from '../components/ui/Container';
import { Section } from '../components/ui/Section';
import { SectionHeading } from '../components/ui/SectionHeading';
import { Button } from '../components/ui/Button';
import { Reveal } from '../components/ui/Reveal';

export const PortfolioPage: React.FC = () => {
  return (
    <>
      <PageMeta
        title="Portfolio — Axentra Technologies"
        description="Explore software products, web platforms, mobile apps, and automation systems engineered by Axentra Technologies."
      />

      <Section variant="white" className="pt-16 pb-16 md:pt-24 md:pb-24">
        <Container>
          <Reveal>
            <SectionHeading
              eyebrow="Portfolio"
              title="Selected software work and engineering engagements."
              subtitle="A focused showcase of digital products, business systems, and custom applications."
              as="h1"
            />
          </Reveal>

          {PORTFOLIO_PROJECTS.length === 0 ? (
            <Reveal delay={0.1} className="mt-14">
              <div className="max-w-3xl mx-auto rounded-[28px] bg-[#f5f5f7] border border-black/[0.08] p-10 sm:p-16 text-center space-y-5">
                <div className="w-14 h-14 rounded-2xl bg-white border border-black/[0.08] flex items-center justify-center mx-auto">
                  <FolderKanban className="w-6 h-6 text-[#1d1d1f] stroke-[1.5]" aria-hidden="true" />
                </div>
                <h2 className="text-[24px] sm:text-[28px] font-semibold tracking-[-0.02em] text-[#1d1d1f]">
                  Our project showcase is being prepared
                </h2>
                <p className="text-[16px] leading-[1.6] text-[#6e6e73] max-w-xl mx-auto">
                  We are documenting verified project breakdowns and architectural highlights. Tell
                  us about your idea—we would be glad to discuss your goals and walk through how
                  our engineering team approaches similar builds.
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
          ) : (
            <div className="mt-14 grid grid-cols-1 md:grid-cols-2 gap-7">
              {PORTFOLIO_PROJECTS.map((project, idx) => (
                <Reveal key={project.id} delay={idx * 0.05}>
                  <article className="rounded-[24px] bg-[#f5f5f7] border border-black/[0.08] overflow-hidden flex flex-col justify-between h-full">
                    {project.imageUrl && (
                      <div className="h-56 bg-white border-b border-black/[0.06] overflow-hidden">
                        <img
                          src={project.imageUrl}
                          alt={project.title}
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover"
                        />
                      </div>
                    )}
                    <div className="p-8 space-y-4 flex-1 flex flex-col justify-between">
                      <div className="space-y-3">
                        <div className="text-[13px] text-[#6e6e73]">
                          <span>{project.category}</span>
                          {project.client && (
                            <>
                              <span aria-hidden="true"> · </span>
                              <span>{project.client}</span>
                            </>
                          )}
                          {project.year && (
                            <>
                              <span aria-hidden="true"> · </span>
                              <span>{project.year}</span>
                            </>
                          )}
                        </div>
                        <h2 className="text-[22px] font-semibold tracking-[-0.015em] text-[#1d1d1f]">
                          {project.title}
                        </h2>
                        <p className="text-[15px] leading-[1.6] text-[#6e6e73]">
                          {project.summary}
                        </p>
                        {project.deliverables.length > 0 && (
                          <ul className="pt-2 space-y-1.5 text-[14px] text-[#1d1d1f]">
                            {project.deliverables.map((item) => (
                              <li key={item}>· {item}</li>
                            ))}
                          </ul>
                        )}
                      </div>

                      <div className="pt-5 border-t border-black/[0.06] flex flex-wrap items-center justify-between gap-3">
                        <span className="text-[13px] text-[#6e6e73]">
                          {project.technologies.join(' · ')}
                        </span>
                        {project.liveUrl && (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-[14px] text-[#0066cc] hover:underline inline-flex items-center gap-1"
                          >
                            <span>Visit project</span>
                            <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                          </a>
                        )}
                      </div>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          )}
        </Container>
      </Section>
    </>
  );
};
