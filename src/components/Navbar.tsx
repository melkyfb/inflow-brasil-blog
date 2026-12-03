import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import type { ArticleCategory } from '../data/articles';

export type NavSectionId = 'inicio' | 'previsoes' | 'radar' | 'dinamica' | 'clima';

interface NavbarProps {
  activeNav: NavSectionId;
  onSelectNav: (nav: NavSectionId, filter?: 'all' | ArticleCategory) => void;
  onOpenNewsletter: () => void;
}

const NAV_ITEMS: { id: NavSectionId; label: string; filter: 'all' | ArticleCategory }[] = [
  { id: 'inicio', label: 'Início', filter: 'all' },
  { id: 'previsoes', label: 'Previsões', filter: 'tempestades' },
  { id: 'radar', label: 'Radar', filter: 'radar' },
  { id: 'dinamica', label: 'Dinâmica', filter: 'dinamica' },
  { id: 'clima', label: 'Clima', filter: 'clima' },
];

export function Navbar({ activeNav, onSelectNav, onOpenNewsletter }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = (item: (typeof NAV_ITEMS)[number]) => {
    onSelectNav(item.id, item.filter);
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[rgba(142,213,255,0.12)] bg-[#131b2e]/92 shadow-[0_8px_32px_rgba(6,14,32,0.55)] backdrop-blur-md">
      <div className="mx-auto flex min-h-[72px] w-full max-w-[1280px] items-center justify-between gap-8 px-4 md:px-8">
        <a
          href="#inicio"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick(NAV_ITEMS[0]);
          }}
          className="inline-flex shrink-0 items-center gap-3 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#8ed5ff]"
          aria-label="Inflow Brasil — Página inicial"
        >
          <span
            className="flex h-[38px] w-[38px] shrink-0 items-center justify-center rounded-[10px] border border-[rgba(142,213,255,0.18)] bg-[rgba(56,189,248,0.08)]"
            aria-hidden="true"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <linearGradient id="inflowLogoGrad" x1="3" y1="3" x2="21" y2="21" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#38BDF8" />
                  <stop offset="100%" stopColor="#A78BFA" />
                </linearGradient>
              </defs>
              <path
                d="M15.8 4.2C14.1 4.2 12.6 5.1 11.8 6.5C13.6 6.7 15.1 8.2 15.3 10C16.7 9.2 17.6 7.7 17.6 6C17.6 5.3 17.4 4.7 17.1 4.2C16.7 4.2 16.2 4.2 15.8 4.2Z"
                fill="#CEBDFF"
              />
              <path
                d="M7.5 18.5H17C18.933 18.5 20.5 16.933 20.5 15C20.5 13.21 19.156 11.734 17.422 11.525C16.848 9.218 14.765 7.5 12.28 7.5C9.364 7.5 7 9.864 7 12.78C7 12.92 7.006 13.06 7.017 13.198C5.595 13.53 4.5 14.805 4.5 16.333C4.5 17.53 5.47 18.5 6.667 18.5H7.5Z"
                fill="url(#inflowLogoGrad)"
              />
            </svg>
          </span>
          <span className="font-display text-[20px] font-bold tracking-[-0.02em] text-[#dae2fd]">
            Inflow <span className="text-[#8ed5ff]">Brasil</span>
          </span>
        </a>

        <nav className="hidden items-center gap-7 md:flex" aria-label="Navegação principal">
          {NAV_ITEMS.map((item) => {
            const isActive = activeNav === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item);
                }}
                className={`shrink-0 whitespace-nowrap border-b-2 px-0.5 py-1.5 font-body text-[14px] font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#8ed5ff] ${
                  isActive
                    ? 'border-[#38bdf8] text-[#dae2fd]'
                    : 'border-transparent text-[#bdc8d1] hover:text-[#dae2fd]'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        <div className="flex shrink-0 items-center gap-3">
          <button
            type="button"
            onClick={onOpenNewsletter}
            className="inflow-cta-gradient inline-flex shrink-0 cursor-pointer items-center justify-center whitespace-nowrap rounded-full px-[22px] py-[10px] font-body text-[14px] font-semibold leading-5 text-[#060e20] transition-all duration-150 hover:-translate-y-0.5 hover:opacity-95 active:translate-y-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8ed5ff]"
          >
            Assinar Boletim
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[rgba(142,213,255,0.12)] bg-[#222a3d] text-[#dae2fd] transition-colors hover:bg-[#2d3449] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8ed5ff] md:hidden"
            aria-label={mobileMenuOpen ? 'Fechar menu' : 'Abrir menu'}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="border-t border-[rgba(142,213,255,0.12)] bg-[#131b2e] px-4 py-3 md:hidden">
          <nav className="flex flex-col gap-1" aria-label="Navegação móvel">
            {NAV_ITEMS.map((item) => {
              const isActive = activeNav === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(item);
                  }}
                  className={`flex min-h-[44px] items-center rounded-lg px-3 text-[15px] font-medium transition-colors ${
                    isActive
                      ? 'bg-[#222a3d] text-[#8ed5ff]'
                      : 'text-[#bdc8d1] hover:bg-[#171f33] hover:text-[#dae2fd]'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>
        </div>
      )}
    </header>
  );
}
