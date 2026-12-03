import { useState } from 'react';
import { HERO_ARTICLE, RECENT_ARTICLES, type Article, type ArticleCategory } from './data/articles';
import { Navbar, type NavSectionId } from './components/Navbar';
import { HeroArticle } from './components/HeroArticle';
import { ArticleGrid, type FilterValue } from './components/ArticleGrid';
import { Footer } from './components/Footer';
import { ArticleModal } from './components/ArticleModal';
import { NewsletterModal } from './components/NewsletterModal';

const FILTER_TO_NAV: Record<FilterValue, NavSectionId> = {
  all: 'inicio',
  tempestades: 'previsoes',
  radar: 'radar',
  dinamica: 'dinamica',
  clima: 'clima',
};

export default function App() {
  const [activeNav, setActiveNav] = useState<NavSectionId>('inicio');
  const [activeFilter, setActiveFilter] = useState<FilterValue>('all');
  const [selectedArticle, setSelectedArticle] = useState<Article | null>(null);
  const [newsletterOpen, setNewsletterOpen] = useState(false);

  const handleSelectNav = (nav: NavSectionId, filter: FilterValue = 'all') => {
    setActiveNav(nav);
    setActiveFilter(filter);

    if (nav === 'inicio') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      const target = document.getElementById('boletins');
      target?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleChangeFilter = (filter: FilterValue) => {
    setActiveFilter(filter);
    setActiveNav(FILTER_TO_NAV[filter]);
  };

  const handleFooterCategory = (nav: NavSectionId, category: ArticleCategory) => {
    setActiveNav(nav);
    setActiveFilter(category);
    const target = document.getElementById('boletins');
    target?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div id="inicio" className="flex min-h-screen flex-col">
      <Navbar
        activeNav={activeNav}
        onSelectNav={handleSelectNav}
        onOpenNewsletter={() => setNewsletterOpen(true)}
      />

      <main className="mx-auto flex w-full max-w-[1280px] flex-1 flex-col gap-12 px-4 pt-9 pb-16 md:px-8">
        <HeroArticle article={HERO_ARTICLE} onReadArticle={setSelectedArticle} />

        <ArticleGrid
          articles={RECENT_ARTICLES}
          activeFilter={activeFilter}
          onChangeFilter={handleChangeFilter}
          onSelectArticle={setSelectedArticle}
        />
      </main>

      <Footer onSelectCategory={handleFooterCategory} />

      <ArticleModal
        article={selectedArticle}
        onClose={() => setSelectedArticle(null)}
        onSubscribeClick={() => setNewsletterOpen(true)}
      />

      <NewsletterModal
        isOpen={newsletterOpen}
        onClose={() => setNewsletterOpen(false)}
      />
    </div>
  );
}
