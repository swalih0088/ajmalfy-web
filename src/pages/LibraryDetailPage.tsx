import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ExternalLink, Eye, Tag } from 'lucide-react';
import { useData } from '../context/DataContext';

export const LibraryDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const { libraryItems } = useData();

  const item = libraryItems.find((i) => i.slug === slug);

  if (!item) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-20 text-center space-y-4">
        <h1 className="font-pixel text-2xl font-bold text-[var(--text-primary)]">
          Resource not found
        </h1>
        <p className="text-sm text-[var(--text-secondary)]">
          This library guide may have been moved or unpublished.
        </p>
        <Link
          to="/library"
          className="pixel-btn-primary inline-flex items-center gap-2 px-5 py-2.5 text-sm font-bold"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Library</span>
        </Link>
      </div>
    );
  }

  const lines = item.content.split('\n');

  return (
    <article className="max-w-3xl mx-auto px-4 sm:px-6 py-12 space-y-8">
      <Link
        to="/library"
        className="inline-flex items-center gap-1.5 text-xs font-bold text-[var(--text-secondary)] hover:text-[#EF1A24] transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Back to Library</span>
      </Link>

      <header
        className="space-y-4 pb-6 border-b-2"
        style={{ borderColor: 'var(--border-ink)' }}
      >
        <div className="flex flex-wrap items-center gap-3">
          <span className="px-3 py-1 bg-[#EF1A24] text-white border-2 border-[var(--border-ink)] text-xs font-mono font-bold uppercase">
            {item.category}
          </span>
          <span className="inline-flex items-center gap-1 text-xs font-mono text-[var(--text-tertiary)]">
            <Eye className="w-3.5 h-3.5" />
            {item.views_count} views
          </span>
        </div>

        <h1 className="font-pixel text-3xl sm:text-4xl font-bold text-[var(--text-primary)] leading-tight">
          {item.title}
        </h1>
        <p className="text-base text-[var(--text-secondary)] leading-relaxed">
          {item.description}
        </p>

        {item.tags.length > 0 && (
          <div className="flex flex-wrap items-center gap-2 pt-1">
            <Tag className="w-3.5 h-3.5 text-[var(--text-tertiary)]" />
            {item.tags.map((tag) => (
              <span
                key={tag}
                className="text-xs font-mono px-2.5 py-0.5 border border-[var(--border-subtle)] text-[var(--text-secondary)]"
              >
                #{tag}
              </span>
            ))}
          </div>
        )}
      </header>

      <div className="space-y-4 leading-relaxed text-[var(--text-primary)]">
        {lines.map((raw, idx) => {
          const line = raw.trim();
          if (!line) return <div key={idx} className="h-2" />;
          if (line.startsWith('## ')) {
            return (
              <h2 key={idx} className="font-pixel text-2xl font-bold text-[var(--text-primary)] pt-4">
                {line.replace('## ', '')}
              </h2>
            );
          }
          if (line.startsWith('### ')) {
            return (
              <h3 key={idx} className="text-lg font-bold text-[#EF1A24] pt-2">
                {line.replace('### ', '')}
              </h3>
            );
          }
          if (line.startsWith('> ')) {
            return (
              <blockquote
                key={idx}
                className="p-4 border-2 border-[var(--border-ink)] border-l-4 border-l-[#EF1A24] text-sm font-mono text-[var(--text-primary)]"
                style={{ backgroundColor: 'var(--surface-muted)' }}
              >
                {line.replace('> ', '')}
              </blockquote>
            );
          }
          if (line.startsWith('- ')) {
            return (
              <li key={idx} className="ml-5 list-disc text-sm sm:text-base text-[var(--text-secondary)]">
                {line.replace('- ', '')}
              </li>
            );
          }
          return (
            <p key={idx} className="text-sm sm:text-base text-[var(--text-secondary)]">
              {line}
            </p>
          );
        })}
      </div>

      {item.resource_url && (
        <div className="pt-6 border-t-2" style={{ borderColor: 'var(--border-subtle)' }}>
          <a
            href={item.resource_url}
            target="_blank"
            rel="noopener noreferrer"
            className="pixel-btn-primary px-6 py-3 text-sm font-bold inline-flex items-center gap-2"
          >
            <span>Open External Resource</span>
            <ExternalLink className="w-4 h-4" />
          </a>
        </div>
      )}
    </article>
  );
};
