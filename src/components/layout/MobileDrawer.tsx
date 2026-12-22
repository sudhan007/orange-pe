import { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { HEADER_NAV_LINKS } from '../../data/navigation';
import { StoreButtons } from '../common/StoreButtons';

interface MobileDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  onScrollTo: (targetId: string) => void;
}

export function MobileDrawer({
  isOpen,
  onClose,
  onScrollTo,
}: MobileDrawerProps) {
  const { pathname } = useLocation();

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const isNavActive = (to: string) => {
    if (to === '/blogs') {
      return pathname === '/blogs' || pathname.startsWith('/blog/');
    }
    return pathname === to;
  };

  return (
    <div
      className="fixed inset-x-0 top-[68px] sm:top-[76px] z-49 bg-night/[0.97] backdrop-blur-[14px] px-4 sm:px-6 pt-5 pb-[30px] flex md:hidden flex-col gap-1.5 border-b border-night-line shadow-2xl"
      role="dialog"
      aria-label="Mobile navigation"
    >
      {HEADER_NAV_LINKS.map((item) => {
        const active = isNavActive(item.to);
        return (
          <Link
            key={item.to}
            to={item.to}
            onClick={onClose}
            className={`font-head text-[20px] font-semibold py-3 border-b border-night-line transition-colors ${active ? 'text-orange-2' : 'text-white hover:text-orange-2'
              }`}
          >
            {item.label}
          </Link>
        );
      })}
      <a
        href="#contact"
        onClick={(e) => {
          e.preventDefault();
          onClose();
          onScrollTo('contact');
        }}
        className="text-white hover:text-orange-2 font-head text-[20px] font-semibold py-3 border-b border-night-line transition-colors"
      >
        Contact Us
      </a>

      <StoreButtons variant="outline" className="mt-[18px]" />
    </div>
  );
}
