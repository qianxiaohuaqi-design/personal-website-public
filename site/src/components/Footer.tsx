import { Link, useLocation } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { PROFILE } from '../data/profile';
import { KineticMarquee } from './KineticMarquee';

const FOOTER_MARQUEE_ITEMS = [
  'REINA.WIKI',
  'PROJECTS',
  'PLAYROOM',
  'EXHIBITIONS',
  'RESEARCH',
  'PORTFOLIO'
];

export function Footer() {
  const { pathname } = useLocation();
  const isHome = pathname === '/';
  const isWorkDetail = pathname.startsWith('/works/');

  return (
    <div className="relative z-10">
      {/*
        Signature recurring kinetic marquee bridge:
        - On Homepage: Electric-Lime reverse strip separates the dark Magnetic Vector Field from the dark Footer cleanly!
        - On Inner Pages: Dark + Lime strip bridges bright architectural pages into the dark Footer.
        - On Work Detail: Skipped because WorkDetailPage already ends with a bold full-bleed Lime NEXT PROJECT strip.
      */}
      {!isWorkDetail && (
        <KineticMarquee
          items={FOOTER_MARQUEE_ITEMS}
          variant={isHome ? 'lime' : 'dark'}
          reverse={isHome}
        />
      )}

      <footer className="bg-[#111111] text-[#F7F7F2]">
        <div className="mx-auto max-w-[1360px] px-6 py-16 sm:px-10 sm:py-20">
          <div className="grid gap-10 md:grid-cols-12 md:items-end">
            <div className="md:col-span-7">
              <h2 className="font-display text-3xl font-bold leading-tight text-white sm:text-5xl">
                {PROFILE.name}
              </h2>
            </div>

            <div className="flex flex-wrap gap-3 md:col-span-5 md:justify-end">
              <Link
                to={pathname === '/about' ? '/about#contact' : '/about'}
                className="group inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-full border-[1.5px] border-[#D9F94D] bg-[#D9F94D] px-6 py-3 text-sm font-bold text-[#111111] transition-all hover:-translate-y-0.5 hover:bg-white hover:border-white active:translate-y-0.5"
              >
                <span>简历 / 联系</span>
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
              <a href="https://github.com/qianxiaohuaqi-design/personal-website-public" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 whitespace-nowrap rounded-full border px-4 py-2 text-sm font-bold border-white/30 text-white hover:border-[#D9F94D] hover:text-[#D9F94D]">本站 GitHub ↗</a>
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="group inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-full border border-white/25 px-6 py-3 text-sm font-medium text-white transition-all hover:-translate-y-0.5 hover:border-[#D9F94D] hover:text-[#D9F94D]"
              >
                <span>GitHub</span>
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </div>
          </div>

          <div className="mt-14 flex flex-col gap-3 border-t border-white/12 pt-6 text-xs text-[#A1A1AA] sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
              <span className="font-mono-tech font-bold text-[#D9F94D]">reina.wiki</span>
              <span>Portfolio</span>
              <span aria-hidden="true" className="text-white/25">
                ·
              </span>
              <a
                href={PROFILE.icpBeianUrl}
                target="_blank"
                rel="noreferrer"
                className="transition-colors hover:text-white"
              >
                {PROFILE.icpBeian}
              </a>
            </div>
            <div className="flex flex-wrap gap-5">
              <Link to="/works" className="whitespace-nowrap hover:text-white">
                项目 Projects
              </Link>
              <a href="https://play.reina.wiki/" className="whitespace-nowrap hover:text-white">
                游戏大厅 Playroom
              </a>
              <Link to="/lab" className="whitespace-nowrap hover:text-white">
                互动展览
              </Link>
              <Link to="/research" className="whitespace-nowrap hover:text-white">
                科研与学术
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
