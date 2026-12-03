import type { ArticleCategory } from '../data/articles';
import type { NavSectionId } from './Navbar';

interface FooterProps {
  onSelectCategory: (nav: NavSectionId, filter: ArticleCategory) => void;
}

export function Footer({ onSelectCategory }: FooterProps) {
  return (
    <footer className="border-t border-[rgba(142,213,255,0.12)] bg-[#131b2e] py-7">
      <div className="mx-auto flex w-full max-w-[1280px] flex-wrap items-center justify-between gap-4 px-4 md:px-8">
        <p className="m-0 text-[13px] text-[#87929a]">
          © 2026 Inflow Brasil — Observatório Editorial de Meteorologia
        </p>

        <div className="flex flex-wrap items-center gap-5 text-[13px] text-[#bdc8d1]">
          <a
            href="#dinamica"
            onClick={(e) => {
              e.preventDefault();
              onSelectCategory('dinamica', 'dinamica');
            }}
            className="whitespace-nowrap transition-colors hover:text-[#8ed5ff] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8ed5ff]"
          >
            Modelos Numéricos
          </a>
          <a
            href="#radar"
            onClick={(e) => {
              e.preventDefault();
              onSelectCategory('radar', 'radar');
            }}
            className="whitespace-nowrap transition-colors hover:text-[#8ed5ff] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8ed5ff]"
          >
            Rede de Radares
          </a>
          <a
            href="#clima"
            onClick={(e) => {
              e.preventDefault();
              onSelectCategory('clima', 'clima');
            }}
            className="whitespace-nowrap transition-colors hover:text-[#8ed5ff] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8ed5ff]"
          >
            Arquivo Climático
          </a>
        </div>
      </div>
    </footer>
  );
}
