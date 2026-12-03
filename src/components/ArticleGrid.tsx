import type { Article, ArticleCategory } from '../data/articles';
import { ResilientImage } from './ResilientImage';

export type FilterValue = 'all' | ArticleCategory;

interface ArticleGridProps {
  articles: Article[];
  activeFilter: FilterValue;
  onChangeFilter: (filter: FilterValue) => void;
  onSelectArticle: (article: Article) => void;
}

const FILTER_OPTIONS: { value: FilterValue; label: string }[] = [
  { value: 'all', label: 'Todos' },
  { value: 'dinamica', label: 'Dinâmica Atmosférica' },
  { value: 'radar', label: 'Análise de Radar' },
  { value: 'tempestades', label: 'Tempestades' },
  { value: 'clima', label: 'Padrões Climáticos' },
];

const BADGE_STYLES: Record<Article['badgeTone'], string> = {
  sky: 'bg-[rgba(56,189,248,0.14)] text-[#8ed5ff] border-[rgba(142,213,255,0.26)]',
  violet: 'bg-[rgba(167,139,250,0.15)] text-[#cebdff] border-[rgba(206,189,255,0.26)]',
  slate: 'bg-[#2d3449] text-[#bdc8d1] border-[rgba(142,213,255,0.12)]',
};

export function ArticleGrid({
  articles,
  activeFilter,
  onChangeFilter,
  onSelectArticle,
}: ArticleGridProps) {
  const filteredArticles =
    activeFilter === 'all'
      ? articles
      : articles.filter((article) => article.category === activeFilter);

  return (
    <section id="boletins" aria-label="Publicações recentes" className="scroll-mt-24">
      <div className="mb-6 flex flex-wrap items-end justify-between gap-6">
        <div>
          <h2 className="m-0 font-display text-[24px] font-bold tracking-[-0.015em] text-[#dae2fd]">
            Boletins e Análises Recentes
          </h2>
          <p className="mt-1 mb-0 text-[14px] text-[#bdc8d1]">
            Dinâmica atmosférica, leitura de radar Doppler, rastreamento de tempestades e padrões climáticos.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2" role="tablist" aria-label="Filtrar por categoria">
          {FILTER_OPTIONS.map((option) => {
            const isActive = activeFilter === option.value;
            return (
              <button
                key={option.value}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => onChangeFilter(option.value)}
                className={`shrink-0 cursor-pointer whitespace-nowrap rounded-full border px-3.5 py-1.5 text-[13px] font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8ed5ff] ${
                  isActive
                    ? 'border-[rgba(142,213,255,0.4)] bg-[rgba(56,189,248,0.16)] text-[#8ed5ff]'
                    : 'border-[rgba(142,213,255,0.12)] bg-[#131b2e] text-[#bdc8d1] hover:bg-[#222a3d] hover:text-[#dae2fd]'
                }`}
              >
                {option.label}
              </button>
            );
          })}
        </div>
      </div>

      {filteredArticles.length === 0 ? (
        <div className="rounded-[16px] border border-[rgba(142,213,255,0.12)] bg-[#171f33] p-10 text-center">
          <p className="m-0 text-[15px] text-[#bdc8d1]">
            Nenhuma análise encontrada para esta categoria no arquivo recente.
          </p>
          <button
            type="button"
            onClick={() => onChangeFilter('all')}
            className="mt-4 cursor-pointer rounded-full border border-[rgba(142,213,255,0.25)] bg-[#222a3d] px-4 py-2 text-[13px] font-semibold text-[#8ed5ff] transition-colors hover:bg-[#2d3449]"
          >
            Mostrar todas as análises
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 items-stretch gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredArticles.map((article) => (
            <article
              key={article.id}
              className="inflow-card-surface group flex h-full flex-col overflow-hidden rounded-[16px] transition-[transform,border-color,background-color] duration-200 hover:-translate-y-[3px] hover:bg-[#222a3d]"
            >
              <button
                type="button"
                onClick={() => onSelectArticle(article)}
                className="flex h-full w-full cursor-pointer flex-col text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8ed5ff]"
                aria-label={`Ler análise: ${article.title}`}
              >
                <div className="aspect-video w-full shrink-0 overflow-hidden bg-[#060e20]">
                  <ResilientImage
                    src={article.imageUrl}
                    alt={article.imageAlt}
                    className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
                  />
                </div>

                <div className="flex flex-1 flex-col gap-2.5 px-[22px] pt-5 pb-[22px]">
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`inline-flex shrink-0 items-center whitespace-nowrap rounded-full border px-3 py-1 font-body text-[12px] font-semibold leading-4 tracking-[0.02em] ${BADGE_STYLES[article.badgeTone]}`}
                    >
                      {article.categoryLabel}
                    </span>
                    <time
                      className="font-mono text-[12px] font-medium tracking-[0.04em] text-[#87929a] tabular-nums whitespace-nowrap"
                      dateTime={article.datetime}
                    >
                      {article.date}
                    </time>
                  </div>

                  <h3 className="m-0 font-display text-[18px] font-semibold leading-[1.35] tracking-[-0.01em] text-[#dae2fd] text-balance">
                    {article.title}
                  </h3>

                  <p className="m-0 flex-1 text-[14px] leading-[1.55] text-[#bdc8d1]">
                    {article.excerpt}
                  </p>

                  <div className="mt-1 flex items-center justify-between border-t border-[rgba(142,213,255,0.12)] pt-3 text-[13px] font-semibold text-[#8ed5ff]">
                    <span className="transition-colors group-hover:text-[#dae2fd]">Ler análise</span>
                    <span className="font-mono text-[11px] font-medium text-[#87929a] tabular-nums">
                      {article.readTime}
                    </span>
                  </div>
                </div>
              </button>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
