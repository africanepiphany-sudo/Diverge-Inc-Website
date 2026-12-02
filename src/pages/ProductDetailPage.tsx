import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Clock,
  ExternalLink,
  Layers,
  ScanSearch,
  Wallet,
} from 'lucide-react';
import { ProductPreview } from '../components/ProductPreview';
import { PRODUCTS } from '../data/divergeData';
import { InquiryTopic, RouteId } from '../types';

interface ProductDetailPageProps {
  productId: 'neon' | 'photolens';
  onNavigate: (
    route: RouteId,
    sectionId?: string,
    topic?: InquiryTopic
  ) => void;
}

export function ProductDetailPage({
  productId,
  onNavigate,
}: ProductDetailPageProps) {
  const product = PRODUCTS.find((p) => p.id === productId) ?? PRODUCTS[0];
  const otherProduct =
    PRODUCTS.find((p) => p.id !== product.id) ?? PRODUCTS[1];
  const isNeon = product.id === 'neon';
  const ProductIcon = isNeon ? Wallet : ScanSearch;

  return (
    <div className="flex w-full flex-col">
      {/* Breadcrumb & Product Switcher Strip */}
      <div className="w-full border-b border-outline-variant/40 bg-surface-container-lowest px-6 py-2.5 text-on-surface-variant lg:px-12">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 font-mono text-[11px] text-outline">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => onNavigate('products')}
              className="inline-flex items-center gap-1.5 text-on-surface-variant transition-colors hover:text-primary"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Products</span>
            </button>
            <span aria-hidden="true">/</span>
            <span className="font-medium text-primary">{product.name}</span>
          </div>

          <button
            type="button"
            onClick={() => onNavigate(otherProduct.route)}
            className="inline-flex items-center gap-1.5 text-on-surface-variant transition-colors hover:text-primary"
          >
            <span>Switch to {otherProduct.name}</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      {/* Product Hero */}
      <section className="w-full bg-surface px-6 pt-12 pb-16 lg:px-12 lg:pt-16 lg:pb-20">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-7">
            <div className="flex flex-wrap items-center gap-3 font-mono text-xs uppercase tracking-wider">
              <span className="inline-flex items-center gap-1.5 font-medium text-primary">
                <ProductIcon className="h-4 w-4" />
                <span>
                  {product.index}. {product.domain}
                </span>
              </span>
              <span aria-hidden="true" className="text-outline">
                ·
              </span>
              <span className="text-on-surface-variant">
                {product.statusLabel}
              </span>
            </div>

            <h1
              className="font-display font-semibold leading-tight tracking-tight text-on-surface text-balance"
              style={{ fontSize: 'clamp(2.25rem, 4vw, 3.75rem)' }}
            >
              {product.name}
            </h1>

            <p className="font-display text-xl font-medium leading-snug text-secondary sm:text-2xl">
              {product.tagline}
            </p>

            <p className="max-w-2xl text-base leading-relaxed text-on-surface-variant sm:text-lg">
              {product.summary}
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              {product.externalUrl ? (
                <>
                  <a
                    href={product.externalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded bg-primary px-6 py-3.5 text-sm font-medium text-on-primary transition-colors hover:bg-primary-container"
                  >
                    <span>{product.externalCtaLabel ?? 'View Listing'}</span>
                    <ExternalLink className="h-4 w-4" />
                  </a>
                  <button
                    type="button"
                    onClick={() =>
                      onNavigate('contact', undefined, 'product-support')
                    }
                    className="inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded border border-outline-variant/60 bg-surface-container px-5 py-3.5 font-mono text-xs uppercase tracking-wider text-on-surface transition-colors hover:border-primary hover:text-primary"
                  >
                    <span>Share Feedback</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </>
              ) : (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      onNavigate('contact', undefined, 'photolens-updates')
                    }
                    className="inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded bg-primary px-6 py-3.5 text-sm font-medium text-on-primary transition-colors hover:bg-primary-container"
                  >
                    <span>Request Release Updates</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigate('products')}
                    className="inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded border border-outline-variant/60 bg-surface-container px-5 py-3.5 font-mono text-xs uppercase tracking-wider text-on-surface transition-colors hover:border-primary hover:text-primary"
                  >
                    <span>All Products</span>
                  </button>
                </>
              )}
            </div>
          </div>

          {/* Official Product Preview Visual */}
          <div className="lg:col-span-5">
            <div className="rounded-lg border border-outline-variant/40 bg-surface-container-low p-5">
              <div className="mb-3.5 flex items-center justify-between font-mono text-[11px] text-outline">
                <span className="uppercase tracking-wider">
                  Official Product Preview
                </span>
                <span className="text-primary">{product.platform}</span>
              </div>

              <ProductPreview
                src={product.previewImage}
                alt={product.previewAlt ?? `${product.name} preview`}
                label={product.name}
                caption={`${product.platform} · ${product.distributionChannel}`}
                eager
              />

              <div className="mt-3.5 flex items-center justify-between border-t border-outline-variant/30 pt-3 font-mono text-[11px] text-outline">
                <span>Owned by Diverge Inc.</span>
                <span className="text-secondary">
                  {product.distributionChannel}
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Product Overview & Factual Profile */}
      <section className="w-full border-t border-outline-variant/40 bg-surface-container-lowest px-6 py-16 lg:px-12">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Overview Narrative & Focus Points */}
          <div className="space-y-10 lg:col-span-7">
            <div className="space-y-4">
              <span className="block font-mono text-xs uppercase tracking-widest text-secondary">
                Product Overview
              </span>
              <h2 className="font-display text-2xl font-semibold text-on-surface sm:text-3xl">
                Purpose &amp; Engineering Direction
              </h2>
              <div className="space-y-4 text-base leading-relaxed text-on-surface-variant">
                {product.overview.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>
            </div>

            <div className="space-y-4">
              <span className="block font-mono text-xs uppercase tracking-widest text-primary">
                Core Focus
              </span>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {product.focusPoints.map((point, idx) => (
                  <div
                    key={idx}
                    className="rounded-lg border border-outline-variant/40 bg-surface-container p-5"
                  >
                    <span className="block font-mono text-xs text-primary">
                      0{idx + 1}
                    </span>
                    <p className="mt-2 text-sm leading-relaxed text-on-surface-variant">
                      {point}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Factual Specification & Status Column */}
          <div className="space-y-6 lg:col-span-5">
            <div className="rounded-lg border border-outline-variant/40 bg-surface-container p-6">
              <span className="block font-mono text-xs uppercase tracking-wider text-outline">
                Verified Product Facts
              </span>
              <dl className="mt-5 divide-y divide-outline-variant/30 font-mono text-xs">
                <div className="flex items-center justify-between gap-4 py-3">
                  <dt className="text-outline">PRODUCT</dt>
                  <dd className="text-right font-medium text-on-surface">
                    {product.name}
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-4 py-3">
                  <dt className="text-outline">OWNERSHIP</dt>
                  <dd className="text-right text-on-surface">
                    Diverge Inc. (Proprietary)
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-4 py-3">
                  <dt className="text-outline">PLATFORM</dt>
                  <dd className="text-right text-on-surface">
                    {product.platform}
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-4 py-3">
                  <dt className="text-outline">DISTRIBUTION</dt>
                  <dd className="text-right text-secondary">
                    {product.distributionChannel}
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-4 py-3">
                  <dt className="text-outline">AVAILABILITY</dt>
                  <dd className="text-right font-medium text-primary">
                    {product.statusLabel}
                  </dd>
                </div>
              </dl>

              {isNeon && product.externalUrl ? (
                <div className="mt-5 border-t border-outline-variant/30 pt-5">
                  <div className="flex items-start gap-2.5 text-sm text-on-surface-variant">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                    <p>
                      Neon is publicly available for Android users through the official Google Play Store listing.
                    </p>
                  </div>
                  <a
                    href={product.externalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded bg-primary px-4 py-3 text-xs font-medium text-on-primary transition-colors hover:bg-primary-container"
                  >
                    <span>Open Official Google Play Listing</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>
              ) : (
                <div className="mt-5 rounded border border-outline-variant/40 bg-surface-container-low p-4">
                  <div className="flex items-start gap-2.5">
                    <Clock className="mt-0.5 h-4 w-4 shrink-0 text-secondary" />
                    <div className="space-y-1.5">
                      <span className="block font-mono text-xs font-medium uppercase text-on-surface">
                        Active Development Notice
                      </span>
                      <p className="text-xs leading-relaxed text-on-surface-variant">
                        PhotoLens Forensics is currently under development for Windows desktop and is not yet publicly available on the Microsoft Store. Release milestones will be shared as development progresses.
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Release Media & Future Gallery Note */}
            <div className="rounded-lg border border-outline-variant/40 bg-surface-container-low p-6">
              <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-outline">
                <Layers className="h-3.5 w-3.5 text-primary" />
                <span>Product Media &amp; Releases</span>
              </div>
              <p className="mt-2 font-mono text-xs text-on-surface">
                Official preview artwork enabled · Expandable for future versions
              </p>
              <p className="mt-2 text-xs leading-relaxed text-outline">
                Click the Preview button on the hero artwork above to view full-resolution product imagery. Additional release notes and gallery captures can be added as new milestones ship.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Portfolio Navigation Footer CTA */}
      <section className="w-full border-t border-outline-variant/40 bg-surface-container-low px-6 py-16 lg:px-12">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <div className="space-y-1.5">
            <span className="font-mono text-xs uppercase tracking-widest text-primary">
              Continue Exploring
            </span>
            <h2 className="font-display text-2xl font-semibold text-on-surface">
              Also in the Diverge Portfolio: {otherProduct.name}
            </h2>
            <p className="max-w-xl text-sm text-on-surface-variant">
              {otherProduct.tagline} ({otherProduct.statusLabel})
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => onNavigate(otherProduct.route)}
              className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded bg-primary px-5 py-3 text-sm font-medium text-on-primary transition-colors hover:bg-primary-container"
            >
              <span>View {otherProduct.name}</span>
              <ArrowRight className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate('products')}
              className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded border border-outline-variant/60 bg-surface-container px-5 py-3 font-mono text-xs uppercase tracking-wider text-on-surface transition-colors hover:border-primary hover:text-primary"
            >
              <span>Full Portfolio</span>
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
