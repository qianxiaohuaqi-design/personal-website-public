import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDown, ArrowRight, ArrowUpRight, Search } from 'lucide-react';
import { ClawMachineShowcase } from '../components/ClawMachineShowcase';
import { KineticMarquee } from '../components/KineticMarquee';
import { MagneticFieldCanvas } from '../components/MagneticFieldCanvas';
import { ProjectMediaFrame } from '../components/ProjectMediaFrame';
import { StatusBadge } from '../components/StatusBadge';
import { PROFILE } from '../data/profile';
import { FEATURED_WORKS, WORKS } from '../data/works';
import { LAB_EXPERIMENTS } from '../data/creativeLab';
import { RESEARCH_PAPERS } from '../data/research';

gsap.registerPlugin(ScrollTrigger);

interface HomePageProps {
  introReady: boolean;
  onOpenSearch?: () => void;
}

const DIRECTORY_BANDS: {
  code: string;
  title: string;
  enTitle: string;
  summary: string;
  count: string;
  to: string;
  external?: boolean;
}[] = [
  {
    code: '01',
    title: '游戏大厅 · Playroom',
    enTitle: 'Ceramics 3D · Draw & Guess · HANA · Tidal Range FPS',
    summary:
      '小陶屋 3D、你画我猜、拾花 · HANA 和潮汐试验场。你画我猜支持多人联机，其余三款可单人游玩。',
    count: '4 款游戏',
    to: 'https://play.reina.wiki/',
    external: true
  },
  {
    code: '02',
    title: '互动展览 · Exhibition',
    enTitle: 'Cathedrals · Monet · Deep Sea · Dioramas · Cloud · Holo',
    summary: `收录「古典教堂漫游馆（4 座）」「莫奈艺术长廊」「浮光之下 · 深海」「Three.js 微缩世界馆（4 件）」「云中来信」与「全息闪卡工作室」等纯静态交互展厅。`,
    count: `${LAB_EXPERIMENTS.length} 大展厅`,
    to: '/lab'
  },
  {
    code: '03',
    title: '科研与学术',
    enTitle: 'IEEE TIP Accepted · TGRS / TMM / CVPR Under Review',
    summary: `收录 ${RESEARCH_PAPERS.length} 篇卫星遥感甲烷羽流分割论文（含 2 篇共同一作与 1 篇 IEEE TIP 已录用），仅展示论文首页封面与公开概览。`,
    count: `${RESEARCH_PAPERS.length} 篇论文`,
    to: '/research'
  }
];

export function HomePage({ introReady, onOpenSearch }: HomePageProps) {
  const pageRef = useRef<HTMLDivElement | null>(null);
  const heroSectionRef = useRef<HTMLElement | null>(null);
  const glowRef = useRef<HTMLDivElement | null>(null);
  const row1Ref = useRef<HTMLDivElement | null>(null);
  const row2Ref = useRef<HTMLDivElement | null>(null);
  const row3Ref = useRef<HTMLDivElement | null>(null);
  const featuredSectionRef = useRef<HTMLElement | null>(null);
  const featuredGlowRef = useRef<HTMLDivElement | null>(null);
  const featuredMarkRef = useRef<HTMLDivElement | null>(null);

  const handleFeaturedPointerMove = (e: React.PointerEvent<HTMLElement>) => {
    const el = featuredSectionRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const nx = (x / rect.width - 0.5) * 2;
    const ny = (y / Math.max(rect.height, 1) - 0.5) * 2;

    if (featuredGlowRef.current) {
      featuredGlowRef.current.style.left = `${x}px`;
      featuredGlowRef.current.style.top = `${y}px`;
    }
    if (featuredMarkRef.current) {
      featuredMarkRef.current.style.transform = `translate3d(${nx * -18}px, ${ny * -8}px, 0)`;
    }
  };

  const handleHeroPointerMove = (e: React.PointerEvent<HTMLElement>) => {
    const el = heroSectionRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const nx = (x / rect.width - 0.5) * 2;
    const ny = (y / rect.height - 0.5) * 2;

    if (glowRef.current) {
      glowRef.current.style.left = `${x}px`;
      glowRef.current.style.top = `${y}px`;
    }
    if (row1Ref.current) {
      row1Ref.current.style.transform = `translate3d(${nx * -22}px, ${ny * -10}px, 0)`;
    }
    if (row2Ref.current) {
      row2Ref.current.style.transform = `translate3d(${nx * 26}px, ${ny * 12}px, 0)`;
    }
    if (row3Ref.current) {
      row3Ref.current.style.transform = `translate3d(${nx * -18}px, ${ny * 8}px, 0)`;
    }
  };

  useEffect(() => {
    if (!introReady || !pageRef.current) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.hero-line-inner',
        { yPercent: 110, opacity: 0 },
        {
          yPercent: 0,
          opacity: 1,
          duration: 0.9,
          stagger: 0.1,
          ease: 'power4.out',
          clearProps: 'transform,opacity'
        }
      );

      gsap.fromTo(
        '.hero-fade',
        { y: 20, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.75,
          stagger: 0.08,
          delay: 0.22,
          ease: 'power3.out',
          clearProps: 'transform,opacity'
        }
      );

      gsap.fromTo(
        '.hero-machine-wrap',
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.95,
          delay: 0.14,
          ease: 'power3.out',
          clearProps: 'transform,opacity'
        }
      );
    }, pageRef);

    return () => ctx.revert();
  }, [introReady]);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced || !pageRef.current) return;

    const ctx = gsap.context(() => {
      gsap.to('.scrub-drift-x', {
        xPercent: -6,
        ease: 'none',
        scrollTrigger: {
          trigger: '#featured',
          start: 'top bottom',
          end: 'bottom top',
          scrub: 1.1
        }
      });

      gsap.utils.toArray<HTMLElement>('.work-curtain').forEach((el) => {
        gsap.fromTo(
          el,
          {
            clipPath: 'inset(10% 0% 10% 0% round 22px)',
            scale: 0.96,
            opacity: 0.4
          },
          {
            clipPath: 'inset(0% 0% 0% 0% round 22px)',
            scale: 1,
            opacity: 1,
            duration: 0.95,
            ease: 'power3.out',
            clearProps: 'clipPath,transform,opacity',
            scrollTrigger: {
              trigger: el,
              start: 'top 84%',
              once: true
            }
          }
        );
      });

      gsap.from('.directory-row', {
        y: 36,
        opacity: 0,
        duration: 0.72,
        stagger: 0.12,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '#explore-more',
          start: 'top 78%',
          once: true
        }
      });
    }, pageRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={pageRef} className="bg-[#F7F7F2] text-[#111111]">
      {/* 01 · HERO: B+C Hybrid Background (Fine Grid + Ambient Glow + Parallax Outlined Type) + 4A Search CTA */}
      <section
        ref={heroSectionRef}
        onPointerMove={handleHeroPointerMove}
        className="hero-arch-grid relative flex min-h-[100svh] flex-col justify-between overflow-hidden pt-24 pb-8"
      >
        {/* Layer C: Soft Ambient Warm-Lime Cursor Glow */}
        <div
          ref={glowRef}
          aria-hidden="true"
          className="pointer-events-none absolute z-0 h-[560px] w-[560px] -translate-x-1/2 -translate-y-1/2 rounded-full transition-[left,top] duration-300 ease-out"
          style={{
            left: '44%',
            top: '50%',
            background:
              'radial-gradient(circle, rgba(217,249,77,0.28) 0%, rgba(217,249,77,0.09) 40%, transparent 72%)',
            filter: 'blur(18px)'
          }}
        />

        {/* Layer B: Oversized Opposing Parallax Outlined Studio Typography */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
        >
          <div
            ref={row1Ref}
            className="font-display hero-outline-type absolute top-16 -left-10 text-[clamp(4.8rem,10vw,9.2rem)] font-black leading-none tracking-tight transition-transform duration-300 ease-out"
          >
            PROJECTS · PLAYROOM
          </div>
          <div
            ref={row2Ref}
            className="font-display hero-outline-type absolute top-[45%] -right-12 text-[clamp(4.5rem,9.5vw,8.6rem)] font-black leading-none tracking-tight transition-transform duration-300 ease-out"
          >
            INTERACTIVE EXHIBITION · 01
          </div>
          <div
            ref={row3Ref}
            className="font-display hero-outline-type absolute bottom-8 -left-6 text-[clamp(4.2rem,9vw,8.2rem)] font-black leading-none tracking-tight transition-transform duration-300 ease-out"
          >
            REINA.WIKI · RESEARCH
          </div>
        </div>

        <div className="relative z-10 mx-auto my-auto grid w-full max-w-[1440px] items-center gap-8 px-6 sm:px-10 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5">
            <p className="hero-fade font-mono-tech inline-flex items-center gap-3 text-xs font-semibold tracking-[0.14em]">
              <span className="rounded-full border-[1.5px] border-[#111111] bg-[#D9F94D] px-3.5 py-1.5">
                个人作品集
              </span>
              PORTFOLIO
            </p>

            <h1 className="font-display mt-3 overflow-hidden text-[clamp(5rem,10vw,9.5rem)] font-black leading-[1.04] text-[#111111]">
              <span className="hero-line-inner block tracking-[-0.065em]">{PROFILE.name}</span>
            </h1>

            <p className="hero-fade mt-4 max-w-[490px] text-balance text-[15px] leading-relaxed text-[#4B4B48] sm:text-lg sm:leading-relaxed">
              我开发了数学教学平台「
              <Link
                to="/works/shujian-qisi"
                className="whitespace-nowrap font-semibold text-[#111111] underline decoration-black/30 hover:decoration-black"
              >
                数见·启思
              </Link>
              」和个人工作台{' '}
              <Link
                to="/works/daylight-studio"
                className="whitespace-nowrap font-semibold text-[#111111] underline decoration-black/30 hover:decoration-black"
              >
                Daylight Studio
              </Link>
              ，也用 Three.js 制作网页游戏和互动展览。
            </p>

            {/* 4A Upgraded CTA Pair: Primary Featured CTA + Sleek Magnifying-Glass Search Pill */}
            <div className="hero-fade mt-6 flex flex-wrap items-center gap-2 max-[340px]:gap-1 sm:mt-7 sm:gap-3.5">
              <a
                href="#featured"
                className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-full bg-[#111111] px-3 py-3.5 text-sm font-bold text-[#D9F94D] transition-all hover:bg-[#27272A] active:scale-[0.98] sm:px-7"
              >
                <span>查看精选项目</span>
                <ArrowDown className="h-4 w-4" />
              </a>

              <button
                type="button"
                onClick={onOpenSearch}
                className="group inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-full border-[1.5px] border-[#111111]/25 bg-white/90 px-3 py-3 text-sm font-semibold text-[#111111] shadow-[0_4px_14px_rgba(17,17,17,0.05)] backdrop-blur-sm transition-all hover:border-[#111111] hover:bg-white active:scale-[0.98] sm:gap-2.5 sm:px-5"
              >
                <Search className="h-4 w-4 text-[#52525B] transition-colors group-hover:text-[#111111]" />
                <span>快速搜索作品</span>
                <kbd className="font-mono-tech hidden rounded-md border border-black/15 bg-[#F4F4EE] px-1.5 py-0.5 text-[11px] font-bold text-[#52525B] sm:inline">
                  /
                </kbd>
              </button>
            </div>
          </div>

          <div className="hero-machine-wrap lg:col-span-7">
            <ClawMachineShowcase />
          </div>
        </div>

        <div className="relative z-10 mx-auto flex w-full max-w-[1440px] items-center justify-between px-6 pt-6 text-xs text-[#52525B] sm:px-10">
          <span className="font-mono-tech">
            {WORKS.length} 个项目 · {LAB_EXPERIMENTS.length} 个展厅 · {RESEARCH_PAPERS.length} 篇论文
          </span>
          <a
            href="#featured"
            className="hidden items-center gap-1.5 font-mono-tech font-semibold text-[#111111] hover:opacity-70 sm:inline-flex"
          >
            <span>SCROLL</span>
            <ArrowDown className="animate-scroll-float h-3.5 w-3.5" />
          </a>
        </div>
      </section>

      {/* Kinetic Manifesto Strip (Band 1: Dark bg + Electric Lime) */}
      <KineticMarquee variant="dark" />

      {/* 02 · PRIMARY FOCUS: 4 Selected Works on Tactile Studio Gallery Backdrop */}
      <section
        id="featured"
        ref={featuredSectionRef}
        onPointerMove={handleFeaturedPointerMove}
        className="inner-arch-grid relative overflow-hidden bg-[#FAF9F5] py-24 sm:py-32"
      >
        {/* Subtle Warm-Lime Ambient Cursor Glow */}
        <div
          ref={featuredGlowRef}
          aria-hidden="true"
          className="pointer-events-none absolute z-0 h-[560px] w-[560px] -translate-x-1/2 -translate-y-1/2 rounded-full transition-[left,top] duration-300 ease-out"
          style={{
            left: '72%',
            top: '20%',
            background:
              'radial-gradient(circle, rgba(217,249,77,0.22) 0%, rgba(217,249,77,0.06) 44%, transparent 72%)',
            filter: 'blur(22px)'
          }}
        />

        {/* Subtle Hollow Outlined Gallery Watermarks (top & mid) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
        >
          <div
            ref={featuredMarkRef}
            className="font-display hero-outline-type absolute top-14 -right-8 text-[clamp(4.4rem,9.5vw,9rem)] font-black leading-none tracking-tight opacity-75 transition-transform duration-300 ease-out"
          >
            SELECTED · 01–04
          </div>
          <div className="font-display hero-outline-type absolute top-[52%] -left-10 text-[clamp(4rem,8.5vw,8rem)] font-black leading-none tracking-tight opacity-55">
            PROJECT ARCHIVE
          </div>
        </div>

        <div className="relative z-10 mx-auto max-w-[1360px] px-6 sm:px-10">
          <div className="flex flex-col justify-between gap-6 border-b-2 border-[#111111] pb-8 md:flex-row md:items-end">
            <div>
              <div className="font-mono-tech text-xs font-semibold tracking-wider text-[#52525B]">
                SELECTED PROJECTS · 01 — 04
              </div>
              <h2 className="scrub-drift-x font-display mt-2 text-4xl font-bold tracking-tight text-[#111111] sm:text-6xl">
                精选项目
              </h2>
            </div>
            <Link
              to="/works"
              className="btn-tactile group inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-full border-[1.5px] border-[#111111] bg-white px-5 py-2.5 text-sm font-bold text-[#111111] hover:bg-[#111111] hover:text-[#D9F94D]"
            >
              <span>全部 {WORKS.length} 个项目</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </div>

          <div className="mt-16 space-y-24">
            {FEATURED_WORKS.map((work, idx) => (
              <article
                key={work.id}
                className="relative grid items-center gap-8 border-b border-[#111111]/12 pb-20 last:border-b-0 last:pb-0 lg:grid-cols-12 lg:gap-12"
              >
                {/* Crisp architectural registration crosshair on divider edge */}
                <span
                  aria-hidden="true"
                  className="font-mono-tech pointer-events-none absolute -top-7 left-0 hidden text-[10px] font-bold tracking-widest text-[#111111]/30 sm:inline"
                >
                  + CASE 0{idx + 1} / 0{FEATURED_WORKS.length}
                </span>

                {/* Left: Directly Interactive Media Stage (Switchable Images / Demo Video / Architecture) */}
                <div className="work-curtain lg:col-span-7">
                  <ProjectMediaFrame work={work} />
                </div>

                {/* Right: Concise Narrative + Detail Link */}
                <div className="lg:col-span-5">
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="font-display text-5xl font-bold leading-none text-[#111111]/15">
                      0{idx + 1}
                    </span>
                    <StatusBadge status={work.status} tone="light" />
                  </div>

                  <h3 className="font-display mt-4 text-3xl font-bold text-[#111111] sm:text-4xl">
                    <Link
                      to={`/works/${work.slug}`}
                      className="transition-colors hover:underline decoration-2 underline-offset-4"
                    >
                      {work.title}
                    </Link>
                  </h3>
                  <p className="mt-3 text-base leading-relaxed text-[#4B4B48]">{work.tagline}</p>

                  <p className="mt-5 border-l-2 border-[#111111] pl-4 text-sm leading-relaxed text-[#3F3F3C]">
                    {work.tldr.aiHighlight}
                  </p>

                  <div className="mt-6 flex flex-wrap gap-2">
                    {work.stack.slice(0, 4).map((tech) => (
                      <span
                        key={tech}
                        className="font-mono-tech rounded-lg border border-[#111111]/10 bg-white px-2.5 py-1 text-[11px] font-medium text-[#111111]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="mt-8 flex flex-wrap items-center gap-4">
                    <Link
                      to={`/works/${work.slug}`}
                      className="btn-tactile group inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-full border-[1.5px] border-[#111111] bg-[#111111] px-6 py-3 text-sm font-bold text-[#D9F94D] hover:bg-[#D9F94D] hover:text-[#111111]"
                    >
                      <span>了解详情</span>
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </Link>
                    {work.publicRepoUrl && (
                      <a
                        href={work.publicRepoUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap text-xs font-bold text-[#52525B] hover:text-[#111111]"
                      >
                        <span>GitHub 源码</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 03 · HIGH-CONTRAST DARK DIRECTORY POWERED BY LIVE MAGNETIC VECTOR FIELD */}
      <section
        id="explore-more"
        className="relative overflow-hidden border-t-2 border-[#111111] bg-[#111111] py-24 text-white sm:py-32"
      >
        <MagneticFieldCanvas opacity={0.72} />

        <div className="relative z-10 mx-auto max-w-[1320px] px-5 sm:px-8">
          <div className="flex flex-col justify-between gap-4 border-b border-white/15 pb-8 sm:flex-row sm:items-end">
            <div>
              <div className="font-mono-tech text-xs font-bold text-[#D9F94D]">
                EXPLORE FULL ARCHIVE · INTERACTIVE MAGNETIC FIELD
              </div>
              <h2 className="font-display mt-2 text-4xl font-bold text-white sm:text-6xl">
                延伸浏览 · 游戏、展览与科研
              </h2>
            </div>
            <div className="flex flex-wrap gap-3">
              <a href="https://github.com/qianxiaohuaqi-design/reina-public-games" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 whitespace-nowrap rounded-full border px-4 py-2 text-sm font-bold border-white/30 text-white hover:border-[#D9F94D] hover:text-[#D9F94D]">游戏 GitHub ↗</a>
              <a href="https://github.com/qianxiaohuaqi-design/reina-web-exhibitions" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 whitespace-nowrap rounded-full border px-4 py-2 text-sm font-bold border-white/30 text-white hover:border-[#D9F94D] hover:text-[#D9F94D]">展览 GitHub ↗</a>
            </div>
          </div>

          <div className="divide-y divide-white/15">
            {DIRECTORY_BANDS.map((band) => {
              const rowClass =
                'directory-row group grid items-center gap-6 bg-[#111111]/45 py-9 backdrop-blur-[1px] transition-colors hover:bg-[#D9F94D] hover:px-6 hover:text-[#111111] sm:py-11 lg:grid-cols-12';
              const rowInner = (
                <>
                  <div className="flex items-baseline gap-5 lg:col-span-5">
                    <span className="font-mono-tech text-sm font-bold text-[#D9F94D] group-hover:text-[#111111]">
                      {band.code}
                    </span>
                    <div>
                      <h3 className="font-display text-2xl font-bold sm:text-4xl">{band.title}</h3>
                      <div className="font-mono-tech mt-1 text-xs text-[#A1A1AA] group-hover:text-[#111111]/75">
                        {band.enTitle}
                      </div>
                    </div>
                  </div>

                  <p className="text-sm leading-relaxed text-[#D4D4D8] group-hover:text-[#111111]/85 lg:col-span-5">
                    {band.summary}
                  </p>

                  <div className="flex items-center justify-between gap-4 lg:col-span-2 lg:justify-end">
                    <span className="font-mono-tech shrink-0 whitespace-nowrap rounded-full border border-white/25 px-3 py-1 text-xs font-semibold group-hover:border-[#111111]">
                      {band.count}
                    </span>
                    <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/30 transition-transform group-hover:translate-x-1 group-hover:border-[#111111] group-hover:bg-[#111111] group-hover:text-[#D9F94D]">
                      <ArrowUpRight className="h-5 w-5" />
                    </span>
                  </div>
                </>
              );

              return band.external ? (
                <a key={band.code} href={band.to} className={rowClass}>
                  {rowInner}
                </a>
              ) : (
                <Link key={band.code} to={band.to} className={rowClass}>
                  {rowInner}
                </Link>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
