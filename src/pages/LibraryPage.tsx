import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Eye, Search, Sparkles } from 'lucide-react';
import { useData } from '../context/DataContext';

const CATEGORIES = ['All', 'AI Tools', 'Smart Workflows', 'Prompts', 'Tech Guides', 'Free Resources'];

export const LibraryPage: React.FC = () => {
  const { libraryItems, loadingData } = useData();
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return libraryItems.filter((item) => {
      if (!item.published) return false;
      if (category !== 'All' && item.category !== category) return false;
      if (!q) return true;
      return (
        item.title.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.tags.some((t) => t.toLowerCase().includes(q))
      );
    });
  }, [libraryItems, search, category]);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
      <div className="space-y-3">
        <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#EF1A24] text-white border-2 border-[var(--border-ink)] shadow-[3px_3px_0px_0px_var(--pixel-shadow)] text-xs font-mono font-bold">
          <Sparkles className="w-3.5 h-3.5" />
          <span>AJMALFY KNOWLEDGE VAULT</span>
        </div>
        <h1 className="font-pixel text-3xl sm:text-4xl font-bold text-[var(--text-primary)]">
          AI Tools, Prompts & Smart Workflows
        </h1>
        <p className="text-sm sm:text-base text-[var(--text-secondary)] max-w-2xl">
          Browse practical resources, Malayalam guides, and curated workflows to learn faster and
          build smarter.
        </p>
      </div>

      {/* Search & Category Filters */}
      <div className="space-y-4">
        <div className="relative max-w-md">
          <Search className="w-4 h-4 text-[var(--text-tertiary)] absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search tools, prompts, workflows..."
            className="pixel-input w-full pl-10 pr-4 py-2.5 text-sm"
          />
        </div>

        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`px-3.5 py-1.5 text-xs font-bold border-2 border-[var(--border-ink)] transition-all cursor-pointer ${
                category === cat
                  ? 'bg-[#EF1A24] text-white shadow-[3px_3px_0px_0px_var(--pixel-shadow)]'
                  : 'bg-[var(--surface-card)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {loadingData ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {[1, 2, 3].map((n) => (
            <div key={n} className="pixel-panel h-48 animate-pulse opacity-60" />
          ))}
        </div>
      ) : filtered.length === 0 ? (
        <div className="pixel-panel p-12 text-center space-y-2">
          <p className="font-pixel text-xl font-bold text-[var(--text-primary)]">
            No library items found
          </p>
          <p className="text-xs text-[var(--text-secondary)]">
            {libraryItems.length === 0
              ? 'No resources published yet. Add items from your Admin Panel.'
              : 'Try a different keyword or category.'}
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((item) => (
            <Link
              key={item.id}
              to={`/library/${item.slug}`}
              className="pixel-card p-5 flex flex-col justify-between gap-4"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="px-2 py-0.5 bg-[#EF1A24] text-white border border-[var(--border-ink)] text-[10px] font-mono font-bold uppercase">
                    {item.category}
                  </span>
                  <span className="inline-flex items-center gap-1 text-xs font-mono text-[var(--text-tertiary)]">
                    <Eye className="w-3.5 h-3.5" />
                    {item.views_count}
                  </span>
                </div>
                <h2 className="font-pixel text-lg font-bold text-[var(--text-primary)] leading-snug">
                  {item.title}
                </h2>
                <p className="text-xs sm:text-sm text-[var(--text-secondary)] line-clamp-3 leading-relaxed">
                  {item.description}
                </p>
              </div>

              <div className="pt-3 border-t border-[var(--border-subtle)] flex items-center justify-between">
                <div className="flex flex-wrap gap-1">
                  {item.tags.slice(0, 2).map((t) => (
                    <span
                      key={t}
                      className="text-[10px] font-mono px-2 py-0.5 border border-[var(--border-subtle)] text-[var(--text-secondary)]"
                    >
                      #{t}
                    </span>
                  ))}
                </div>
                <span className="text-xs font-bold text-[#EF1A24] inline-flex items-center gap-1">
                  Open <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
};
