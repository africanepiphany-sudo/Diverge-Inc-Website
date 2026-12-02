import { useEffect } from 'react';
import { BookOpen, X } from 'lucide-react';
import { PerspectiveArticle } from '../types';

interface ArticleModalProps {
  article: PerspectiveArticle | null;
  onClose: () => void;
}

export function ArticleModal({ article, onClose }: ArticleModalProps) {
  useEffect(() => {
    if (!article) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [article, onClose]);

  if (!article) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="article-modal-title"
      onClick={onClose}
    >
      <div
        className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-lg border border-outline-variant/60 bg-surface-container-low p-6 shadow-2xl sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-outline-variant/30 pb-5">
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-outline">
              <span className="font-medium text-primary">{article.code}</span>
              <span aria-hidden="true">·</span>
              <span>{article.categoryLabel}</span>
              <span aria-hidden="true">·</span>
              <span>{article.readTime}</span>
            </div>
            <h2
              id="article-modal-title"
              className="font-display text-xl font-semibold text-on-surface sm:text-2xl text-balance"
            >
              {article.title}
            </h2>
            <p className="font-mono text-xs text-outline">Diverge Inc.</p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close article"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded border border-outline-variant/50 text-outline transition-colors hover:border-primary hover:text-on-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-6 space-y-5">
          {article.paragraphs.map((paragraph, idx) => (
            <p
              key={idx}
              className="text-sm leading-relaxed text-on-surface-variant sm:text-base"
            >
              {paragraph}
            </p>
          ))}

          {article.takeaways.length > 0 && (
            <div className="space-y-3 rounded-lg border border-outline-variant/40 bg-surface-container p-5">
              <div className="flex items-center gap-2 font-mono text-xs font-medium uppercase tracking-wider text-primary">
                <BookOpen className="h-3.5 w-3.5" />
                <span>Key Points</span>
              </div>
              <ul className="space-y-2 text-sm text-on-surface-variant">
                {article.takeaways.map((point, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <span className="mt-0.5 font-mono text-xs font-semibold text-primary tabular-nums">
                      0{idx + 1}.
                    </span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        <div className="mt-6 flex justify-end border-t border-outline-variant/30 pt-4">
          <button
            type="button"
            onClick={onClose}
            className="rounded border border-outline-variant/60 bg-surface-container px-4 py-2 font-mono text-xs font-medium text-on-surface transition-colors hover:border-primary hover:text-primary"
          >
            Close Note
          </button>
        </div>
      </div>
    </div>
  );
}
