import { lazy, Suspense, useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState, type FormEvent } from 'react';
import Lenis from 'lenis';
import { gsap, ScrollTrigger, useGSAP } from './lib/gsap';
import {
  SiAngular,
  SiC,
  SiCplusplus,
  SiDocker,
  SiEclipseide,
  SiExpress,
  SiFastapi,
  SiFirebase,
  SiFlask,
  SiGit,
  SiGithubactions,
  SiJavascript,
  SiJsonwebtokens,
  SiKeycloak,
  SiMongodb,
  SiMysql,
  SiNestjs,
  SiNextdotjs,
  SiNodedotjs,
  SiNumpy,
  SiPandas,
  SiPodman,
  SiPostgresql,
  SiPython,
  SiRabbitmq,
  SiReact,
  SiRedis,
  SiSqlite,
  SiSwagger,
  SiTailwindcss,
  SiTypescript,
} from 'react-icons/si';
import { ArrowUp, ArrowUpRight, Check, Copy, Download, Github, Linkedin, Mail, Send } from 'lucide-react';
import { FaAws, FaCode, FaDatabase, FaJava, FaServer, FaXTwitter } from 'react-icons/fa6';
import Galaxy from './components/reactbits/Galaxy';
import TechText from './components/reactbits/TechText';
import LogoLoop, { type LogoItem } from './components/reactbits/LogoLoop';
import StickerPeel from './components/reactbits/StickerPeel';
import GooeyNav, { type GooeyNavItem } from './components/reactbits/GooeyNav';
import ProjectsSection from './components/ProjectsSection';
import BlurText from './components/reactbits/BlurText';
import AnimatedContent from './components/reactbits/AnimatedContent';
import BorderGlow from './components/reactbits/BorderGlow';
import ProfileCard from './components/reactbits/ProfileCard';
import { createVsCodeTexture } from './lib/createVsCodeTexture';
import * as THREE from 'three';

const ModelViewer = lazy(() => import('./components/reactbits/ModelViewer'));

const NAV_ITEMS: GooeyNavItem[] = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Projects', href: '#projects' },
  { label: 'Skills', href: '#skills' },
  { label: 'Experience', href: '#experience' },
  { label: 'Contact', href: '#contact' },
];

const LANGUAGES_AND_FRAMEWORKS: LogoItem[] = [
  { node: <SiCplusplus />, title: 'C++', hoverColor: '#3EE07A' },
  { node: <SiC />, title: 'C', hoverColor: '#3EE07A' },
  { node: <FaJava />, title: 'Java', hoverColor: '#3EE07A' },
  { node: <SiPython />, title: 'Python', hoverColor: '#3EE07A' },
  { node: <FaDatabase />, title: 'SQL', hoverColor: '#3EE07A' },
  { node: <SiJavascript />, title: 'JavaScript', hoverColor: '#3EE07A' },
  { node: <SiTypescript />, title: 'TypeScript', hoverColor: '#3EE07A' },
  { node: <SiReact />, title: 'React.js', hoverColor: '#3EE07A' },
  { node: <SiAngular />, title: 'Angular', hoverColor: '#3EE07A' },
  { node: <SiNextdotjs />, title: 'Next.js', hoverColor: '#3EE07A' },
  { node: <SiNodedotjs />, title: 'Node.js', hoverColor: '#3EE07A' },
  { node: <SiNestjs />, title: 'NestJS', hoverColor: '#3EE07A' },
  { node: <SiExpress />, title: 'Express.js', hoverColor: '#3EE07A' },
  { node: <SiFastapi />, title: 'FastAPI', hoverColor: '#3EE07A' },
  { node: <SiFlask />, title: 'Flask', hoverColor: '#3EE07A' },
  { node: <SiTailwindcss />, title: 'Tailwind CSS', hoverColor: '#3EE07A' },
  { node: <SiNumpy />, title: 'NumPy', hoverColor: '#3EE07A' },
  { node: <SiPandas />, title: 'Pandas', hoverColor: '#3EE07A' },
];

const DATABASES_AND_TOOLS: LogoItem[] = [
  { node: <SiPostgresql />, title: 'PostgreSQL', hoverColor: '#3EE07A' },
  { node: <SiMysql />, title: 'MySQL', hoverColor: '#3EE07A' },
  { node: <SiMongodb />, title: 'MongoDB', hoverColor: '#3EE07A' },
  { node: <SiFirebase />, title: 'Firebase', hoverColor: '#3EE07A' },
  { node: <SiSqlite />, title: 'SQLite', hoverColor: '#3EE07A' },
  { node: <SiGit />, title: 'Git', hoverColor: '#3EE07A' },
  { node: <SiDocker />, title: 'Docker', hoverColor: '#3EE07A' },
  { node: <SiPodman />, title: 'Podman', hoverColor: '#3EE07A' },
  { node: <SiGithubactions />, title: 'GitHub Actions', hoverColor: '#3EE07A' },
  { node: <SiRabbitmq />, title: 'RabbitMQ', hoverColor: '#3EE07A' },
  { node: <SiKeycloak />, title: 'Keycloak', hoverColor: '#3EE07A' },
  { node: <SiRedis />, title: 'Redis', hoverColor: '#3EE07A' },
  { node: <FaAws />, title: 'AWS S3', hoverColor: '#3EE07A' },
  { node: <FaServer />, title: 'AWS EC2', hoverColor: '#3EE07A' },
  { node: <SiSwagger />, title: 'Swagger / OpenAPI', hoverColor: '#3EE07A' },
  { node: <SiJsonwebtokens />, title: 'JWT', hoverColor: '#3EE07A' },
  { node: <FaCode />, title: 'REST APIs', hoverColor: '#3EE07A' },
  { node: <SiEclipseide />, title: 'Eclipse IDE', hoverColor: '#3EE07A' },
];

export default function App() {
  const pageRef = useRef<HTMLDivElement>(null);
  const heroRef = useRef<HTMLElement>(null);
  const aboutRef = useRef<HTMLElement>(null);
  const aboutTextRef = useRef<HTMLDivElement>(null);
  const lenisRef = useRef<Lenis | null>(null);
  const [dinoPos, setDinoPos] = useState<{ x: number; y: number }>({ x: 300, y: 0 });
  const [codePos, setCodePos] = useState<{ x: number; y: number }>({ x: 300, y: -400 });
  const [duckPos, setDuckPos] = useState<{ x: number; y: number }>({ x: 380, y: 400 });
  const [coffeePos, setCoffeePos] = useState<{ x: number; y: number }>({ x: 360, y: 900 });
  const [bugPos, setBugPos] = useState<{ x: number; y: number }>({ x: 380, y: 1400 });
  const [floppyPos, setFloppyPos] = useState<{ x: number; y: number }>({ x: 360, y: 1900 });
  const [activeNav, setActiveNav] = useState(0);
  const [emailCopied, setEmailCopied] = useState(false);
  const [contactName, setContactName] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [contactMessage, setContactMessage] = useState('');
  const [contactStatus, setContactStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
  const [mountModel, setMountModel] = useState(false);
  const expModelRef = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const copyTimerRef = useRef<number | null>(null);
  const statusTimerRef = useRef<number | null>(null);
  const vsCodeTexture = useMemo(() => (typeof document !== 'undefined' ? createVsCodeTexture() : null), []);

  const handleCopyEmail = useCallback(() => {
    const email = 'gurukrishnaa.k@gmail.com';
    const markCopied = () => {
      setEmailCopied(true);
      if (copyTimerRef.current) window.clearTimeout(copyTimerRef.current);
      copyTimerRef.current = window.setTimeout(() => setEmailCopied(false), 2200);
    };
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(email).then(markCopied).catch(markCopied);
    } else {
      markCopied();
    }
  }, []);

  const handleContactSubmit = useCallback(
    async (e: FormEvent<HTMLFormElement>) => {
      e.preventDefault();
      const name = contactName.trim();
      const email = contactEmail.trim();
      const message = contactMessage.trim();
      if (!name || !email || !message || contactStatus === 'sending') return;

      setContactStatus('sending');
      try {
        const res = await fetch('https://formsubmit.co/ajax/gurukrishnaa.k@gmail.com', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            name,
            email,
            message,
            _subject: `Portfolio inquiry from ${name}`,
            _template: 'table',
          }),
        });
        if (!res.ok) throw new Error('Form submission failed');
        setContactName('');
        setContactEmail('');
        setContactMessage('');
        setContactStatus('sent');
      } catch {
        setContactStatus('error');
        const subject = encodeURIComponent(`Portfolio inquiry from ${name}`);
        const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);
        window.location.href = `mailto:gurukrishnaa.k@gmail.com?subject=${subject}&body=${body}`;
      }
      if (statusTimerRef.current) window.clearTimeout(statusTimerRef.current);
      statusTimerRef.current = window.setTimeout(() => setContactStatus('idle'), 5000);
    },
    [contactName, contactEmail, contactMessage, contactStatus]
  );

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) window.clearTimeout(copyTimerRef.current);
      if (statusTimerRef.current) window.clearTimeout(statusTimerRef.current);
    };
  }, []);

  // Smooth inertial scrolling via Lenis synced to GSAP ticker + ScrollTrigger
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    const lenis = new Lenis({
      lerp: 0.085,
      smoothWheel: true,
      syncTouch: false,
      wheelMultiplier: 0.95,
    });
    lenisRef.current = lenis;
    lenis.on('scroll', ScrollTrigger.update);

    const onTick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(onTick);
    gsap.ticker.lagSmoothing(0);

    // Refresh ScrollTrigger once fonts & initial layout settle
    const refreshId = window.setTimeout(() => ScrollTrigger.refresh(), 350);

    return () => {
      window.clearTimeout(refreshId);
      gsap.ticker.remove(onTick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // Defer mounting the heavy Three.js laptop viewer until near the viewport
  useEffect(() => {
    const node = expModelRef.current;
    if (!node) return;
    if (!('IntersectionObserver' in window)) {
      setMountModel(true);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setMountModel(true);
          io.disconnect();
        }
      },
      { rootMargin: '450px 0px' }
    );
    io.observe(node);
    return () => io.disconnect();
  }, []);

  const scrollToSection = useCallback((selector: string) => {
    const target = document.querySelector(selector);
    if (!target) return;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(target as HTMLElement, { duration: 1.05 });
    } else {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  // GSAP ScrollTrigger choreography (GPU-only transforms/opacity, zero UI change)
  useGSAP(
    () => {
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      // 1. Auto-sync active GooeyNav tab with scrolled section
      NAV_ITEMS.forEach((item, idx) => {
        if (!item.href) return;
        const target = document.querySelector(item.href);
        if (!target) return;
        ScrollTrigger.create({
          trigger: target,
          start: 'top 52%',
          end: 'bottom 52%',
          onEnter: () => setActiveNav(idx),
          onEnterBack: () => setActiveNav(idx),
        });
      });

      if (reduced) return;

      // 2. Scrubbed top scroll-progress hairline
      if (progressBarRef.current) {
        gsap.fromTo(
          progressBarRef.current,
          { scaleX: 0 },
          {
            scaleX: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: pageRef.current,
              start: 'top top',
              end: 'bottom bottom',
              scrub: 0.25,
            },
          }
        );
      }

      // 3. Subtle Hero scroll-scrub exit parallax
      if (heroRef.current) {
        gsap.to(heroRef.current.querySelector('[data-hero-content]'), {
          y: -48,
          opacity: 0.28,
          ease: 'none',
          scrollTrigger: {
            trigger: heroRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: 0.35,
          },
        });
      }

      // 4. Section eyebrow clip-path wipes
      gsap.utils.toArray<HTMLElement>('[data-eyebrow]').forEach((el) => {
        gsap.fromTo(
          el,
          { clipPath: 'inset(0% 100% 0% 0%)', opacity: 0, x: -16 },
          {
            clipPath: 'inset(0% 0% 0% 0%)',
            opacity: 1,
            x: 0,
            duration: 0.7,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 86%',
              toggleActions: 'play none none reverse',
            },
          }
        );
      });

      // 5. About metadata row stagger
      gsap.from('[data-about-meta]', {
        y: 34,
        opacity: 0,
        duration: 0.7,
        stagger: 0.14,
        ease: 'power3.out',
        clearProps: 'transform',
        scrollTrigger: {
          trigger: '#about',
          start: 'top 70%',
          toggleActions: 'play none none reverse',
        },
      });

      // 6. Skills heading + LogoLoop opposing horizontal glide-in
      gsap.from('[data-skills-heading]', {
        y: 36,
        opacity: 0,
        duration: 0.75,
        ease: 'power3.out',
        clearProps: 'transform',
        scrollTrigger: {
          trigger: '#skills',
          start: 'top 80%',
          toggleActions: 'play none none reverse',
        },
      });
      gsap.from('[data-skill-row="left"]', {
        x: -72,
        opacity: 0,
        duration: 0.85,
        ease: 'power3.out',
        clearProps: 'transform',
        scrollTrigger: {
          trigger: '#skills',
          start: 'top 76%',
          toggleActions: 'play none none reverse',
        },
      });
      gsap.from('[data-skill-row="right"]', {
        x: 72,
        opacity: 0,
        duration: 0.85,
        delay: 0.1,
        ease: 'power3.out',
        clearProps: 'transform',
        scrollTrigger: {
          trigger: '#skills',
          start: 'top 76%',
          toggleActions: 'play none none reverse',
        },
      });

      // 7. Experience heading, rows, stack chips & 3D laptop reveal
      gsap.from('[data-exp-head]', {
        y: 32,
        opacity: 0,
        duration: 0.7,
        stagger: 0.1,
        ease: 'power3.out',
        clearProps: 'transform',
        scrollTrigger: {
          trigger: '#experience',
          start: 'top 78%',
          toggleActions: 'play none none reverse',
        },
      });
      gsap.from('[data-exp-item]', {
        y: 30,
        opacity: 0,
        duration: 0.65,
        stagger: 0.1,
        ease: 'power3.out',
        clearProps: 'transform',
        scrollTrigger: {
          trigger: '#experience',
          start: 'top 70%',
          toggleActions: 'play none none reverse',
        },
      });
      gsap.from('[data-exp-chip]', {
        y: 16,
        opacity: 0,
        duration: 0.5,
        stagger: 0.05,
        ease: 'power3.out',
        clearProps: 'transform',
        scrollTrigger: {
          trigger: '#experience',
          start: 'top 58%',
          toggleActions: 'play none none reverse',
        },
      });
      gsap.from('[data-exp-model]', {
        scale: 0.88,
        y: 44,
        opacity: 0,
        duration: 0.9,
        ease: 'power3.out',
        clearProps: 'transform',
        scrollTrigger: {
          trigger: '#experience',
          start: 'top 76%',
          toggleActions: 'play none none reverse',
        },
      });

      ScrollTrigger.refresh();
    },
    { scope: pageRef }
  );

  const handlePrepareLaptop = useCallback(
    (object: THREE.Object3D) => {
      if (!vsCodeTexture) return;
      const screenMeshes: THREE.Mesh[] = [];
      object.traverse((child) => {
        const mesh = child as THREE.Mesh;
        if (!mesh.isMesh || mesh.name === 'VSCodeScreenOverlay') return;
        const isScreen =
          mesh.name.toLowerCase().includes('screen') ||
          (!Array.isArray(mesh.material) && mesh.material?.name?.toLowerCase().includes('screen'));
        if (isScreen) screenMeshes.push(mesh);
      });

      for (const mesh of screenMeshes) {
        // Keep the lid itself sleek matte dark instead of blinding white
        mesh.material = new THREE.MeshStandardMaterial({
          color: new THREE.Color('#1A1C22'),
          roughness: 0.42,
          metalness: 0.25,
          side: THREE.DoubleSide,
        });

        // Remove any old overlay on HMR reload before attaching a fresh one
        const old = mesh.getObjectByName('VSCodeScreenOverlay');
        if (old) mesh.remove(old);

        // Measure the screen mesh in its own local coordinates
        mesh.geometry.computeBoundingBox();
        const box = mesh.geometry.boundingBox;
        if (!box) continue;
        const size = new THREE.Vector3();
        const center = new THREE.Vector3();
        box.getSize(size);
        box.getCenter(center);

        // Place a crisp un-mirrored VS Code display plane just inside the bezel on the -Z (keyboard/front) side
        const padX = size.x * 0.93;
        const padY = size.y * 0.86;
        const planeGeo = new THREE.PlaneGeometry(padX, padY);
        const planeMat = new THREE.MeshBasicMaterial({
          map: vsCodeTexture,
          toneMapped: false,
          side: THREE.FrontSide,
        });
        const overlay = new THREE.Mesh(planeGeo, planeMat);
        overlay.name = 'VSCodeScreenOverlay';
        overlay.position.set(center.x, center.y + size.y * 0.015, box.min.z - 0.0012);
        overlay.rotation.y = Math.PI;
        mesh.add(overlay);
      }
    },
    [vsCodeTexture]
  );

  useLayoutEffect(() => {
    const el = pageRef.current;
    const hero = heroRef.current;
    const about = aboutRef.current;
    if (!el || !hero || !about) return;
    const pageRect = el.getBoundingClientRect();
    const heroRect = hero.getBoundingClientRect();
    const aboutRect = about.getBoundingClientRect();
    const vw = pageRect.width || window.innerWidth;
    const totalH = el.scrollHeight || pageRect.height || window.innerHeight;

    // </> sticker: above "Guru" in the hero (left side)
    const codeX = vw < 768 ? -vw * 0.28 : -vw * 0.3;
    const codeY = heroRect.top - pageRect.top + heroRect.height * 0.2;

    // Dino sticker: locked right beside the About heading text on any screen width
    const textRect = aboutTextRef.current?.getBoundingClientRect() ?? aboutRect;
    const dinoX = textRect.right - pageRect.left + 95 - vw * 0.5;
    const dinoY = textRect.top - pageRect.top + textRect.height * 0.5;

    setCodePos({
      x: Math.round(codeX),
      y: Math.round(codeY - totalH * 0.5),
    });
    setDinoPos({
      x: Math.round(dinoX),
      y: Math.round(dinoY - totalH * 0.5),
    });

    const sectionPos = (selector: string, xFrac: number, yOffset: number) => {
      const node = document.querySelector(selector);
      if (!node) return null;
      const r = node.getBoundingClientRect();
      return {
        x: Math.round(vw * xFrac),
        y: Math.round(r.top - pageRect.top + yOffset - totalH * 0.5),
      };
    };

    const duck = sectionPos('#projects', vw < 768 ? 0.28 : 0.37, 92);
    const coffee = sectionPos('#skills', vw < 768 ? 0.28 : 0.34, 96);
    const bug = sectionPos('#experience', vw < 768 ? 0.3 : 0.38, 108);
    const floppy = sectionPos('#contact', vw < 768 ? 0.3 : 0.38, 64);

    if (duck) setDuckPos(duck);
    if (coffee) setCoffeePos(coffee);
    if (bug) setBugPos(bug);
    if (floppy) setFloppyPos(floppy);
  }, []);

  return (
    <div ref={pageRef} className="relative min-h-screen w-full bg-[#08080A] text-[#F2F2F2]">
      {/* GSAP ScrollTrigger progress bar */}
      <div
        ref={progressBarRef}
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 right-0 z-50 h-[2px] origin-left scale-x-0 bg-[#3EE07A]"
      />

      {/* Full-page draggable Sticker layer (hidden on small phones so content stays clean) */}
      <div className="pointer-events-none absolute inset-0 z-30 hidden overflow-hidden md:block">
        <StickerPeel
          imageSrc="/code-icon.png"
          width={145}
          rotate={10}
          finish="gloss"
          peelBackHoverPct={25}
          peelBackActivePct={40}
          curlRadius={12}
          lightingIntensity={0.55}
          shadowIntensity={0.65}
          draggable
          swing={1}
          friction={0.5}
          bounce={0.35}
          intro
          initialPosition={codePos}
          dpr={1.25}
        />
        <StickerPeel
          imageSrc="/dino-sticker.png"
          width={185}
          rotate={-8}
          finish="gloss"
          peelBackHoverPct={25}
          peelBackActivePct={40}
          curlRadius={12}
          lightingIntensity={0.55}
          shadowIntensity={0.65}
          draggable
          swing={1}
          friction={0.5}
          bounce={0.35}
          intro
          initialPosition={dinoPos}
          dpr={1}
        />
        <StickerPeel
          imageSrc="/sticker-duck.png"
          width={126}
          rotate={9}
          finish="gloss"
          peelBackHoverPct={25}
          peelBackActivePct={40}
          curlRadius={12}
          lightingIntensity={0.5}
          shadowIntensity={0.6}
          draggable
          swing={1}
          friction={0.5}
          bounce={0.35}
          intro={false}
          initialPosition={duckPos}
          dpr={1}
        />
        <StickerPeel
          imageSrc="/sticker-coffee.png"
          width={132}
          rotate={-10}
          finish="gloss"
          peelBackHoverPct={25}
          peelBackActivePct={40}
          curlRadius={12}
          lightingIntensity={0.5}
          shadowIntensity={0.6}
          draggable
          swing={1}
          friction={0.5}
          bounce={0.35}
          intro={false}
          initialPosition={coffeePos}
          dpr={1}
        />
        <StickerPeel
          imageSrc="/sticker-bug.png"
          width={136}
          rotate={7}
          finish="gloss"
          peelBackHoverPct={25}
          peelBackActivePct={40}
          curlRadius={12}
          lightingIntensity={0.5}
          shadowIntensity={0.6}
          draggable
          swing={1}
          friction={0.5}
          bounce={0.35}
          intro={false}
          initialPosition={bugPos}
          dpr={1}
        />
        <StickerPeel
          imageSrc="/sticker-floppy.png"
          width={122}
          rotate={-7}
          finish="gloss"
          peelBackHoverPct={25}
          peelBackActivePct={40}
          curlRadius={12}
          lightingIntensity={0.5}
          shadowIntensity={0.6}
          draggable
          swing={1}
          friction={0.5}
          bounce={0.35}
          intro={false}
          initialPosition={floppyPos}
          dpr={1}
        />
      </div>
      {/* Fixed full-screen Galaxy background (optimized DPR for silky 60fps) */}
      <div className="fixed inset-0 z-0">
        <Galaxy
          density={0.9}
          glowIntensity={0.28}
          flareIntensity={0.85}
          layers={3}
          starSpeed={0.5}
          mouseRepulsion
          clickWarp
          scrollWarp
          transparent
          dpr={1.25}
        />
      </div>

      {/* Fixed GooeyNav header — centered compact pill on phones, top-right on tablet/desktop */}
      <header className="fixed top-4 right-4 left-4 z-40 flex justify-center sm:top-8 sm:right-10 sm:left-auto md:right-14 lg:right-20">
        <GooeyNav
          items={NAV_ITEMS}
          activeIndex={activeNav}
          theme="dark"
          color="#3EE07A"
          activeTextColor="#08080A"
          colors={['#3EE07A', '#22C55E', '#F2F2F2']}
          size="md"
          frame
          particleCount={15}
          spread={56}
          animationTime={600}
          timeVariance={300}
          gooeyness={0.5}
          wobble={0.5}
          hoverEffect
          onChange={(index, item) => {
            setActiveNav(index);
            if (!item.href) return;
            scrollToSection(item.href);
          }}
        />
      </header>

      {/* Hero Section — Editorial Monograph Layout (zero gradients) */}
      <section
        id="home"
        ref={heroRef}
        className="pointer-events-none relative z-10 flex min-h-screen w-full flex-col justify-between px-8 pt-8 pb-10 sm:px-14 md:px-20 md:pb-12 lg:px-24"
      >
        {/* Top Hairline Metadata Strip */}
        <div className="pointer-events-auto flex w-full max-w-[calc(100%-190px)] flex-wrap items-center gap-x-5 gap-y-2 border-b border-white/[0.1] pb-4 font-mono text-[10px] uppercase tracking-[0.2em] text-[#73777E] sm:max-w-[calc(100%-360px)] md:max-w-[calc(100%-440px)]">
          <span className="flex items-center gap-2 text-[#F2F2F2]">
            <span aria-hidden="true" className="h-1.5 w-1.5 bg-[#3EE07A]" />
            <span>gurukrishnaak.is-a.dev</span>
          </span>
          <span className="hidden text-white/15 sm:inline">|</span>
          <span className="hidden sm:inline">Chennai, IN</span>
          <span className="hidden text-white/15 md:inline">|</span>
          <span className="hidden text-[#3EE07A] md:inline">Open to Work</span>
        </div>

        {/* Center-left Editorial Monograph Title Block */}
        <div
          data-hero-content
          className="pointer-events-auto my-auto flex w-full max-w-[1120px] flex-col items-start py-12 will-change-transform"
        >
          <div className="flex items-end gap-3 sm:gap-5">
            <div className="h-[clamp(68px,12.5vw,160px)] w-[min(78vw,940px)]">
              <TechText
                text="Guru Krishnaa"
                fontFamily="'Space Grotesk', sans-serif"
                fontWeight={700}
                fontSize={148}
                letterSpacing={-0.04}
                align="left"
                color="#F2F2F2"
                accentColor="#3EE07A"
                reveal="letter"
                dashLength={4}
                dashGap={2}
                specks={12}
                intro="metrics"
                introDuration={1.5}
                clickKick
                guides={false}
              />
            </div>
            <span
              aria-hidden="true"
              className="mb-[clamp(16px,2.8vw,34px)] inline-block h-[clamp(10px,1.5vw,18px)] w-[clamp(10px,1.5vw,18px)] shrink-0 animate-pulse bg-[#3EE07A]"
            />
          </div>

          {/* Crisp Hairline-Ruled Tagline */}
          <div className="mt-6 flex w-full max-w-xl items-stretch gap-4 border-l-2 border-[#3EE07A] pl-4 sm:mt-8">
            <p className="font-sans text-[clamp(1rem,1.45vw,1.2rem)] leading-[1.6] text-[#A1A1AA]">
              Always learning, always building, always curious.
            </p>
          </div>
        </div>

        {/* Hero Bottom Monograph Bar: Sharp 44px Hairline Grid + Tabular Stats */}
        <div className="pointer-events-auto flex w-full flex-col justify-between gap-6 border-t border-white/[0.12] pt-6 lg:flex-row lg:items-center">
          <div className="inline-flex flex-wrap items-stretch divide-x divide-white/[0.12] border border-white/[0.12] bg-[#08080A]/80">
            <button
              type="button"
              onClick={() => scrollToSection('#projects')}
              className="inline-flex h-11 items-center gap-2 bg-[#3EE07A] px-5 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#08080A] transition-colors duration-200 hover:bg-[#F2F2F2]"
            >
              <span>View Projects</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </button>

            <a
              href="/resume.pdf"
              download
              className="inline-flex h-11 items-center gap-2 px-5 font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-[#F2F2F2] transition-colors duration-200 hover:bg-white/[0.04] hover:text-[#3EE07A]"
            >
              <span>Résumé</span>
              <Download className="h-3.5 w-3.5" />
            </a>

            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex h-11 items-center gap-2 px-5 font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-[#F2F2F2] transition-colors duration-200 hover:bg-white/[0.04] hover:text-[#3EE07A]"
            >
              {emailCopied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-[#3EE07A]" />
                  <span className="text-[#3EE07A]">Copied</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" />
                  <span>Copy Email</span>
                </>
              )}
            </button>

            <a
              href="https://github.com/Gurukrishnaa"
              target="_blank"
              rel="noreferrer noopener"
              aria-label="GitHub"
              className="inline-flex h-11 w-11 items-center justify-center text-[#9CA3AF] transition-colors duration-200 hover:bg-white/[0.04] hover:text-[#3EE07A]"
            >
              <Github className="h-4 w-4" />
            </a>
            <a
              href="https://www.linkedin.com/in/guru-krishnaa"
              target="_blank"
              rel="noreferrer noopener"
              aria-label="LinkedIn"
              className="inline-flex h-11 w-11 items-center justify-center text-[#9CA3AF] transition-colors duration-200 hover:bg-white/[0.04] hover:text-[#3EE07A]"
            >
              <Linkedin className="h-4 w-4" />
            </a>
            <a
              href="mailto:gurukrishnaa.k@gmail.com"
              aria-label="Email"
              className="inline-flex h-11 w-11 items-center justify-center text-[#9CA3AF] transition-colors duration-200 hover:bg-white/[0.04] hover:text-[#3EE07A]"
            >
              <Mail className="h-4 w-4" />
            </a>
          </div>

          {/* Tabular-Nums Stats Grid */}
          <div className="inline-flex items-stretch divide-x divide-white/[0.12] border border-white/[0.12] bg-[#08080A]/80">
            <div className="flex h-11 items-center gap-3 px-5">
              <span className="font-['Space_Grotesk',sans-serif] text-xl font-bold leading-none text-[#3EE07A] tabular-nums sm:text-2xl">
                25+
              </span>
              <span className="font-mono text-[9px] uppercase leading-tight tracking-[0.16em] text-[#8A8F94]">
                Tech
                <br />
                &amp; Tools
              </span>
            </div>

            <div className="flex h-11 items-center gap-3 px-5">
              <span className="font-['Space_Grotesk',sans-serif] text-xl font-bold leading-none text-[#3EE07A] tabular-nums sm:text-2xl">
                05
              </span>
              <span className="font-mono text-[9px] uppercase leading-tight tracking-[0.16em] text-[#8A8F94]">
                Projects
                <br />
                Shipped
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* About Section — smooth once-only rise + subtle tilt (no heavy full-section wipe mask) */}
      <AnimatedContent
        distance={44}
        direction="vertical"
        duration={0.75}
        ease="power3.out"
        threshold={0.12}
        once
      >
        <section
          id="about"
          ref={aboutRef}
          className="relative z-10 mx-auto flex min-h-[70vh] w-full max-w-[1440px] items-center px-8 py-24 sm:px-14 md:px-20 lg:px-24"
        >
        <div className="grid w-full grid-cols-1 items-center gap-14 lg:grid-cols-12 lg:gap-10">
          <div className="w-full max-w-[820px] lg:col-span-7">
            <p data-eyebrow className="mb-5 font-mono text-xs uppercase tracking-[0.2em] text-[#3EE07A]">
              01 / About
            </p>

            <div ref={aboutTextRef} className="w-fit max-w-full">
              <BlurText
                text="Building systems that are correct, explainable, and scalable."
                effect="blur"
                animateBy="words"
                direction="top"
                trigger="view"
                delay={70}
                stepDuration={0.35}
                blur={8}
                distance={28}
                className="font-['Space_Grotesk',sans-serif] text-[clamp(2rem,4.4vw,3.45rem)] font-bold leading-[1.08] tracking-[-0.03em] text-[#F2F2F2]"
              />
            </div>

            <div className="mt-7 space-y-4 text-[clamp(0.98rem,1.3vw,1.12rem)] leading-[1.75] text-[#9CA3AF]">
              <BlurText
                text="I'm a Computer Science undergraduate at SRM Institute of Science and Technology focused on backend engineering, data systems, and applied AI. I care about shipping software that holds up under real constraints rather than fragile demos."
                effect="blur"
                animateBy="words"
                direction="top"
                trigger="view"
                delay={28}
                stepDuration={0.32}
                blur={6}
                distance={20}
              />
              <BlurText
                text="I enjoy working close to data, APIs, and infrastructure — preferring designs that are simple to reason about, clean to maintain, and easy to evolve."
                effect="blur"
                animateBy="words"
                direction="top"
                trigger="view"
                delay={28}
                stepDuration={0.32}
                blur={6}
                distance={20}
              />
            </div>

            <div className="mt-10 grid grid-cols-1 divide-y divide-white/[0.08] border-y border-white/[0.08] sm:grid-cols-3 sm:divide-x sm:divide-y-0">
              <div data-about-meta className="py-5 sm:pr-6">
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#6B7280]">
                  Location
                </p>
                <p className="mt-1.5 text-sm font-medium text-[#F2F2F2]">Chennai, Tamil Nadu</p>
              </div>
              <div data-about-meta className="py-5 sm:px-6">
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#6B7280]">
                  Education
                </p>
                <p className="mt-1.5 text-sm font-medium text-[#F2F2F2]">
                  SRMIST · B.Tech CSE · 9.69
                </p>
              </div>
              <div data-about-meta className="py-5 sm:pl-6">
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#6B7280]">
                  Focus
                </p>
                <p className="mt-1.5 text-sm font-medium text-[#3EE07A]">
                  Backend · Data · AI
                </p>
              </div>
            </div>
          </div>

          <div className="flex justify-center lg:col-span-5 lg:justify-end">
            <ProfileCard
              name="Guru Krishnaa K."
              title="Software Engineer"
              handle="gurukrishnaa"
              status="Open to work"
              statusColor="#3EE07A"
              contactText="Contact"
              avatarUrl="/lol.webp"
              miniAvatarUrl="/lol.webp"
              iconUrl="/code-icon.png"
              backdropColor="#0D0D11"
              holo={0.45}
              glare={0.45}
              tiltStrength={12}
              parallax={8}
              radius={16}
              enableTilt
              intro
              showUserInfo
              theme="dark"
              onContactClick={() => scrollToSection('#contact')}
            />
          </div>
        </div>
      </section>
      </AnimatedContent>

      {/* Projects Section — smooth once-only slide reveal */}
      <AnimatedContent
        distance={56}
        direction="horizontal"
        duration={0.75}
        ease="power3.out"
        threshold={0.12}
        once
      >
        <ProjectsSection />
      </AnimatedContent>

      {/* Skills Section — smooth once-only rise (no full-section radial mask) */}
      <AnimatedContent
        distance={36}
        direction="vertical"
        duration={0.75}
        ease="power3.out"
        threshold={0.12}
        once
      >
        <section id="skills" className="relative z-10 w-full py-24">
        <div className="mx-auto mb-12 max-w-[1440px] px-8 sm:px-14 md:px-20 lg:px-24">
          <p data-eyebrow className="mb-3 font-mono text-xs uppercase tracking-[0.2em] text-[#3EE07A]">
            03 / Skills
          </p>
          <h2 data-skills-heading className="font-['Space_Grotesk',sans-serif] text-[clamp(1.85rem,4vw,3rem)] font-bold tracking-[-0.03em] text-[#F2F2F2]">
            Tools &amp; Technologies
          </h2>
        </div>

        <div className="space-y-12">
          <div data-skill-row="left">
            <LogoLoop
              logos={LANGUAGES_AND_FRAMEWORKS}
              speed={68}
              direction="left"
              logoHeight={44}
              gap={64}
              pauseOnHover
              hoverSpeed={0}
              scaleOnHover
              labels="below"
              fadeOut
              fadeOutWidth={0.1}
              draggable
              ariaLabel="Languages, frameworks, and libraries"
            />
          </div>

          <div data-skill-row="right">
            <LogoLoop
              logos={DATABASES_AND_TOOLS}
              speed={58}
              direction="right"
              logoHeight={44}
              gap={64}
              pauseOnHover
              hoverSpeed={0}
              scaleOnHover
              labels="below"
              fadeOut
              fadeOutWidth={0.1}
              draggable
              ariaLabel="Databases, tools, and platforms"
            />
          </div>
        </div>
      </section>
      </AnimatedContent>

      {/* Experience Section — smooth once-only reveal */}
      <AnimatedContent
        distance={48}
        direction="horizontal"
        reverse
        duration={0.75}
        ease="power3.out"
        threshold={0.12}
        once
      >
        <section
          id="experience"
          className="relative z-10 mx-auto w-full max-w-[1440px] px-8 py-24 sm:px-14 md:px-20 md:py-32 lg:px-24"
        >
        <p data-eyebrow className="mb-12 font-mono text-xs uppercase tracking-[0.2em] text-[#3EE07A]">
          04 / Experience
        </p>

        <article className="grid grid-cols-1 items-center gap-12 border-y border-white/[0.12] py-12 lg:grid-cols-12 lg:gap-10">
          {/* Right Role, Date & Impact Column */}
          <div className="lg:order-2 lg:col-span-6">
            <div data-exp-head className="flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-[11px] uppercase tracking-[0.16em] text-[#73777E]">
              <span className="text-[#F2F2F2]">Dec. 2025 — Jan. 2026</span>
              <span className="text-white/20">·</span>
              <span>Remote · Internship</span>
            </div>

            <BlurText
              text="Infinitraq"
              effect="blur"
              animateBy="words"
              direction="top"
              trigger="view"
              delay={60}
              stepDuration={0.35}
              blur={8}
              distance={24}
              className="mt-4 font-['Space_Grotesk',sans-serif] text-[clamp(2.1rem,4.5vw,3.4rem)] font-bold leading-[1.02] tracking-[-0.035em] text-[#F2F2F2]"
            />
            <BlurText
              text="Full Stack Development Intern"
              effect="blur"
              animateBy="words"
              direction="top"
              trigger="view"
              delay={40}
              stepDuration={0.3}
              blur={6}
              distance={16}
              className="mt-2 font-mono text-xs uppercase tracking-[0.16em] text-[#3EE07A]"
            />

            <ul className="mt-8 divide-y divide-white/[0.08] border-t border-white/[0.08]">
              {[
                'Developed and maintained a production-grade Next.js application using Server-Side Rendering (SSR) and file-based routing, improving performance and UX.',
                'Built and integrated multiple Firebase Cloud Functions with Firestore and Firebase Authentication, using Firebase Emulator Suite for local testing prior to deployment.',
                'Optimized application state management and asynchronous data handling to deliver responsive interfaces with real-time data synchronization.',
                'Collaborated with cross-functional developers to debug production issues, implement scalable features, and ship production-ready code with Git.',
              ].map((line, i) => (
                <li
                  key={line}
                  data-exp-item
                  className="grid grid-cols-[2rem_1fr] items-start gap-3 py-4 text-[0.95rem] leading-[1.68] text-[#C4C7CC]"
                >
                  <span className="mt-1 font-mono text-[11px] text-[#3EE07A]">
                    0{i + 1}
                  </span>
                  <BlurText
                    text={line}
                    effect="blur"
                    animateBy="words"
                    direction="top"
                    trigger="view"
                    delay={18}
                    stepDuration={0.28}
                    blur={5}
                    distance={12}
                  />
                </li>
              ))}
            </ul>

            <div className="mt-6 flex flex-wrap gap-1.5">
              {['Next.js', 'SSR', 'Firebase', 'Firestore', 'Cloud Functions', 'Git'].map((tech) => (
                <span
                  key={tech}
                  data-exp-chip
                  className="border border-white/[0.12] bg-[#0B0B0D] px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.1em] text-[#A1A1AA]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Left 3D Laptop Model Viewer (lazy-mounted when scrolled near) */}
          <div
            ref={expModelRef}
            data-exp-model
            className="flex h-[290px] w-full items-center justify-center overflow-hidden sm:h-[460px] lg:order-1 lg:col-span-6 lg:h-[580px]"
          >
            {mountModel && (
              <Suspense fallback={null}>
                <ModelViewer
                  url="/laptop.glb"
                  width="100%"
                  height="100%"
                  environment="studio"
                  environmentIntensity={1.15}
                  exposure={1.08}
                  autoRotate={false}
                  dragRotate
                  hoverTilt={0.18}
                  float={0.22}
                  shadow={false}
                  fit={1.0}
                  startAngle={-22}
                  tilt={12}
                  onPrepareObject={handlePrepareLaptop}
                />
              </Suspense>
            )}
          </div>
        </article>
      </section>
      </AnimatedContent>

      {/* Contact Section — BorderGlow edge-reactive card */}
      <AnimatedContent
        distance={40}
        direction="vertical"
        duration={0.75}
        ease="power3.out"
        threshold={0.12}
        once
      >
        <section
          id="contact"
          className="relative z-10 mx-auto w-full max-w-[1440px] px-8 pb-16 pt-20 sm:px-14 md:px-20 lg:px-24"
        >
          <p data-eyebrow className="mb-8 font-mono text-xs uppercase tracking-[0.2em] text-[#3EE07A]">
            05 / Contact
          </p>

          <BorderGlow
            edgeSensitivity={26}
            glowColor="142 72 56"
            backgroundColor="rgba(11, 11, 14, 0.58)"
            borderRadius={16}
            glowRadius={36}
            glowIntensity={0.85}
            coneSpread={28}
            fillOpacity={0}
            colors={['#3EE07A', '#22C55E', '#F2F2F2']}
          >
            <div className="p-5 sm:p-10 lg:p-14">
              <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-12">
                {/* Left Column: Direct Gmail & Socials */}
                <div className="flex flex-col justify-between gap-8 lg:col-span-5">
                  <div>
                    <BlurText
                      text="Let's build something solid."
                      effect="blur"
                      animateBy="words"
                      direction="top"
                      trigger="view"
                      delay={60}
                      stepDuration={0.35}
                      blur={8}
                      distance={24}
                      className="font-['Space_Grotesk',sans-serif] text-[clamp(2rem,4vw,3.1rem)] font-bold leading-[1.05] tracking-[-0.035em] text-[#F2F2F2]"
                    />
                    <p className="mt-4 text-[clamp(0.95rem,1.2vw,1.05rem)] leading-[1.7] text-[#9CA3AF]">
                      Open to internships, backend and full-stack roles, and interesting engineering
                      collaborations.
                    </p>

                    <div className="mt-7 border-l-2 border-[#3EE07A] pl-4">
                      <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#73777E]">
                        Direct Email
                      </p>
                      <a
                        href="mailto:gurukrishnaa.k@gmail.com"
                        className="mt-1 inline-block font-mono text-sm text-[#F2F2F2] transition-colors duration-200 hover:text-[#3EE07A]"
                      >
                        gurukrishnaa.k@gmail.com
                      </a>
                    </div>
                  </div>

                  {/* Sharp 44px Hairline Quick Links */}
                  <div className="inline-flex w-fit flex-wrap items-stretch divide-x divide-white/[0.12] border border-white/[0.12] bg-[#08080A]">
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      className="inline-flex h-11 items-center gap-2 px-4 font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-[#F2F2F2] transition-colors duration-200 hover:bg-white/[0.04] hover:text-[#3EE07A]"
                    >
                      {emailCopied ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-[#3EE07A]" />
                          <span className="text-[#3EE07A]">Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>

                    <a
                      href="mailto:gurukrishnaa.k@gmail.com"
                      aria-label="Open mail client"
                      className="inline-flex h-11 w-11 items-center justify-center text-[#9CA3AF] transition-colors duration-200 hover:bg-white/[0.04] hover:text-[#3EE07A]"
                    >
                      <Mail className="h-4 w-4" />
                    </a>

                    <a
                      href="https://github.com/Gurukrishnaa"
                      target="_blank"
                      rel="noreferrer noopener"
                      aria-label="GitHub"
                      className="inline-flex h-11 w-11 items-center justify-center text-[#9CA3AF] transition-colors duration-200 hover:bg-white/[0.04] hover:text-[#3EE07A]"
                    >
                      <Github className="h-4 w-4" />
                    </a>

                    <a
                      href="https://www.linkedin.com/in/guru-krishnaa"
                      target="_blank"
                      rel="noreferrer noopener"
                      aria-label="LinkedIn"
                      className="inline-flex h-11 w-11 items-center justify-center text-[#9CA3AF] transition-colors duration-200 hover:bg-white/[0.04] hover:text-[#3EE07A]"
                    >
                      <Linkedin className="h-4 w-4" />
                    </a>

                    <a
                      href="https://x.com/Batman_674"
                      target="_blank"
                      rel="noreferrer noopener"
                      aria-label="X"
                      className="inline-flex h-11 w-11 items-center justify-center text-[#9CA3AF] transition-colors duration-200 hover:bg-white/[0.04] hover:text-[#3EE07A]"
                    >
                      <FaXTwitter className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>

                {/* Right Column: Message Form */}
                <form onSubmit={handleContactSubmit} className="space-y-5 lg:col-span-7">
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <label className="block">
                      <span className="mb-2 block font-mono text-[10px] uppercase tracking-[0.18em] text-[#8A8F94]">
                        Name
                      </span>
                      <input
                        type="text"
                        required
                        value={contactName}
                        onChange={(e) => setContactName(e.target.value)}
                        placeholder="Your name"
                        className="h-11 w-full border border-white/[0.12] bg-[#08080A]/65 px-3.5 font-sans text-sm text-[#F2F2F2] placeholder-[#52565C] outline-none transition-colors duration-200 focus:border-[#3EE07A]"
                      />
                    </label>

                    <label className="block">
                      <span className="mb-2 block font-mono text-[10px] uppercase tracking-[0.18em] text-[#8A8F94]">
                        Email / Gmail
                      </span>
                      <input
                        type="email"
                        required
                        value={contactEmail}
                        onChange={(e) => setContactEmail(e.target.value)}
                        placeholder="you@gmail.com"
                        className="h-11 w-full border border-white/[0.12] bg-[#08080A]/65 px-3.5 font-sans text-sm text-[#F2F2F2] placeholder-[#52565C] outline-none transition-colors duration-200 focus:border-[#3EE07A]"
                      />
                    </label>
                  </div>

                  <label className="block">
                    <span className="mb-2 block font-mono text-[10px] uppercase tracking-[0.18em] text-[#8A8F94]">
                      Message
                    </span>
                    <textarea
                      required
                      rows={4}
                      value={contactMessage}
                      onChange={(e) => setContactMessage(e.target.value)}
                      placeholder="Tell me about the role, project, or idea..."
                      className="w-full resize-none border border-white/[0.12] bg-[#08080A]/65 px-3.5 py-3 font-sans text-sm leading-[1.6] text-[#F2F2F2] placeholder-[#52565C] outline-none transition-colors duration-200 focus:border-[#3EE07A]"
                    />
                  </label>

                  <div className="flex flex-wrap items-center gap-4 pt-1">
                    <button
                      type="submit"
                      disabled={contactStatus === 'sending'}
                      className="inline-flex h-11 items-center gap-2 bg-[#3EE07A] px-6 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#08080A] transition-colors duration-200 hover:bg-[#F2F2F2] disabled:cursor-not-allowed disabled:opacity-60"
                    >
                      <span>{contactStatus === 'sending' ? 'Sending...' : 'Send Message'}</span>
                      <Send className="h-3.5 w-3.5" />
                    </button>

                    {contactStatus === 'sent' && (
                      <span className="font-mono text-[11px] text-[#3EE07A]">
                        Message sent! I'll get back to you soon.
                      </span>
                    )}
                    {contactStatus === 'error' && (
                      <span className="font-mono text-[11px] text-[#F2F2F2]">
                        Couldn't send directly — opening your mail app instead.
                      </span>
                    )}
                  </div>
                </form>
              </div>

              <footer className="mt-12 flex flex-col justify-between gap-4 border-t border-white/[0.1] pt-6 sm:flex-row sm:items-center">
                <div className="flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-[11px] uppercase tracking-[0.14em] text-[#73777E]">
                  <span className="text-[#A1A1AA]">© 2026 gurukrishnaak.is-a.dev</span>
                  <span className="hidden text-white/20 sm:inline">|</span>
                  <a
                    href="https://github.com/Gurukrishnaa/cli-portfolio/tree/old-portfolio"
                    target="_blank"
                    rel="noreferrer noopener"
                    className="inline-flex items-center gap-1 transition-colors duration-200 hover:text-[#3EE07A]"
                  >
                    <span>PortOS v1 Archive</span>
                    <ArrowUpRight className="h-3 w-3" />
                  </a>
                </div>

                <button
                  type="button"
                  onClick={() => scrollToSection('#home')}
                  className="inline-flex w-fit items-center gap-2 border border-white/[0.12] px-4 py-2 font-mono text-[10px] uppercase tracking-[0.16em] text-[#C4C7CC] transition-colors duration-200 hover:border-[#3EE07A] hover:text-[#3EE07A]"
                >
                  <span>Back to top</span>
                  <ArrowUp className="h-3 w-3" />
                </button>
              </footer>
            </div>
          </BorderGlow>
        </section>
      </AnimatedContent>
    </div>
  );
}
