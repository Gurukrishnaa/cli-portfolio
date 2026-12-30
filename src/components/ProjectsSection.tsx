import { useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import { gsap, useGSAP } from '../lib/gsap';
import CardSwap, { Card, type CardSwapHandle } from './reactbits/CardSwap';
import BlurText from './reactbits/BlurText';

interface SpecLine {
  key: string;
  value: string;
  accent?: boolean;
}

interface Project {
  index: string;
  slug: string;
  title: string;
  subtitle: string;
  category: string;
  year: string;
  award?: string;
  description: string;
  highlights: string[];
  stack: string[];
  specs: SpecLine[];
  githubUrl: string;
}

const PROJECTS: Project[] = [
  {
    index: '01',
    slug: 'corpvault.sys',
    title: 'CorpVault',
    subtitle: 'Enterprise Security & HR Platform',
    category: 'Full-Stack',
    year: '2026',
    description:
      'Real-time Security Operations Dashboard and HR module with RBAC, JWT authentication, and a FastAPI anomaly-detection service.',
    highlights: [
      'Zero-trust RBAC with Admin/Employee roles & bcrypt JWT auth',
      'Live telemetry dashboard with device fingerprinting & quarantine',
      'OpenAPI-documented REST APIs + Scikit-learn anomaly detection',
    ],
    stack: ['Next.js', 'TypeScript', 'Express.js', 'PostgreSQL', 'Redis', 'FastAPI', 'Docker'],
    specs: [
      { key: 'ACCESS', value: 'RBAC · JWT + bcrypt' },
      { key: 'TELEMETRY', value: 'LIVE DEVICE STREAM', accent: true },
      { key: 'SERVICE', value: 'FastAPI · Scikit-learn' },
    ],
    githubUrl: 'https://github.com/Gurukrishnaa',
  },
  {
    index: '02',
    slug: 'pulmo-track.ai',
    title: 'Pulmo-Track',
    subtitle: 'AI Lung Cancer Monitoring System',
    category: 'Applied AI',
    year: '2025',
    award: '3rd Prize · Digithon 2.0',
    description:
      'Medical report analysis system embedding patient reports into a vector database with Hugging Face transformers for longitudinal insight.',
    highlights: [
      'Automated report ingestion into vector embeddings for retrieval',
      'Hugging Face transformer agent improving accuracy by 20%',
      'Pipeline designed to scale for longitudinal patient history',
    ],
    stack: ['Python', 'Hugging Face', 'Machine Learning', 'Vector DB'],
    specs: [
      { key: 'STORAGE', value: 'Vector Embeddings DB' },
      { key: 'MODEL', value: 'HF Transformer · +20%', accent: true },
      { key: 'AWARD', value: '3rd · Digithon 2.0' },
    ],
    githubUrl: 'https://github.com/DINESHLINGAM-6/Pulmo-track',
  },
  {
    index: '03',
    slug: 'autopod.cli',
    title: 'AutoPod',
    subtitle: 'Automated Container Lifecycle Manager',
    category: 'Systems',
    year: '2025',
    description:
      'Container orchestration tool using Podman and GitHub Webhooks to trigger automatic pulls, rebuilds, and restarts on every push.',
    highlights: [
      'Multi-container lifecycle orchestration built on Podman',
      'GitHub Webhooks for push-to-redeploy automation',
      'Flask backend with SQLite persistence for container state',
    ],
    stack: ['Python', 'Flask', 'Podman', 'SQLite', 'GitHub Webhooks'],
    specs: [
      { key: 'TRIGGER', value: 'POST /webhook → pull' },
      { key: 'RUNTIME', value: 'Podman rebuild & restart', accent: true },
      { key: 'STATE', value: 'Flask · SQLite persisted' },
    ],
    githubUrl: 'https://github.com/Ajay73588/AUTOPOD_INTELLIGENT_CONTAINER',
  },
  {
    index: '04',
    slug: 'food-chain.stx',
    title: 'Food Supply Chain',
    subtitle: 'Farm-to-Table Provenance Platform',
    category: 'Blockchain',
    year: '2025',
    description:
      'Full-stack food supply chain platform built on Stacks blockchain and Clarity smart contracts for transparent, tamper-proof provenance from farm to table.',
    highlights: [
      'Role-based views for Farmers, Processors, Distributors & Retailers',
      'QR code batch tracking with Leather wallet integration',
      'Immutable on-chain records powered by Clarity smart contracts',
    ],
    stack: ['TypeScript', 'React', 'Stacks', 'Clarity', 'Leather Wallet'],
    specs: [
      { key: 'FLOW', value: 'FARM → PROCESS → RETAIL' },
      { key: 'LEDGER', value: 'Stacks · Clarity Contract', accent: true },
      { key: 'IDENTITY', value: 'QR Batch · Leather Wallet' },
    ],
    githubUrl: 'https://github.com/Gurukrishnaa/Food_Supply-Chain',
  },
  {
    index: '05',
    slug: 'fuelx.apk',
    title: 'FuelX',
    subtitle: 'Native Music Streaming & Offline Player',
    category: 'Android',
    year: '2026',
    description:
      'Native Kotlin & Jetpack Compose music player featuring offline downloads, synchronized lyrics, multi-language discovery, and playlist migration.',
    highlights: [
      'Media3 ExoPlayer background playback with synced LRCLIB lyrics',
      'One-click paginated playlist import from Spotify & YouTube',
      'Offline downloads, Coil disk caching & Clean Architecture (UDF)',
    ],
    stack: ['Kotlin', 'Jetpack Compose', 'Media3', 'OkHttp', 'Coroutines'],
    specs: [
      { key: 'ENGINE', value: 'Media3 ExoPlayer · UDF' },
      { key: 'IMPORT', value: 'Spotify & YouTube Sync', accent: true },
      { key: 'OFFLINE', value: 'Downloads · LRCLIB Sync' },
    ],
    githubUrl: 'https://github.com/Gurukrishnaa/fuelx',
  },
];

export default function ProjectsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const swapRef = useRef<CardSwapHandle>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const active = PROJECTS[activeIndex] ?? PROJECTS[0];

  useGSAP(
    () => {
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (reduced) return;

      gsap.fromTo(
        '[data-proj-meta]',
        { clipPath: 'inset(0% 100% 0% 0%)', opacity: 0, x: -16 },
        {
          clipPath: 'inset(0% 0% 0% 0%)',
          opacity: 1,
          x: 0,
          duration: 0.7,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 78%',
            toggleActions: 'play none none reverse',
          },
        }
      );

      gsap.from('[data-proj-row]', {
        y: 22,
        opacity: 0,
        duration: 0.6,
        stagger: 0.09,
        ease: 'power3.out',
        clearProps: 'transform',
        scrollTrigger: {
          trigger: '[data-proj-list]',
          start: 'top 84%',
          toggleActions: 'play none none reverse',
        },
      });

      gsap.from('[data-proj-chip]', {
        y: 14,
        opacity: 0,
        duration: 0.45,
        stagger: 0.045,
        ease: 'power3.out',
        clearProps: 'transform',
        scrollTrigger: {
          trigger: '[data-proj-chips]',
          start: 'top 88%',
          toggleActions: 'play none none reverse',
        },
      });

      gsap.from('[data-proj-controls]', {
        y: 20,
        opacity: 0,
        duration: 0.6,
        ease: 'power3.out',
        clearProps: 'transform',
        scrollTrigger: {
          trigger: '[data-proj-controls]',
          start: 'top 92%',
          toggleActions: 'play none none reverse',
        },
      });

      // Subtle scrubbed parallax drift on the 3D card stack as you scroll past
      gsap.fromTo(
        '[data-proj-stack]',
        { y: 42 },
        {
          y: -30,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.4,
          },
        }
      );
      // Animate chips & active card content whenever active project swaps
      gsap.fromTo(
        '[data-proj-chip]',
        { y: 10, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.42,
          stagger: 0.04,
          ease: 'power3.out',
          clearProps: 'transform',
        }
      );
      gsap.fromTo(
        `[data-card-body="${activeIndex}"]`,
        { y: 14, opacity: 0.45 },
        {
          y: 0,
          opacity: 1,
          duration: 0.5,
          ease: 'power3.out',
          clearProps: 'transform',
        }
      );
    },
    { scope: sectionRef, dependencies: [activeIndex] }
  );

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="relative z-10 mx-auto flex min-h-[96vh] w-full max-w-[1440px] items-center px-8 pt-28 pb-24 sm:px-14 md:px-20 lg:px-24"
    >
      <div className="grid w-full grid-cols-1 items-center gap-14 lg:grid-cols-12 lg:gap-12">
        {/* Left: Neat Editorial Spec Column */}
        <div className="flex w-full max-w-[460px] flex-col items-start lg:col-span-5">
          <div
            data-proj-meta
            className="mb-6 flex w-full items-center justify-between border-b border-white/[0.1] pb-3 font-mono text-[11px] uppercase tracking-[0.2em]"
          >
            <span className="text-[#3EE07A]">02 / Projects</span>
            <span className="text-[#73777E] tabular-nums">
              {active.index} — 0{PROJECTS.length}
            </span>
          </div>

          <BlurText
            key={active.index}
            text={active.title}
            effect="blur"
            animateBy="words"
            direction="top"
            trigger="load"
            delay={45}
            stepDuration={0.32}
            blur={8}
            distance={22}
            className="font-['Space_Grotesk',sans-serif] text-[clamp(2.2rem,4.6vw,3.6rem)] font-bold leading-[1.02] tracking-[-0.035em] text-[#F2F2F2]"
          />

          <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[11px] uppercase tracking-[0.14em] text-[#8A8F94]">
            <span>{active.subtitle}</span>
            {active.award && (
              <>
                <span className="text-white/20">/</span>
                <span className="text-[#3EE07A]">{active.award}</span>
              </>
            )}
          </div>

          <BlurText
            key={`desc-${active.index}`}
            text={active.description}
            effect="blur"
            animateBy="words"
            direction="top"
            trigger="load"
            delay={22}
            stepDuration={0.28}
            blur={5}
            distance={14}
            className="mt-6 max-w-md text-[0.98rem] leading-[1.72] text-[#9CA3AF]"
          />

          <ul
            data-proj-list
            className="mt-7 w-full divide-y divide-white/[0.07] border-y border-white/[0.07]"
          >
            {active.highlights.map((item, i) => (
              <li
                key={`${active.index}-${item}`}
                data-proj-row
                className="grid grid-cols-[1.6rem_1fr] items-start gap-2.5 rounded-sm px-2 -mx-2 py-3 text-sm leading-relaxed text-[#D1D5DB] transition-colors duration-200 hover:bg-white/[0.03]"
              >
                <span className="mt-0.5 font-mono text-[10px] text-[#3EE07A]">
                  0{i + 1}
                </span>
                <BlurText
                  text={item}
                  effect="blur"
                  animateBy="words"
                  direction="top"
                  trigger="load"
                  delay={14}
                  stepDuration={0.25}
                  blur={4}
                  distance={10}
                />
              </li>
            ))}
          </ul>

          <div data-proj-chips className="mt-6 flex flex-wrap gap-1.5">
            {active.stack.map((tech) => (
              <span
                key={`${active.index}-${tech}`}
                data-proj-chip
                className="cursor-default rounded-sm border border-white/[0.12] bg-[#0B0B0D] px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.1em] text-[#A1A1AA] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#3EE07A]/60 hover:text-[#3EE07A]"
              >
                {tech}
              </span>
            ))}
          </div>

          {/* Controls */}
          <div
            data-proj-controls
            className="mt-9 flex w-full flex-wrap items-center justify-between gap-4 border-t border-white/[0.07] pt-6"
          >
            <div className="flex items-center gap-3">
              <a
                href={active.githubUrl}
                target="_blank"
                rel="noreferrer noopener"
                className="group inline-flex items-center gap-2.5 rounded-sm bg-[#F2F2F2] px-5 py-2.5 font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#08080A] transition-colors duration-200 hover:bg-[#3EE07A]"
              >
                <span>Source</span>
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  aria-label="Previous project"
                  onClick={() => swapRef.current?.prev()}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-sm border border-white/[0.16] bg-[#0B0B0D] text-[#F2F2F2] transition-colors duration-200 hover:border-[#3EE07A] hover:text-[#3EE07A]"
                >
                  <ArrowLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  aria-label="Next project"
                  onClick={() => swapRef.current?.next()}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-sm border border-white/[0.16] bg-[#0B0B0D] text-[#F2F2F2] transition-colors duration-200 hover:border-[#3EE07A] hover:text-[#3EE07A]"
                >
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="flex items-center gap-1.5" aria-hidden="true">
              {PROJECTS.map((p, i) => (
                <span
                  key={p.index}
                  className={`h-[2px] transition-all duration-300 ${
                    i === activeIndex ? 'w-7 bg-[#3EE07A]' : 'w-3 bg-white/20'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Right: Matte Industrial Spec-Plate 3D CardSwap Stack */}
        <div
          data-proj-stack
          className="flex h-[500px] w-full items-center justify-center sm:h-[580px] lg:col-span-7 lg:justify-end"
        >
          <CardSwap
            ref={swapRef}
            width={540}
            height={390}
            cardDistance={56}
            verticalDistance={62}
            depth={90}
            skewAmount={5}
            visibleCards={4}
            delay={5500}
            autoplay
            pauseOnHover
            draggable
            bounce={0.28}
            parallax={0.4}
            hoverSpread={0.14}
            dim={0.5}
            cardRadius={12}
            theme="dark"
            onChange={(idx) => setActiveIndex(idx)}
            onCardClick={(idx) => {
              if (idx === activeIndex) {
                window.open(PROJECTS[idx].githubUrl, '_blank', 'noreferrer,noopener');
              }
            }}
          >
            {PROJECTS.map((project, idx) => (
              <Card
                key={project.index}
                style={{ backgroundColor: '#F4F4F2', backgroundImage: 'none' }}
                className="group !flex !flex-col !overflow-hidden !rounded-xl !border !border-black/15 !p-0 !text-left !text-[#111114] !shadow-[0_32px_70px_-18px_rgba(0,0,0,0.85)] transition-colors duration-200 hover:!border-[#16A34A]/70"
              >
                {/* Solid Window Title Bar */}
                <div className="flex w-full shrink-0 items-center justify-between border-b border-black/10 bg-[#E6E6E2] px-6 py-3.5">
                  <div className="flex items-center gap-2">
                    <span className="h-2.5 w-2.5 rounded-full bg-[#16A34A]" />
                    <span className="h-2.5 w-2.5 rounded-full bg-black/15" />
                    <span className="h-2.5 w-2.5 rounded-full bg-black/15" />
                  </div>
                  <span className="font-mono text-[11px] font-medium tracking-[0.06em] text-[#52525B]">
                    {project.slug}
                  </span>
                  <span className="font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-[#71717A] tabular-nums">
                    {project.index} · {project.year}
                  </span>
                </div>

                {/* Inner Body with Responsive Padding */}
                <div
                  data-card-body={idx}
                  className="flex w-full flex-1 flex-col justify-between p-4 sm:p-7"
                >
                  {/* Recessed Architecture Spec Box */}
                  <div className="w-full rounded-md border border-black/10 bg-[#E9E9E5] p-3.5 sm:p-5">
                    <div className="mb-2.5 flex items-center justify-between border-b border-black/10 pb-2 font-mono text-[9.5px] font-semibold uppercase tracking-[0.14em] sm:mb-3 sm:text-[10px] sm:tracking-[0.16em]">
                      <span className="text-[#52525B]">{project.category}</span>
                      {project.award ? (
                        <span className="text-[#15803D]">{project.award}</span>
                      ) : (
                        <span className="text-[#71717A]">SPECIFICATION</span>
                      )}
                    </div>
                    <div className="space-y-1.5 font-mono text-[10.5px] sm:space-y-2.5 sm:text-[11.5px]">
                      {project.specs.map((spec) => (
                        <div
                          key={spec.key}
                          className="flex items-center justify-between gap-3 sm:gap-4"
                        >
                          <span className="text-[#71717A]">{spec.key}</span>
                          <span
                            className={
                              spec.accent
                                ? 'truncate font-semibold text-[#15803D]'
                                : 'truncate font-medium text-[#18181B]'
                            }
                          >
                            {spec.value}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Bold Bottom Title + Action */}
                  <div className="mt-4 flex w-full items-end justify-between gap-3 sm:mt-6 sm:gap-4">
                    <div className="min-w-0">
                      <h3 className="font-['Space_Grotesk',sans-serif] text-[1.45rem] font-bold leading-none tracking-[-0.035em] text-[#09090B] sm:text-[2.1rem]">
                        {project.title}
                      </h3>
                      <p className="mt-1.5 truncate font-mono text-[10px] text-[#52525B] sm:mt-2 sm:text-[11px]">
                        {project.stack.slice(0, 4).join(' · ')}
                      </p>
                    </div>
                    <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-[#09090B] text-[#F4F4F2] transition-colors duration-200 group-hover:bg-[#16A34A] group-hover:text-white sm:h-10 sm:w-10">
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </div>
                </div>
              </Card>
            ))}
          </CardSwap>
        </div>
      </div>
    </section>
  );
}
