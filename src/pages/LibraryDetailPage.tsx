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
        <h1 className="text-2xl font-bold text-white">Resource not found</h1>
        <p className="text-sm text-[#B4B4C2]">
          This library guide may have been moved or unpublished.
        </p>
        <Link
          to="/library"
          className="ajmal-btn-primary inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold"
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
        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#B4B4C2] hover:text-[#EF1A24] transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Back to Library</span>
      </Link>

      <header className="space-y-4 pb-6 border-b border-white/10">
        <div className="flex flex-wrap items-center gap-3">
          <span className="px-3 py-1 rounded-lg bg-[#EF1A24]/15 border border-[#EF1A24]/40 text-xs font-mono font-semibold text-[#FF4D55]">
            {item.category}
          </span>
          <span className="inline-flex items-center gap-1 text-xs font-mono text-[#7A7A8C]">
            <Eye className="w-3.5 h-3.5" />
            {item.views_count} views
          </span>
        </div>

        <h1 className="text-3xl sm:text-4xl font-extrabold text-white leading-tight">
          {item.title}
        </h1>
        <p className="text-base text-[#B4B4C2] leading-relaxed">{item.description}</p>

        {item.tags.length > 0 && (
          <div className="flex flex-wrap items-center gap-2 pt-1">
            <Tag className="w-3.5 h-3.5 text-[#7A7A8C]" />
            {item.tags.map((tag) => (
              <span
                key={tag}
                className="text-xs font-mono px-2.5 py-0.5 rounded bg-white/5 text-[#D1D1DC]"
              >
                #{tag}
              </span>
            ))}
          </div>
        )}
      </header>

      <div className="space-y-4 text-[#E2E2EC] leading-relaxed">
        {lines.map((raw, idx) => {
          const line = raw.trim();
          if (!line) return <div key={idx} className="h-2" />;
          if (line.startsWith('## ')) {
            return (
              <h2 key={idx} className="text-xl sm:text-2xl font-bold text-white pt-4">
                {line.replace('## ', '')}
              </h2>
            );
          }
          if (line.startsWith('### ')) {
            return (
              <h3 key={idx} className="text-lg font-bold text-[#FF4D55] pt-2">
                {line.replace('### ', '')}
              </h3>
            );
          }
          if (line.startsWith('> ')) {
            return (
              <blockquote
                key={idx}
                className="p-4 rounded-xl bg-[#0E0E12] border-l-4 border-[#EF1A24] text-sm font-mono text-[#F8F8FA]"
              >
                {line.replace('> ', '')}
              </blockquote>
            );
          }
          if (line.startsWith('- ')) {
            return (
              <li key={idx} className="ml-5 list-disc text-sm sm:text-base text-[#D1D1DC]">
                {line.replace('- ', '')}
              </li>
            );
          }
          return (
            <p key={idx} className="text-sm sm:text-base text-[#D1D1DC]">
              {line}
            </p>
          );
        })}
      </div>

      {item.resource_url && (
        <div className="pt-6 border-t border-white/10">
          <a
            href={item.resource_url}
            target="_blank"
            rel="noopener noreferrer"
            className="ajmal-btn-primary px-6 py-3 rounded-xl text-sm font-bold inline-flex items-center gap-2"
          >
            <span>Open External Resource</span>
            <ExternalLink className="w-4 h-4" />
          </a>
        </div>
      )}
    </article>
  );
};
