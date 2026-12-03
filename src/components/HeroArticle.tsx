import { ArrowRight } from 'lucide-react';
import type { Article } from '../data/articles';
import { ResilientImage } from './ResilientImage';

interface HeroArticleProps {
  article: Article;
  onReadArticle: (article: Article) => void;
}

export function HeroArticle({ article, onReadArticle }: HeroArticleProps) {
  return (
    <section aria-label="Artigo em destaque">
      <article className="inflow-card-surface group grid grid-cols-1 overflow-hidden rounded-[20px] transition-[border-color,box-shadow] duration-200 lg:grid-cols-[1.2fr_1fr]">
        <div className="relative min-h-[280px] overflow-hidden bg-[#060e20] lg:min-h-[380px]">
          <ResilientImage
            src={article.imageUrl}
            alt={article.imageAlt}
            className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.02]"
          />
          <div
            className="pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#171f33]/70 lg:bg-gradient-to-r lg:from-transparent lg:via-transparent lg:to-[#171f33]/55"
            aria-hidden="true"
          />
        </div>

        <div className="flex flex-col justify-between gap-6 p-6 md:p-10">
          <div className="flex flex-col gap-4">
            <div className="flex flex-wrap items-center gap-3">
              <span className="inline-flex shrink-0 items-center whitespace-nowrap rounded-full border border-[rgba(206,189,255,0.26)] bg-[rgba(167,139,250,0.15)] px-3 py-1 font-body text-[12px] font-semibold leading-4 tracking-[0.02em] text-[#cebdff]">
                {article.categoryLabel}
              </span>
              <time
                className="font-mono text-[12px] font-medium tracking-[0.04em] text-[#87929a] tabular-nums whitespace-nowrap"
                dateTime={article.datetime}
              >
                {article.date}
              </time>
            </div>

            <h1 className="m-0 font-display text-[24px] font-bold leading-[1.22] tracking-[-0.02em] text-[#dae2fd] text-balance md:text-[32px]">
              {article.title}
            </h1>

            <p className="m-0 font-body text-[16px] leading-[1.65] text-[#bdc8d1] text-pretty">
              {article.excerpt}
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[rgba(142,213,255,0.12)] pt-3">
            <div className="flex flex-col gap-0.5">
              <span className="text-[13px] font-semibold text-[#dae2fd]">{article.author}</span>
              <span className="font-mono text-[11px] text-[#87929a] tabular-nums">
                {article.coordinates}
              </span>
            </div>

            <button
              type="button"
              onClick={() => onReadArticle(article)}
              className="inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-full border border-[rgba(142,213,255,0.25)] bg-[#222a3d] px-[22px] py-[11px] font-body text-[14px] font-semibold leading-5 text-[#8ed5ff] transition-colors duration-150 hover:border-[rgba(142,213,255,0.45)] hover:bg-[#2d3449] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8ed5ff]"
            >
              <span>Ler artigo</span>
              <ArrowRight className="h-[18px] w-[18px]" aria-hidden="true" />
            </button>
          </div>
        </div>
      </article>
    </section>
  );
}
