import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Command, Menu, X } from 'lucide-react';

interface NavbarProps {
  onOpenPalette: () => void;
}

interface NavItem {
  to: string;
  label: string;
  end: boolean;
  external?: boolean;
}

const NAV_ITEMS: NavItem[] = [
  { to: '/', label: '首页', end: true },
  { to: '/works', label: '项目', end: false },
  { to: 'https://play.reina.wiki/', label: '游戏', end: false, external: true },
  { to: '/lab', label: '展览', end: false },
  { to: '/research', label: '科研', end: false }
];

export function Navbar({ onOpenPalette }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-[#111111]/10 bg-[#F7F7F2]/88 backdrop-blur-md">
      <div className="mx-auto flex h-[72px] max-w-[1440px] items-center justify-between gap-4 px-6 sm:px-10">
        <Link
          to="/"
          onClick={() => setMobileOpen(false)}
          className="font-display shrink-0 whitespace-nowrap text-lg font-black tracking-tight text-[#111111] sm:text-xl"
        >
          reina.wiki
        </Link>

        <nav aria-label="主导航" className="hidden items-center gap-1.5 lg:flex">
          {NAV_ITEMS.map((item) =>
            item.external ? (
              <a
                key={item.to}
                href={item.to}
                className="shrink-0 whitespace-nowrap rounded-full px-4 py-1.5 text-[15px] font-medium text-[#52525B] transition-colors hover:bg-[#111111]/6 hover:text-[#111111]"
              >
                {item.label}
              </a>
            ) : (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) =>
                  `shrink-0 whitespace-nowrap rounded-full px-4 py-1.5 text-[15px] font-medium transition-colors ${
                    isActive
                      ? 'bg-[#111111] text-white'
                      : 'text-[#52525B] hover:bg-[#111111]/6 hover:text-[#111111]'
                  }`
                }
              >
                {item.label}
              </NavLink>
            )
          )}
        </nav>

        <div className="flex shrink-0 items-center gap-2.5">
          <Link
            to="/about"
            onClick={() => setMobileOpen(false)}
            className="inline-flex shrink-0 items-center whitespace-nowrap rounded-full border-[1.5px] border-[#111111] bg-[#D9F94D] px-5 py-2 text-xs font-bold text-[#111111] transition-all hover:bg-[#111111] hover:text-[#D9F94D] sm:text-sm"
          >
            简历 / 联系
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? '关闭菜单' : '打开菜单'}
            aria-expanded={mobileOpen}
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border-[1.5px] border-[#111111] bg-white text-[#111111] lg:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="border-t border-[#111111]/15 bg-[#111111] px-5 py-5 text-[#F7F7F2] lg:hidden">
          <nav aria-label="移动端导航" className="flex flex-col gap-1.5">
            {NAV_ITEMS.map((item) =>
              item.external ? (
                <a
                  key={item.to}
                  href={item.to}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-xl px-4 py-2.5 text-sm font-medium text-[#E5E5DF] hover:bg-white/10"
                >
                  {item.label}
                </a>
              ) : (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.end}
                  onClick={() => setMobileOpen(false)}
                  className={({ isActive }) =>
                    `rounded-xl px-4 py-2.5 text-sm font-medium ${
                      isActive ? 'bg-[#D9F94D] text-[#111111]' : 'text-[#E5E5DF] hover:bg-white/10'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              )
            )}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenPalette();
              }}
              className="mt-2 flex items-center justify-between rounded-xl border border-white/18 px-4 py-2.5 text-left text-sm text-[#D9F94D]"
            >
              <span>快速检索全部项目</span>
              <Command className="h-4 w-4" />
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
