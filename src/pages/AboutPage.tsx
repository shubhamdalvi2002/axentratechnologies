import React, { useState } from 'react';
import { Linkedin } from 'lucide-react';
import craftImg from '../assets/images/corp_design_craft_1795784585659.webp';
import { TEAM_MEMBERS } from '../data/team';
import { PageMeta } from '../components/PageMeta';
import { Container } from '../components/ui/Container';
import { Section } from '../components/ui/Section';
import { SectionHeading } from '../components/ui/SectionHeading';
import { Button } from '../components/ui/Button';
import { Reveal, RevealGroup, RevealItem } from '../components/ui/Reveal';
import {
  ClipImageReveal,
  ParallaxFrame,
  SpotlightCard,
  LineDraw,
} from '../components/motion/MotionPrimitives';

const VALUES = [
  {
    title: 'Clarity Before Code',
    description:
      'We invest time upfront in understanding business constraints, user goals, and data flows so software is built right the first time.',
  },
  {
    title: 'Maintainable Engineering',
    description:
      'We write readable, strongly typed, modular code that your future engineering team can inspect, extend, and operate with confidence.',
  },
  {
    title: 'Security & Reliability by Default',
    description:
      'Input validation, clean permission boundaries, and predictable error handling are part of every build—never an afterthought.',
  },
  {
    title: 'Honest Communication',
    description:
      'We share straightforward trade-offs, realistic timelines, and regular milestone demos rather than inflated promises.',
  },
];

export const AboutPage: React.FC = () => {
  const [imgErr, setImgErr] = useState(false);

  return (
    <>
      <PageMeta
        title="About Us — Axentra Technologies"
        description="Learn about Axentra Technologies: our vision, mission, engineering philosophy, and commitment to building reliable digital products."
      />

      {/* Hero Intro */}
      <Section variant="white" className="pt-16 pb-20 md:pt-24 md:pb-24">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <Reveal direction="left" immediate className="lg:col-span-7 space-y-5">
              <SectionHeading
                eyebrow="About Axentra Technologies"
                title="Built to turn complex business problems into calm, dependable software."
                align="left"
                as="h1"
                wordReveal
                immediate
              />
              <p className="text-[17px] leading-[1.6] text-[#6e6e73] max-w-2xl">
                Axentra Technologies is a software development and digital transformation partner
                for startups, growing businesses, and organizations. We combine product design,
                full-stack engineering, AI automation, and cloud infrastructure to deliver tools
                that teams rely on every day.
              </p>
            </Reveal>

            <div className="lg:col-span-5">
              <ParallaxFrame offset={16}>
                <ClipImageReveal immediate delay={0.12} direction="center" radius="24px">
                  <div className="group rounded-[24px] overflow-hidden border border-black/[0.08] bg-[#f5f5f7] shadow-[0_10px_36px_rgba(0,0,0,0.05)]">
                    {!imgErr ? (
                      <img
                        src={craftImg}
                        alt="Axentra Technologies product design and planning studio"
                        decoding="async"
                        onError={() => setImgErr(true)}
                        className="w-full h-[280px] sm:h-[340px] object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                      />
                    ) : (
                      <div className="w-full h-[280px] sm:h-[340px] flex items-center justify-center p-8 text-[#6e6e73] text-sm">
                        Axentra Technologies Studio
                      </div>
                    )}
                  </div>
                </ClipImageReveal>
              </ParallaxFrame>
            </div>
          </div>
        </Container>
      </Section>

      {/* Vision & Mission */}
      <Section variant="alt">
        <Container>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Reveal direction="left" className="h-full">
              <SpotlightCard className="rounded-[24px] h-full">
                <div className="relative z-10 rounded-[24px] bg-white border border-black/[0.08] hover:border-[#0071e3]/25 hover:shadow-[0_14px_38px_rgba(0,0,0,0.06)] hover:-translate-y-0.5 transition-all duration-300 p-8 sm:p-10 h-full space-y-4">
                  <p className="text-[13px] font-medium text-[#6e6e73]">Our Vision</p>
                  <h2 className="text-[26px] font-semibold tracking-[-0.02em] text-[#1d1d1f]">
                    Software that feels effortless to use and dependable to scale.
                  </h2>
                  <p className="text-[15px] leading-[1.65] text-[#6e6e73]">
                    We believe organizations of every size deserve software crafted with the same
                    architectural rigor and interface restraint found in the world’s best technology
                    products—free from bloat, brittle shortcuts, and unnecessary complexity.
                  </p>
                </div>
              </SpotlightCard>
            </Reveal>

            <Reveal direction="right" delay={0.08} className="h-full">
              <SpotlightCard className="rounded-[24px] h-full">
                <div className="relative z-10 rounded-[24px] bg-white border border-black/[0.08] hover:border-[#0071e3]/25 hover:shadow-[0_14px_38px_rgba(0,0,0,0.06)] hover:-translate-y-0.5 transition-all duration-300 p-8 sm:p-10 h-full space-y-4">
                  <p className="text-[13px] font-medium text-[#6e6e73]">Our Mission</p>
                  <h2 className="text-[26px] font-semibold tracking-[-0.02em] text-[#1d1d1f]">
                    Bridge business strategy and practical engineering execution.
                  </h2>
                  <p className="text-[15px] leading-[1.65] text-[#6e6e73]">
                    Our mission is to help founders and organizations ship custom web, mobile, ERP,
                    and AI-enabled platforms with transparent workflows, clean engineering standards,
                    and long-term maintainability.
                  </p>
                </div>
              </SpotlightCard>
            </Reveal>
          </div>
        </Container>
      </Section>

      {/* Development Philosophy & Values */}
      <Section variant="white">
        <Container>
          <Reveal direction="up">
            <SectionHeading
              eyebrow="Principles & Philosophy"
              title="How we think about software quality."
              subtitle="Our work is guided by practical engineering habits rather than buzzwords."
            />
          </Reveal>

          <RevealGroup stagger={0.07} className="mt-14 grid grid-cols-1 md:grid-cols-2 gap-8">
            {VALUES.map((val, idx) => (
              <RevealItem key={val.title} direction="up">
                <div className="group">
                  <LineDraw delay={idx * 0.06} />
                  <div className="pt-6 space-y-2.5">
                    <p className="text-[12px] font-medium text-[#6e6e73] group-hover:text-[#0071e3] tabular-nums transition-colors duration-200">
                      0{idx + 1}
                    </p>
                    <h3 className="text-[21px] font-semibold tracking-[-0.015em] text-[#1d1d1f]">
                      {val.title}
                    </h3>
                    <p className="text-[15px] leading-[1.6] text-[#6e6e73]">
                      {val.description}
                    </p>
                  </div>
                </div>
              </RevealItem>
            ))}
          </RevealGroup>
        </Container>
      </Section>

      {/* Approach & Commitment to Quality */}
      <Section variant="dark" compact>
        <Container>
          <Reveal direction="scale">
            <div className="max-w-3xl space-y-5">
              <p className="text-[13px] font-medium text-[#86868b]">Commitment to Quality</p>
              <h2 className="text-[clamp(1.75rem,3.5vw,2.75rem)] font-semibold tracking-[-0.025em] leading-[1.12] text-white">
                Clean architecture, thorough QA, and accountable support after launch.
              </h2>
              <p className="text-[17px] leading-[1.6] text-[#a1a1a6]">
                Every system we deliver goes through structured requirement discovery, UI/UX
                validation, automated and manual testing, and documented cloud deployment. And when
                your business evolves, we remain available for upgrades, optimizations, and new
                capabilities.
              </p>
              <div className="pt-4 flex flex-wrap items-center gap-5">
                <Button to="/contact" variant="primary" size="lg">
                  Start Your Project
                </Button>
                <Button to="/services" variant="dark" size="lg" showChevron>
                  Explore Services
                </Button>
              </div>
            </div>
          </Reveal>
        </Container>
      </Section>

      {/* Optional Team Section — hidden automatically when TEAM_MEMBERS is empty */}
      {TEAM_MEMBERS.length > 0 && (
        <Section variant="white">
          <Container>
            <Reveal direction="up">
              <SectionHeading
                eyebrow="Leadership & Engineering"
                title="People behind Axentra Technologies."
              />
            </Reveal>

            <RevealGroup stagger={0.06} className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {TEAM_MEMBERS.map((member) => (
                <RevealItem key={member.id} direction="up">
                  <SpotlightCard className="rounded-[24px] h-full">
                    <div className="relative z-10 rounded-[24px] bg-[#f5f5f7] border border-black/[0.08] p-7 space-y-4 h-full">
                      {member.photoUrl && (
                        <img
                          src={member.photoUrl}
                          alt={member.name}
                          referrerPolicy="no-referrer"
                          className="w-16 h-16 rounded-full object-cover"
                        />
                      )}
                      <div>
                        <h3 className="text-[18px] font-semibold text-[#1d1d1f]">{member.name}</h3>
                        <p className="text-[13px] text-[#6e6e73]">{member.role}</p>
                      </div>
                      <p className="text-[14px] leading-[1.55] text-[#6e6e73]">{member.bio}</p>
                      {member.linkedin && (
                        <a
                          href={member.linkedin}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-[13px] text-[#0066cc] hover:underline"
                        >
                          <Linkedin className="w-4 h-4" aria-hidden="true" />
                          <span>LinkedIn</span>
                        </a>
                      )}
                    </div>
                  </SpotlightCard>
                </RevealItem>
              ))}
            </RevealGroup>
          </Container>
        </Section>
      )}
    </>
  );
};
