import { useEffect } from 'react';
import { Clock, MapPin, X } from 'lucide-react';
import type { Article } from '../data/articles';
import { ResilientImage } from './ResilientImage';

interface ArticleModalProps {
  article: Article | null;
  onClose: () => void;
  onSubscribeClick: () => void;
}

const BADGE_STYLES: Record<Article['badgeTone'], string> = {
  sky: 'bg-[rgba(56,189,248,0.14)] text-[#8ed5ff] border-[rgba(142,213,255,0.26)]',
  violet: 'bg-[rgba(167,139,250,0.15)] text-[#cebdff] border-[rgba(206,189,255,0.26)]',
  slate: 'bg-[#2d3449] text-[#bdc8d1] border-[rgba(142,213,255,0.12)]',
};

export function ArticleModal({ article, onClose, onSubscribeClick }: ArticleModalProps) {
  useEffect(() => {
    if (!article) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [article, onClose]);

  if (!article) return null;

  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center bg-[#060e20]/80 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="articleModalTitle"
      onClick={onClose}
    >
      <div
        className="flex max-h-[90vh] w-full max-w-[720px] flex-col overflow-hidden rounded-[20px] border border-[rgba(142,213,255,0.32)] bg-[#171f33] shadow-[0_22px_48px_-10px_rgba(6,14,32,0.85)]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative h-52 w-full shrink-0 overflow-hidden bg-[#060e20] sm:h-64">
          <ResilientImage
            src={article.imageUrl}
            alt={article.imageAlt}
            className="h-full w-full object-cover"
          />
          <div
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#171f33] via-[#171f33]/30 to-transparent"
            aria-hidden="true"
          />
          <button
            type="button"
            onClick={onClose}
            className="absolute top-4 right-4 inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[rgba(142,213,255,0.2)] bg-[#131b2e]/85 text-[#dae2fd] backdrop-blur-sm transition-colors hover:bg-[#2d3449] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8ed5ff]"
            aria-label="Fechar leitura"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="flex flex-1 flex-col gap-5 overflow-y-auto px-6 pt-4 pb-7 sm:px-8">
          <div className="flex flex-wrap items-center gap-3">
            <span
              className={`inline-flex shrink-0 items-center whitespace-nowrap rounded-full border px-3 py-1 font-body text-[12px] font-semibold leading-4 tracking-[0.02em] ${BADGE_STYLES[article.badgeTone]}`}
            >
              {article.categoryLabel}
            </span>
            <time
              className="font-mono text-[12px] font-medium tracking-[0.04em] text-[#87929a] tabular-nums"
              dateTime={article.datetime}
            >
              {article.date}
            </time>
            <span className="inline-flex items-center gap-1.5 font-mono text-[12px] text-[#87929a] tabular-nums">
              <Clock className="h-3.5 w-3.5 text-[#8ed5ff]" aria-hidden="true" />
              {article.readTime} de leitura
            </span>
          </div>

          <h2
            id="articleModalTitle"
            className="m-0 font-display text-[24px] font-bold leading-[1.25] tracking-[-0.02em] text-[#dae2fd] text-balance sm:text-[28px]"
          >
            {article.title}
          </h2>

          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[rgba(142,213,255,0.12)] pb-4 text-[13px]">
            <span className="font-semibold text-[#dae2fd]">{article.author}</span>
            <span className="inline-flex items-center gap-1.5 font-mono text-[12px] text-[#87929a] tabular-nums">
              <MapPin className="h-3.5 w-3.5 text-[#cebdff]" aria-hidden="true" />
              {article.coordinates}
            </span>
          </div>

          <div className="grid grid-cols-2 gap-3 rounded-[14px] border border-[rgba(142,213,255,0.12)] bg-[#131b2e] p-4 sm:grid-cols-4">
            {article.telemetry.map((item) => (
              <div key={item.label} className="flex flex-col gap-0.5">
                <span className="text-[11px] font-medium text-[#87929a]">{item.label}</span>
                <span className="font-mono text-[14px] font-medium text-[#8ed5ff] tabular-nums">
                  {item.value}
                </span>
              </div>
            ))}
          </div>

          <div className="flex flex-col gap-4">
            {article.paragraphs.map((paragraph, index) => (
              <p key={index} className="m-0 font-body text-[15px] leading-[1.7] text-[#bdc8d1] sm:text-[16px]">
                {paragraph}
              </p>
            ))}
          </div>

          <div className="mt-2 flex flex-wrap items-center justify-between gap-4 border-t border-[rgba(142,213,255,0.12)] pt-5">
            <p className="m-0 text-[13px] text-[#87929a]">
              Boletim técnico publicado pelo Observatório Inflow Brasil.
            </p>
            <button
              type="button"
              onClick={() => {
                onClose();
                onSubscribeClick();
              }}
              className="inline-flex shrink-0 cursor-pointer items-center justify-center whitespace-nowrap rounded-full border border-[rgba(142,213,255,0.25)] bg-[#222a3d] px-4 py-2 text-[13px] font-semibold text-[#8ed5ff] transition-colors hover:bg-[#2d3449] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8ed5ff]"
            >
              Receber próximas análises
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
