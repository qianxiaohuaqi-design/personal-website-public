import { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowUpRight, Search, X } from 'lucide-react';
import { WORKS } from '../data/works';
import { CATHEDRAL_SPACES, LAB_EXPERIMENTS, THREEJS_DIORAMAS } from '../data/creativeLab';
import { RESEARCH_PAPERS } from '../data/research';

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
}

interface PaletteEntry {
  id: string;
  section: string;
  title: string;
  subtitle: string;
  to: string;
  keywords: string;
  external?: boolean;
}

function searchRank(item: PaletteEntry, term: string) {
  const title = item.title.toLowerCase();
  const id = item.id.toLowerCase();
  if (id === term) return 4;
  if (title === term) return 3;
  if (title.includes(term) || id.startsWith(term)) return 2;
  return [item.subtitle, item.section, item.keywords].some(value => value.toLowerCase().includes(term)) ? 1 : 0;
}

export function CommandPalette({ open, onClose }: CommandPaletteProps) {
  const navigate = useNavigate();
  const inputRef = useRef<HTMLInputElement | null>(null);
  const itemRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);

  const entries = useMemo<PaletteEntry[]>(() => {
    const workEntries: PaletteEntry[] = WORKS.map((w) => ({
      id: w.id,
      section: w.group === 'shipped' ? '产品实践' : '产品设计',
      title: w.title,
      subtitle: `${w.categoryLabel} · ${w.status}`,
      to: `/works/${w.slug}`,
      keywords: `${w.id} ${w.title} ${w.enTitle} ${w.tagline} ${w.stack.join(' ')}`
    }));

    const labEntries: PaletteEntry[] = [
      ...LAB_EXPERIMENTS.map((item) => ({
        id: item.id,
        section: '展览',
        title: item.title,
        subtitle: `${item.medium} · ${item.status}`,
        to: `/lab#${item.slug}`,
        keywords: `${item.id} ${item.title} ${item.enTitle} ${item.stack.join(' ')}`
      })),
      ...[
        { code: 'C04', hall: 'threejs-collection', rooms: THREEJS_DIORAMAS },
        { code: 'C01', hall: 'cathedral-sanctuary', rooms: CATHEDRAL_SPACES }
      ].flatMap(({ code, hall, rooms }) => rooms.map(d => ({
        id: `${code}-${d.num}`,
        section: '3D 展室',
        title: d.title,
        subtitle: `${d.categoryLabel} · ${d.spec}`,
        to: `/lab?room=${d.id}#${hall}`,
        keywords: `${d.room} ${d.title} ${d.enTitle} ${d.tags.join(' ')} threejs 3d`
      })))
    ];

    const paperEntries: PaletteEntry[] = RESEARCH_PAPERS.filter((p) => !p.isPlaceholder).map((p) => ({
      id: p.id,
      section: '科研',
      title: p.title,
      subtitle: p.venue,
      to: `/research#${p.id}`,
      keywords: `${p.id} ${p.title} ${p.enTitle ?? ''} ${p.keywords.join(' ')}`
    }));

    const gameEntries: PaletteEntry[] = [
      {
        id: 'PLAY',
        section: '游戏大厅',
        title: '3D 掌机游戏大厅 · Playroom',
        subtitle: '收录小陶屋 3D、你画我猜、拾花 HANA 与潮汐试验场四款可玩卡带',
        to: 'https://play.reina.wiki/',
        keywords: 'playroom 游戏 大厅 掌机 卡带 陶瓷 你画我猜 拾花 潮汐试验场',
        external: true
      },
      {
        id: 'G01',
        section: '游戏',
        title: '小陶屋 3D',
        subtitle: '单人制陶，拉坯、上釉与烧制 · 游戏大厅 01 号卡带',
        to: 'https://play.reina.wiki/?game=ceramics',
        keywords: 'ceramics 陶瓷 小陶屋 拉坯 上釉 烧制 游戏',
        external: true
      },
      {
        id: 'G02',
        section: '游戏',
        title: '你画我猜',
        subtitle: '多人在线猜词与绘画接龙 · 游戏大厅 02 号卡带',
        to: 'https://play.reina.wiki/?game=draw',
        keywords: 'draw guess 你画我猜 绘画 联机 游戏',
        external: true
      },
      {
        id: 'G03',
        section: '游戏',
        title: '拾花 · HANA',
        subtitle: '3D 桌面花艺、触水涟漪与修剪创作 · 游戏大厅 03 号卡带',
        to: 'https://play.reina.wiki/?game=hana',
        keywords: 'hana 拾花 插花 花艺 3d 游戏',
        external: true
      },
      {
        id: 'G04',
        section: '游戏',
        title: '潮汐试验场 · TIDAL RANGE',
        subtitle: '海上能源站三波无人机第一人称 3D 射击 · 游戏大厅 04 号卡带',
        to: 'https://play.reina.wiki/?game=tidal',
        keywords: 'tidal range 潮汐试验场 fps 枪战 射击 3d 游戏',
        external: true
      }
    ];

    return [
      ...workEntries,
      ...gameEntries,
      ...labEntries,
      ...paperEntries,
      {
        id: 'CV',
        section: '简历',
        title: '关于我与求职简历',
        subtitle: '个人简介、代表项目与联系方式',
        to: '/about',
        keywords: 'about resume 简历 联系 实习'
      }
    ];
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return entries;
    return entries
      .map(item => ({ item, rank: searchRank(item, q) }))
      .filter(match => match.rank > 0)
      .sort((a, b) => b.rank - a.rank)
      .map(match => match.item);
  }, [entries, query]);

  useEffect(() => {
    if (!open) return;
    setQuery('');
    setActiveIndex(0);
    const id = window.setTimeout(() => inputRef.current?.focus(), 20);
    return () => window.clearTimeout(id);
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.isComposing) return;
      if (e.key === 'Escape') {
        onClose();
      } else if (e.target !== inputRef.current) {
        return; // Preserve native keyboard activation on the focused result or close button.
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setActiveIndex((prev) => (filtered.length ? (prev + 1) % filtered.length : 0));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setActiveIndex((prev) => (filtered.length ? (prev - 1 + filtered.length) % filtered.length : 0));
      } else if (e.key === 'Enter' && filtered[activeIndex]) {
        e.preventDefault();
        const target = filtered[activeIndex];
        if (target.external) {
          window.location.href = target.to;
        } else {
          navigate(target.to);
        }
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, filtered, activeIndex, navigate, onClose]);

  useEffect(() => {
    if (!open) return;
    itemRefs.current[activeIndex]?.scrollIntoView({ block: 'nearest' });
  }, [open, activeIndex]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="全站快速索引"
      data-lenis-prevent
      onWheel={(e) => e.stopPropagation()}
      className="fixed inset-0 z-50 flex items-start justify-center bg-[#111111]/60 px-4 pt-[11vh] backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        data-lenis-prevent
        className="w-full max-w-2xl overflow-hidden rounded-[22px] border-2 border-[#111111] bg-[#F7F7F2] shadow-[0_28px_80px_rgba(17,17,17,0.35)]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b-[1.5px] border-[#111111]/15 bg-white px-4 py-3.5">
          <Search className="h-4 w-4 shrink-0 text-[#111111]" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setActiveIndex(0);
            }}
            placeholder="快速直达：输入项目名、技术栈或编号（数见 / FitVision / MCP / 陶瓷 / TGRS）..."
            className="w-full bg-transparent text-sm text-[#111111] placeholder:text-[#71717A] focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="关闭索引"
            className="rounded-lg p-1 text-[#52525B] hover:bg-[#111111]/8 hover:text-[#111111]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div
          data-lenis-prevent
          onWheel={(e) => e.stopPropagation()}
          className="max-h-[56vh] overflow-y-auto overscroll-contain p-2.5"
        >
          {filtered.length === 0 ? (
            <div className="px-4 py-10 text-center text-sm text-[#52525B]">
              没有找到 “{query}” 对应的项目，试试输入 “Agent”、“MCP” 或 “云中来信”。
            </div>
          ) : (
            <ul className="space-y-1">
              {filtered.map((item, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <li key={`${item.id}-${item.title}`}>
                    <button
                      ref={(el) => {
                        itemRefs.current[idx] = el;
                      }}
                      type="button"
                      onMouseMove={() => setActiveIndex(idx)}
                      onClick={() => {
                        if (item.external) {
                          window.location.href = item.to;
                        } else {
                          navigate(item.to);
                        }
                        onClose();
                      }}
                      className={`flex w-full items-center justify-between gap-4 rounded-xl px-3.5 py-2.5 text-left transition-colors ${
                        isActive
                          ? 'bg-[#111111] text-white'
                          : 'text-[#111111] hover:bg-[#111111]/6'
                      }`}
                    >
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <span
                            className={`font-mono-tech shrink-0 rounded px-1.5 py-0.5 text-[10px] font-bold ${
                              isActive
                                ? 'bg-[#D9F94D] text-[#111111]'
                                : 'bg-[#111111]/8 text-[#111111]'
                            }`}
                          >
                            {item.id}
                          </span>
                          <span className="truncate text-sm font-semibold">{item.title}</span>
                          <span
                            className={`shrink-0 whitespace-nowrap rounded-full px-2 py-0.5 text-[10px] font-medium ${
                              isActive
                                ? 'bg-white/15 text-[#D9F94D]'
                                : 'bg-white text-[#52525B] ring-1 ring-[#111111]/10'
                            }`}
                          >
                            {item.section}
                          </span>
                        </div>
                        <p
                          className={`mt-0.5 truncate text-xs ${
                            isActive ? 'text-[#D4D4D8]' : 'text-[#52525B]'
                          }`}
                        >
                          {item.subtitle}
                        </p>
                      </div>
                      <ArrowUpRight className="h-4 w-4 shrink-0 opacity-70" />
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        <div className="flex items-center justify-between border-t border-[#111111]/12 bg-white px-4 py-2.5 text-[11px] text-[#52525B]">
          <span>↑↓ 选择 · Enter 直达 · Esc 关闭</span>
          <span className="font-mono-tech font-semibold text-[#111111]">{filtered.length} ITEMS</span>
        </div>
      </div>
    </div>
  );
}
