import { Link, useLocation } from 'react-router-dom';
import { BrandLogo } from '../common/BrandLogo';
import { HEADER_NAV_LINKS } from '../../data/navigation';
import { Icon } from '../common/Icon';

interface HeaderProps {
  scrolled: boolean;
  isMenuOpen: boolean;
  onToggleMenu: () => void;
  onCloseMenu: () => void;
  onScrollTo: (targetId: string) => void;
}

export function Header({
  scrolled,
  isMenuOpen,
  onToggleMenu,
  onCloseMenu,
  onScrollTo,
}: HeaderProps) {
  const { pathname } = useLocation();
  const isHome = pathname === '/';
  const isLightTop = !scrolled;

  const isNavActive = (to: string) => {
    if (to === '/blogs') {
      return pathname === '/blogs' || pathname.startsWith('/blog/');
    }
    return pathname === to;
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b transition-[background-color,border-color] duration-300 ${scrolled
        ? 'bg-night/86 backdrop-blur-[14px] border-night-line'
        : isHome
          ? 'bg-white/40 backdrop-blur-[14px] border-purple/10'
          : 'bg-white/85 backdrop-blur-[14px] border-purple/10'
        }`}
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 flex items-center justify-between h-[68px] sm:h-[76px] gap-6">
        <Link
          to="/"
          onClick={() => {
            onCloseMenu();
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="flex items-center shrink-0"
          aria-label="Orange Pe home"
        >
          <BrandLogo variant={isLightTop ? 'dark' : 'light'} />
        </Link>

        <nav
          aria-label="Main"
          className={`hidden md:flex gap-1.5 p-1.5 rounded-full border transition-colors ${isLightTop
            ? 'bg-white/60 border-purple/15'
            : 'bg-white/[0.06] border-night-line'
            }`}
        >
          {HEADER_NAV_LINKS.map((item) => {
            const active = isNavActive(item.to);
            return (
              <Link
                key={item.to}
                to={item.to}
                onClick={onCloseMenu}
                className={`font-semibold text-[14.5px] px-[18px] py-[9px] rounded-full transition-colors duration-200 ${active
                  ? isLightTop
                    ? 'bg-ink text-white'
                    : 'bg-white text-ink'
                  : isLightTop
                    ? 'text-ink-2 hover:text-purple'
                    : 'text-white/72 hover:text-white'
                  }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2.5">
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              onScrollTo('contact');
            }}
            className="hidden md:inline-flex items-center gap-2 font-bold text-[14px] px-[18px] py-[10px] rounded-[12px] bg-gradient-to-br from-orange-2 to-orange text-white shadow-[0_12px_30px_-10px_rgba(255,122,0,0.7)] transition-[transform,box-shadow] duration-200 hover:-translate-y-0.5"
          >
            <Icon name="phone" className="w-4 h-4 stroke-[1.8]" />
            Contact Us
          </a>

          <button
            type="button"
            onClick={onToggleMenu}
            aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={isMenuOpen}
            className={`flex md:hidden items-center justify-center w-11 h-11 rounded-[12px] border transition-colors ${isLightTop
              ? 'text-ink border-purple/20 hover:bg-purple/5'
              : 'text-white border-night-line hover:bg-white/10'
              }`}
          >
            {isMenuOpen ? (
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="w-6 h-6"
              >
                <path d="M18 6 6 18" />
                <path d="m6 6 12 12" />
              </svg>
            ) : (
              <Icon name="menu" className="w-6 h-6 stroke-[1.8]" />
            )}
          </button>
        </div>
      </div>
    </header>
  );
}
