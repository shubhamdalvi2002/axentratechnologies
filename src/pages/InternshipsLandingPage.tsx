import React from 'react';
import {
  Clock,
  Award,
  Code2,
  Sparkles,
  ExternalLink,
  ArrowRight,
} from 'lucide-react';
import { COMPANY } from '../data/company';
import { INITIAL_DOMAINS } from '../data/mockData';
import { PageMeta } from '../components/PageMeta';
import { Container } from '../components/ui/Container';
import { Section } from '../components/ui/Section';
import { SectionHeading } from '../components/ui/SectionHeading';
import { Button } from '../components/ui/Button';
import { Reveal, RevealGroup, RevealItem } from '../components/ui/Reveal';
import { WordReveal, SpotlightCard } from '../components/motion/MotionPrimitives';
import { Link } from '../lib/router';

const DURATIONS = [
  {
    duration: '4 Weeks',
    label: '1 Month Track',
    status: 'Temporarily paused',
    active: false,
    description: 'Fast-paced intensive track covering core deliverables.',
  },
  {
    duration: '6 Weeks',
    label: '1.5 Month Track',
    status: 'Temporarily paused',
    active: false,
    description: 'Academic credit track structured around university timelines.',
  },
  {
    duration: '3 Months',
    label: '3 Month Track',
    status: 'Active',
    active: true,
    description: 'Deep-dive domain mastery with 5 capstone deliverables and certification.',
  },
  {
    duration: '6 Months',
    label: '6 Month Track',
    status: 'Active',
    active: true,
    description: 'Extended architecture practice, Letter of Recommendation, and certification.',
  },
];

const HOW_IT_WORKS_STEPS = [
  {
    num: '01',
    title: 'Pick a Domain Track',
    desc: 'Browse our specialized engineering, data, design, and cloud tracks inside the domain catalog.',
  },
  {
    num: '02',
    title: 'Receive Real Deliverables',
    desc: 'Work from structured project specifications and starter templates rather than passive videos.',
  },
  {
    num: '03',
    title: 'Build & Submit Code',
    desc: 'Complete assignments locally or on GitHub, submit your solution, and review AI-assisted feedback.',
  },
  {
    num: '04',
    title: 'Verify Your Certificate',
    desc: 'Earn a unique verification ID that employers or institutions can look up online.',
  },
];

const FAQS = [
  {
    q: 'Which internship durations are currently open for applications?',
    a: 'Our 3 Months and 6 Months virtual internship tracks are currently active and open via the official application form. The 4 Weeks and 6 Weeks durations are temporarily paused.',
  },
  {
    q: 'How do task submissions and feedback work?',
    a: 'Inside each domain workspace, you can inspect task requirements, submit your repository or solution notes, and track progress in your browser workspace alongside AI-assisted feedback.',
  },
  {
    q: 'How can someone verify an Axentra internship certificate?',
    a: 'Every issued certificate carries a unique verification code (such as AXT-2026-JFS-0142) that can be verified anytime on the Certificate Verification page.',
  },
];

export const InternshipsLandingPage: React.FC = () => {
  const featuredDomains = INITIAL_DOMAINS.filter((d) => d.popular).slice(0, 8);

  return (
    <>
      <PageMeta
        title="Internship Program — Axentra Technologies"
        description="Explore Axentra Technologies' virtual internship and experiential learning program across web, software, data, AI, and cloud tracks."
      />

      {/* Hero */}
      <Section variant="white" className="pt-16 pb-20 md:pt-24 md:pb-24 border-b border-black/[0.08]">
        <Container>
          <div className="max-w-3xl mx-auto text-center space-y-5">
            <Reveal direction="down" immediate delay={0.04} distance={14}>
              <p className="text-[13px] font-medium text-[#6e6e73]">
                Axentra Experiential Learning Program
              </p>
            </Reveal>

            <WordReveal
              text="Virtual internships built around real engineering tasks."
              as="h1"
              immediate
              delay={0.08}
              stagger={0.045}
              className="text-[clamp(2.25rem,5vw,4.25rem)] font-semibold tracking-[-0.03em] leading-[1.06] text-[#1d1d1f] [text-wrap:balance]"
            />

            <Reveal direction="up" immediate delay={0.24} distance={14}>
              <p className="text-[18px] leading-[1.55] text-[#6e6e73] max-w-2xl mx-auto">
                Designed for engineering and technology students ready to practice real-world
                deliverables, structured submissions, and verifiable credentials.
              </p>
            </Reveal>

            <div className="pt-4 flex flex-wrap items-center justify-center gap-4">
              <Reveal direction="up" immediate delay={0.3}>
                <Button
                  href={COMPANY.internshipFormUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="primary"
                  size="lg"
                >
                  Apply Now (3 & 6 Months)
                </Button>
              </Reveal>
              <Reveal direction="up" immediate delay={0.36}>
                <Button to="/internships/domains" variant="link" size="lg">
                  Browse Domain Tracks
                </Button>
              </Reveal>
            </div>
          </div>
        </Container>
      </Section>

      {/* Durations */}
      <Section variant="alt">
        <Container>
          <Reveal direction="up">
            <SectionHeading
              eyebrow="Program Durations"
              title="Current enrollment options."
              subtitle="Applications are open for 3-month and 6-month tracks. Shorter 4-week and 6-week tracks are temporarily paused."
            />
          </Reveal>

          <RevealGroup stagger={0.06} className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {DURATIONS.map((plan) => (
              <RevealItem key={plan.duration} direction="up" className="h-full">
                {plan.active ? (
                  <SpotlightCard className="rounded-[24px] h-full">
                    <div className="relative z-10 rounded-[24px] p-7 border bg-white border-black/[0.1] hover:border-[#0071e3]/30 shadow-[0_4px_24px_rgba(0,0,0,0.04)] hover:shadow-[0_14px_36px_rgba(0,0,0,0.08)] hover:-translate-y-1 transition-all duration-300 h-full flex flex-col justify-between">
                      <div>
                        <div className="flex items-center justify-between gap-2 text-[12px] text-[#6e6e73] mb-3">
                          <span>{plan.label}</span>
                          <span className="font-medium text-[#0066cc]">{plan.status}</span>
                        </div>
                        <h3 className="text-[22px] font-semibold tracking-[-0.015em] text-[#1d1d1f]">
                          {plan.duration}
                        </h3>
                        <p className="mt-2.5 text-[14px] leading-[1.55] text-[#6e6e73]">
                          {plan.description}
                        </p>
                      </div>

                      <div className="mt-6 pt-4 border-t border-black/[0.06]">
                        <a
                          href={COMPANY.internshipFormUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group inline-flex items-center gap-1.5 text-[14px] font-medium text-[#0066cc] hover:underline"
                        >
                          <span>Apply via Form</span>
                          <ExternalLink
                            className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                            aria-hidden="true"
                          />
                        </a>
                      </div>
                    </div>
                  </SpotlightCard>
                ) : (
                  <div className="rounded-[24px] p-7 border h-full flex flex-col justify-between bg-white/60 border-black/[0.06] opacity-75">
                    <div>
                      <div className="flex items-center justify-between gap-2 text-[12px] text-[#6e6e73] mb-3">
                        <span>{plan.label}</span>
                        <span className="font-medium text-[#6e6e73]">{plan.status}</span>
                      </div>
                      <h3 className="text-[22px] font-semibold tracking-[-0.015em] text-[#1d1d1f]">
                        {plan.duration}
                      </h3>
                      <p className="mt-2.5 text-[14px] leading-[1.55] text-[#6e6e73]">
                        {plan.description}
                      </p>
                    </div>

                    <div className="mt-6 pt-4 border-t border-black/[0.06]">
                      <span className="text-[13px] text-[#6e6e73]">Temporarily paused</span>
                    </div>
                  </div>
                )}
              </RevealItem>
            ))}
          </RevealGroup>
        </Container>
      </Section>

      {/* Available Domains Preview */}
      <Section variant="white">
        <Container>
          <Reveal direction="up">
            <SectionHeading
              eyebrow="Specialized Tracks"
              title="Explore domain tracks across software, data, core, and cloud."
              subtitle="Inspect starter tasks, technology stacks, and requirements inside each track workspace."
            />
          </Reveal>

          <RevealGroup stagger={0.045} className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {featuredDomains.map((domain) => (
              <RevealItem key={domain.id} direction="up" className="h-full">
                <SpotlightCard className="rounded-[20px] h-full">
                  <Link
                    to={`/internships/domains/${domain.id}`}
                    className="relative z-10 block rounded-[20px] bg-[#f5f5f7] border border-black/[0.08] hover:border-[#0071e3]/25 hover:bg-white hover:shadow-[0_12px_32px_rgba(0,0,0,0.06)] hover:-translate-y-1 p-6 transition-all duration-300 h-full"
                  >
                    <p className="text-[12px] text-[#6e6e73] mb-2">
                      {domain.category} · {domain.totalTasks} tasks
                    </p>
                    <h3 className="text-[17px] font-semibold text-[#1d1d1f] mb-1.5">
                      {domain.title}
                    </h3>
                    <p className="text-[13.5px] leading-[1.5] text-[#6e6e73] line-clamp-2">
                      {domain.desc}
                    </p>
                  </Link>
                </SpotlightCard>
              </RevealItem>
            ))}
          </RevealGroup>

          <Reveal direction="up" delay={0.12} className="mt-10 text-center">
            <Button to="/internships/domains" variant="primary" showChevron>
              View All {INITIAL_DOMAINS.length} Domain Tracks
            </Button>
          </Reveal>
        </Container>
      </Section>

      {/* Learning Roadmap & How It Works */}
      <Section variant="alt">
        <Container>
          <Reveal direction="up">
            <SectionHeading
              eyebrow="Learning Roadmap"
              title="How the internship workflow operates."
              subtitle="A four-step cycle from choosing a domain to earning a verifiable credential."
            />
          </Reveal>

          <RevealGroup stagger={0.06} className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {HOW_IT_WORKS_STEPS.map((step) => (
              <RevealItem key={step.num} direction="up" className="h-full">
                <SpotlightCard className="rounded-[22px] h-full">
                  <div className="relative z-10 rounded-[22px] bg-white border border-black/[0.08] hover:border-[#0071e3]/25 hover:shadow-[0_12px_32px_rgba(0,0,0,0.05)] hover:-translate-y-1 transition-all duration-300 p-7 h-full space-y-2.5">
                    <span className="text-[12px] font-medium text-[#0071e3] tabular-nums">
                      {step.num}
                    </span>
                    <h3 className="text-[18px] font-semibold text-[#1d1d1f]">{step.title}</h3>
                    <p className="text-[14px] leading-[1.55] text-[#6e6e73]">{step.desc}</p>
                  </div>
                </SpotlightCard>
              </RevealItem>
            ))}
          </RevealGroup>

          <Reveal direction="fade" delay={0.1} className="mt-8 text-center">
            <Button to="/internships/how-it-works" variant="link">
              View Detailed Process Guide
            </Button>
          </Reveal>
        </Container>
      </Section>

      {/* Tasks, AI-assisted Feedback & Certificates */}
      <Section variant="white">
        <Container>
          <RevealGroup stagger={0.08} className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <RevealItem direction="up" className="h-full">
              <SpotlightCard className="rounded-[24px] h-full">
                <div className="relative z-10 group rounded-[24px] bg-[#f5f5f7] border border-black/[0.08] hover:border-[#0071e3]/25 hover:-translate-y-1 hover:shadow-[0_14px_34px_rgba(0,0,0,0.06)] transition-all duration-300 p-8 h-full space-y-3">
                  <Code2
                    className="w-6 h-6 text-[#1d1d1f] stroke-[1.5] transition-transform duration-200 group-hover:scale-110"
                    aria-hidden="true"
                  />
                  <h3 className="text-[20px] font-semibold text-[#1d1d1f]">
                    Tasks & Submissions
                  </h3>
                  <p className="text-[14.5px] leading-[1.6] text-[#6e6e73]">
                    Each domain track outlines sequential engineering tasks with starter guidance and
                    requirement checklists. Track your completed work directly in the workspace.
                  </p>
                  <div className="pt-2">
                    <Link
                      to="/internships/domains"
                      className="group/link text-[14px] text-[#0066cc] hover:underline inline-flex items-center gap-1"
                    >
                      <span>Open domain workspace</span>
                      <ArrowRight
                        className="w-3.5 h-3.5 transition-transform duration-200 group-hover/link:translate-x-1"
                        aria-hidden="true"
                      />
                    </Link>
                  </div>
                </div>
              </SpotlightCard>
            </RevealItem>

            <RevealItem direction="up" className="h-full">
              <SpotlightCard className="rounded-[24px] h-full">
                <div className="relative z-10 group rounded-[24px] bg-[#f5f5f7] border border-black/[0.08] hover:border-[#0071e3]/25 hover:-translate-y-1 hover:shadow-[0_14px_34px_rgba(0,0,0,0.06)] transition-all duration-300 p-8 h-full space-y-3">
                  <Sparkles
                    className="w-6 h-6 text-[#1d1d1f] stroke-[1.5] transition-transform duration-200 group-hover:scale-110"
                    aria-hidden="true"
                  />
                  <h3 className="text-[20px] font-semibold text-[#1d1d1f]">
                    AI-Assisted Feedback
                  </h3>
                  <p className="text-[14.5px] leading-[1.6] text-[#6e6e73]">
                    Submitted solutions can receive AI-assisted feedback highlighting code structure,
                    strengths, and areas to improve as you iterate through each assignment.
                  </p>
                </div>
              </SpotlightCard>
            </RevealItem>

            <RevealItem direction="up" className="h-full">
              <SpotlightCard className="rounded-[24px] h-full">
                <div className="relative z-10 group rounded-[24px] bg-[#f5f5f7] border border-black/[0.08] hover:border-[#0071e3]/25 hover:-translate-y-1 hover:shadow-[0_14px_34px_rgba(0,0,0,0.06)] transition-all duration-300 p-8 h-full space-y-3">
                  <Award
                    className="w-6 h-6 text-[#1d1d1f] stroke-[1.5] transition-transform duration-200 group-hover:scale-110"
                    aria-hidden="true"
                  />
                  <h3 className="text-[20px] font-semibold text-[#1d1d1f]">
                    Certificate Verification
                  </h3>
                  <p className="text-[14.5px] leading-[1.6] text-[#6e6e73]">
                    Issued certificates include a unique verification code so recruiters and academic
                    coordinators can confirm completion records online.
                  </p>
                  <div className="pt-2">
                    <Link
                      to="/internships/certificates"
                      className="group/link text-[14px] text-[#0066cc] hover:underline inline-flex items-center gap-1"
                    >
                      <span>Verify a certificate</span>
                      <ArrowRight
                        className="w-3.5 h-3.5 transition-transform duration-200 group-hover/link:translate-x-1"
                        aria-hidden="true"
                      />
                    </Link>
                  </div>
                </div>
              </SpotlightCard>
            </RevealItem>
          </RevealGroup>
        </Container>
      </Section>

      {/* FAQs */}
      <Section variant="alt">
        <Container size="narrow">
          <Reveal direction="up">
            <SectionHeading
              eyebrow="Frequently Asked Questions"
              title="Common questions about the internship program."
            />
          </Reveal>

          <RevealGroup stagger={0.06} className="mt-10 space-y-4">
            {FAQS.map((item) => (
              <RevealItem key={item.q} direction="up">
                <div className="rounded-[20px] bg-white border border-black/[0.08] hover:border-black/[0.14] transition-colors duration-200 p-6 sm:p-7 space-y-2">
                  <h3 className="text-[17px] font-semibold text-[#1d1d1f]">{item.q}</h3>
                  <p className="text-[15px] leading-[1.6] text-[#6e6e73]">{item.a}</p>
                </div>
              </RevealItem>
            ))}
          </RevealGroup>
        </Container>
      </Section>

      {/* Final Apply CTA */}
      <Section variant="dark" compact>
        <Container size="narrow">
          <Reveal direction="scale" className="text-center space-y-5">
            <div className="inline-flex items-center gap-2 text-[13px] text-[#a1a1a6]">
              <Clock className="w-4 h-4" aria-hidden="true" />
              <span>3 Months & 6 Months Tracks Open</span>
            </div>
            <h2 className="text-[clamp(1.75rem,3.5vw,2.75rem)] font-semibold tracking-[-0.025em] text-white">
              Ready to start your internship track?
            </h2>
            <p className="text-[16px] text-[#a1a1a6] max-w-xl mx-auto">
              Review the domain tracks or apply directly using the official registration form.
            </p>
            <div className="pt-3 flex flex-wrap items-center justify-center gap-4">
              <Button
                href={COMPANY.internshipFormUrl}
                target="_blank"
                rel="noopener noreferrer"
                variant="primary"
                size="lg"
              >
                Apply via Official Form
              </Button>
              <Button to="/internships/domains" variant="dark" size="lg" showChevron>
                Explore Domain Catalog
              </Button>
            </div>
          </Reveal>
        </Container>
      </Section>
    </>
  );
};
