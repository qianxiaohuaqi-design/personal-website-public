import { useLocation } from 'react-router-dom';
import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import gsap from 'gsap';
import { Check, ChevronDown, Copy, FileText, X, ZoomIn } from 'lucide-react';
import { PageAmbientBackdrop } from '../components/PageAmbientBackdrop';
import { StatusBadge } from '../components/StatusBadge';
import { RESEARCH_PAPERS, type ResearchPaper } from '../data/research';

export function ResearchPage() {
  const pageRef = useRef<HTMLDivElement | null>(null);
  const { hash, key } = useLocation();
  const selectedPaper = RESEARCH_PAPERS.find(paper => '#' + paper.id === hash)?.id;
  // Navigation must settle the accordion before ScrollManager measures the new anchor.
  // Keep transitions for manual toggles within the same history entry.
  const [manual, setManual] = useState<{ key: string; ids: string[] } | null>(null);
  const expandedIds = manual?.key === key ? manual.ids : [selectedPaper ?? 'R01'];
  const setExpandedIds = (ids: string[]) => setManual({ key, ids });
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [previewPaper, setPreviewPaper] = useState<ResearchPaper | null>(null);

  useEffect(() => {
    if (!previewPaper) return;
    const prevOverflow = document.documentElement.style.overflow;
    document.documentElement.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setPreviewPaper(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.documentElement.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [previewPaper]);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced || !pageRef.current) return;
    const ctx = gsap.context(() => {
      gsap.from('.research-hero-anim', {
        y: 22,
        opacity: 0,
        duration: 0.72,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform,opacity'
      });
      gsap.from('.research-card-anim', {
        y: 24,
        opacity: 0,
        duration: 0.6,
        stagger: 0.09,
        delay: 0.14,
        ease: 'power3.out',
        clearProps: 'transform,opacity'
      });
    }, pageRef);
    return () => ctx.revert();
  }, []);

  const togglePaper = (id: string) => {
    setExpandedIds(expandedIds.includes(id) ? expandedIds.filter(item => item !== id) : [...expandedIds, id]);
  };

  const allExpanded = expandedIds.length === RESEARCH_PAPERS.length;
  const toggleAll = () => {
    setExpandedIds(allExpanded ? [] : RESEARCH_PAPERS.map((p) => p.id));
  };

  const handleCopySummary = async (id: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      window.setTimeout(() => setCopiedId((curr) => (curr === id ? null : curr)), 1800);
    } catch {
      // ignore clipboard errors
    }
  };

  return (
    <PageAmbientBackdrop watermarkTop="RESEARCH · PAPERS" watermarkBottom="IEEE TGRS · DEEP LEARNING">
      <div ref={pageRef}>
        {/* Header Band */}
        <div className="border-b-2 border-[#111111] pt-28 pb-10">
        <div className="mx-auto flex max-w-[1160px] flex-wrap items-end justify-between gap-6 px-6 sm:px-10">
          <div>
            <div className="research-hero-anim font-mono-tech text-xs font-semibold tracking-[0.14em] text-[#52525B]">
              RESEARCH · R01–R0{RESEARCH_PAPERS.length}
            </div>
            <h1 className="research-hero-anim font-display mt-2 text-4xl font-black text-[#111111] sm:text-6xl">
              科研与学术 Research
            </h1>
            <p className="research-hero-anim mt-4 max-w-2xl text-base leading-relaxed text-[#4B4B48]">
              聚焦深度学习、遥感高光谱语义分割与严谨消融评测。未发表成果严格遵守保密与合作者署名授权规范，不虚报发表状态。
            </p>
          </div>

          <button
            type="button"
            onClick={toggleAll}
            className="research-hero-anim btn-tactile shrink-0 whitespace-nowrap rounded-full border-[1.5px] border-[#111111] bg-white px-4 py-2 text-xs font-bold text-[#111111] hover:bg-[#D9F94D]"
          >
            {allExpanded ? '全部收起' : '全部展开'}
          </button>
        </div>
      </div>

      <div className="mx-auto max-w-[1160px] px-6 pt-12 pb-24 sm:px-10">
        <div className="space-y-5">
          {RESEARCH_PAPERS.map((paper) => {
            const expanded = expandedIds.includes(paper.id);
            return (
              <article
                key={paper.id}
                id={paper.id}
                className={`research-card-anim scroll-mt-24 rounded-[22px] border-2 transition-all duration-200 ${
                  paper.isPlaceholder
                    ? 'border-dashed border-[#111111]/25 bg-white/75'
                    : expanded
                      ? 'border-[#111111] bg-white shadow-[0_14px_36px_rgba(17,17,17,0.08)]'
                      : 'border-[#111111] bg-white hover:shadow-[0_10px_28px_rgba(17,17,17,0.06)]'
                }`}
              >
                <button
                  type="button"
                  aria-expanded={expanded}
                  onClick={() => togglePaper(paper.id)}
                  className="flex w-full items-start justify-between gap-4 p-6 text-left sm:p-7"
                >
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span
                        className={`font-mono-tech rounded-full px-2.5 py-0.5 text-xs font-bold transition-colors ${
                          expanded
                            ? 'bg-[#D9F94D] text-[#111111] ring-1 ring-[#111111]'
                            : 'bg-[#111111] text-[#D9F94D]'
                        }`}
                      >
                        {paper.id}
                      </span>
                      <span className="text-xs font-semibold text-[#52525B]">{paper.venue}</span>
                      <StatusBadge status={paper.status} tone="light" />
                    </div>
                    <h2 className="font-display mt-3 text-xl font-bold text-[#111111] sm:text-2xl">
                      {paper.title}
                    </h2>
                    <div className="mt-2 text-xs text-[#52525B]">
                      角色：{paper.authorRole} · 方向：{paper.domain}
                    </div>
                  </div>

                  <span
                    className={`mt-1 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border-[1.5px] border-[#111111] transition-colors ${
                      expanded ? 'bg-[#111111] text-[#D9F94D]' : 'bg-[#F7F7F2] text-[#111111]'
                    }`}
                  >
                    <ChevronDown
                      className={`h-4 w-4 transition-transform duration-300 ${
                        expanded ? 'rotate-180' : ''
                      }`}
                    />
                  </span>
                </button>

                {/* Smooth CSS Grid Accordion */}
                <div
                  className="accordion-grid"
                  style={manual?.key === key ? undefined : { transition: 'none' }}
                  data-open={expanded ? 'true' : 'false'}
                >
                  <div>
                    <div className="border-t border-[#111111]/10 px-6 pt-5 pb-6 sm:px-7">
                      <div
                        className={
                          paper.coverImage
                            ? 'grid gap-6 lg:grid-cols-[240px_minmax(0,1fr)] lg:items-start'
                            : undefined
                        }
                      >
                        {paper.coverImage && (
                          <button
                            type="button"
                            onClick={() => setPreviewPaper(paper)}
                            className="group relative mx-auto block w-full max-w-[260px] overflow-hidden rounded-2xl border-[1.5px] border-[#111111]/15 bg-[#F7F7F2] p-2 text-left transition-all hover:border-[#111111] hover:shadow-[0_10px_24px_rgba(17,17,17,0.08)] lg:mx-0"
                            aria-label={`放大查看 ${paper.title} 首页封面`}
                          >
                            <div className="overflow-hidden rounded-xl border border-[#111111]/10 bg-white">
                              <img
                                src={paper.coverImage}
                                alt={paper.coverAlt ?? `${paper.title} 首页封面`}
                                loading="lazy"
                                className="aspect-[1120/1450] w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.02]"
                              />
                            </div>
                            <div className="mt-2 flex items-center justify-between px-1 text-[11px] font-medium text-[#52525B] group-hover:text-[#111111]">
                              <span className="font-mono-tech">PAGE 01 · COVER</span>
                              <span className="inline-flex items-center gap-1 font-semibold">
                                <ZoomIn className="h-3.5 w-3.5" />
                                放大预览
                              </span>
                            </div>
                          </button>
                        )}

                        <div className="min-w-0">
                          {paper.enTitle && (
                            <div className="font-mono-tech mb-2 text-xs leading-relaxed text-[#52525B]">
                              {paper.enTitle}
                            </div>
                          )}

                          <p className="text-sm leading-relaxed text-[#3F3F3C] sm:text-base">
                            {paper.summary}
                          </p>

                          {paper.methods && (
                            <div className="mt-5">
                              <div className="font-mono-tech text-xs font-bold text-[#111111]">
                                核心方法要点
                              </div>
                              <ul className="mt-2.5 space-y-2 text-sm text-[#3F3F3C]">
                                {paper.methods.map((m) => (
                                  <li key={m} className="flex gap-2.5">
                                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#111111]" />
                                    <span>{m}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          )}

                          <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
                            <div className="flex flex-wrap gap-2">
                              {paper.keywords.map((kw) => (
                                <span
                                  key={kw}
                                  className="rounded-lg bg-[#F7F7F2] px-2.5 py-1 text-xs font-medium text-[#111111]"
                                >
                                  {kw}
                                </span>
                              ))}
                            </div>

                            {!paper.isPlaceholder && (
                              <button
                                type="button"
                                onClick={() =>
                                  handleCopySummary(
                                    paper.id,
                                    `${paper.title}（${paper.venue} · ${paper.authorRole}）— ${paper.summary}`
                                  )
                                }
                                className="btn-tactile inline-flex shrink-0 items-center gap-1.5 rounded-full border-[1.5px] border-[#111111] bg-white px-3.5 py-1.5 text-xs font-bold text-[#111111] hover:bg-[#D9F94D]"
                              >
                                {copiedId === paper.id ? (
                                  <>
                                    <Check className="h-3.5 w-3.5" />
                                    <span>已复制摘要</span>
                                  </>
                                ) : (
                                  <>
                                    <Copy className="h-3.5 w-3.5" />
                                    <span>复制论文概览</span>
                                  </>
                                )}
                              </button>
                            )}
                          </div>

                          <div className="mt-5 flex items-start gap-2 rounded-xl border border-[#111111]/10 bg-[#F7F7F2] p-3.5 text-xs text-[#52525B]">
                            <FileText className="mt-0.5 h-4 w-4 shrink-0 text-[#111111]" />
                            <span>{paper.disclosureNote}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {previewPaper?.coverImage &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label={`${previewPaper.title} 论文首页封面`}
            data-lenis-prevent
            data-lenis-prevent-wheel
            data-lenis-prevent-touch
            onWheel={(e) => e.stopPropagation()}
            onClick={() => setPreviewPaper(null)}
            className="fixed inset-0 z-[80] flex items-center justify-center bg-[#111111]/75 p-4 backdrop-blur-sm sm:p-8"
          >
            <div
              data-lenis-prevent
              data-lenis-prevent-wheel
              data-lenis-prevent-touch
              onClick={(e) => e.stopPropagation()}
              className="flex max-h-[90vh] w-full max-w-[780px] flex-col overflow-hidden rounded-[22px] border-2 border-[#111111] bg-[#FAF9F5] shadow-[0_24px_60px_rgba(0,0,0,0.35)]"
            >
              <div className="flex shrink-0 items-center justify-between gap-4 border-b border-[#111111]/12 px-5 py-3.5">
                <div className="min-w-0">
                  <div className="font-mono-tech text-[11px] font-semibold text-[#52525B]">
                    {previewPaper.id} · {previewPaper.venue}
                  </div>
                  <div className="truncate text-sm font-bold text-[#111111]">{previewPaper.title}</div>
                </div>
                <button
                  type="button"
                  onClick={() => setPreviewPaper(null)}
                  aria-label="关闭封面预览"
                  className="btn-tactile inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border-[1.5px] border-[#111111] bg-white text-[#111111] hover:bg-[#D9F94D]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <div
                data-lenis-prevent
                data-lenis-prevent-wheel
                data-lenis-prevent-touch
                onWheel={(e) => e.stopPropagation()}
                className="min-h-0 flex-1 overflow-y-auto overscroll-contain bg-[#F7F7F2] p-4 sm:p-6"
              >
                <img
                  src={previewPaper.coverImage}
                  alt={previewPaper.coverAlt ?? `${previewPaper.title} 首页封面`}
                  className="mx-auto w-full rounded-xl border border-[#111111]/15 bg-white shadow-sm"
                />
              </div>
            </div>
          </div>,
          document.body
        )}
      </div>
    </PageAmbientBackdrop>
  );
}
