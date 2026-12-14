import { useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Link, Navigate, useParams } from 'react-router-dom';
import gsap from 'gsap';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronLeft,
  ChevronRight,
  Link2,
  ShieldAlert,
  X
} from 'lucide-react';
import { PageAmbientBackdrop } from '../components/PageAmbientBackdrop';
import { ProjectMediaFrame } from '../components/ProjectMediaFrame';
import { ProjectScreensShowcase } from '../components/ProjectScreensShowcase';
import { StatusBadge } from '../components/StatusBadge';
import { WORKS } from '../data/works';

function splitStructuredBullet(text: string): { title: string | null; body: string } {
  const match = text.match(/^([^：:]{2,26})[：:](.+)$/);
  if (!match) return { title: null, body: text };
  return { title: match[1].trim(), body: match[2].trim() };
}

export function WorkDetailPage() {
  const { slug } = useParams();
  const pageRef = useRef<HTMLDivElement | null>(null);
  const [readProgress, setReadProgress] = useState(0);
  const [activeSection, setActiveSection] = useState('overview');
  const [copiedUrl, setCopiedUrl] = useState(false);
  const [qrModalOpen, setQrModalOpen] = useState(false);

  const currentIndex = WORKS.findIndex((w) => w.slug === slug);
  const work = currentIndex >= 0 ? WORKS[currentIndex] : undefined;

  const tocItems = useMemo(() => {
    if (!work) return [];
    const raw: { id: string; title: string }[] = [{ id: 'overview', title: '速览' }];
    if (work.screens?.length) {
      raw.push({ id: 'screens', title: '实机界面巡览' });
    }
    raw.push(
      { id: 'pain-points', title: '场景与痛点' },
      { id: 'product-design', title: '产品与交互设计' }
    );
    if (work.tradeOffs?.length) {
      raw.push({ id: 'trade-offs', title: '关键产品权衡' });
    }
    if (work.designBlueprint) {
      raw.push({ id: 'design-blueprint', title: '进阶蓝图与指标' });
    }
    if (work.aiDesign) {
      raw.push({ id: 'ai-architecture', title: '架构与边界' });
    }
    raw.push({ id: 'contributions', title: '角色与落地交付' });

    return raw.map((item, idx) => ({
      id: item.id,
      label: `${String(idx + 1).padStart(2, '0')} · ${item.title}`
    }));
  }, [work]);

  useEffect(() => {
    setQrModalOpen(false);
  }, [slug]);

  useEffect(() => {
    if (!qrModalOpen) return;
    const prevOverflow = document.documentElement.style.overflow;
    document.documentElement.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setQrModalOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.documentElement.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [qrModalOpen]);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced || !pageRef.current) return;
    const ctx = gsap.context(() => {
      gsap.from('.detail-hero-anim', {
        y: 22,
        opacity: 0,
        duration: 0.68,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform,opacity'
      });
    }, pageRef);
    return () => ctx.revert();
  }, [slug]);

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopiedUrl(true);
      window.setTimeout(() => setCopiedUrl(false), 1800);
    } catch {
      // Clipboard blocked in non-HTTPS context
    }
  };

  useEffect(() => {
    const onScroll = () => {
      const doc = document.documentElement;
      const total = doc.scrollHeight - window.innerHeight;
      if (total <= 0) {
        setReadProgress(0);
        return;
      }
      setReadProgress(Math.min(Math.max((window.scrollY / total) * 100, 0), 100));
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [slug]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const topVisible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (topVisible[0]?.target.id) {
          setActiveSection(topVisible[0].target.id);
        }
      },
      { rootMargin: '-20% 0px -60% 0px', threshold: 0.1 }
    );

    tocItems.forEach((item) => {
      const el = document.getElementById(item.id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [slug, tocItems]);

  if (!work) {
    return <Navigate to="/works" replace />;
  }

  const prevWork = WORKS[(currentIndex - 1 + WORKS.length) % WORKS.length];
  const nextWork = WORKS[(currentIndex + 1) % WORKS.length];
  const theme = work.theme;
  const hasTopActions = Boolean(work.guestDemo || work.publicUrl || work.publicRepoUrl);

  return (
    <PageAmbientBackdrop
      watermarkTop={`CASE STUDY · ${work.id}`}
      watermarkBottom={work.enTitle.toUpperCase()}
    >
      <div ref={pageRef} className="pt-[72px]">
        {/* Reading progress bar directly below 72px header */}
        <div aria-hidden="true" className="fixed inset-x-0 top-[72px] z-30 h-[3.5px] bg-[#111111]/10">
          <div
            className="relative h-full transition-[width] duration-75"
            style={{
              width: `${readProgress}%`,
              backgroundColor: theme?.accentDark ?? '#111111'
            }}
          >
            <span
              className="absolute top-0 right-0 h-full w-6"
              style={{ backgroundColor: theme?.accent ?? '#D9F94D' }}
            />
          </div>
        </div>

        {/* Sibling navigation bar */}
        <div className="border-b border-[#111111]/12 bg-white">
          <div className="mx-auto flex max-w-[1360px] flex-wrap items-center justify-between gap-3 px-6 py-3.5 sm:px-10">
            <Link
              to="/works"
              className="group inline-flex shrink-0 items-center gap-2 whitespace-nowrap text-xs font-bold text-[#111111] transition-colors hover:underline"
            >
              <ArrowLeft className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-0.5" />
              <span>返回全部作品 ({WORKS.length})</span>
            </Link>

            <div className="flex shrink-0 items-center gap-2 text-xs">
              <button
                type="button"
                onClick={handleCopyLink}
                className="btn-tactile inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border-[1.5px] border-[#111111] bg-white px-3 py-1 font-bold text-[#111111] hover:bg-[#D9F94D]"
              >
                {copiedUrl ? (
                  <>
                    <Check className="h-3.5 w-3.5" />
                    <span>已复制链接</span>
                  </>
                ) : (
                  <>
                    <Link2 className="h-3.5 w-3.5" />
                    <span className="hidden sm:inline">复制直达链接</span>
                  </>
                )}
              </button>
              <span className="font-mono-tech hidden px-1 font-semibold text-[#52525B] sm:inline">
                {String(currentIndex + 1).padStart(2, '0')} / {String(WORKS.length).padStart(2, '0')}
              </span>
              <Link
                to={`/works/${prevWork.slug}`}
                className="btn-tactile inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-full border-[1.5px] border-[#111111] bg-white px-3 py-1 font-bold text-[#111111] hover:bg-[#111111] hover:text-[#D9F94D]"
              >
                <ChevronLeft className="h-3.5 w-3.5" />
                <span>上一个</span>
              </Link>
              <Link
                to={`/works/${nextWork.slug}`}
                className="btn-tactile inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-full border-[1.5px] border-[#111111] bg-white px-3 py-1 font-bold text-[#111111] hover:bg-[#111111] hover:text-[#D9F94D]"
              >
                <span>下一个</span>
                <ChevronRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>

        {/* Case Study Hero with subtle per-project atmospheric wash */}
        <div
          style={
            theme
              ? {
                  backgroundImage: `radial-gradient(900px 380px at 82% 8%, ${theme.accentSoft}99, transparent 72%)`
                }
              : undefined
          }
        >
          <div className="mx-auto max-w-[1360px] px-6 pt-12 pb-12 sm:px-10 sm:pt-16">
            <div className="detail-hero-anim flex flex-wrap items-center gap-2.5">
              <span
                className="font-mono-tech rounded-full px-3 py-0.5 text-xs font-bold"
                style={
                  theme
                    ? { backgroundColor: theme.accentDark, color: '#FFFFFF' }
                    : { backgroundColor: '#111111', color: '#D9F94D' }
                }
              >
                {work.id}
              </span>
              <span className="text-xs font-medium text-[#52525B]">
                {work.group === 'shipped' ? '产品实践' : '产品设计'} · {work.categoryLabel}
              </span>
              <StatusBadge status={work.status} tone="light" />
            </div>

            <h1 className="detail-hero-anim font-display mt-4 flex max-w-4xl items-center gap-4 text-4xl font-black leading-tight text-[#111111] sm:text-6xl">
              {work.brandLogo && (
                <img
                  src={work.brandLogo}
                  alt={`${work.title} Logo`}
                  className="h-12 w-12 shrink-0 rounded-[14px] border border-[#111111]/15 shadow-md sm:h-14 sm:w-14"
                />
              )}
              <span>{work.title}</span>
            </h1>
            <p className="detail-hero-anim mt-4 max-w-3xl text-lg leading-relaxed text-[#4B4B48]">
              {work.tagline}
            </p>

            <p className="detail-hero-anim mt-3 max-w-3xl text-sm leading-relaxed text-[#52525B]">{work.accessNote}</p>

            {/* Clean metadata strip without Year and without duplicate QR button */}
            <div
              className={`mt-8 grid gap-4 border-y-2 border-[#111111] py-5 text-sm sm:grid-cols-2 ${
                hasTopActions ? 'lg:grid-cols-3' : 'lg:grid-cols-2'
              }`}
            >
              <div>
                <div className="text-xs text-[#71717A]">本人角色</div>
                <div className="mt-1 font-bold text-[#111111]">{work.role}</div>
              </div>
              <div>
                <div className="text-xs text-[#71717A]">协作方式</div>
                <div className="mt-1 text-[#3F3F3C]">{work.collaboration}</div>
              </div>
              {hasTopActions && (
                <div className="flex flex-wrap items-center gap-2 lg:justify-end">
                  {work.guestDemo && (
                    <a href={work.guestDemo.url} target="_blank" rel="noreferrer"
                      className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border-[1.5px] border-[#111111] bg-[#D9F94D] px-4 py-2 text-xs font-bold text-[#111111] hover:bg-[#111111] hover:text-[#D9F94D]">
                      {work.guestDemo.label}
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  )}
                  {work.publicUrl && (
                    <a
                      href={work.publicUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border-[1.5px] border-[#111111] bg-[#D9F94D] px-4 py-2 text-xs font-bold text-[#111111] hover:bg-[#111111] hover:text-[#D9F94D]"
                    >
                      <span>{work.publicUrlLabel ?? '在线体验'}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  )}
                  {work.publicRepoUrl && (
                    <a
                      href={work.publicRepoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full bg-[#111111] px-4 py-1.5 text-xs font-bold text-[#D9F94D] hover:bg-[#27272A]"
                    >
                      <span>GitHub 源码</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  )}
                </div>
              )}
            </div>

            <div className="detail-hero-anim mt-10">
              <ProjectMediaFrame work={work} aspect="wide" />
            </div>
          </div>
        </div>

        {/* Main Content with sticky left TOC */}
        <div className="mx-auto max-w-[1360px] px-6 pb-20 sm:px-10">
          <div className="grid gap-12 lg:grid-cols-12">
            <aside className="hidden lg:col-span-3 lg:block">
              <div className="sticky top-28 space-y-6 rounded-2xl border-[1.5px] border-[#111111] bg-white p-5">
                <div>
                  <div className="font-mono-tech text-[11px] font-bold text-[#52525B]">
                    CASE STUDY 目录
                  </div>
                  <nav aria-label="案例章节目录" className="mt-3 space-y-1">
                    {tocItems.map((item) => {
                      const active = activeSection === item.id;
                      return (
                        <a
                          key={item.id}
                          href={`#${item.id}`}
                          style={
                            active && theme
                              ? { backgroundColor: theme.accentDark, color: '#FFFFFF' }
                              : undefined
                          }
                          className={`block rounded-xl px-3 py-2 text-xs font-medium transition-colors ${
                            active
                              ? theme
                                ? 'font-bold'
                                : 'bg-[#111111] font-bold text-[#D9F94D]'
                              : 'text-[#52525B] hover:bg-[#F7F7F2] hover:text-[#111111]'
                          }`}
                        >
                          {item.label}
                        </a>
                      );
                    })}
                  </nav>
                </div>

                <div className="border-t border-[#111111]/10 pt-4">
                  <div className="font-mono-tech text-[11px] font-bold text-[#71717A]">技术栈</div>
                  <div className="mt-2.5 flex flex-wrap gap-1.5">
                    {work.stack.map((tech) => (
                      <span
                        key={tech}
                        style={
                          theme
                            ? {
                                backgroundColor: theme.accentSurface,
                                color: theme.accentDark,
                                borderColor: `${theme.accent}33`
                              }
                            : undefined
                        }
                        className={`font-mono-tech rounded-md px-2 py-0.5 text-[11px] font-medium ${
                          theme ? 'border' : 'bg-[#F7F7F2] text-[#111111]'
                        }`}
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {work.miniProgramQr && (
                  <div className="border-t border-[#111111]/10 pt-4">
                    <div
                      className="font-mono-tech text-[11px] font-bold"
                      style={{ color: theme?.accentDark ?? '#111111' }}
                    >
                      微信扫码体验
                    </div>
                    <button
                      type="button"
                      onClick={() => setQrModalOpen(true)}
                      style={
                        theme
                          ? {
                              backgroundColor: theme.accentSurface,
                              borderColor: `${theme.accent}40`
                            }
                          : undefined
                      }
                      className="group mt-2.5 block w-full rounded-xl border border-[#111111]/14 bg-[#F7F7F2] p-3 text-center transition-all hover:shadow-sm"
                    >
                      <img
                        src={work.miniProgramQr}
                        alt={`${work.miniProgramName ?? work.title} 微信小程序太阳码`}
                        loading="lazy"
                        className="mx-auto h-36 w-36 rounded-lg bg-white object-contain p-1.5"
                      />
                      <div
                        className="mt-2 text-[11px] font-semibold"
                        style={{ color: theme?.accentDark ?? '#111111' }}
                      >
                        微信扫一扫 ·《{work.miniProgramName ?? work.title}》
                      </div>
                    </button>
                  </div>
                )}
              </div>
            </aside>

            <main className="space-y-14 lg:col-span-9">
              <section id="overview" className="scroll-mt-28">
                <h2 className="font-display text-2xl font-bold text-[#111111]">速览</h2>
                <div className="mt-6 grid gap-4 sm:grid-cols-2">
                  <div className="rounded-2xl border-[1.5px] border-[#111111] bg-white p-5">
                    <div className="font-mono-tech text-xs font-bold text-[#52525B]">
                      PROBLEM · 痛点
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-[#3F3F3C]">{work.tldr.problem}</p>
                  </div>
                  <div className="rounded-2xl border-[1.5px] border-[#111111] bg-white p-5">
                    <div className="font-mono-tech text-xs font-bold text-[#52525B]">
                      SOLUTION · 方案
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-[#3F3F3C]">{work.tldr.solution}</p>
                  </div>
                  <div
                    className="rounded-2xl border-[1.5px] p-5"
                    style={
                      theme
                        ? {
                            backgroundColor: theme.accentSoft,
                            borderColor: theme.accent
                          }
                        : {
                            backgroundColor: 'rgba(217, 249, 77, 0.45)',
                            borderColor: '#111111'
                          }
                    }
                  >
                    <div
                      className="font-mono-tech text-xs font-bold"
                      style={{ color: theme?.accentDark ?? '#111111' }}
                    >
                      INNOVATION · 核心亮点
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-[#111111]">
                      {work.tldr.aiHighlight}
                    </p>
                  </div>
                  <div className="rounded-2xl border-[1.5px] border-[#111111] bg-white p-5">
                    <div className="font-mono-tech text-xs font-bold text-[#111111]">
                      BOUNDARY · 产品边界
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-[#3F3F3C]">{work.tldr.boundary}</p>
                  </div>
                </div>
              </section>

              <ProjectScreensShowcase work={work} />

              <section id="pain-points" className="scroll-mt-28 border-t border-[#111111]/12 pt-12">
                <div
                  className="font-mono-tech text-[11px] font-bold tracking-[0.12em]"
                  style={{ color: theme?.accent ?? '#52525B' }}
                >
                  PROBLEM DEFINITION
                </div>
                <h2 className="font-display mt-1 text-2xl font-bold text-[#111111]">场景与核心痛点</h2>
                <div className="mt-6 grid gap-4 md:grid-cols-3">
                  {work.painPoints.map((pt, idx) => {
                    const parsed = splitStructuredBullet(pt);
                    return (
                      <div
                        key={pt}
                        className="flex flex-col rounded-2xl border-[1.5px] bg-white p-5 shadow-[0_6px_18px_rgba(17,17,17,0.03)]"
                        style={{
                          borderColor: theme ? `${theme.accent}38` : 'rgba(17,17,17,0.14)',
                          borderTopWidth: '4px',
                          borderTopColor: theme?.accent ?? '#111111'
                        }}
                      >
                        <span
                          className="font-mono-tech w-fit rounded-full px-2.5 py-0.5 text-[10px] font-bold"
                          style={
                            theme
                              ? { backgroundColor: theme.accentSoft, color: theme.accentDark }
                              : { backgroundColor: '#F0F0EA', color: '#111111' }
                          }
                        >
                          PAIN 0{idx + 1}
                        </span>
                        {parsed.title && (
                          <h3 className="mt-3 text-base font-bold text-[#111111]">{parsed.title}</h3>
                        )}
                        <p className="mt-2 text-sm leading-relaxed text-[#4B4B48]">{parsed.body}</p>
                      </div>
                    );
                  })}
                </div>
              </section>

              <section
                id="product-design"
                className="scroll-mt-28 border-t border-[#111111]/12 pt-12"
              >
                <div
                  className="font-mono-tech text-[11px] font-bold tracking-[0.12em]"
                  style={{ color: theme?.accent ?? '#52525B' }}
                >
                  PRODUCT &amp; INTERACTION DESIGN
                </div>
                <h2 className="font-display mt-1 text-2xl font-bold text-[#111111]">产品与交互设计</h2>
                <div className="mt-6 grid gap-4 sm:grid-cols-2">
                  {work.productDesign.map((item, idx) => {
                    const parsed = splitStructuredBullet(item);
                    return (
                      <div
                        key={item}
                        className="rounded-2xl border-[1.5px] p-5"
                        style={
                          theme
                            ? {
                                backgroundColor: theme.accentSurface,
                                borderColor: `${theme.accent}42`
                              }
                            : {
                                backgroundColor: '#FFFFFF',
                                borderColor: '#111111'
                              }
                        }
                      >
                        <div className="flex items-center gap-2.5">
                          <span
                            className="font-mono-tech inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-lg text-[11px] font-bold"
                            style={
                              theme
                                ? { backgroundColor: theme.accentDark, color: '#FFFFFF' }
                                : { backgroundColor: '#111111', color: '#D9F94D' }
                            }
                          >
                            0{idx + 1}
                          </span>
                          {parsed.title && (
                            <h3 className="text-base font-bold text-[#111111]">{parsed.title}</h3>
                          )}
                        </div>
                        <p className="mt-2.5 text-sm leading-relaxed text-[#3F3F3C]">{parsed.body}</p>
                      </div>
                    );
                  })}
                </div>
              </section>

              {work.tradeOffs && work.tradeOffs.length > 0 && (
                <section
                  id="trade-offs"
                  className="scroll-mt-28 border-t border-[#111111]/12 pt-12"
                >
                  <div
                    className="font-mono-tech text-[11px] font-bold tracking-[0.12em]"
                    style={{ color: theme?.accent ?? '#52525B' }}
                  >
                    KEY PRODUCT TRADE-OFFS
                  </div>
                  <h2 className="font-display mt-1 text-2xl font-bold text-[#111111]">
                    关键产品权衡与取舍
                  </h2>
                  <div className="mt-6 space-y-4">
                    {work.tradeOffs.map((item, idx) => (
                      <div
                        key={item.title}
                        style={
                          theme
                            ? {
                                backgroundColor: '#FFFFFF',
                                borderColor: `${theme.accent}48`,
                                borderLeftWidth: '4px',
                                borderLeftColor: theme.accent
                              }
                            : undefined
                        }
                        className="rounded-2xl border-[1.5px] border-[#111111] bg-white p-5"
                      >
                        <div className="flex flex-wrap items-center gap-2">
                          <span
                            className="font-mono-tech rounded-full px-2.5 py-0.5 text-[11px] font-bold"
                            style={
                              theme
                                ? { backgroundColor: theme.accentDark, color: '#FFFFFF' }
                                : { backgroundColor: '#111111', color: '#D9F94D' }
                            }
                          >
                            DECISION 0{idx + 1}
                          </span>
                          <span className="text-sm font-bold text-[#111111]">{item.title}</span>
                        </div>
                        <div
                          className="mt-2.5 text-sm font-bold"
                          style={{ color: theme?.accent ?? '#111111' }}
                        >
                          取舍方案：{item.decision}
                        </div>
                        <p className="mt-1.5 text-sm leading-relaxed text-[#4B4B48]">
                          {item.rationale}
                        </p>
                      </div>
                    ))}
                  </div>
                </section>
              )}

              {work.designBlueprint && (
                <section
                  id="design-blueprint"
                  className="scroll-mt-28 border-t border-[#111111]/12 pt-12"
                >
                  <div className="flex flex-wrap items-end justify-between gap-3">
                    <div>
                      <div
                        className="font-mono-tech text-[11px] font-bold tracking-[0.12em]"
                        style={{ color: theme?.accent ?? '#52525B' }}
                      >
                        NEXT-GEN PRODUCT DESIGN BLUEPRINT
                      </div>
                      <h2 className="font-display mt-1 text-2xl font-bold text-[#111111]">
                        {work.designBlueprint.heading}
                      </h2>
                    </div>
                    {work.interactiveDemos?.[0] && (
                      <a
                        href={work.interactiveDemos[0].url}
                        target="_blank"
                        rel="noreferrer"
                        className="btn-tactile inline-flex items-center gap-1.5 rounded-full border-[1.5px] border-[#111111] bg-[#D9F94D] px-4 py-1.5 text-xs font-black text-[#111111] hover:bg-[#111111] hover:text-[#D9F94D]"
                      >
                        <span>{work.interactiveDemos[0].label}</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    )}
                  </div>

                  {/* Honest Scope Banner separating verified code vs design expansion */}
                  <div
                    className="mt-4 rounded-2xl border px-4 py-3 text-xs leading-relaxed"
                    style={
                      theme
                        ? {
                            backgroundColor: theme.accentSurface,
                            borderColor: `${theme.accent}45`,
                            color: theme.accentDark
                          }
                        : {
                            backgroundColor: '#F7F7F2',
                            borderColor: 'rgba(17,17,17,0.16)',
                            color: '#3F3F3C'
                          }
                    }
                  >
                    <strong>设计范围声明：</strong>
                    {work.designBlueprint.scopeNote}
                  </div>

                  {/* Upgraded Feature Blueprint Cards */}
                  <div className="mt-5 grid gap-4 md:grid-cols-2">
                    {work.designBlueprint.modules.map((mod, idx) => (
                      <div
                        key={mod.title}
                        className="flex flex-col justify-between rounded-2xl border-[1.5px] bg-white p-5 shadow-[0_6px_18px_rgba(17,17,17,0.03)]"
                        style={{ borderColor: theme ? `${theme.accent}40` : '#111111' }}
                      >
                        <div>
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <span
                              className="font-mono-tech rounded-full px-2.5 py-0.5 text-[10px] font-bold"
                              style={
                                theme
                                  ? { backgroundColor: theme.accentDark, color: '#FFFFFF' }
                                  : { backgroundColor: '#111111', color: '#D9F94D' }
                              }
                            >
                              UPGRADE 0{idx + 1}
                            </span>
                            <span
                              className="font-mono-tech rounded-full px-2.5 py-0.5 text-[10px] font-bold"
                              style={
                                theme
                                  ? { backgroundColor: theme.accentSoft, color: theme.accentDark }
                                  : { backgroundColor: '#F0F0EA', color: '#111111' }
                              }
                            >
                              {mod.tag}
                            </span>
                          </div>
                          <h3 className="mt-3 text-base font-bold text-[#111111]">{mod.title}</h3>
                          <p className="mt-2 text-sm leading-relaxed text-[#4B4B48]">
                            {mod.detail}
                          </p>
                        </div>
                        <div
                          className="mt-3.5 border-t pt-2.5 text-xs font-semibold"
                          style={{
                            borderColor: 'rgba(17,17,17,0.08)',
                            color: theme?.accent ?? '#111111'
                          }}
                        >
                          产品价值：{mod.impact}
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* North-Star Metrics Strip */}
                  {work.designBlueprint.metrics.length > 0 && (
                    <div className="mt-5 grid gap-3 sm:grid-cols-3">
                      {work.designBlueprint.metrics.map((m) => (
                        <div
                          key={m.name}
                          className="rounded-2xl border-[1.5px] p-4 text-white"
                          style={{
                            backgroundColor: theme?.accentDark ?? '#111111',
                            borderColor: theme ? `${theme.accent}66` : '#111111'
                          }}
                        >
                          <div
                            className="font-mono-tech text-[10px] font-bold tracking-[0.08em]"
                            style={{ color: theme?.accentSoft ?? '#D9F94D' }}
                          >
                            NORTH-STAR METRIC
                          </div>
                          <div className="mt-1 text-sm font-bold">{m.name}</div>
                          <div className="font-mono-tech mt-1.5 text-lg font-black text-[#D9F94D]">
                            {m.target}
                          </div>
                          <p className="mt-1 text-xs leading-relaxed text-white/75">{m.why}</p>
                        </div>
                      ))}
                    </div>
                  )}
                </section>
              )}

              {work.aiDesign && (
                <section
                  id="ai-architecture"
                  className="scroll-mt-28 border-t border-[#111111]/12 pt-12"
                >
                  <div
                    className="font-mono-tech text-[11px] font-bold tracking-[0.12em]"
                    style={{ color: theme?.accent ?? '#52525B' }}
                  >
                    SYSTEM ARCHITECTURE &amp; GUARDRAILS
                  </div>
                  <h2 className="font-display mt-1 text-2xl font-bold text-[#111111]">
                    系统架构与边界守护
                  </h2>
                  <p className="mt-4 max-w-[74ch] text-base leading-relaxed text-[#3F3F3C]">
                    {work.aiDesign.architectureSummary}
                  </p>

                  <div className="mt-6 grid gap-3 sm:grid-cols-2">
                    {work.aiDesign.nodes.map((node, i) => (
                      <div
                        key={node.stage}
                        style={
                          theme
                            ? {
                                backgroundColor: theme.accentDark,
                                borderColor: `${theme.accent}66`
                              }
                            : undefined
                        }
                        className="studio-card rounded-2xl border-2 border-[#111111] bg-[#111111] p-5 text-white"
                      >
                        <div className="flex items-center justify-between">
                          <div
                            className="font-mono-tech text-xs font-bold"
                            style={{ color: theme?.accentSoft ?? '#D9F94D' }}
                          >
                            {node.stage}
                          </div>
                          <span
                            className="font-mono-tech rounded px-1.5 py-0.5 text-[10px] font-bold"
                            style={
                              theme
                                ? { backgroundColor: `${theme.accent}35`, color: '#FFFFFF' }
                                : { backgroundColor: 'rgba(255,255,255,0.1)', color: 'rgba(255,255,255,0.7)' }
                            }
                          >
                            0{i + 1}
                          </span>
                        </div>
                        <div className="mt-1.5 text-base font-bold">{node.label}</div>
                        <p className="mt-1.5 text-xs leading-relaxed text-white/75">{node.detail}</p>
                      </div>
                    ))}
                  </div>

                  <div
                    className="mt-6 rounded-2xl border-[1.5px] p-5"
                    style={
                      theme
                        ? {
                            backgroundColor: theme.accentSoft,
                            borderColor: theme.accent
                          }
                        : {
                            backgroundColor: 'rgba(217, 249, 77, 0.35)',
                            borderColor: '#111111'
                          }
                    }
                  >
                    <div className="flex items-center gap-2 text-sm font-bold text-[#111111]">
                      <ShieldAlert
                        className="h-4 w-4"
                        style={{ color: theme?.accentDark ?? '#111111' }}
                      />
                      <span>成本、权限与失败降级边界</span>
                    </div>
                    <ul className="mt-3 space-y-2 text-sm text-[#111111]">
                      {work.aiDesign.guardrails.map((g) => (
                        <li key={g}>• {g}</li>
                      ))}
                    </ul>
                  </div>
                </section>
              )}

              <section
                id="contributions"
                className="scroll-mt-28 border-t border-[#111111]/12 pt-12"
              >
                <div
                  className="font-mono-tech text-[11px] font-bold tracking-[0.12em]"
                  style={{ color: theme?.accent ?? '#52525B' }}
                >
                  OWNERSHIP &amp; DELIVERY
                </div>
                <h2 className="font-display mt-1 text-2xl font-bold text-[#111111]">角色与落地交付</h2>
                <div
                  className="mt-6 rounded-2xl border-[1.5px] bg-white p-6"
                  style={{ borderColor: theme ? `${theme.accent}42` : '#111111' }}
                >
                  <ul className="space-y-3.5 text-sm leading-relaxed text-[#3F3F3C] sm:text-base">
                    {work.contributions.map((c) => (
                      <li key={c} className="flex gap-3">
                        <span
                          className="mt-2 h-2 w-2 shrink-0 rounded-full"
                          style={{ backgroundColor: theme?.accent ?? '#111111' }}
                        />
                        <span>{c}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </section>
            </main>
          </div>
        </div>

        {/* Bold Electric-Lime Next Project full-bleed switch strip */}
        <Link
          to={`/works/${nextWork.slug}`}
          className="group block border-t-2 border-[#111111] bg-[#D9F94D] text-[#111111] transition-colors hover:bg-[#111111] hover:text-[#D9F94D]"
        >
          <div className="mx-auto flex max-w-[1320px] flex-col justify-between gap-6 px-5 py-14 sm:flex-row sm:items-center sm:px-8 sm:py-16">
            <div>
              <div className="font-mono-tech text-xs font-bold opacity-80">
                NEXT PROJECT · {nextWork.id}
              </div>
              <div className="font-display mt-2 text-3xl font-bold transition-transform duration-300 group-hover:translate-x-2 sm:text-5xl">
                {nextWork.title}
              </div>
              <p className="mt-2 max-w-xl text-sm opacity-80">{nextWork.tagline}</p>
            </div>
            <div className="inline-flex h-14 w-14 shrink-0 items-center justify-center rounded-full border-2 border-current transition-transform group-hover:scale-105">
              <ArrowRight className="h-5 w-5" />
            </div>
          </div>
        </Link>

        {qrModalOpen &&
          work.miniProgramQr &&
          createPortal(
            <div
              role="dialog"
              aria-modal="true"
              aria-label={`${work.miniProgramName ?? work.title} 微信小程序太阳码`}
              data-lenis-prevent
              data-lenis-prevent-wheel
              data-lenis-prevent-touch
              onWheel={(e) => e.stopPropagation()}
              onClick={() => setQrModalOpen(false)}
              className="fixed inset-0 z-[80] flex items-center justify-center bg-[#111111]/75 p-4 backdrop-blur-sm"
            >
              <div
                data-lenis-prevent
                data-lenis-prevent-wheel
                data-lenis-prevent-touch
                onClick={(e) => e.stopPropagation()}
                style={theme ? { backgroundColor: theme.accentSurface } : undefined}
                className="w-full max-w-[380px] overflow-hidden rounded-[22px] border-2 border-[#111111] bg-[#FAF9F5] shadow-[0_24px_60px_rgba(0,0,0,0.35)]"
              >
                <div className="flex items-center justify-between gap-3 border-b border-[#111111]/12 bg-white px-5 py-3.5">
                  <div>
                    <div
                      className="font-mono-tech text-[11px] font-bold"
                      style={{ color: theme?.accent ?? '#52525B' }}
                    >
                      WECHAT MINI PROGRAM
                    </div>
                    <div className="text-sm font-bold text-[#111111]">
                      《{work.miniProgramName ?? work.title}》小程序
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setQrModalOpen(false)}
                    aria-label="关闭太阳码弹窗"
                    className="btn-tactile inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border-[1.5px] border-[#111111] bg-white text-[#111111] hover:bg-[#D9F94D]"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
                <div className="p-6 text-center">
                  <div className="mx-auto inline-block rounded-2xl border border-[#111111]/12 bg-white p-4 shadow-sm">
                    <img
                      src={work.miniProgramQr}
                      alt={`${work.miniProgramName ?? work.title} 微信小程序太阳码`}
                      className="h-56 w-56 object-contain"
                    />
                  </div>
                  <p className="mt-4 text-xs leading-relaxed text-[#52525B]">
                    请用微信扫一扫。若正用手机浏览，可以保存小程序码，再尝试从微信扫一扫的相册中选择。
                  </p>
                </div>
              </div>
            </div>,
            document.body
          )}
      </div>
    </PageAmbientBackdrop>
  );
}
