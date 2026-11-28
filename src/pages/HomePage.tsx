import React, { useState } from 'react';
import { Check, ArrowRight, FolderKanban, GraduationCap } from 'lucide-react';
import studioHeroImg from '../assets/images/corp_studio_hero_1795784561880.jpg';
import architectureDarkImg from '../assets/images/corp_architecture_dark_1795784562327.jpg';
import designCraftImg from '../assets/images/corp_design_craft_1795784585659.jpg';
import { SERVICES } from '../data/services';
import { PORTFOLIO_PROJECTS } from '../data/projects';
import { getTechLogo } from '../utils/getTechLogo';
import { PageMeta } from '../components/PageMeta';
import { Container } from '../components/ui/Container';
import { Section } from '../components/ui/Section';
import { Button } from '../components/ui/Button';
import { SectionHeading } from '../components/ui/SectionHeading';
import { Reveal } from '../components/ui/Reveal';
import { ServiceCard } from '../components/ui/ServiceCard';
import { TechGrid } from '../components/tech/TechGrid';
import { Link } from '../lib/router';

const MARQUEE_TECH = [
  'React',
  'TypeScript',
  'Node.js',
  'Python',
  'Java',
  'Flutter',
  'PostgreSQL',
  'MongoDB',
  'AWS',
  'Google Cloud',
  'Docker',
  'Machine Learning',
  'Figma',
  'Tailwind CSS',
];

const WHY_CHOOSE_ITEMS = [
  {
    title: 'Custom-Built Solutions',
    description:
      'Every product is engineered around your actual business rules, user roles, and operational requirements.',
  },
  {
    title: 'Scalable Architecture',
    description:
      'Clean modular codebases, indexed databases, and cloud-ready setups designed to grow smoothly with demand.',
  },
  {
    title: 'Modern Technology',
    description:
      'Proven web, mobile, cloud, and AI frameworks chosen for long-term maintainability—not passing trends.',
  },
  {
    title: 'Client-Focused Development',
    description:
      'Practical product decisions grounded in usability, business outcomes, and measurable operational efficiency.',
  },
  {
    title: 'Transparent Communication',
    description:
      'Clear milestone planning, regular progress reviews, and direct access to the team building your software.',
  },
  {
    title: 'Reliable Support',
    description:
      'Structured handover, documentation, and ongoing maintenance so your systems stay dependable after launch.',
  },
];

const PROCESS_STAGES = [
  {
    step: '01',
    title: 'Discovery & Requirement Analysis',
    detail: 'Clarify business objectives, user workflows, constraints, and technical scope.',
  },
  {
    step: '02',
    title: 'Planning & Architecture',
    detail: 'Define system architecture, data models, API contracts, and delivery milestones.',
  },
  {
    step: '03',
    title: 'UI/UX Design',
    detail: 'Create wireframes, responsive layouts, and interactive prototypes for review.',
  },
  {
    step: '04',
    title: 'Development',
    detail: 'Build clean, modular frontend, backend, mobile, and AI components iteratively.',
  },
  {
    step: '05',
    title: 'Testing & QA',
    detail: 'Verify edge cases, security, accessibility, and performance across devices.',
  },
  {
    step: '06',
    title: 'Deployment',
    detail: 'Configure production hosting, CI/CD pipelines, monitoring, and zero-downtime rollout.',
  },
  {
    step: '07',
    title: 'Maintenance & Support',
    detail: 'Deliver updates, performance tuning, upgrades, and ongoing technical assistance.',
  },
];

export const HomePage: React.FC = () => {
  const [heroImgErr, setHeroImgErr] = useState(false);
  const [craftImgErr, setCraftImgErr] = useState(false);
  const [darkImgErr, setDarkImgErr] = useState(false);

  return (
    <>
      <PageMeta
        title="Axentra Technologies — Custom Software, Web, Mobile & AI Solutions"
        description="Axentra Technologies helps businesses, startups and organizations turn ideas into powerful digital products, custom software, web & mobile apps, AI automation, and cloud systems."
      />

      {/* 1. Hero Section */}
      <Section variant="white" className="pt-16 pb-20 md:pt-24 md:pb-28">
        <Container>
          <div className="max-w-4xl mx-auto text-center">
            <Reveal>
              <p className="text-[13px] font-medium text-[#6e6e73] tracking-[0.01em] mb-4">
                Software Engineering & Digital Transformation
              </p>
              <h1 className="text-[clamp(2.5rem,5.5vw,5rem)] font-semibold tracking-[-0.035em] leading-[1.05] text-[#1d1d1f] [text-wrap:balance]">
                Software engineered for what your business builds next.
              </h1>
              <p className="mt-6 text-[18px] md:text-[21px] leading-[1.45] text-[#6e6e73] max-w-2xl mx-auto font-normal">
                Axentra Technologies helps businesses, startups and organizations turn ideas into
                powerful digital products and software solutions.
              </p>
              <div className="mt-8 flex flex-wrap items-center justify-center gap-5">
                <Button to="/contact" variant="primary" size="lg">
                  Start Your Project
                </Button>
                <Button to="/services" variant="link" size="lg">
                  Explore Our Services
                </Button>
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.12} className="mt-14 md:mt-16">
            <div className="rounded-[28px] overflow-hidden border border-black/[0.08] bg-[#f5f5f7] shadow-[0_8px_40px_rgba(0,0,0,0.05)]">
              {!heroImgErr ? (
                <img
                  src={studioHeroImg}
                  alt="Axentra Technologies software engineering workstation"
                  referrerPolicy="no-referrer"
                  onError={() => setHeroImgErr(true)}
                  className="w-full h-[260px] sm:h-[380px] md:h-[480px] object-cover"
                />
              ) : (
                <div className="w-full h-[260px] sm:h-[380px] md:h-[480px] bg-gradient-to-br from-[#f5f5f7] to-[#e8e8ed] flex items-center justify-center p-8 text-center">
                  <p className="text-[15px] text-[#6e6e73]">
                    Custom Software · Web & Mobile Applications · AI & Cloud Systems
                  </p>
                </div>
              )}
            </div>
          </Reveal>
        </Container>
      </Section>

      {/* 2. Company Overview */}
      <Section variant="alt">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <Reveal className="lg:col-span-6 space-y-6">
              <SectionHeading
                eyebrow="Who We Are"
                title="Thoughtful engineering from first blueprint to production scale."
                align="left"
              />
              <p className="text-[16px] md:text-[17px] leading-[1.6] text-[#6e6e73]">
                We partner with founders, growing companies, and established enterprises to design,
                build, and modernize the software that runs their business. Whether launching a new
                digital product or leading a digital transformation across internal workflows, we
                focus on clarity, reliability, and lasting value.
              </p>
              <ul className="space-y-3 pt-2 text-[15px] text-[#1d1d1f]">
                {[
                  'Full-lifecycle product design, engineering, cloud deployment, and maintenance',
                  'Architecture tailored to your operational complexity and growth stage',
                  'Clear milestone visibility with direct engineering accountability',
                ].map((point) => (
                  <li key={point} className="flex items-start gap-3">
                    <span className="mt-1 w-5 h-5 rounded-full bg-[#0071e3]/10 text-[#0071e3] flex items-center justify-center shrink-0">
                      <Check className="w-3.5 h-3.5 stroke-[2]" aria-hidden="true" />
                    </span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
              <div className="pt-2">
                <Button to="/about" variant="link">
                  Learn about our approach
                </Button>
              </div>
            </Reveal>

            <Reveal delay={0.1} className="lg:col-span-6">
              <div className="rounded-[24px] overflow-hidden border border-black/[0.08] bg-white shadow-[0_6px_30px_rgba(0,0,0,0.04)]">
                {!craftImgErr ? (
                  <img
                    src={designCraftImg}
                    alt="Product design wireframes and engineering architecture desk"
                    referrerPolicy="no-referrer"
                    onError={() => setCraftImgErr(true)}
                    className="w-full h-[300px] sm:h-[380px] object-cover"
                  />
                ) : (
                  <div className="w-full h-[300px] sm:h-[380px] bg-[#e8e8ed] flex items-center justify-center p-8 text-[#6e6e73] text-sm">
                    Architecture & Product Craftsmanship
                  </div>
                )}
              </div>
            </Reveal>
          </div>
        </Container>
      </Section>

      {/* 3. Services Overview */}
      <Section variant="white">
        <Container>
          <Reveal>
            <SectionHeading
              eyebrow="What We Build"
              title="Comprehensive software capabilities under one roof."
              subtitle="Eight specialized engineering and design practices built to take products from concept to dependable production."
            />
          </Reveal>

          <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {SERVICES.map((service, index) => (
              <Reveal key={service.id} delay={index * 0.04}>
                <ServiceCard service={service} surface="alt" />
              </Reveal>
            ))}
          </div>
        </Container>
      </Section>

      {/* 4. Technologies We Use */}
      <Section variant="alt" id="technologies">
        <Container>
          <Reveal>
            <SectionHeading
              eyebrow="Technologies We Use"
              title="Proven engineering tools across web, mobile, AI, and cloud."
              subtitle="We select dependable languages, frameworks, and cloud services matched to your product's performance and long-term maintainability."
            />
          </Reveal>

          {/* Marquee Strip using getTechLogo */}
          <Reveal delay={0.06} className="mt-12">
            <div className="relative overflow-hidden py-3">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 left-0 w-16 sm:w-24 bg-gradient-to-r from-[#f5f5f7] to-transparent z-10"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 right-0 w-16 sm:w-24 bg-gradient-to-l from-[#f5f5f7] to-transparent z-10"
              />

              <div className="animate-marquee flex items-center gap-4">
                {[0, 1].map((dupIndex) => (
                  <div
                    key={dupIndex}
                    aria-hidden={dupIndex === 1}
                    className="flex items-center gap-4 shrink-0"
                  >
                    {MARQUEE_TECH.map((techName) => {
                      const tech = getTechLogo(techName);
                      return (
                        <div
                          key={`${dupIndex}-${techName}`}
                          className="flex items-center gap-3 px-5 py-3.5 rounded-2xl bg-white border border-black/[0.08] shadow-[0_2px_12px_rgba(0,0,0,0.03)] shrink-0"
                        >
                          <span
                            className={`w-8 h-8 rounded-xl border flex items-center justify-center shrink-0 ${tech.bgClass}`}
                            aria-hidden="true"
                          >
                            {tech.icon}
                          </span>
                          <span className="text-[14px] font-medium text-[#1d1d1f] whitespace-nowrap">
                            {techName}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

          {/* Static Core Technical Competencies Grid */}
          <Reveal delay={0.08} className="mt-12">
            <TechGrid />
          </Reveal>
        </Container>
      </Section>

      {/* 5. Why Choose Axentra */}
      <Section variant="white">
        <Container>
          <Reveal>
            <SectionHeading
              eyebrow="Why Axentra"
              title="Engineering principles that protect your investment."
              subtitle="Clean delivery comes down to discipline—listening closely, architecting thoughtfully, and communicating clearly."
            />
          </Reveal>

          <div className="mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-10">
            {WHY_CHOOSE_ITEMS.map((item, idx) => (
              <Reveal key={item.title} delay={idx * 0.04}>
                <div className="pt-6 border-t border-black/[0.08]">
                  <p className="text-[12px] font-medium text-[#6e6e73] tabular-nums mb-2">
                    0{idx + 1}
                  </p>
                  <h3 className="text-[20px] font-semibold tracking-[-0.015em] text-[#1d1d1f] mb-2">
                    {item.title}
                  </h3>
                  <p className="text-[15px] leading-[1.6] text-[#6e6e73]">
                    {item.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </Section>

      {/* 6. Development Process (Dark Feature Section) */}
      <Section variant="dark">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-14">
            <Reveal className="lg:col-span-6 space-y-5">
              <SectionHeading
                eyebrow="How We Deliver"
                title="A clear seven-stage engineering process."
                subtitle="Every engagement follows a structured cadence so stakeholders always know what is designed, built, tested, and shipped next."
                align="left"
                dark
              />
            </Reveal>

            <Reveal delay={0.1} className="lg:col-span-6">
              <div className="rounded-[24px] overflow-hidden border border-white/[0.12] bg-[#1d1d1f]">
                {!darkImgErr ? (
                  <img
                    src={architectureDarkImg}
                    alt="Modular engineering infrastructure architecture"
                    referrerPolicy="no-referrer"
                    onError={() => setDarkImgErr(true)}
                    className="w-full h-[220px] sm:h-[260px] object-cover"
                  />
                ) : (
                  <div className="w-full h-[220px] sm:h-[260px] bg-[#1d1d1f] flex items-center justify-center p-6 text-[#a1a1a6] text-sm">
                    Precision Software Architecture
                  </div>
                )}
              </div>
            </Reveal>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {PROCESS_STAGES.map((stage, idx) => (
              <Reveal key={stage.step} delay={idx * 0.04}>
                <div className="rounded-[20px] bg-[#1d1d1f] border border-white/[0.1] p-6 h-full flex flex-col justify-between">
                  <div>
                    <span className="text-[12px] font-medium text-[#2997ff] tabular-nums">
                      {stage.step}
                    </span>
                    <h3 className="mt-2 text-[17px] font-semibold tracking-[-0.01em] text-white">
                      {stage.title}
                    </h3>
                  </div>
                  <p className="mt-3 text-[14px] leading-[1.55] text-[#a1a1a6]">
                    {stage.detail}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </Section>

      {/* 7. Portfolio Preview */}
      <Section variant="white" id="portfolio">
        <Container>
          <Reveal>
            <SectionHeading
              eyebrow="Our Work"
              title="Portfolio & Real Client Builds"
              subtitle="A direct look at completed business software engineered by Axentra Technologies."
            />
          </Reveal>

          {PORTFOLIO_PROJECTS.length === 0 ? (
            <Reveal delay={0.1} className="mt-12">
              <div className="rounded-[28px] bg-[#f5f5f7] border border-black/[0.08] p-10 sm:p-14 text-center max-w-3xl mx-auto">
                <div className="w-12 h-12 rounded-2xl bg-white border border-black/[0.08] flex items-center justify-center mx-auto mb-5">
                  <FolderKanban className="w-5 h-5 text-[#1d1d1f] stroke-[1.5]" aria-hidden="true" />
                </div>
                <h3 className="text-[22px] font-semibold tracking-[-0.015em] text-[#1d1d1f]">
                  Our project showcase is being prepared
                </h3>
                <p className="mt-3 text-[16px] leading-[1.6] text-[#6e6e73] max-w-xl mx-auto">
                  We are compiling detailed walkthroughs of our software engineering work.
                </p>
                <div className="mt-7 flex flex-wrap items-center justify-center gap-4">
                  <Button to="/contact" variant="primary">
                    Tell Us About Your Idea
                  </Button>
                  <Button to="/portfolio" variant="link">
                    View Portfolio Page
                  </Button>
                </div>
              </div>
            </Reveal>
          ) : (
            <div className="mt-14 space-y-8">
              {PORTFOLIO_PROJECTS.map((project) => {
                const highlightIds = new Set([
                  'fcs-admin-new-sale',
                  'fcs-admin-reports',
                  'fcs-shop-dashboard',
                ]);
                const selectedThumbs = project.screenshots.filter((s) =>
                  highlightIds.has(s.id)
                );
                const previewThumbs =
                  selectedThumbs.length === 3
                    ? selectedThumbs
                    : project.screenshots.slice(1, 4);

                return (
                  <Reveal key={project.id} delay={0.05}>
                    <div className="rounded-[28px] bg-[#f5f5f7] border border-black/[0.08] p-6 sm:p-10">
                      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
                        <div className="lg:col-span-5 space-y-5">
                          <div className="text-[13px] text-[#6e6e73]">
                            <span className="font-medium text-[#0066cc]">
                              {project.category}
                            </span>
                            <span aria-hidden="true"> · </span>
                            <span>{project.screenshots.length} Screens</span>
                          </div>

                          <h3 className="text-[26px] sm:text-[32px] font-semibold tracking-[-0.02em] leading-[1.15] text-[#1d1d1f]">
                            {project.title}
                          </h3>

                          <p className="text-[15.5px] leading-[1.6] text-[#6e6e73]">
                            {project.summary}
                          </p>

                          <div className="flex flex-wrap gap-2 pt-1">
                            {project.modules.map((mod) => (
                              <span
                                key={mod}
                                className="px-3 py-1 rounded-full bg-white border border-black/[0.08] text-[12.5px] font-medium text-[#1d1d1f]"
                              >
                                {mod}
                              </span>
                            ))}
                          </div>

                          <div className="pt-2 flex flex-wrap items-center gap-4">
                            <Button to="/portfolio" variant="primary" showChevron>
                              Explore Full Gallery ({project.screenshots.length} Screens)
                            </Button>
                            <Button to="/contact" variant="link">
                              Discuss a Similar Build
                            </Button>
                          </div>
                        </div>

                        <div className="lg:col-span-7 space-y-3">
                          <Link
                            to="/portfolio"
                            aria-label={`Open ${project.title} portfolio gallery`}
                            className="group block rounded-[20px] overflow-hidden border border-black/[0.08] bg-[#f8f6f2] shadow-[0_6px_28px_rgba(0,0,0,0.05)]"
                          >
                            <div className="aspect-[1680/815] overflow-hidden">
                              <img
                                src={project.coverImage}
                                alt={`${project.title} main dashboard interface`}
                                width={1680}
                                height={815}
                                loading="lazy"
                                decoding="async"
                                className="w-full h-full object-contain transition-transform duration-300 group-hover:scale-[1.015]"
                              />
                            </div>
                          </Link>

                          <div className="grid grid-cols-3 gap-3">
                            {previewThumbs.map((shot) => (
                              <Link
                                key={shot.id}
                                to="/portfolio"
                                aria-label={`View ${shot.title} in ${project.title} gallery`}
                                className="group rounded-[14px] overflow-hidden border border-black/[0.08] bg-white hover:border-black/20 transition-colors"
                              >
                                <div className="aspect-[1680/815] bg-[#f8f6f2] overflow-hidden">
                                  <img
                                    src={shot.src}
                                    alt={shot.alt}
                                    width={shot.width}
                                    height={shot.height}
                                    loading="lazy"
                                    decoding="async"
                                    className="w-full h-full object-contain transition-transform duration-300 group-hover:scale-[1.02]"
                                  />
                                </div>
                                <p className="px-2.5 py-1.5 text-[11.5px] font-medium text-[#1d1d1f] truncate border-t border-black/[0.05]">
                                  {shot.title}
                                </p>
                              </Link>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  </Reveal>
                );
              })}

              <div className="text-center pt-2">
                <Link
                  to="/portfolio"
                  className="inline-flex items-center gap-1.5 text-[15px] font-medium text-[#0066cc] hover:underline"
                >
                  <span>Inspect all Admin & Shop Counter screens</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          )}
        </Container>
      </Section>

      {/* 8. Business Call-To-Action */}
      <Section variant="alt">
        <Container size="narrow">
          <Reveal className="text-center space-y-6">
            <SectionHeading
              eyebrow="Start a Conversation"
              title="Ready to turn your software idea into a reliable product?"
              subtitle="Share your goals, timeline, and requirements. Our team will respond with clear next steps and architectural recommendations."
            />
            <div className="pt-2 flex flex-wrap items-center justify-center gap-5">
              <Button to="/contact" variant="primary" size="lg">
                Start Your Project
              </Button>
              <Button to="/services" variant="link" size="lg">
                Browse All Services
              </Button>
            </div>
          </Reveal>
        </Container>
      </Section>

      {/* 9. Internship Program Preview */}
      <Section variant="white" compact>
        <Container>
          <Reveal>
            <div className="rounded-[28px] border border-black/[0.08] bg-[#f5f5f7] p-8 sm:p-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
              <div className="max-w-2xl space-y-3">
                <div className="inline-flex items-center gap-2 text-[13px] font-medium text-[#6e6e73]">
                  <GraduationCap className="w-4 h-4 stroke-[1.5] text-[#1d1d1f]" aria-hidden="true" />
                  <span>For Engineering Students & Graduates</span>
                </div>
                <h2 className="text-[26px] sm:text-[32px] font-semibold tracking-[-0.02em] leading-[1.15] text-[#1d1d1f]">
                  Axentra Internship / Experiential Learning Program
                </h2>
                <p className="text-[16px] leading-[1.55] text-[#6e6e73]">
                  Separate from our client services, we run structured 3-month and 6-month virtual
                  internship tracks focused on practical tasks, code submissions, and certificate
                  verification.
                </p>
              </div>
              <div className="shrink-0">
                <Button to="/internships" variant="secondary" showChevron>
                  Explore Internship Programs
                </Button>
              </div>
            </div>
          </Reveal>
        </Container>
      </Section>
    </>
  );
};
