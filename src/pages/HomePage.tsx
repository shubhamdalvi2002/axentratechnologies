import React, { useState } from 'react';
import {
  Check,
  ArrowRight,
  FolderKanban,
  GraduationCap,
  ExternalLink,
  Layers,
  Cpu,
} from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import studioHeroImg from '../assets/images/corp_studio_hero_1795784561880.webp';
import architectureDarkImg from '../assets/images/corp_architecture_dark_1795784562327.webp';
import designCraftImg from '../assets/images/corp_design_craft_1795784585659.webp';
import { SERVICES } from '../data/services';
import { PORTFOLIO_PROJECTS, PortfolioProject } from '../data/projects';
import { getTechLogo } from '../utils/getTechLogo';
import { PageMeta } from '../components/PageMeta';
import { Container } from '../components/ui/Container';
import { Section } from '../components/ui/Section';
import { Button } from '../components/ui/Button';
import { SectionHeading } from '../components/ui/SectionHeading';
import { Reveal, RevealGroup, RevealItem } from '../components/ui/Reveal';
import { ServiceCard } from '../components/ui/ServiceCard';
import { TechGrid } from '../components/tech/TechGrid';
import {
  HeroAmbientField,
  WordReveal,
  ClipImageReveal,
  ParallaxFrame,
  SpotlightCard,
  LineDraw,
  PREMIUM_EASE,
} from '../components/motion/MotionPrimitives';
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

const HomePortfolioCard: React.FC<{ project: PortfolioProject }> = ({ project }) => {
  const prefersReduced = useReducedMotion();
  const [activeShotIndex, setActiveShotIndex] = useState(0);

  const highlightIds = new Set([
    'fcs-admin-new-sale',
    'fcs-admin-reports',
    'fcs-shop-dashboard',
  ]);
  const selectedThumbs = project.screenshots.filter((s) => highlightIds.has(s.id));
  const previewThumbs =
    selectedThumbs.length === 3 ? selectedThumbs : project.screenshots.slice(1, 4);

  const activeShot = project.screenshots[activeShotIndex] ?? project.screenshots[0];
  const displaySrc = activeShot?.src || project.coverImage;
  const displayAlt = activeShot?.alt || `${project.title} main showcase interface`;
  const displayTitle = activeShot?.title || project.title;
  const displayWidth = activeShot?.width ?? 1680;
  const displayHeight = activeShot?.height ?? 815;

  return (
    <SpotlightCard className="rounded-[28px] bg-[#f5f5f7] border border-black/[0.08] hover:border-black/[0.14] transition-colors duration-300 p-6 sm:p-10">
      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
        <Reveal direction="left" className="lg:col-span-5 space-y-5">
          <div className="text-[13px] text-[#6e6e73]">
            <span className="font-medium text-[#0066cc]">{project.category}</span>
            <span aria-hidden="true"> · </span>
            <span>{project.screenshots.length} Screens</span>
          </div>

          <h3 className="text-[26px] sm:text-[32px] font-semibold tracking-[-0.02em] leading-[1.15] text-[#1d1d1f]">
            {project.title}
          </h3>

          <p className="text-[15.5px] leading-[1.6] text-[#6e6e73]">{project.summary}</p>

          <div className="flex flex-wrap gap-2 pt-1">
            {project.modules.map((mod) => (
              <span
                key={mod}
                className="px-3 py-1 rounded-full bg-white border border-black/[0.08] hover:border-[#0071e3]/35 text-[12.5px] font-medium text-[#1d1d1f] transition-colors"
              >
                {mod}
              </span>
            ))}
          </div>

          <div className="pt-2 flex flex-wrap items-center gap-4">
            <Button to={`/portfolio#${project.slug}`} variant="primary" showChevron>
              Explore Gallery ({project.screenshots.length} Screens)
            </Button>
            {project.liveUrl ? (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-1.5 text-[15px] font-medium text-[#0066cc] hover:underline"
              >
                <span>Visit Live Site</span>
                <ExternalLink
                  className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </a>
            ) : (
              <Button to="/contact" variant="link">
                Discuss a Similar Build
              </Button>
            )}
          </div>
        </Reveal>

        <div className="lg:col-span-7 space-y-3">
          <ClipImageReveal delay={0.08} radius="20px" direction="center">
            <Link
              to={`/portfolio#${project.slug}`}
              aria-label={`Open ${project.title} portfolio gallery`}
              className="group relative block rounded-[20px] overflow-hidden border border-black/[0.08] hover:border-black/[0.16] bg-[#f8f6f2] shadow-[0_6px_28px_rgba(0,0,0,0.05)] hover:shadow-[0_16px_42px_rgba(0,0,0,0.09)] transition-all duration-300"
            >
              <div
                className="overflow-hidden relative"
                style={{
                  aspectRatio: `${displayWidth} / ${displayHeight}`,
                }}
              >
                <AnimatePresence mode="wait">
                  <motion.img
                    key={displaySrc}
                    src={displaySrc}
                    alt={displayAlt}
                    width={displayWidth}
                    height={displayHeight}
                    loading="lazy"
                    decoding="async"
                    initial={prefersReduced ? false : { opacity: 0, scale: 1.015 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={prefersReduced ? undefined : { opacity: 0, scale: 0.99 }}
                    transition={{ duration: 0.28, ease: PREMIUM_EASE }}
                    className="w-full h-full object-contain transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                  />
                </AnimatePresence>

                <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent px-4 py-3 flex items-center justify-between text-white opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                  <span className="text-[12.5px] font-medium truncate">{displayTitle}</span>
                  <span className="text-[11.5px] text-white/85 shrink-0 inline-flex items-center gap-1">
                    <span>Open Gallery</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </span>
                </div>
              </div>
            </Link>
          </ClipImageReveal>

          <div className="grid grid-cols-3 gap-3">
            {previewThumbs.map((shot, thumbIdx) => {
              const targetIdx = project.screenshots.findIndex((s) => s.id === shot.id);
              const isSelected = targetIdx === activeShotIndex;

              return (
                <Reveal key={shot.id} direction="up" delay={0.1 + thumbIdx * 0.05}>
                  <button
                    type="button"
                    onMouseEnter={() => {
                      if (targetIdx >= 0) setActiveShotIndex(targetIdx);
                    }}
                    onFocus={() => {
                      if (targetIdx >= 0) setActiveShotIndex(targetIdx);
                    }}
                    onClick={() => {
                      if (targetIdx >= 0) setActiveShotIndex(targetIdx);
                    }}
                    aria-label={`Preview ${shot.title} from ${project.title}`}
                    aria-pressed={isSelected}
                    className={`w-full text-left group block rounded-[14px] overflow-hidden border bg-white hover:-translate-y-0.5 hover:shadow-md transition-all duration-200 cursor-pointer ${
                      isSelected
                        ? 'border-[#0071e3] ring-2 ring-[#0071e3]/20 shadow-sm'
                        : 'border-black/[0.08] hover:border-black/20'
                    }`}
                  >
                    <div
                      className="bg-[#f8f6f2] overflow-hidden"
                      style={{ aspectRatio: `${shot.width} / ${shot.height}` }}
                    >
                      <img
                        src={shot.src}
                        alt={shot.alt}
                        width={shot.width}
                        height={shot.height}
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-contain transition-transform duration-300 group-hover:scale-[1.03]"
                      />
                    </div>
                    <p
                      className={`px-2.5 py-1.5 text-[11.5px] font-medium truncate border-t border-black/[0.05] transition-colors ${
                        isSelected ? 'text-[#0066cc]' : 'text-[#1d1d1f]'
                      }`}
                    >
                      {shot.title}
                    </p>
                  </button>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </SpotlightCard>
  );
};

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
      <Section variant="white" className="relative pt-16 pb-20 md:pt-24 md:pb-28">
        <HeroAmbientField />

        <Container className="relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <Reveal direction="down" immediate delay={0.04} distance={14}>
              <p className="text-[13px] font-medium text-[#6e6e73] tracking-[0.01em] mb-4">
                Software Engineering & Digital Transformation
              </p>
            </Reveal>

            <h1 className="text-[clamp(2.5rem,5.5vw,5rem)] font-semibold tracking-[-0.035em] leading-[1.05] text-[#1d1d1f] [text-wrap:balance]">
              <WordReveal
                text="Software engineered for"
                as="span"
                immediate
                delay={0.06}
                stagger={0.055}
                className="block"
              />
              <WordReveal
                text="what your business builds next."
                as="span"
                immediate
                delay={0.18}
                stagger={0.055}
                className="block"
              />
            </h1>

            <Reveal direction="up" immediate delay={0.32} distance={16}>
              <p className="mt-6 text-[18px] md:text-[21px] leading-[1.45] text-[#6e6e73] max-w-2xl mx-auto font-normal">
                Axentra Technologies helps businesses, startups and organizations turn ideas into
                powerful digital products and software solutions.
              </p>
            </Reveal>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-5">
              <Reveal direction="up" immediate delay={0.38} distance={14}>
                <Button to="/contact" variant="primary" size="lg">
                  Start Your Project
                </Button>
              </Reveal>
              <Reveal direction="up" immediate delay={0.44} distance={14}>
                <Button to="/services" variant="link" size="lg">
                  Explore Our Services
                </Button>
              </Reveal>
            </div>
          </div>

          <div className="relative mt-14 md:mt-16">
            <ParallaxFrame offset={18}>
              <ClipImageReveal immediate delay={0.28} radius="28px" direction="up">
                <div className="group rounded-[28px] overflow-hidden border border-black/[0.08] bg-[#f5f5f7] shadow-[0_12px_48px_rgba(0,0,0,0.06)] hover:shadow-[0_22px_60px_rgba(0,0,0,0.09)] transition-shadow duration-500">
                  {!heroImgErr ? (
                    <img
                      src={studioHeroImg}
                      alt="Axentra Technologies software engineering workstation"
                      decoding="async"
                      fetchPriority="high"
                      onError={() => setHeroImgErr(true)}
                      className="w-full h-[260px] sm:h-[380px] md:h-[480px] object-cover transition-transform duration-700 ease-out group-hover:scale-[1.022]"
                    />
                  ) : (
                    <div className="w-full h-[260px] sm:h-[380px] md:h-[480px] bg-gradient-to-br from-[#f5f5f7] to-[#e8e8ed] flex items-center justify-center p-8 text-center">
                      <p className="text-[15px] text-[#6e6e73]">
                        Custom Software · Web & Mobile Applications · AI & Cloud Systems
                      </p>
                    </div>
                  )}
                </div>
              </ClipImageReveal>
            </ParallaxFrame>

            {/* Floating Studio Capability Anchors (Desktop) */}
            <div className="hidden lg:block pointer-events-none">
              <ParallaxFrame
                offset={14}
                className="absolute -top-5 -left-4 z-20"
              >
                <Reveal direction="left" immediate delay={0.48} distance={18}>
                  <div className="flex items-center gap-3 px-4 py-3 rounded-2xl bg-white/90 backdrop-blur-xl border border-black/[0.08] shadow-[0_10px_30px_rgba(0,0,0,0.08)]">
                    <span className="w-9 h-9 rounded-xl bg-[#0071e3]/10 text-[#0071e3] flex items-center justify-center shrink-0">
                      <Layers className="w-4 h-4 stroke-[1.75]" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="text-[12.5px] font-semibold text-[#1d1d1f] leading-tight">
                        Full-Stack & Cloud
                      </p>
                      <p className="text-[11px] text-[#6e6e73] mt-0.5">
                        React · Node.js · PostgreSQL
                      </p>
                    </div>
                  </div>
                </Reveal>
              </ParallaxFrame>

              <ParallaxFrame
                offset={-16}
                className="absolute -bottom-5 -right-4 z-20"
              >
                <Reveal direction="right" immediate delay={0.54} distance={18}>
                  <div className="flex items-center gap-3 px-4 py-3 rounded-2xl bg-[#1d1d1f]/95 backdrop-blur-xl border border-white/[0.12] shadow-[0_14px_34px_rgba(0,0,0,0.18)]">
                    <span className="w-9 h-9 rounded-xl bg-[#2997ff]/15 text-[#2997ff] flex items-center justify-center shrink-0">
                      <Cpu className="w-4 h-4 stroke-[1.75]" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="text-[12.5px] font-semibold text-white leading-tight">
                        AI & Custom Systems
                      </p>
                      <p className="text-[11px] text-[#a1a1a6] mt-0.5">
                        Automation · ERP · Mobile
                      </p>
                    </div>
                  </div>
                </Reveal>
              </ParallaxFrame>
            </div>
          </div>
        </Container>
      </Section>

      {/* 2. Company Overview */}
      <Section variant="alt">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <Reveal direction="left" className="lg:col-span-6 space-y-6">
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
              <RevealGroup stagger={0.07} className="space-y-3 pt-2 text-[15px] text-[#1d1d1f]">
                {[
                  'Full-lifecycle product design, engineering, cloud deployment, and maintenance',
                  'Architecture tailored to your operational complexity and growth stage',
                  'Clear milestone visibility with direct engineering accountability',
                ].map((point) => (
                  <RevealItem key={point} direction="left" distance={16}>
                    <div className="flex items-start gap-3">
                      <span className="mt-1 w-5 h-5 rounded-full bg-[#0071e3]/10 text-[#0071e3] flex items-center justify-center shrink-0">
                        <Check className="w-3.5 h-3.5 stroke-[2]" aria-hidden="true" />
                      </span>
                      <span>{point}</span>
                    </div>
                  </RevealItem>
                ))}
              </RevealGroup>
              <div className="pt-2">
                <Button to="/about" variant="link">
                  Learn about our approach
                </Button>
              </div>
            </Reveal>

            <div className="lg:col-span-6">
              <ParallaxFrame offset={16}>
                <ClipImageReveal direction="left" delay={0.08} radius="24px">
                  <div className="group rounded-[24px] overflow-hidden border border-black/[0.08] bg-white shadow-[0_6px_30px_rgba(0,0,0,0.04)] hover:shadow-[0_16px_44px_rgba(0,0,0,0.08)] transition-shadow duration-300">
                    {!craftImgErr ? (
                      <img
                        src={designCraftImg}
                        alt="Product design wireframes and engineering architecture desk"
                        loading="lazy"
                        decoding="async"
                        onError={() => setCraftImgErr(true)}
                        className="w-full h-[300px] sm:h-[380px] object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                      />
                    ) : (
                      <div className="w-full h-[300px] sm:h-[380px] bg-[#e8e8ed] flex items-center justify-center p-8 text-[#6e6e73] text-sm">
                        Architecture & Product Craftsmanship
                      </div>
                    )}
                  </div>
                </ClipImageReveal>
              </ParallaxFrame>
            </div>
          </div>
        </Container>
      </Section>

      {/* 3. Services Overview */}
      <Section variant="white">
        <Container>
          <Reveal direction="up">
            <SectionHeading
              eyebrow="What We Build"
              title="Comprehensive software capabilities under one roof."
              subtitle="Eight specialized engineering and design practices built to take products from concept to dependable production."
            />
          </Reveal>

          <RevealGroup
            stagger={0.055}
            className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5"
          >
            {SERVICES.map((service) => (
              <RevealItem key={service.id} direction="up" className="h-full">
                <ServiceCard service={service} surface="alt" />
              </RevealItem>
            ))}
          </RevealGroup>
        </Container>
      </Section>

      {/* 4. Technologies We Use */}
      <Section variant="alt" id="technologies">
        <Container>
          <Reveal direction="down">
            <SectionHeading
              eyebrow="Technologies We Use"
              title="Proven engineering tools across web, mobile, AI, and cloud."
              subtitle="We select dependable languages, frameworks, and cloud services matched to your product's performance and long-term maintainability."
            />
          </Reveal>

          {/* Marquee Strip using getTechLogo */}
          <Reveal direction="fade" delay={0.08} className="mt-12">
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
                          className="flex items-center gap-3 px-5 py-3.5 rounded-2xl bg-white border border-black/[0.08] hover:border-[#0071e3]/35 shadow-[0_2px_12px_rgba(0,0,0,0.03)] hover:shadow-[0_8px_22px_rgba(0,0,0,0.06)] hover:-translate-y-0.5 transition-all duration-200 shrink-0"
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
          <div className="mt-12">
            <TechGrid />
          </div>
        </Container>
      </Section>

      {/* 5. Why Choose Axentra */}
      <Section variant="white">
        <Container>
          <Reveal direction="up">
            <SectionHeading
              eyebrow="Why Axentra"
              title="Engineering principles that protect your investment."
              subtitle="Clean delivery comes down to discipline—listening closely, architecting thoughtfully, and communicating clearly."
            />
          </Reveal>

          <RevealGroup
            stagger={0.055}
            className="mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-10"
          >
            {WHY_CHOOSE_ITEMS.map((item, idx) => (
              <RevealItem key={item.title} direction="up">
                <div className="group">
                  <LineDraw delay={idx * 0.05} />
                  <div className="pt-6">
                    <p className="text-[12px] font-medium text-[#6e6e73] group-hover:text-[#0071e3] tabular-nums mb-2 transition-colors duration-200">
                      0{idx + 1}
                    </p>
                    <h3 className="text-[20px] font-semibold tracking-[-0.015em] text-[#1d1d1f] mb-2">
                      {item.title}
                    </h3>
                    <p className="text-[15px] leading-[1.6] text-[#6e6e73]">
                      {item.description}
                    </p>
                  </div>
                </div>
              </RevealItem>
            ))}
          </RevealGroup>
        </Container>
      </Section>

      {/* 6. Development Process (Dark Feature Section) */}
      <Section variant="dark">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-14">
            <Reveal direction="left" className="lg:col-span-6 space-y-5">
              <SectionHeading
                eyebrow="How We Deliver"
                title="A clear seven-stage engineering process."
                subtitle="Every engagement follows a structured cadence so stakeholders always know what is designed, built, tested, and shipped next."
                align="left"
                dark
              />
            </Reveal>

            <div className="lg:col-span-6">
              <ParallaxFrame offset={14}>
                <ClipImageReveal direction="center" delay={0.08} radius="24px">
                  <div className="group rounded-[24px] overflow-hidden border border-white/[0.12] hover:border-white/[0.24] bg-[#1d1d1f] transition-colors duration-300">
                    {!darkImgErr ? (
                      <img
                        src={architectureDarkImg}
                        alt="Modular engineering infrastructure architecture"
                        loading="lazy"
                        decoding="async"
                        onError={() => setDarkImgErr(true)}
                        className="w-full h-[220px] sm:h-[260px] object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                      />
                    ) : (
                      <div className="w-full h-[220px] sm:h-[260px] bg-[#1d1d1f] flex items-center justify-center p-6 text-[#a1a1a6] text-sm">
                        Precision Software Architecture
                      </div>
                    )}
                  </div>
                </ClipImageReveal>
              </ParallaxFrame>
            </div>
          </div>

          <RevealGroup
            stagger={0.05}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
          >
            {PROCESS_STAGES.map((stage) => (
              <RevealItem key={stage.step} direction="up" className="h-full">
                <SpotlightCard dark className="rounded-[20px] h-full">
                  <div className="relative z-10 rounded-[20px] bg-[#1d1d1f] border border-white/[0.1] hover:border-[#2997ff]/40 hover:bg-[#242426] hover:-translate-y-1 transition-all duration-300 ease-out p-6 h-full flex flex-col justify-between">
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
                </SpotlightCard>
              </RevealItem>
            ))}
          </RevealGroup>
        </Container>
      </Section>

      {/* 7. Portfolio Preview */}
      <Section variant="white" id="portfolio">
        <Container>
          <Reveal direction="up">
            <SectionHeading
              eyebrow="Our Work"
              title="Portfolio & Real Client Builds"
              subtitle="A direct look at completed business software engineered by Axentra Technologies."
            />
          </Reveal>

          {PORTFOLIO_PROJECTS.length === 0 ? (
            <Reveal direction="scale" delay={0.1} className="mt-12">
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
              {PORTFOLIO_PROJECTS.map((project) => (
                <HomePortfolioCard key={project.id} project={project} />
              ))}

              <Reveal direction="fade" delay={0.1} className="text-center pt-2">
                <Link
                  to="/portfolio"
                  className="group inline-flex items-center gap-1.5 text-[15px] font-medium text-[#0066cc] hover:underline"
                >
                  <span>View all project galleries on Portfolio</span>
                  <ArrowRight
                    className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </Link>
              </Reveal>
            </div>
          )}
        </Container>
      </Section>

      {/* 8. Business Call-To-Action */}
      <Section variant="alt">
        <Container size="narrow">
          <div className="text-center space-y-6">
            <Reveal direction="scale">
              <SectionHeading
                eyebrow="Start a Conversation"
                title="Ready to turn your software idea into a reliable product?"
                subtitle="Share your goals, timeline, and requirements. Our team will respond with clear next steps and architectural recommendations."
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
                  Browse All Services
                </Button>
              </Reveal>
            </div>
          </div>
        </Container>
      </Section>

      {/* 9. Internship Program Preview */}
      <Section variant="white" compact>
        <Container>
          <Reveal direction="up">
            <SpotlightCard className="rounded-[28px] border border-black/[0.08] hover:border-black/[0.14] bg-[#f5f5f7] transition-colors duration-300">
              <div className="relative z-10 p-8 sm:p-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
                <Reveal direction="left" delay={0.06} className="max-w-2xl space-y-3">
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
                </Reveal>
                <Reveal direction="right" delay={0.12} className="shrink-0">
                  <Button to="/internships" variant="secondary" showChevron>
                    Explore Internship Programs
                  </Button>
                </Reveal>
              </div>
            </SpotlightCard>
          </Reveal>
        </Container>
      </Section>
    </>
  );
};
