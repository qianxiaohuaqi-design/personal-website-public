import { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ArrowRight, ArrowUpRight, Search, X } from 'lucide-react';
import { PageAmbientBackdrop } from '../components/PageAmbientBackdrop';
import { ProjectMediaFrame } from '../components/ProjectMediaFrame';
import { StatusBadge } from '../components/StatusBadge';
import { WORKS, type DeliveryGroup } from '../data/works';

type FilterMode = 'all' | DeliveryGroup;

export function WorksPage() {
  const pageRef = useRef<HTMLDivElement | null>(null);
  const listRef = useRef<HTMLDivElement | null>(null);
  const [filter, setFilter] = useState<FilterMode>('all');
  const [keyword, setKeyword] = useState('');

  const items = useMemo(() => {
    const q = keyword.trim().toLowerCase();
    return WORKS.filter((w) => {
      if (filter !== 'all' && w.group !== filter) return false;
      if (!q) return true;
      const haystack = `${w.id} ${w.title} ${w.enTitle} ${w.tagline} ${w.categoryLabel} ${w.stack.join(' ')}`.toLowerCase();
      return haystack.includes(q);
    });
  }, [filter, keyword]);

  const shippedCount = WORKS.filter((w) => w.group === 'shipped').length;
  const conceptCount = WORKS.filter((w) => w.group === 'concept').length;

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced || !pageRef.current) return;
    const ctx = gsap.context(() => {
      gsap.from('.works-hero-anim', {
        y: 22,
        opacity: 0,
        duration: 0.72,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform,opacity'
      });
    }, pageRef);
    return () => ctx.revert();
  }, []);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced || !listRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.work-list-card',
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.55,
          stagger: 0.06,
          ease: 'power3.out',
          clearProps: 'transform,opacity'
        }
      );
    }, listRef);
    return () => ctx.revert();
  }, [filter, keyword]);

  return (
    <PageAmbientBackdrop watermarkTop="PROJECTS · ARCHIVE" watermarkBottom="SHIPPED & CONCEPTS">
      <div ref={pageRef}>
        {/* Header Band */}
        <div className="border-b-2 border-[#111111] pt-28 pb-10">
        <div className="mx-auto max-w-[1360px] px-6 sm:px-10">
          <div className="works-hero-anim font-mono-tech text-xs font-semibold tracking-[0.14em] text-[#52525B]">
            ARCHIVE · {WORKS.length} CASE STUDIES
          </div>
          <h1 className="works-hero-anim font-display mt-2 text-4xl font-black text-[#111111] sm:text-6xl">
            项目 Projects
          </h1>
          <p className="works-hero-anim mt-4 max-w-2xl text-base leading-relaxed text-[#4B4B48]">
            产品实践与产品设计共用同一套结构化复盘标准，按真实交付状态透明筛选。每一项都拥有独立 URL 详情页，方便直接附在简历中投递。
          </p>

          <div className="works-hero-anim mt-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div
              role="tablist"
              aria-label="按交付形态筛选作品"
              className="flex flex-wrap gap-2.5"
            >
              {[
                { key: 'all' as const, label: `全部作品 (${WORKS.length})` },
                { key: 'shipped' as const, label: `产品实践 · 已交付与部署中 (${shippedCount})` },
                { key: 'concept' as const, label: `产品设计 · 方案原型 (${conceptCount})` }
              ].map((tab) => {
                const active = filter === tab.key;
                return (
                  <button
                    key={tab.key}
                    role="tab"
                    aria-selected={active}
                    type="button"
                    onClick={() => setFilter(tab.key)}
                    className={`btn-tactile shrink-0 whitespace-nowrap rounded-full border-[1.5px] px-4 py-2 text-xs font-bold sm:text-sm ${
                      active
                        ? 'border-[#111111] bg-[#111111] text-[#D9F94D]'
                        : 'border-[#111111] bg-white text-[#111111] hover:bg-[#D9F94D]/40'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            {/* Inline Quick Filter Input */}
            <div className="relative w-full lg:w-72">
              <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#52525B]" />
              <input
                type="text"
                value={keyword}
                onChange={(e) => setKeyword(e.target.value)}
                placeholder="筛选技术栈或关键词（Agent / 小程序）..."
                className="w-full rounded-full border-[1.5px] border-[#111111]/25 bg-white py-2 pr-9 pl-10 text-xs font-medium text-[#111111] placeholder:text-[#71717A] transition-colors focus:border-[#111111] focus:outline-none sm:text-sm"
              />
              {keyword && (
                <button
                  type="button"
                  onClick={() => setKeyword('')}
                  aria-label="清空筛选"
                  className="absolute top-1/2 right-2.5 -translate-y-1/2 rounded-full p-1 text-[#52525B] hover:bg-[#111111]/10 hover:text-[#111111]"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Filtered Archive Rows */}
      <div ref={listRef} className="mx-auto max-w-[1360px] px-6 pt-12 pb-24 sm:px-10">
        {items.length === 0 ? (
          <div className="rounded-[24px] border-2 border-dashed border-[#111111]/25 bg-white px-6 py-16 text-center">
            <p className="text-base font-bold text-[#111111]">
              没有找到包含 “{keyword}” 的项目
            </p>
            <button
              type="button"
              onClick={() => {
                setKeyword('');
                setFilter('all');
              }}
              className="btn-tactile mt-4 inline-flex items-center gap-1.5 rounded-full border-[1.5px] border-[#111111] bg-[#D9F94D] px-5 py-2 text-xs font-bold text-[#111111]"
            >
              重置全部筛选
            </button>
          </div>
        ) : (
          <div className="space-y-14">
            {items.map((work) => (
              <article
                key={work.id}
                className="work-list-card grid items-center gap-8 border-b border-[#111111]/12 pb-14 last:border-b-0 lg:grid-cols-12"
              >
                <div className="lg:col-span-6">
                  <ProjectMediaFrame work={work} />
                </div>

                <div className="lg:col-span-6">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="font-mono-tech rounded-full bg-[#111111] px-2.5 py-0.5 text-xs font-bold text-[#D9F94D]">
                      {work.id}
                    </span>
                    <span className="text-xs font-medium text-[#52525B]">
                      {work.group === 'shipped' ? '产品实践' : '产品设计'} · {work.categoryLabel}
                    </span>
                    <StatusBadge status={work.status} tone="light" />
                  </div>

                  <h2 className="font-display mt-3 flex items-center gap-3 text-2xl font-bold text-[#111111] sm:text-3xl">
                    {work.brandLogo && (
                      <img
                        src={work.brandLogo}
                        alt={`${work.title} Logo`}
                        className="h-9 w-9 shrink-0 rounded-[10px] border border-[#111111]/15 shadow-sm"
                      />
                    )}
                    <Link
                      to={`/works/${work.slug}`}
                      className="transition-colors hover:underline decoration-2 underline-offset-4"
                    >
                      {work.title}
                    </Link>
                  </h2>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#4B4B48] sm:text-base">
                    {work.tagline}
                  </p>

                  <dl className="mt-5 grid gap-3 rounded-2xl border border-[#111111]/12 bg-white p-4 text-sm sm:grid-cols-2">
                    <div>
                      <dt className="text-xs text-[#71717A]">本人角色</dt>
                      <dd className="mt-0.5 font-semibold text-[#111111]">{work.role}</dd>
                    </div>
                    <div>
                      <dt className="text-xs text-[#71717A]">协作方式</dt>
                      <dd className="mt-0.5 text-[#3F3F3C]">{work.collaboration}</dd>
                    </div>
                  </dl>

                  {/* Clickable Tech Stack Chips (click to quick-filter!) */}
                  <div className="mt-5 flex flex-wrap gap-2">
                    {work.stack.slice(0, 5).map((tech) => {
                      const isMatched = keyword.trim().toLowerCase() === tech.toLowerCase();
                      return (
                        <button
                          key={tech}
                          type="button"
                          onClick={() => setKeyword(isMatched ? '' : tech)}
                          title={`按 ${tech} 快速筛选`}
                          className={`font-mono-tech rounded-lg border px-2.5 py-1 text-[11px] font-medium transition-colors ${
                            isMatched
                              ? 'border-[#111111] bg-[#D9F94D] font-bold text-[#111111]'
                              : 'border-[#111111]/15 bg-white text-[#111111] hover:border-[#111111] hover:bg-[#F0F0EA]'
                          }`}
                        >
                          {tech}
                        </button>
                      );
                    })}
                  </div>

                  <p className="mt-5 text-sm leading-relaxed text-[#52525B]">{work.accessNote}</p>
                  <div className="mt-3 flex flex-wrap items-center gap-3.5">
                    <Link
                      to={`/works/${work.slug}`}
                      className="btn-tactile group inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-full border-[1.5px] border-[#111111] bg-[#111111] px-5 py-2.5 text-sm font-bold text-[#D9F94D] hover:bg-[#D9F94D] hover:text-[#111111]"
                    >
                      <span>了解详情</span>
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </Link>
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
                        className="btn-tactile group inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border-[1.5px] border-[#111111] bg-[#D9F94D] px-4 py-2.5 text-xs font-bold text-[#111111] hover:bg-[#111111] hover:text-[#D9F94D]"
                      >
                        <span>{work.publicUrlLabel ?? '在线体验'}</span>
                        <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </a>
                    )}
                    {work.publicRepoUrl && (
                      <a
                        href={work.publicRepoUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="btn-tactile group inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border-[1.5px] border-[#111111] bg-white px-4 py-2.5 text-xs font-bold text-[#111111] hover:bg-[#F0F0EA]"
                      >
                        <span>GitHub 源码</span>
                        <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </a>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
      </div>
    </PageAmbientBackdrop>
  );
}
