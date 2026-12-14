import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  CheckCircle2,
  Compass,
  Github,
  Link2,
  Mail
} from 'lucide-react';
import { PageAmbientBackdrop } from '../components/PageAmbientBackdrop';
import { PROFILE } from '../data/profile';
import { FEATURED_WORKS } from '../data/works';

type RecruiterLens = 'all' | 'pm' | 'agent';

export function AboutPage() {
  const pageRef = useRef<HTMLDivElement | null>(null);
  const [lens, setLens] = useState<RecruiterLens>('all');
  const [copiedSite, setCopiedSite] = useState(false);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced || !pageRef.current) return;
    const ctx = gsap.context(() => {
      gsap.from('.about-hero-anim', {
        y: 22,
        opacity: 0,
        duration: 0.72,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform,opacity'
      });
      gsap.from('.about-pillar-anim', {
        y: 26,
        opacity: 0,
        duration: 0.62,
        stagger: 0.1,
        delay: 0.16,
        ease: 'power3.out',
        clearProps: 'transform,opacity'
      });
    }, pageRef);
    return () => ctx.revert();
  }, []);

  const handleCopySite = async () => {
    try {
      await navigator.clipboard.writeText('https://reina.wiki');
      setCopiedSite(true);
      window.setTimeout(() => setCopiedSite(false), 1800);
    } catch {
      // ignore clipboard errors
    }
  };

  // Highlight relevant pillars based on recruiter role perspective
  const isPillarEmphasized = (idx: number) => {
    if (lens === 'all') return true;
    if (lens === 'pm') return idx === 0 || idx === 2;
    return idx === 0 || idx === 1;
  };

  return (
    <PageAmbientBackdrop watermarkTop="ABOUT · RESUME" watermarkBottom="AI PM & AGENT BUILDER">
      <div ref={pageRef}>
        {/* Header Band */}
        <div className="border-b-2 border-[#111111] pt-28 pb-12">
        <div className="mx-auto max-w-[1200px] px-6 sm:px-10">
          <header className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <div className="about-hero-anim inline-flex items-center gap-2 rounded-full bg-[#111111] px-4 py-1.5 text-xs font-bold text-[#D9F94D]">
                <Compass className="h-3.5 w-3.5 shrink-0" />
                <span>{PROFILE.seeking}</span>
              </div>
              <h1 className="about-hero-anim font-display mt-5 text-4xl font-black text-[#111111] sm:text-6xl">
                {PROFILE.name} · {PROFILE.roleTitle}
              </h1>
              <p className="about-hero-anim mt-5 max-w-2xl text-base leading-relaxed text-[#4B4B48] sm:text-lg">
                {PROFILE.heroLead}
              </p>
            </div>

            <div className="about-hero-anim flex flex-col justify-between rounded-[24px] border-2 border-[#111111] bg-white p-6 shadow-[0_14px_36px_rgba(17,17,17,0.06)] lg:col-span-4">
              <div>
                <div className="font-mono-tech text-xs font-bold text-[#52525B]">
                  CONTACT &amp; LINKS
                </div>
                <p className="mt-2 text-sm text-[#4B4B48]">
                  对外公开邮箱与 PDF 简历将在脱敏核对后直接挂出，欢迎通过 GitHub 或求职平台联系约面。
                </p>
              </div>
              <div id="contact" className="mt-6 scroll-mt-40 space-y-2.5">
                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-tactile group flex items-center justify-between rounded-full border-[1.5px] border-[#111111] bg-[#111111] px-5 py-2.5 text-sm font-bold text-[#D9F94D] hover:bg-[#D9F94D] hover:text-[#111111]"
                >
                  <span className="inline-flex items-center gap-2 whitespace-nowrap">
                    <Github className="h-4 w-4" />
                    <span>GitHub 主页</span>
                  </span>
                  <ArrowUpRight className="h-4 w-4 shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>

                <button
                  type="button"
                  onClick={handleCopySite}
                  className="btn-tactile flex w-full items-center justify-between rounded-full border-[1.5px] border-[#111111] bg-white px-5 py-2.5 text-xs font-bold text-[#111111] hover:bg-[#F0F0EA]"
                >
                  <span className="inline-flex items-center gap-2">
                    {copiedSite ? <Check className="h-3.5 w-3.5" /> : <Link2 className="h-3.5 w-3.5" />}
                    <span>{copiedSite ? '已复制 reina.wiki 网址' : '复制作品集网址 reina.wiki'}</span>
                  </span>
                </button>

                <div className="flex items-center justify-between rounded-full border border-[#111111]/16 bg-[#F7F7F2] px-5 py-2.5 text-xs font-medium text-[#52525B]">
                  <span className="inline-flex items-center gap-2">
                    <Mail className="h-4 w-4 shrink-0 text-[#111111]" />
                    <span>公开邮箱 / PDF 简历待补入</span>
                  </span>
                </div>
              </div>
            </div>
          </header>
        </div>
      </div>

      <div className="mx-auto max-w-[1200px] px-6 pt-14 pb-24 sm:px-10">
        {/* Recruiter Perspective Switcher */}
        <section>
          <div className="flex flex-wrap items-center justify-between gap-4">
            <h2 className="font-display text-2xl font-bold text-[#111111] sm:text-3xl">
              给招聘方的 30 秒速览
            </h2>

            <div className="flex flex-wrap gap-2" role="tablist" aria-label="按岗位视角切换重点">
              {[
                { key: 'all' as const, label: '全部优势' },
                { key: 'pm' as const, label: 'AI 产品经理视角' },
                { key: 'agent' as const, label: 'Agent 应用开发视角' }
              ].map((item) => {
                const active = lens === item.key;
                return (
                  <button
                    key={item.key}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setLens(item.key)}
                    className={`btn-tactile rounded-full border-[1.5px] border-[#111111] px-3.5 py-1.5 text-xs font-bold ${
                      active
                        ? 'bg-[#111111] text-[#D9F94D]'
                        : 'bg-white text-[#111111] hover:bg-[#D9F94D]/40'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-7 grid gap-6 md:grid-cols-3">
            {PROFILE.pillars.map((pillar, i) => {
              const highlighted = isPillarEmphasized(i);
              return (
                <div
                  key={pillar.title}
                  className={`about-pillar-anim studio-card rounded-[22px] border-2 p-6 transition-all duration-300 ${
                    highlighted
                      ? lens === 'all'
                        ? 'border-[#111111] bg-white'
                        : 'border-[#111111] bg-white ring-2 ring-[#D9F94D] ring-offset-2 ring-offset-[#F7F7F2]'
                      : 'border-[#111111]/25 bg-white/60 opacity-55'
                  }`}
                >
                  <span className="font-display inline-block rounded-lg bg-[#111111] px-2.5 py-0.5 text-xs font-bold text-[#D9F94D]">
                    0{i + 1}
                  </span>
                  <h3 className="font-display mt-3 text-lg font-bold text-[#111111]">
                    {pillar.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#4B4B48]">{pillar.summary}</p>
                  <p className="mt-4 border-t border-[#111111]/10 pt-3 text-xs font-bold text-[#111111]">
                    {pillar.evidence}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        <section className="mt-16 border-t-2 border-[#111111] pt-14">
          <h2 className="font-display text-2xl font-bold text-[#111111] sm:text-3xl">
            优先推荐阅读的 4 个核心案例
          </h2>
          <div className="mt-6 divide-y divide-[#111111]/12 overflow-hidden rounded-[22px] border-2 border-[#111111] bg-white">
            {FEATURED_WORKS.map((work) => (
              <Link
                key={work.id}
                to={`/works/${work.slug}`}
                className="group flex flex-col justify-between gap-4 p-5 transition-colors hover:bg-[#F7F7F2] sm:flex-row sm:items-center sm:p-6"
              >
                <div>
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="font-mono-tech rounded bg-[#111111] px-2 py-0.5 text-xs font-bold text-[#D9F94D]">
                      {work.id}
                    </span>
                    <span className="text-base font-bold text-[#111111] group-hover:underline">
                      {work.title}
                    </span>
                    <span className="text-xs text-[#52525B]">· {work.categoryLabel}</span>
                  </div>
                  <p className="mt-1.5 text-sm text-[#4B4B48]">{work.tagline}</p>
                </div>
                <span className="btn-tactile inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border-[1.5px] border-[#111111] bg-white px-4 py-1.5 text-xs font-bold text-[#111111] group-hover:bg-[#D9F94D]">
                  <span>阅读复盘</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                </span>
              </Link>
            ))}
          </div>
        </section>

        <section className="mt-14 rounded-[22px] border-2 border-[#111111] bg-[#D9F94D] p-6 text-[#111111] sm:p-8">
          <div className="flex items-center gap-2 text-sm font-bold text-[#111111]">
            <CheckCircle2 className="h-4 w-4 shrink-0" />
            <span>本作品集的真实性原则</span>
          </div>
          <p className="mt-2.5 text-sm leading-relaxed text-[#111111]">
            本站所有项目状态均与源码和部署实况保持一致：明确标注开源基座与个人重构边界、区分已验收公网体验与本地/预发布原型、严禁虚构用户数据与不可访问的伪按钮。
          </p>
        </section>
      </div>
      </div>
    </PageAmbientBackdrop>
  );
}
