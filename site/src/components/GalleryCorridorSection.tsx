import { useLocation } from 'react-router-dom';
import { useLayoutEffect, useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Moon,
  Mouse,
  Sparkles,
  Sun
} from 'lucide-react';
import type { ThreeJsDiorama } from '../data/creativeLab';

interface GalleryCorridorSectionProps {
  id: string;
  eyebrow: string;
  title: string;
  description: string;
  items: ThreeJsDiorama[];
  allLabel: string;
  railSubtitle: string;
  dayToggleLabel?: string;
  nightToggleLabel?: string;
  ctaLabel?: string;
  futureSlotLabel?: string;
  defaultMode?: 'day' | 'night';
}

export function GalleryCorridorSection({
  id,
  eyebrow,
  title,
  description,
  items,
  allLabel,
  railSubtitle,
  dayToggleLabel = '白昼展厅',
  nightToggleLabel = '美术馆夜场',
  ctaLabel = '全屏进入 3D 展室',
  futureSlotLabel = '未来新展品展墙',
  defaultMode = 'day'
}: GalleryCorridorSectionProps) {
  const { search, hash, key } = useLocation();
  const corridorRef = useRef<HTMLDivElement | null>(null);
  const wheelLockRef = useRef(0);

  const [categoryFilter, setCategoryFilter] = useState<string>('all');
  const [activeRoomIdx, setActiveRoomIdx] = useState(0);
  const [galleryMode, setGalleryMode] = useState<'day' | 'night'>(defaultMode);

  const categories = useMemo(() => {
    const map = new Map<string, { key: string; label: string; count: number }>();
    items.forEach((d) => {
      const existing = map.get(d.category);
      if (existing) {
        existing.count += 1;
      } else {
        map.set(d.category, { key: d.category, label: d.categoryLabel, count: 1 });
      }
    });
    return [
      { key: 'all', label: allLabel, count: items.length },
      ...Array.from(map.values())
    ];
  }, [items, allLabel]);

  const visibleItems = useMemo(
    () =>
      categoryFilter === 'all'
        ? items
        : items.filter((d) => d.category === categoryFilter),
    [items, categoryFilter]
  );

  const safeRoomIdx = Math.min(activeRoomIdx, Math.max(0, visibleItems.length - 1));
  const currentItem = visibleItems[safeRoomIdx] ?? items[0];

  const roomIdxRef = useRef(safeRoomIdx);
  roomIdxRef.current = safeRoomIdx;
  const visibleLenRef = useRef(visibleItems.length);
  visibleLenRef.current = visibleItems.length;

  useLayoutEffect(() => {
    if (hash !== '#' + id) return;
    const room = new URLSearchParams(search).get('room');
    const index = items.findIndex(item => item.id === room);
    if (index < 0) return;
    setCategoryFilter('all');
    setActiveRoomIdx(index);
  }, [hash, search, key, id, items]);

  useEffect(() => {
    const el = corridorRef.current;
    if (!el) return;

    const handleWheel = (e: WheelEvent) => {
      const len = visibleLenRef.current;
      if (len <= 1) return;
      const primary = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
      if (Math.abs(primary) < 10) return;

      const cur = roomIdxRef.current;
      const dir = primary > 0 ? 1 : -1;
      const next = cur + dir;

      if (next < 0 || next >= len) return;

      e.preventDefault();
      e.stopPropagation();

      const now = performance.now();
      if (now - wheelLockRef.current < 175) return;
      wheelLockRef.current = now;
      setActiveRoomIdx(next);
    };

    el.addEventListener('wheel', handleWheel, { passive: false });
    return () => el.removeEventListener('wheel', handleWheel);
  }, []);

  const isNight = galleryMode === 'night';

  return (
    <section id={id} className="lab-hall-anim scroll-mt-24 space-y-5">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <div className="font-mono-tech text-xs font-bold tracking-[0.14em] text-[#52525B]">
            {eyebrow}
          </div>
          <h2 className="font-display mt-1 text-2xl font-black text-[#111111] sm:text-3xl">
            {title}
          </h2>
          <p className="mt-1.5 max-w-2xl text-sm text-[#4B4B48]">{description}</p>
        </div>

        {/* Category filters */}
        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => {
            const active = cat.key === categoryFilter;
            return (
              <button
                key={cat.key}
                type="button"
                onClick={() => { setCategoryFilter(cat.key); setActiveRoomIdx(0); }}
                className={`btn-tactile rounded-full border-[1.5px] border-[#111111] px-3.5 py-1.5 text-xs font-bold transition-colors ${
                  active
                    ? 'bg-[#111111] text-[#D9F94D]'
                    : 'bg-white text-[#111111] hover:bg-[#D9F94D]/40'
                }`}
              >
                {cat.label} ({cat.count})
              </button>
            );
          })}
        </div>
      </div>

      {/* Mood-Lit Gallery Corridor Stage */}
      <div
        className="relative overflow-hidden rounded-[28px] border-2 border-[#111111] shadow-[0_18px_46px_rgba(17,17,17,0.1)] transition-all duration-500"
        style={{
          background: isNight ? currentItem.nightBg : currentItem.dayBg,
          color: isNight ? '#F4F4F5' : '#111111'
        }}
      >
        {/* Overhead museum spotlight cone in Night Gallery mode */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-[340px] transition-opacity duration-500"
          style={{
            opacity: isNight ? 1 : 0,
            background:
              'radial-gradient(ellipse 68% 58% at 50% 0%, rgba(255, 246, 214, 0.32) 0%, rgba(255, 246, 214, 0.08) 50%, transparent 78%)'
          }}
        />

        {/* Gallery Top Rail */}
        <div
          className={`relative z-10 flex flex-wrap items-center justify-between gap-3 border-b px-6 py-3.5 ${
            isNight ? 'border-white/12' : 'border-[#111111]/10'
          }`}
        >
          <div className="flex flex-wrap items-center gap-2.5">
            <span
              className={`font-mono-tech rounded-full px-3 py-0.5 text-xs font-bold ${
                isNight ? 'bg-[#D9F94D] text-[#111111]' : 'bg-[#111111] text-[#D9F94D]'
              }`}
            >
              {currentItem.room} / 0{visibleItems.length}
            </span>
            <span className="font-mono-tech text-xs font-semibold opacity-75">
              {currentItem.categoryLabel} · {railSubtitle}
            </span>
          </div>

          {/* Day / Night Gallery Toggle */}
          <div
            className={`inline-flex rounded-full border p-1 backdrop-blur-sm ${
              isNight ? 'border-white/20 bg-white/10' : 'border-[#111111]/16 bg-black/6'
            }`}
          >
            <button
              type="button"
              onClick={() => setGalleryMode('day')}
              className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold transition ${
                !isNight
                  ? 'bg-[#111111] text-[#D9F94D]'
                  : 'text-white/80 hover:text-white'
              }`}
            >
              <Sun className="h-3.5 w-3.5" />
              <span>{dayToggleLabel}</span>
            </button>
            <button
              type="button"
              onClick={() => setGalleryMode('night')}
              className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold transition ${
                isNight
                  ? 'bg-[#D9F94D] text-[#111111]'
                  : 'text-[#111111]/75 hover:text-[#111111]'
              }`}
            >
              <Moon className="h-3.5 w-3.5" />
              <span>{nightToggleLabel}</span>
            </button>
          </div>
        </div>

        {/* Center Stage: Floating Museum Frame + Exhibition Placard */}
        <div className="relative z-10 grid items-center gap-6 p-6 sm:p-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div
              className={`rounded-[22px] border p-2.5 transition-all duration-500 ${
                isNight
                  ? 'border-white/20 bg-[#1D1E24] shadow-[0_28px_64px_rgba(0,0,0,0.65)]'
                  : 'border-[#111111]/15 bg-white shadow-[0_24px_54px_rgba(17,17,17,0.16)]'
              }`}
            >
              <a
                href={currentItem.liveUrl}
                target="_blank"
                rel="noreferrer"
                aria-label={`全屏进入 ${currentItem.title}`}
                className="group relative block w-full overflow-hidden rounded-[14px] bg-[#141417] text-left"
              >
                <img
                  src={isNight ? currentItem.nightImage : currentItem.dayImage}
                  alt={currentItem.title}
                  className="aspect-[16/10] w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                />
                <div className="font-mono-tech absolute bottom-3 left-3 rounded-full bg-black/62 px-3 py-1 text-[11px] font-semibold text-white backdrop-blur-md">
                  {isNight ? currentItem.nightBadge : currentItem.dayBadge}
                </div>
                <div className="absolute right-3 bottom-3 inline-flex items-center gap-1.5 rounded-full border border-[#111111] bg-[#D9F94D] px-3 py-1 text-[11px] font-black text-[#111111] opacity-0 shadow-md transition-opacity duration-300 group-hover:opacity-100">
                  <span>{ctaLabel}</span>
                  <ArrowUpRight className="h-3 w-3" />
                </div>
              </a>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div
              className={`rounded-[22px] border p-6 backdrop-blur-md transition-colors duration-500 ${
                isNight
                  ? 'border-white/15 bg-white/8 text-white shadow-lg'
                  : 'border-[#111111]/12 bg-white/90 text-[#111111] shadow-xs'
              }`}
            >
              <div
                className={`flex items-center justify-between gap-2 border-b pb-3 ${
                  isNight ? 'border-white/12' : 'border-[#111111]/10'
                }`}
              >
                <span className="font-mono-tech text-[11px] font-bold tracking-[0.14em] opacity-65">
                  EXHIBITION PLACARD · 展签
                </span>
                <span className="font-mono-tech text-xs font-semibold opacity-80">
                  {currentItem.spec}
                </span>
              </div>

              <div className="font-mono-tech mt-4 text-[11px] font-semibold opacity-65">
                {currentItem.enTitle}
              </div>
              <h3 className="font-display mt-1 text-2xl font-black">{currentItem.title}</h3>
              <p className="mt-3 text-sm leading-relaxed opacity-85">{currentItem.desc}</p>

              <div className="mt-4 flex flex-wrap gap-1.5">
                {currentItem.tags.map((tag) => (
                  <span
                    key={tag}
                    className={`rounded-lg px-2.5 py-1 text-xs font-medium ${
                      isNight ? 'bg-white/12 text-white' : 'bg-[#F7F7F2] text-[#111111]'
                    }`}
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-2.5">
                <a
                  href={currentItem.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className={`btn-tactile inline-flex items-center gap-1.5 rounded-full border-[1.5px] px-5 py-2 text-xs font-bold transition ${
                    isNight
                      ? 'border-[#D9F94D] bg-[#D9F94D] text-[#111111] hover:border-white hover:bg-white'
                      : 'border-[#111111] bg-[#111111] text-[#D9F94D] hover:bg-[#D9F94D] hover:text-[#111111]'
                  }`}
                >
                  <span>{ctaLabel}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>

                {visibleItems.length > 1 && (
                  <button
                    type="button"
                    onClick={() => setActiveRoomIdx((prev) => (prev + 1) % visibleItems.length)}
                    className={`inline-flex items-center gap-1 rounded-full border px-3.5 py-2 text-xs font-semibold transition ${
                      isNight
                        ? 'border-white/25 text-white/90 hover:bg-white/10'
                        : 'border-[#111111]/25 text-[#111111] hover:bg-black/5'
                    }`}
                  >
                    <span>下一间展室</span>
                    <ChevronRight className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* 3D Micro-Perspective Corridor Track + Floor-Plan Minimap */}
        <div
          ref={corridorRef}
          data-lenis-prevent
          data-lenis-prevent-wheel
          className="relative z-10 px-6 pb-6 sm:px-8 sm:pb-7"
        >
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <span className="font-mono-tech inline-flex items-center gap-1.5 text-[11px] font-bold opacity-70">
              <Mouse className="h-3.5 w-3.5" />
              <span>CORRIDOR WALK · 滚轮或点击漫步切换展室</span>
            </span>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() =>
                  setActiveRoomIdx((prev) => (prev - 1 + visibleItems.length) % visibleItems.length)
                }
                aria-label="上一间展室"
                className={`inline-flex h-7 w-7 items-center justify-center rounded-full border text-xs font-bold transition ${
                  isNight
                    ? 'border-white/25 text-white hover:bg-white/15'
                    : 'border-[#111111]/25 text-[#111111] hover:bg-black/8'
                }`}
              >
                <ChevronLeft className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={() => setActiveRoomIdx((prev) => (prev + 1) % visibleItems.length)}
                aria-label="下一间展室"
                className={`inline-flex h-7 w-7 items-center justify-center rounded-full border text-xs font-bold transition ${
                  isNight
                    ? 'border-white/25 text-white hover:bg-white/15'
                    : 'border-[#111111]/25 text-[#111111] hover:bg-black/8'
                }`}
              >
                <ChevronRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          {/* 3D Perspective Strip */}
          <div
            className="grid grid-cols-2 items-stretch gap-3 sm:grid-cols-3 lg:grid-cols-5"
            style={{ perspective: '1100px' }}
          >
            {visibleItems.map((item, idx) => {
              const offset = idx - safeRoomIdx;
              const rotY = offset === 0 ? 0 : offset < 0 ? 12 : -12;
              const scale = offset === 0 ? 1.04 : 0.93;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveRoomIdx(idx)}
                  style={{
                    transform: `rotateY(${rotY}deg) scale(${scale})`,
                    opacity: offset === 0 ? 1 : 0.76,
                    transition:
                      'transform 0.4s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.3s ease, box-shadow 0.3s ease'
                  }}
                  className={`overflow-hidden rounded-2xl border-2 text-left ${
                    offset === 0
                      ? isNight
                        ? 'border-[#D9F94D] bg-[#1E1F26] shadow-[0_14px_30px_rgba(0,0,0,0.5)]'
                        : 'border-[#111111] bg-white shadow-[0_14px_28px_rgba(17,17,17,0.16)]'
                      : isNight
                        ? 'border-white/15 bg-white/6 hover:opacity-100'
                        : 'border-[#111111]/15 bg-white/82 hover:opacity-100'
                  }`}
                >
                  <img
                    src={isNight ? item.nightImage : item.dayImage}
                    alt={item.title}
                    loading="lazy"
                    className="aspect-[16/10] w-full object-cover"
                  />
                  <div className="p-2.5">
                    <div
                      className={`font-mono-tech text-[11px] font-bold ${
                        offset === 0
                          ? isNight
                            ? 'text-[#D9F94D]'
                            : 'text-[#111111]'
                          : 'opacity-65'
                      }`}
                    >
                      {item.room}
                    </div>
                    <div className="mt-0.5 truncate text-xs font-bold">{item.title}</div>
                  </div>
                </button>
              );
            })}

            {/* Expandable Future Gallery Slot */}
            <div
              className={`flex min-h-[120px] flex-col items-center justify-center rounded-2xl border-2 border-dashed p-3 text-center ${
                isNight
                  ? 'border-white/20 bg-white/5 text-white/75'
                  : 'border-[#111111]/20 bg-white/55 text-[#52525B]'
              }`}
            >
              <Sparkles className="h-4 w-4 opacity-70" />
              <span className="font-mono-tech mt-1.5 text-[11px] font-bold">
                + ROOM 0{items.length + 1}
              </span>
              <span className="mt-0.5 text-[11px] opacity-80">{futureSlotLabel}</span>
            </div>
          </div>

          {/* Architectural Floor-Plan Minimap Ruler */}
          <div
            className={`mt-5 flex flex-wrap items-center justify-between gap-2 border-t pt-4 text-xs ${
              isNight ? 'border-white/12' : 'border-[#111111]/12'
            }`}
          >
            <div className="font-mono-tech flex flex-wrap items-center gap-1.5">
              <span className="mr-1 opacity-60">FLOOR PLAN:</span>
              {visibleItems.map((item, idx) => (
                <span key={item.id} className="inline-flex items-center gap-1.5">
                  {idx > 0 && <span className="opacity-30">──</span>}
                  <button
                    type="button"
                    onClick={() => setActiveRoomIdx(idx)}
                    className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 transition ${
                      idx === safeRoomIdx
                        ? isNight
                          ? 'bg-[#D9F94D] font-bold text-[#111111]'
                          : 'bg-[#111111] font-bold text-[#D9F94D]'
                        : 'opacity-70 hover:opacity-100'
                    }`}
                  >
                    <span>{item.num}</span>
                    <span className="hidden sm:inline">{item.title.split(' · ')[0]}</span>
                  </button>
                </span>
              ))}
            </div>
            <span className="font-mono-tech text-[11px] opacity-65">
              {safeRoomIdx + 1} / {visibleItems.length} ACTIVE
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
