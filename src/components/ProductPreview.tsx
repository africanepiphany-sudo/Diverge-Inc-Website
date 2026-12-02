import { useEffect, useState } from 'react';
import { Compass, Maximize2, X } from 'lucide-react';

interface ProductPreviewProps {
  src?: string;
  alt: string;
  label?: string;
  caption?: string;
  aspectClassName?: string;
  allowExpand?: boolean;
  eager?: boolean;
}

export function ProductPreview({
  src,
  alt,
  label,
  caption,
  aspectClassName = 'aspect-[16/10]',
  allowExpand = true,
  eager = false,
}: ProductPreviewProps) {
  const [expanded, setExpanded] = useState(false);

  useEffect(() => {
    if (!expanded) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setExpanded(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [expanded]);

  if (!src) {
    return (
      <div
        className={`relative flex w-full flex-col items-center justify-center overflow-hidden rounded-md border border-dashed border-outline-variant/60 bg-surface-container-lowest p-6 text-center ${aspectClassName}`}
        role="img"
        aria-label={alt}
      >
        <div
          className="pointer-events-none absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              'linear-gradient(to right, var(--outline-variant) 1px, transparent 1px), linear-gradient(to bottom, var(--outline-variant) 1px, transparent 1px)',
            backgroundSize: '2.25rem 2.25rem',
          }}
        />
        <div className="relative z-10 flex flex-col items-center space-y-2.5">
          <div className="flex h-10 w-10 items-center justify-center rounded-md border border-outline-variant/50 bg-surface-container text-primary">
            <Compass className="h-5 w-5" />
          </div>
          <span className="font-mono text-[11px] font-medium uppercase tracking-wider text-on-surface">
            {label ?? 'Future Product Preview'}
          </span>
          <p className="max-w-xs text-xs leading-relaxed text-outline">
            {caption ??
              'Visual preview frame ready for upcoming Diverge Inc. software releases.'}
          </p>
        </div>
      </div>
    );
  }

  return (
    <>
      <div
        className={`group/preview relative w-full overflow-hidden rounded-md border border-outline-variant/40 bg-surface-container-lowest ${aspectClassName}`}
      >
        <img
          src={src}
          alt={alt}
          loading={eager ? 'eager' : 'lazy'}
          decoding="async"
          className="h-full w-full object-cover transition-transform duration-300 group-hover/preview:scale-[1.02]"
        />

        {allowExpand && (
          <button
            type="button"
            onClick={() => setExpanded(true)}
            aria-label={`Expand preview image for ${label ?? alt}`}
            className="absolute right-2.5 bottom-2.5 inline-flex items-center gap-1.5 rounded border border-outline-variant/60 bg-surface-container-lowest/90 px-2.5 py-1.5 font-mono text-[11px] text-on-surface backdrop-blur-sm transition-colors hover:border-primary hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            <Maximize2 className="h-3 w-3" />
            <span>Preview</span>
          </button>
        )}
      </div>

      {expanded && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-label={label ? `${label} image preview` : 'Product image preview'}
          onClick={() => setExpanded(false)}
        >
          <div
            className="relative flex max-h-[90vh] w-full max-w-5xl flex-col overflow-hidden rounded-lg border border-outline-variant/60 bg-surface-container shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 border-b border-outline-variant/40 bg-surface-container-low px-5 py-3.5">
              <div className="min-w-0">
                <span className="block truncate font-display text-sm font-semibold text-on-surface">
                  {label ?? 'Product Preview'}
                </span>
                {caption && (
                  <span className="block truncate font-mono text-[11px] text-outline">
                    {caption}
                  </span>
                )}
              </div>
              <button
                type="button"
                onClick={() => setExpanded(false)}
                aria-label="Close image preview"
                className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded border border-outline-variant/50 text-on-surface-variant transition-colors hover:border-primary hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="flex items-center justify-center overflow-auto bg-surface-container-lowest p-3 sm:p-6">
              <img
                src={src}
                alt={alt}
                className="max-h-[75vh] w-auto max-w-full rounded object-contain"
              />
            </div>
          </div>
        </div>
      )}
    </>
  );
}
