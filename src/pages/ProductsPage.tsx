import { useMemo, useState } from 'react';
import {
  ArrowRight,
  Compass,
  ExternalLink,
  Layers,
  ScanSearch,
  Search,
  Wallet,
} from 'lucide-react';
import { ProductPreview } from '../components/ProductPreview';
import { EXPLORATION_AREAS, PRODUCTS } from '../data/divergeData';
import { InquiryTopic, ProductStatusFilter, RouteId } from '../types';

interface ProductsPageProps {
  onNavigate: (
    route: RouteId,
    sectionId?: string,
    topic?: InquiryTopic
  ) => void;
}

const FILTER_TABS: { id: ProductStatusFilter; label: string }[] = [
  { id: 'all', label: 'All Products' },
  { id: 'available', label: 'Available Now' },
  { id: 'in-development', label: 'In Development' },
  { id: 'future', label: 'Future Horizon' },
];

export function ProductsPage({ onNavigate }: ProductsPageProps) {
  const [activeFilter, setActiveFilter] = useState<ProductStatusFilter>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const q = searchQuery.trim().toLowerCase();

  const availableCount = PRODUCTS.filter(
    (p) => p.status === 'available'
  ).length;
  const inDevCount = PRODUCTS.filter(
    (p) => p.status === 'in-development'
  ).length;
  const tabCounts: Record<ProductStatusFilter, number> = {
    all: PRODUCTS.length + 1,
    available: availableCount,
    'in-development': inDevCount,
    future: 1,
  };

  const filteredProducts = useMemo(() => {
    if (activeFilter === 'future') return [];
    return PRODUCTS.filter((product) => {
      const statusMatch =
        activeFilter === 'all' || product.status === activeFilter;
      const searchableText = [
        'diverge inc',
        product.name,
        product.tagline,
        product.domain,
        product.platform,
        product.distributionChannel,
        product.statusLabel,
        product.summary,
        ...product.focusPoints,
      ]
        .join(' ')
        .toLowerCase();
      const queryMatch = !q || searchableText.includes(q);
      return statusMatch && queryMatch;
    });
  }, [activeFilter, q]);

  const showFutureCard =
    (activeFilter === 'all' || activeFilter === 'future') &&
    (!q ||
      'diverge inc future products roadmap emerging technologies independent software productivity data security ai'.includes(
        q
      ));

  const hasResults = filteredProducts.length > 0 || showFutureCard;

  return (
    <div className="flex w-full flex-col">
      {/* Top Context Bar */}
      <div className="w-full border-b border-outline-variant/40 bg-surface-container-lowest px-6 py-2.5 text-on-surface-variant lg:px-12">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 font-mono text-[11px] text-outline">
          <div className="flex flex-wrap items-center gap-3">
            <span className="font-medium text-primary">
              Diverge Product Portfolio
            </span>
            <span aria-hidden="true">·</span>
            <span>Proprietary Software Owned by Diverge Inc.</span>
          </div>
          <span>1 Published · 1 In Development · Evolving Roadmap</span>
        </div>
      </div>

      {/* Hero Header */}
      <section className="w-full bg-surface px-6 pt-12 pb-16 lg:px-12">
        <div className="mx-auto max-w-7xl">
          <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-8">
              <div className="inline-flex items-center gap-2 font-mono text-xs font-medium uppercase tracking-wider text-primary">
                <Layers className="h-4 w-4" />
                <span>Proprietary Software Suite</span>
              </div>
              <h1
                className="font-display font-semibold leading-tight tracking-tight text-on-surface text-balance"
                style={{ fontSize: 'clamp(2.25rem, 3.8vw, 3.5rem)' }}
              >
                Independent products built for{' '}
                <span className="text-primary">practical clarity.</span>
              </h1>
              <p className="max-w-2xl text-base leading-relaxed text-on-surface-variant sm:text-lg">
                Diverge Inc. conceives, develops, and owns independent digital products. Our current software marks the beginning of an evolving portfolio built to span multiple industries and technological disciplines.
              </p>
            </div>

            <div className="space-y-4 rounded-lg border border-outline-variant/40 bg-surface-container-low p-6 lg:col-span-4">
              <span className="block font-mono text-xs uppercase text-outline">
                Portfolio Overview
              </span>
              <div className="grid grid-cols-2 gap-4">
                <div className="rounded bg-surface-container p-3">
                  <span className="block font-mono text-[11px] text-outline">
                    AVAILABLE
                  </span>
                  <span className="font-display text-lg font-semibold text-primary">
                    Neon
                  </span>
                  <span className="block text-xs text-outline">Android</span>
                </div>
                <div className="rounded bg-surface-container p-3">
                  <span className="block font-mono text-[11px] text-outline">
                    UPCOMING
                  </span>
                  <span className="font-display text-lg font-semibold text-on-surface">
                    PhotoLens
                  </span>
                  <span className="block text-xs text-outline">Windows</span>
                </div>
              </div>
              <p className="border-t border-outline-variant/30 pt-3 font-mono text-[11px] text-outline">
                Designed to grow as new capabilities mature.
              </p>
            </div>
          </div>

          {/* Interactive Filter, Search & Featured Diverge Inc. Products Card */}
          <div className="mt-12 flex flex-col gap-3 rounded-lg border border-outline-variant/40 bg-surface-container-low p-3.5">
            <div className="flex flex-col items-stretch justify-between gap-4 md:flex-row md:items-center">
              <div
                className="flex items-center gap-1 overflow-x-auto pb-1 md:pb-0"
                role="tablist"
                aria-label="Filter products by status"
              >
                {FILTER_TABS.map((tab) => {
                  const active = activeFilter === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setActiveFilter(tab.id)}
                      className={`shrink-0 whitespace-nowrap rounded px-3.5 py-2 font-mono text-xs transition-colors ${
                        active
                          ? 'bg-primary font-medium text-on-primary'
                          : 'text-on-surface-variant hover:bg-surface-container hover:text-on-surface'
                      }`}
                    >
                      {tab.label} ({tabCounts[tab.id]})
                    </button>
                  );
                })}
              </div>

              <div className="relative min-w-[260px]">
                <Search className="pointer-events-none absolute top-2.5 left-3 h-4 w-4 text-outline" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search Diverge Inc. products..."
                  aria-label="Search Diverge products"
                  className="w-full rounded border border-outline-variant/40 bg-surface-container-lowest py-2 pl-9 pr-3 text-sm text-on-surface placeholder:text-outline focus:border-primary focus:outline-none"
                />
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-outline-variant/30 pt-3">
              <span className="font-mono text-[11px] uppercase tracking-wider text-outline">
                Featured Diverge Inc. Products
              </span>
              <div className="flex flex-wrap items-center gap-2">
                {PRODUCTS.map((product) => {
                  const ProductIcon =
                    product.id === 'neon' ? Wallet : ScanSearch;
                  return (
                    <button
                      key={product.id}
                      type="button"
                      onClick={() => onNavigate(product.route)}
                      className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded border border-outline-variant/40 bg-surface-container px-3 py-1.5 text-left transition-colors hover:border-primary hover:text-primary"
                    >
                      <ProductIcon className="h-3.5 w-3.5 text-primary" />
                      <span className="font-display text-xs font-semibold text-on-surface">
                        {product.name}
                      </span>
                      <span
                        aria-hidden="true"
                        className="font-mono text-[11px] text-outline"
                      >
                        ·
                      </span>
                      <span className="font-mono text-[11px] text-outline">
                        {product.platform}
                      </span>
                      <span
                        aria-hidden="true"
                        className="font-mono text-[11px] text-outline"
                      >
                        ·
                      </span>
                      <span
                        className={`font-mono text-[11px] ${
                          product.status === 'available'
                            ? 'text-primary'
                            : 'text-secondary'
                        }`}
                      >
                        {product.status === 'available'
                          ? 'Available'
                          : 'In Development'}
                      </span>
                      <ArrowRight className="h-3 w-3 text-outline" />
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Product Cards Grid */}
      <section className="w-full border-t border-outline-variant/40 bg-surface-container-lowest px-6 py-16 lg:px-12">
        <div className="mx-auto max-w-7xl space-y-8">
          <div className="flex items-center justify-between">
            <div>
              <span className="block font-mono text-xs uppercase tracking-widest text-secondary">
                Product Index
              </span>
              <h2 className="font-display text-2xl font-semibold text-on-surface sm:text-3xl">
                Current &amp; Upcoming Software
              </h2>
            </div>
          </div>

          {!hasResults ? (
            <div className="flex flex-col items-center justify-center space-y-4 rounded-lg border border-outline-variant/40 bg-surface-container p-12 text-center">
              <p className="text-base text-on-surface-variant">
                No products matched “{searchQuery}”.
              </p>
              <button
                type="button"
                onClick={() => {
                  setActiveFilter('all');
                  setSearchQuery('');
                }}
                className="rounded bg-primary px-4 py-2 font-mono text-xs font-medium text-on-primary transition-colors hover:bg-primary-container"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
              {filteredProducts.map((product) => {
                const Icon = product.id === 'neon' ? Wallet : ScanSearch;
                return (
                  <div
                    key={product.id}
                    className="group flex flex-col justify-between rounded-lg border border-outline-variant/40 bg-surface-container p-7 transition-colors hover:border-primary/60"
                  >
                    <div>
                      <div className="flex items-center justify-between pb-4 font-mono text-[11px]">
                        <span className="font-medium uppercase text-secondary">
                          {product.index}. {product.platform}
                        </span>
                        <span
                          className={
                            product.status === 'available'
                              ? 'font-medium text-primary'
                              : 'text-outline'
                          }
                        >
                          {product.status === 'available'
                            ? 'Available Now'
                            : 'In Development'}
                        </span>
                      </div>

                      <div className="mb-4">
                        <ProductPreview
                          src={product.previewImage}
                          alt={product.previewAlt ?? `${product.name} preview`}
                          label={product.name}
                          caption={`${product.platform} · ${product.distributionChannel}`}
                          allowExpand={false}
                        />
                      </div>

                      <div className="my-2 flex items-center gap-3">
                        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded bg-primary-container/20 text-primary">
                          <Icon className="h-5 w-5" />
                        </div>
                        <div>
                          <h3 className="font-display text-xl font-semibold text-on-surface transition-colors group-hover:text-primary">
                            {product.name}
                          </h3>
                          <span className="font-mono text-[11px] text-outline">
                            {product.domain}
                          </span>
                        </div>
                      </div>

                      <p className="my-4 text-sm leading-relaxed text-on-surface-variant">
                        {product.summary}
                      </p>

                      <div className="my-4 space-y-2 rounded border border-outline-variant/30 bg-surface-container-low p-3.5 font-mono text-[11px]">
                        <div className="flex justify-between text-outline">
                          <span>PLATFORM</span>
                          <span className="text-on-surface">
                            {product.platform}
                          </span>
                        </div>
                        <div className="flex justify-between text-outline">
                          <span>DISTRIBUTION</span>
                          <span className="text-secondary">
                            {product.distributionChannel}
                          </span>
                        </div>
                        <div className="flex justify-between text-outline">
                          <span>STATUS</span>
                          <span className="text-on-surface">
                            {product.statusLabel}
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="mt-auto flex flex-wrap items-center justify-between gap-3 border-t border-outline-variant/30 pt-4">
                      <button
                        type="button"
                        onClick={() => onNavigate(product.route)}
                        className="inline-flex items-center gap-1.5 font-mono text-xs font-medium uppercase text-primary transition-colors hover:text-on-surface"
                      >
                        <span>View Details</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </button>

                      {product.externalUrl ? (
                        <a
                          href={product.externalUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 font-mono text-xs text-on-surface-variant transition-colors hover:text-primary"
                        >
                          <span>Google Play</span>
                          <ExternalLink className="h-3.5 w-3.5" />
                        </a>
                      ) : (
                        <button
                          type="button"
                          onClick={() =>
                            onNavigate(
                              'contact',
                              undefined,
                              'photolens-updates'
                            )
                          }
                          className="font-mono text-xs text-on-surface-variant transition-colors hover:text-primary"
                        >
                          Follow Release
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}

              {showFutureCard && (
                <div className="flex flex-col justify-between rounded-lg border border-dashed border-outline-variant/70 bg-surface-container-low p-7">
                  <div>
                    <div className="flex items-center justify-between pb-4 font-mono text-[11px]">
                      <span className="font-medium uppercase text-outline">
                        03. Future Portfolio
                      </span>
                      <span className="text-outline">Exploratory</span>
                    </div>

                    <div className="mb-4">
                      <ProductPreview
                        alt="Future Diverge Inc. software product preview slot"
                        label="Upcoming Release Preview"
                        caption="Image preview slot ready for future Diverge Inc. products."
                      />
                    </div>

                    <div className="my-2 flex items-center gap-3">
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded bg-surface-container text-secondary">
                        <Compass className="h-5 w-5" />
                      </div>
                      <div>
                        <h3 className="font-display text-xl font-semibold text-on-surface">
                          Future Products
                        </h3>
                        <span className="font-mono text-[11px] text-outline">
                          Multi-Discipline Horizon
                        </span>
                      </div>
                    </div>

                    <p className="my-4 text-sm leading-relaxed text-on-surface-variant">
                      Neon and PhotoLens Forensics mark the start of Diverge Inc.’s product journey—not its outer boundary. Future products will emerge across productivity, data-driven tools, digital security, and intelligent systems as concepts mature.
                    </p>
                  </div>

                  <div className="mt-auto flex items-center justify-between border-t border-outline-variant/30 pt-4">
                    <span className="font-mono text-[11px] text-outline">
                      Open to collaboration
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        onNavigate('contact', undefined, 'collaboration')
                      }
                      className="inline-flex items-center gap-1 font-mono text-xs font-medium uppercase text-primary transition-colors hover:text-on-surface"
                    >
                      <span>Connect</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </section>

      {/* Portfolio Comparison Table (100% Factual) */}
      <section className="w-full bg-surface px-6 py-16 lg:px-12">
        <div className="mx-auto max-w-7xl space-y-8">
          <div>
            <span className="block font-mono text-xs uppercase tracking-widest text-secondary">
              Distribution Matrix
            </span>
            <h2 className="font-display text-2xl font-semibold text-on-surface sm:text-3xl">
              Current Portfolio Summary
            </h2>
          </div>

          <div className="overflow-x-auto rounded-lg border border-outline-variant/40 bg-surface-container">
            <table className="w-full text-left text-sm">
              <thead className="bg-surface-container-high font-mono text-xs uppercase text-outline">
                <tr>
                  <th className="px-6 py-3.5">Product</th>
                  <th className="px-6 py-3.5">Discipline</th>
                  <th className="px-6 py-3.5">Platform</th>
                  <th className="px-6 py-3.5">Distribution Channel</th>
                  <th className="px-6 py-3.5 text-right">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-outline-variant/30 font-mono text-xs text-on-surface-variant">
                {PRODUCTS.map((p) => (
                  <tr
                    key={p.id}
                    className="transition-colors hover:bg-surface-container-high/60"
                  >
                    <td className="px-6 py-4 font-semibold text-on-surface">
                      <button
                        type="button"
                        onClick={() => onNavigate(p.route)}
                        className="hover:text-primary"
                      >
                        {p.name}
                      </button>
                    </td>
                    <td className="px-6 py-4">{p.domain}</td>
                    <td className="px-6 py-4">{p.platform}</td>
                    <td className="px-6 py-4 text-secondary">
                      {p.distributionChannel}
                    </td>
                    <td className="px-6 py-4 text-right font-medium text-primary">
                      {p.statusLabel}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Areas of Future Product Exploration */}
      <section className="w-full border-t border-outline-variant/40 bg-surface-container-lowest px-6 py-16 lg:px-12">
        <div className="mx-auto max-w-7xl space-y-8">
          <div className="max-w-2xl space-y-2">
            <span className="block font-mono text-xs uppercase tracking-widest text-primary">
              Exploratory Horizon
            </span>
            <h2 className="font-display text-2xl font-semibold text-on-surface sm:text-3xl">
              Where Future Products May Emerge
            </h2>
            <p className="text-sm leading-relaxed text-on-surface-variant">
              Beyond our current applications, Diverge investigates emerging problem spaces where focused engineering and independent ownership can create durable tools.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {EXPLORATION_AREAS.slice(3).map((area) => (
              <div
                key={area.id}
                className="space-y-2 rounded-lg border border-outline-variant/40 bg-surface-container-low p-5"
              >
                <span className="font-mono text-[11px] text-primary">
                  {area.number}. {area.contextNote}
                </span>
                <h3 className="font-display text-base font-semibold text-on-surface">
                  {area.title}
                </h3>
                <p className="text-sm text-outline">{area.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Closing CTA */}
      <section className="w-full border-t border-outline-variant/40 bg-surface-container-low px-6 py-20 lg:px-12">
        <div className="mx-auto max-w-4xl space-y-6 text-center">
          <span className="font-mono text-xs font-medium uppercase tracking-widest text-primary">
            Product Feedback &amp; Inquiries
          </span>
          <h2 className="font-display text-3xl font-semibold tracking-tight text-on-surface sm:text-4xl text-balance">
            Have feedback on Neon or want updates on PhotoLens Forensics?
          </h2>
          <p className="mx-auto max-w-2xl text-base leading-relaxed text-on-surface-variant">
            We welcome thoughtful product feedback, release update requests, and collaboration discussions from individuals, professionals, and organizations.
          </p>
          <div className="flex flex-col items-center justify-center gap-4 pt-2 sm:flex-row">
            <button
              type="button"
              onClick={() => onNavigate('contact', undefined, 'product-support')}
              className="inline-flex w-full items-center justify-center gap-2 rounded bg-primary px-6 py-3.5 text-sm font-medium text-on-primary transition-colors hover:bg-primary-container sm:w-auto"
            >
              <span>Get in Touch</span>
              <ArrowRight className="h-4 w-4" />
            </button>
            <a
              href="https://play.google.com/store/apps/details?id=com.mpesaneon.app"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full items-center justify-center gap-2 rounded border border-outline-variant/60 bg-surface-container px-6 py-3.5 font-mono text-xs uppercase tracking-wider text-on-surface transition-colors hover:border-primary hover:text-primary sm:w-auto"
            >
              <span>Neon on Google Play</span>
              <ExternalLink className="h-4 w-4" />
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
