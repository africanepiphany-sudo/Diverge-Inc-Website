import {
  ArrowRight,
  BookOpen,
  Compass,
  ExternalLink,
  Layers,
  ScanSearch,
  Sparkles,
  Wallet,
} from 'lucide-react';
import {
  BRAND,
  CORE_PRINCIPLES,
  EXPLORATION_AREAS,
  LEAD_PERSPECTIVE,
  PERSPECTIVE_ARTICLES,
  PRODUCTS,
  TARGET_AUDIENCES,
} from '../data/divergeData';
import { ProductPreview } from '../components/ProductPreview';
import { InquiryTopic, PerspectiveArticle, RouteId } from '../types';

interface HomePageProps {
  onNavigate: (
    route: RouteId,
    sectionId?: string,
    topic?: InquiryTopic
  ) => void;
  onOpenArticle: (article: PerspectiveArticle) => void;
}

export function HomePage({ onNavigate, onOpenArticle }: HomePageProps) {
  const neon = PRODUCTS[0];
  const photolens = PRODUCTS[1];

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="flex w-full flex-col">
      {/* SECTION 1: HERO & ARCHITECTURAL DIVERGENCE VISUAL */}
      <section className="relative w-full overflow-hidden border-b border-outline-variant/40 bg-surface-container-lowest pt-16 pb-20 lg:pt-20">
        <div
          className="pointer-events-none absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              'linear-gradient(to right, var(--outline-variant) 1px, transparent 1px), linear-gradient(to bottom, var(--outline-variant) 1px, transparent 1px)',
            backgroundSize: '4rem 4rem',
          }}
        />
        <div className="pointer-events-none absolute -top-40 -right-40 h-96 w-96 rounded-full bg-primary-container/15 blur-3xl" />

        <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-12">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-8">
            {/* Left: Corporate Positioning Manifesto */}
            <div className="flex flex-col space-y-6 lg:col-span-7">
              <div className="flex flex-wrap items-center gap-3 font-mono text-xs text-outline">
                <span className="font-medium uppercase tracking-widest text-primary">
                  Independent Technology &amp; Innovation Company
                </span>
              </div>

              <h1
                className="max-w-2xl font-display font-semibold tracking-tight text-on-surface text-balance"
                style={{
                  fontSize: 'clamp(2.5rem, 4.5vw, 4.25rem)',
                  lineHeight: 1.05,
                }}
              >
                Engineering{' '}
                <span className="text-primary">different possibilities.</span>
              </h1>

              <p className="max-w-xl text-base leading-relaxed text-on-surface-variant sm:text-lg">
                Diverge Inc. explores emerging technological frontiers, builds proprietary software products, and develops practical digital solutions—starting with independent software today and expanding deliberately into what comes next.
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <button
                  type="button"
                  onClick={() => onNavigate('products')}
                  className="group inline-flex items-center justify-center gap-2 rounded bg-primary px-6 py-3.5 text-sm font-medium text-on-primary shadow-sm transition-colors duration-150 hover:bg-primary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                >
                  <span>Explore Our Products</span>
                  <ArrowRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-1" />
                </button>
                <button
                  type="button"
                  onClick={() => scrollToSection('philosophy')}
                  className="inline-flex items-center justify-center gap-2 rounded border border-outline-variant/60 bg-surface-container-low px-6 py-3.5 text-sm font-medium text-on-surface transition-colors duration-150 hover:border-primary hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                >
                  <BookOpen className="h-4 w-4" />
                  <span>Read Our Philosophy</span>
                </button>
              </div>

              <div className="flex flex-wrap items-center gap-4 border-t border-outline-variant/30 pt-6 font-mono text-xs text-outline">
                <span>Proprietary Software Products</span>
                <span aria-hidden="true">·</span>
                <span>Independent Intellectual Property</span>
                <span aria-hidden="true">·</span>
                <span>Multi-Discipline Exploration</span>
              </div>
            </div>

            {/* Right: Architectural Divergence Vector Graphic */}
            <div className="relative flex items-center justify-center lg:col-span-5">
              <div className="relative flex aspect-square w-full max-w-md flex-col justify-between overflow-hidden rounded-lg border border-outline-variant/40 bg-surface-container-low p-6 shadow-xl">
                <div className="flex items-center justify-between border-b border-outline-variant/30 pb-3 font-mono text-[11px] text-outline">
                  <span className="uppercase tracking-widest">
                    Diverge Architecture
                  </span>
                  <span className="font-medium text-primary">
                    Foundation to Frontier
                  </span>
                </div>

                <div className="relative flex w-full flex-1 items-center justify-center py-4">
                  <svg
                    className="h-full w-full text-outline-variant"
                    fill="none"
                    viewBox="0 0 320 300"
                    xmlns="http://www.w3.org/2000/svg"
                    aria-label="Conceptual architectural diagram showing software product foundation diverging into multiple future technological disciplines"
                  >
                    {/* Subtle coordinate rings */}
                    <circle
                      cx="160"
                      cy="150"
                      r="118"
                      stroke="currentColor"
                      strokeDasharray="3 4"
                      strokeOpacity="0.45"
                    />
                    <circle
                      cx="160"
                      cy="150"
                      r="74"
                      stroke="currentColor"
                      strokeDasharray="2 4"
                      strokeOpacity="0.55"
                    />

                    {/* Conventional linear line (muted) */}
                    <line
                      x1="44"
                      y1="215"
                      x2="276"
                      y2="215"
                      stroke="currentColor"
                      strokeDasharray="4 4"
                      strokeWidth="1.2"
                    />
                    <text
                      x="276"
                      y="232"
                      textAnchor="end"
                      className="fill-outline font-mono"
                      fontSize="8.5"
                    >
                      CONVENTIONAL PATH
                    </text>

                    {/* Divergent trajectories */}
                    <path
                      d="M48 215 C115 215, 130 150, 160 150 C192 150, 212 95, 268 72"
                      className="stroke-primary"
                      strokeWidth="2"
                    />
                    <path
                      d="M160 150 C196 150, 224 134, 272 134"
                      stroke="#8083ff"
                      strokeWidth="1.5"
                    />
                    <path
                      d="M160 150 C190 150, 214 176, 264 186"
                      className="stroke-secondary"
                      strokeWidth="1.4"
                      strokeDasharray="4 2"
                    />
                    <path
                      d="M160 150 C166 112, 186 72, 220 44"
                      className="stroke-primary/70"
                      strokeWidth="1.3"
                      strokeDasharray="3 3"
                    />

                    {/* Nodes */}
                    <circle
                      cx="48"
                      cy="215"
                      r="5"
                      className="fill-surface-container stroke-outline"
                      strokeWidth="1.5"
                    />
                    <circle
                      cx="160"
                      cy="150"
                      r="8"
                      className="fill-primary stroke-on-primary"
                      strokeWidth="2"
                    />
                    <circle cx="268" cy="72" r="5" className="fill-primary" />
                    <circle cx="272" cy="134" r="4.5" fill="#8083ff" />
                    <circle cx="264" cy="186" r="4" className="fill-secondary" />
                    <circle cx="220" cy="44" r="4" className="fill-primary/80" />

                    {/* Labels */}
                    <text
                      x="160"
                      y="174"
                      textAnchor="middle"
                      className="fill-on-surface font-mono font-medium"
                      fontSize="9"
                    >
                      SOFTWARE FOUNDATION
                    </text>
                    <text
                      x="268"
                      y="60"
                      textAnchor="end"
                      className="fill-primary font-mono"
                      fontSize="8.5"
                    >
                      NEW FRONTIERS
                    </text>
                    <text
                      x="272"
                      y="124"
                      textAnchor="end"
                      className="fill-on-surface-variant font-mono"
                      fontSize="8.5"
                    >
                      PROPRIETARY IP
                    </text>
                    <text
                      x="264"
                      y="176"
                      textAnchor="end"
                      className="fill-outline font-mono"
                      fontSize="8.5"
                    >
                      FUTURE PRODUCTS
                    </text>
                  </svg>
                </div>

                <div className="flex items-center justify-between rounded border border-outline-variant/40 bg-surface-container p-3 font-mono text-[11px]">
                  <span className="text-on-surface-variant">
                    FOCUS: INDEPENDENT PRODUCTS
                  </span>
                  <span className="font-medium text-primary">
                    BUILT TO EVOLVE
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Grounded Corporate Foundation Bar */}
          <div className="mt-16 grid grid-cols-1 divide-y divide-outline-variant/30 rounded-lg border border-outline-variant/40 bg-surface-container-low sm:grid-cols-2 md:grid-cols-4 md:divide-x md:divide-y-0">
            <div className="space-y-1 p-5">
              <div className="font-mono text-[11px] uppercase tracking-wider text-outline">
                Present Foundation
              </div>
              <div className="font-display text-lg font-semibold text-on-surface">
                Proprietary Software
              </div>
              <p className="text-xs text-on-surface-variant">
                Independently conceived, built, and owned products.
              </p>
            </div>
            <div className="space-y-1 p-5">
              <div className="font-mono text-[11px] uppercase tracking-wider text-outline">
                Live on Android
              </div>
              <div className="font-display text-lg font-semibold text-primary">
                Neon
              </div>
              <p className="text-xs text-on-surface-variant">
                Budgeting &amp; financial management on Google Play.
              </p>
            </div>
            <div className="space-y-1 p-5">
              <div className="font-mono text-[11px] uppercase tracking-wider text-outline">
                In Development
              </div>
              <div className="font-display text-lg font-semibold text-on-surface">
                PhotoLens Forensics
              </div>
              <p className="text-xs text-on-surface-variant">
                Windows digital image forensics · Microsoft Store planned.
              </p>
            </div>
            <div className="space-y-1 p-5">
              <div className="font-mono text-[11px] uppercase tracking-wider text-outline">
                Long-Term Horizon
              </div>
              <div className="font-display text-lg font-semibold text-on-surface">
                Multi-Discipline R&amp;D
              </div>
              <p className="text-xs text-on-surface-variant">
                Expanding into emerging technological fields over time.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: COMPANY PHILOSOPHY, MISSION & VISION */}
      <section
        id="philosophy"
        className="relative w-full border-b border-outline-variant/40 bg-surface py-24"
      >
        <div className="mx-auto max-w-7xl px-6 lg:px-12">
          <div className="mb-12 flex flex-wrap items-center justify-between gap-4 border-b border-outline-variant/40 pb-6">
            <span className="font-mono text-xs font-medium uppercase tracking-widest text-primary">
              01. Corporate Philosophy
            </span>
            <span className="font-mono text-[11px] text-outline">
              Why the Name Diverge
            </span>
          </div>

          <div className="grid grid-cols-1 items-baseline gap-12 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <blockquote className="font-display text-2xl font-medium leading-tight tracking-tight text-on-surface sm:text-4xl text-balance">
                “{BRAND.philosophyQuote}”
              </blockquote>
              <p className="mt-6 max-w-2xl text-base leading-relaxed text-on-surface-variant">
                The word <em>Diverge</em> reflects a deliberate mindset: challenging inherited assumptions, asking whether existing approaches are truly the best ones, and having the discipline to explore alternatives that lead to genuinely better tools.
              </p>
            </div>

            <div className="space-y-4 rounded-lg border border-outline-variant/40 bg-surface-container-low p-6 lg:col-span-4">
              <div className="font-mono text-[11px] uppercase tracking-wider text-primary">
                Independent Positioning
              </div>
              <h3 className="font-display text-xl font-semibold text-on-surface">
                Beyond a Single Category
              </h3>
              <p className="text-sm leading-relaxed text-on-surface-variant">
                Diverge is not a conventional agency or a single-app publisher. Our software products establish a grounded operational foundation while our architecture accommodates years of broader technological growth.
              </p>
              <button
                type="button"
                onClick={() => onNavigate('about')}
                className="inline-flex items-center gap-1.5 pt-1 font-mono text-xs font-medium text-primary transition-colors hover:text-secondary"
              >
                <span>About Diverge Inc.</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          <div className="mt-16 grid grid-cols-1 gap-8 border-t border-outline-variant/30 pt-12 md:grid-cols-2">
            <div className="space-y-3 rounded-lg border border-outline-variant/40 bg-surface-container-low p-8">
              <div className="font-mono text-xs uppercase tracking-wider text-primary">
                Mission
              </div>
              <h3 className="font-display text-2xl font-medium text-on-surface">
                Purpose That Scales With Us
              </h3>
              <p className="text-sm leading-relaxed text-on-surface-variant sm:text-base">
                {BRAND.mission}
              </p>
            </div>

            <div className="space-y-3 rounded-lg border border-outline-variant/40 bg-surface-container-low p-8">
              <div className="font-mono text-xs uppercase tracking-wider text-secondary">
                Vision
              </div>
              <h3 className="font-display text-2xl font-medium text-on-surface">
                Enduring Independent Relevance
              </h3>
              <p className="text-sm leading-relaxed text-on-surface-variant sm:text-base">
                {BRAND.vision}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: CURRENT PRODUCT PORTFOLIO */}
      <section
        id="products"
        className="w-full border-b border-outline-variant/40 bg-surface-container-lowest py-24"
      >
        <div className="mx-auto max-w-7xl px-6 lg:px-12">
          <div className="mb-12 flex flex-col justify-between gap-6 border-b border-outline-variant/40 pb-8 md:flex-row md:items-end">
            <div>
              <span className="font-mono text-xs font-medium uppercase tracking-widest text-primary">
                02. Current Product Portfolio
              </span>
              <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-on-surface sm:text-4xl">
                Independent Software Products
              </h2>
            </div>
            <p className="max-w-md text-sm text-outline">
              Owned and developed by Diverge Inc. These products represent the beginning of our portfolio—not the limits of our ambition.
            </p>
          </div>

          <div className="space-y-10">
            {/* PRODUCT 1: NEON */}
            <div className="grid grid-cols-1 items-center gap-8 rounded-lg border border-outline-variant/40 bg-surface-container-low p-6 sm:p-8 lg:grid-cols-12">
              <div className="space-y-5 lg:col-span-7">
                <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-outline">
                  <span className="font-medium uppercase text-primary">
                    {neon.statusLabel}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{neon.domain}</span>
                </div>
                <h3 className="font-display text-3xl font-semibold tracking-tight text-on-surface">
                  {neon.name}
                </h3>
                <p className="text-sm leading-relaxed text-on-surface-variant sm:text-base">
                  {neon.summary}
                </p>

                <div className="grid grid-cols-1 gap-4 border-t border-outline-variant/30 pt-4 sm:grid-cols-3">
                  <div>
                    <span className="block font-mono text-[11px] uppercase text-outline">
                      Platform
                    </span>
                    <span className="font-display text-base font-semibold text-on-surface">
                      {neon.platform}
                    </span>
                  </div>
                  <div>
                    <span className="block font-mono text-[11px] uppercase text-outline">
                      Distribution
                    </span>
                    <span className="font-display text-base font-semibold text-primary">
                      {neon.distributionChannel}
                    </span>
                  </div>
                  <div>
                    <span className="block font-mono text-[11px] uppercase text-outline">
                      Focus
                    </span>
                    <span className="font-display text-base font-semibold text-on-surface">
                      Budgeting &amp; Finance
                    </span>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-4 pt-2">
                  <a
                    href={neon.externalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded bg-primary px-5 py-2.5 text-sm font-medium text-on-primary transition-colors hover:bg-primary-container"
                  >
                    <span>{neon.externalCtaLabel}</span>
                    <ExternalLink className="h-4 w-4" />
                  </a>
                  <button
                    type="button"
                    onClick={() => onNavigate('neon')}
                    className="inline-flex items-center gap-2 rounded border border-outline-variant/60 bg-surface-container px-5 py-2.5 text-sm font-medium text-on-surface transition-colors hover:border-primary hover:text-primary"
                  >
                    <span>Product Overview</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </div>

              <div className="space-y-5 rounded-lg border border-outline-variant/40 bg-surface-container-lowest p-5 lg:col-span-5">
                <div className="flex items-center justify-between border-b border-outline-variant/30 pb-3 font-mono text-[11px] text-outline">
                  <span className="flex items-center gap-2 text-on-surface">
                    <Wallet className="h-4 w-4 text-primary" />
                    <span>NEON · ANDROID</span>
                  </span>
                  <span className="text-primary">PUBLISHED</span>
                </div>
                <ProductPreview
                  src={neon.previewImage}
                  alt={neon.previewAlt ?? `${neon.name} preview`}
                  label={neon.name}
                  caption={`${neon.platform} · ${neon.distributionChannel}`}
                />
                <ul className="space-y-2.5 text-sm text-on-surface-variant">
                  {neon.focusPoints.map((point, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <span className="mt-0.5 font-mono text-xs font-semibold text-primary tabular-nums">
                        0{idx + 1}.
                      </span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* PRODUCT 2: PHOTOLENS FORENSICS */}
            <div className="grid grid-cols-1 items-center gap-8 rounded-lg border border-outline-variant/40 bg-surface-container-low p-6 sm:p-8 lg:grid-cols-12">
              <div className="order-2 space-y-5 rounded-lg border border-outline-variant/40 bg-surface-container-lowest p-5 lg:order-1 lg:col-span-5">
                <div className="flex items-center justify-between border-b border-outline-variant/30 pb-3 font-mono text-[11px] text-outline">
                  <span className="flex items-center gap-2 text-on-surface">
                    <ScanSearch className="h-4 w-4 text-primary" />
                    <span>PHOTOLENS FORENSICS · WINDOWS</span>
                  </span>
                  <span className="text-secondary">IN DEVELOPMENT</span>
                </div>
                <ProductPreview
                  src={photolens.previewImage}
                  alt={photolens.previewAlt ?? `${photolens.name} preview`}
                  label={photolens.name}
                  caption={`${photolens.platform} · ${photolens.distributionChannel}`}
                />
                <ul className="space-y-2.5 text-sm text-on-surface-variant">
                  {photolens.focusPoints.map((point, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <span className="mt-0.5 font-mono text-xs font-semibold text-secondary tabular-nums">
                        0{idx + 1}.
                      </span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="order-1 space-y-5 lg:order-2 lg:col-span-7">
                <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-outline">
                  <span className="font-medium uppercase text-secondary">
                    {photolens.statusLabel}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{photolens.domain}</span>
                </div>
                <h3 className="font-display text-3xl font-semibold tracking-tight text-on-surface">
                  {photolens.name}
                </h3>
                <p className="text-sm leading-relaxed text-on-surface-variant sm:text-base">
                  {photolens.summary}
                </p>

                <div className="grid grid-cols-1 gap-4 border-t border-outline-variant/30 pt-4 sm:grid-cols-3">
                  <div>
                    <span className="block font-mono text-[11px] uppercase text-outline">
                      Platform
                    </span>
                    <span className="font-display text-base font-semibold text-on-surface">
                      {photolens.platform}
                    </span>
                  </div>
                  <div>
                    <span className="block font-mono text-[11px] uppercase text-outline">
                      Intended Channel
                    </span>
                    <span className="font-display text-base font-semibold text-secondary">
                      Microsoft Store
                    </span>
                  </div>
                  <div>
                    <span className="block font-mono text-[11px] uppercase text-outline">
                      Release Status
                    </span>
                    <span className="font-display text-base font-semibold text-on-surface">
                      Upcoming
                    </span>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-4 pt-2">
                  <button
                    type="button"
                    onClick={() => onNavigate('photolens')}
                    className="inline-flex items-center gap-2 rounded bg-primary px-5 py-2.5 text-sm font-medium text-on-primary transition-colors hover:bg-primary-container"
                  >
                    <span>View Development Overview</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      onNavigate('contact', undefined, 'photolens-updates')
                    }
                    className="rounded border border-outline-variant/60 bg-surface-container px-5 py-2.5 text-sm font-medium text-on-surface transition-colors hover:border-primary hover:text-primary"
                  >
                    Request Release Updates
                  </button>
                </div>
              </div>
            </div>

            {/* FUTURE PRODUCTS HORIZON */}
            <div className="grid grid-cols-1 items-center gap-8 rounded-lg border border-outline-variant/40 bg-surface-container p-6 sm:p-8 lg:grid-cols-12">
              <div className="space-y-3 lg:col-span-7">
                <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-primary">
                  <Layers className="h-4 w-4" />
                  <span>Future Products &amp; Evolving Portfolio</span>
                </div>
                <h3 className="font-display text-2xl font-semibold text-on-surface">
                  The start of our product journey, not its boundary.
                </h3>
                <p className="text-sm leading-relaxed text-on-surface-variant">
                  As Diverge Inc. grows, our product portfolio is designed to expand across industries and technological disciplines—guided by curiosity, engineering rigor, and practical value.
                </p>
                <div className="pt-2">
                  <button
                    type="button"
                    onClick={() => onNavigate('products')}
                    className="inline-flex shrink-0 items-center gap-2 rounded border border-outline-variant/60 bg-surface-container-low px-5 py-3 font-mono text-xs font-medium uppercase tracking-wider text-on-surface transition-colors hover:border-primary hover:text-primary"
                  >
                    <span>View Full Portfolio</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
              <div className="lg:col-span-5">
                <ProductPreview
                  alt="Future Diverge Inc. software products preview slot"
                  label="Future Product Preview"
                  caption="Reserved preview stage for upcoming Diverge Inc. software products."
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4: WHAT DIVERGE STANDS FOR (6 CORE PRINCIPLES) */}
      <section className="w-full border-b border-outline-variant/40 bg-surface py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-12">
          <div className="mb-12 flex flex-col justify-between gap-6 border-b border-outline-variant/40 pb-8 md:flex-row md:items-end">
            <div>
              <span className="font-mono text-xs font-medium uppercase tracking-widest text-primary">
                03. Core Principles
              </span>
              <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-on-surface sm:text-4xl">
                What Diverge Stands For
              </h2>
            </div>
            <p className="max-w-md text-sm text-outline">
              Six enduring principles shape how we choose problems, write software, build intellectual property, and evolve as a company.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {CORE_PRINCIPLES.map((principle) => (
              <div
                key={principle.number}
                className="flex flex-col justify-between space-y-4 rounded-lg border border-outline-variant/40 bg-surface-container-low p-7 transition-colors hover:border-primary/50"
              >
                <div className="space-y-3">
                  <span className="font-mono text-xs font-semibold text-primary tabular-nums">
                    {principle.number}.
                  </span>
                  <h3 className="font-display text-xl font-semibold text-on-surface">
                    {principle.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-on-surface-variant">
                    {principle.summary}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 5: AREAS OF INTEREST & FUTURE EXPLORATION */}
      <section
        id="exploration"
        className="w-full border-b border-outline-variant/40 bg-surface-container-lowest py-24"
      >
        <div className="mx-auto max-w-7xl px-6 lg:px-12">
          <div className="mb-12 flex flex-col justify-between gap-6 border-b border-outline-variant/40 pb-8 md:flex-row md:items-end">
            <div>
              <span className="font-mono text-xs font-medium uppercase tracking-widest text-primary">
                04. Areas of Interest &amp; Exploration
              </span>
              <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-on-surface sm:text-4xl text-balance">
                Disciplines We Study and Explore
              </h2>
            </div>
            <p className="max-w-md text-sm text-outline">
              The fields below reflect our active product foundation alongside broader technological areas of interest and future exploration—not established client service divisions.
            </p>
          </div>

          <div className="overflow-hidden rounded-lg border border-outline-variant/50 bg-surface-container-low">
            <div className="hidden grid-cols-12 border-b border-outline-variant/40 bg-surface-container p-4 font-mono text-xs uppercase text-outline md:grid">
              <div className="col-span-4">Discipline</div>
              <div className="col-span-5">Scope of Exploration</div>
              <div className="col-span-3 text-right">Current Status</div>
            </div>

            {EXPLORATION_AREAS.map((area, idx) => (
              <div
                key={area.id}
                className={`grid grid-cols-1 items-start gap-3 p-6 transition-colors hover:bg-surface-container/60 md:grid-cols-12 md:items-center md:gap-4 ${
                  idx < EXPLORATION_AREAS.length - 1
                    ? 'border-b border-outline-variant/30'
                    : ''
                }`}
              >
                <div className="flex items-baseline gap-3 md:col-span-4">
                  <span className="font-mono text-xs text-primary tabular-nums">
                    {area.number}.
                  </span>
                  <h3 className="font-display text-base font-semibold text-on-surface">
                    {area.title}
                  </h3>
                </div>
                <p className="text-sm leading-relaxed text-on-surface-variant md:col-span-5">
                  {area.description}
                </p>
                <div className="font-mono text-[11px] text-outline md:col-span-3 md:text-right">
                  {area.contextNote}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 6: PERSPECTIVES & WHO WE ENGAGE WITH */}
      <section className="w-full border-b border-outline-variant/40 bg-surface py-24">
        <div className="mx-auto max-w-7xl space-y-20 px-6 lg:px-12">
          {/* Perspectives Preview */}
          <div>
            <div className="mb-10 flex flex-col justify-between gap-6 border-b border-outline-variant/40 pb-6 md:flex-row md:items-end">
              <div>
                <span className="font-mono text-xs font-medium uppercase tracking-widest text-primary">
                  05. Perspectives
                </span>
                <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-on-surface sm:text-4xl">
                  Company Notes &amp; Thinking
                </h2>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('perspectives')}
                className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-primary transition-colors hover:text-secondary"
              >
                <span>View All Perspectives</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>

            <div className="divide-y divide-outline-variant/30">
              {[LEAD_PERSPECTIVE, PERSPECTIVE_ARTICLES[0], PERSPECTIVE_ARTICLES[1]].map(
                (article) => (
                  <article
                    key={article.id}
                    className="group -mx-4 flex flex-col justify-between gap-4 rounded px-4 py-7 transition-colors hover:bg-surface-container-low/60 lg:flex-row lg:items-center"
                  >
                    <div className="space-y-2 lg:max-w-2xl">
                      <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] text-outline">
                        <span className="font-medium text-primary">
                          {article.code}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{article.readTime}</span>
                      </div>
                      <h3 className="font-display text-xl font-semibold text-on-surface transition-colors group-hover:text-primary">
                        <button
                          type="button"
                          onClick={() => onOpenArticle(article)}
                          className="rounded text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                        >
                          {article.title}
                        </button>
                      </h3>
                      <p className="text-sm leading-relaxed text-on-surface-variant">
                        {article.summary}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => onOpenArticle(article)}
                      className="inline-flex shrink-0 items-center gap-1.5 self-start font-mono text-xs font-medium text-primary transition-colors hover:text-secondary lg:self-center"
                    >
                      <span>Read Note</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </article>
                )
              )}
            </div>
          </div>

          {/* Audiences Grid */}
          <div>
            <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <div>
                <span className="font-mono text-xs font-medium uppercase tracking-widest text-secondary">
                  06. Engagement
                </span>
                <h2 className="mt-2 font-display text-2xl font-semibold tracking-tight text-on-surface sm:text-3xl">
                  Built for Users, Builders, and Partners
                </h2>
              </div>
              <span className="font-mono text-xs text-outline">
                Clear communication for every stakeholder
              </span>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {TARGET_AUDIENCES.map((aud) => (
                <div
                  key={aud.title}
                  className="flex flex-col justify-between space-y-5 rounded-lg border border-outline-variant/40 bg-surface-container-low p-6"
                >
                  <div className="space-y-2">
                    <h3 className="font-display text-lg font-semibold text-on-surface">
                      {aud.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-on-surface-variant">
                      {aud.description}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      onNavigate(aud.targetRoute, undefined, aud.inquiryTopic)
                    }
                    className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-primary transition-colors hover:text-secondary"
                  >
                    <span>{aud.actionLabel}</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 7: CLOSING CTA */}
      <section className="relative w-full overflow-hidden bg-surface-container-lowest py-24">
        <div
          className="pointer-events-none absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              'radial-gradient(var(--primary-container) 1px, transparent 1px)',
            backgroundSize: '2rem 2rem',
          }}
        />
        <div className="relative z-10 mx-auto flex max-w-4xl flex-col items-center px-6 text-center lg:px-12">
          <div className="mb-4 flex items-center gap-2 font-mono text-xs font-medium uppercase tracking-widest text-primary">
            <Compass className="h-4 w-4" />
            <span>Diverge Inc.</span>
          </div>
          <h2
            className="max-w-3xl font-display font-semibold leading-tight tracking-tight text-on-surface text-balance"
            style={{ fontSize: 'clamp(2rem, 3.8vw, 3.25rem)' }}
          >
            Interested in our products, direction, or future collaborations?
          </h2>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-on-surface-variant sm:text-lg">
            Whether you use Neon, want updates on PhotoLens Forensics, or wish to discuss technology and collaboration with Diverge Inc., we welcome thoughtful conversations.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="inline-flex items-center gap-2 rounded bg-primary px-7 py-3.5 text-sm font-medium text-on-primary shadow-md transition-colors hover:bg-primary-container"
            >
              <span>Contact Diverge Inc.</span>
              <ArrowRight className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate('products')}
              className="inline-flex items-center gap-2 rounded border border-outline-variant/60 bg-surface-container px-7 py-3.5 text-sm font-medium text-on-surface transition-colors hover:border-primary hover:text-primary"
            >
              <Sparkles className="h-4 w-4" />
              <span>Explore Product Portfolio</span>
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
