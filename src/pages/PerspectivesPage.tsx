import { FormEvent, useMemo, useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Mail,
  Search,
} from 'lucide-react';
import {
  LEAD_PERSPECTIVE,
  PERSPECTIVE_ARTICLES,
} from '../data/divergeData';
import { PerspectiveArticle, PerspectiveCategory } from '../types';

interface PerspectivesPageProps {
  onOpenArticle: (article: PerspectiveArticle) => void;
  onNotify: (msg: string) => void;
}

const CATEGORY_TABS: { id: PerspectiveCategory; label: string }[] = [
  { id: 'all', label: 'All Notes' },
  { id: 'philosophy', label: 'Philosophy' },
  { id: 'products', label: 'Product Focus' },
  { id: 'exploration', label: 'Exploration' },
];

export function PerspectivesPage({
  onOpenArticle,
  onNotify,
}: PerspectivesPageProps) {
  const [activeCategory, setActiveCategory] =
    useState<PerspectiveCategory>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [email, setEmail] = useState('');
  const [emailError, setEmailError] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const q = searchQuery.trim().toLowerCase();

  const matchesLead = useMemo(() => {
    const categoryMatch =
      activeCategory === 'all' ||
      LEAD_PERSPECTIVE.category === activeCategory;
    const queryMatch =
      !q ||
      LEAD_PERSPECTIVE.title.toLowerCase().includes(q) ||
      LEAD_PERSPECTIVE.summary.toLowerCase().includes(q) ||
      LEAD_PERSPECTIVE.categoryLabel.toLowerCase().includes(q);
    return categoryMatch && queryMatch;
  }, [activeCategory, q]);

  const filteredArticles = useMemo(() => {
    return PERSPECTIVE_ARTICLES.filter((article) => {
      const categoryMatch =
        activeCategory === 'all' || article.category === activeCategory;
      const queryMatch =
        !q ||
        article.title.toLowerCase().includes(q) ||
        article.summary.toLowerCase().includes(q) ||
        article.categoryLabel.toLowerCase().includes(q);
      return categoryMatch && queryMatch;
    });
  }, [activeCategory, q]);

  const hasResults = matchesLead || filteredArticles.length > 0;

  const handleSubscribe = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!trimmed || !emailRegex.test(trimmed)) {
      setEmailError('Please enter a valid email address.');
      return;
    }
    setEmailError('');
    setSubscribed(true);
    setEmail('');
    onNotify('Update preference recorded. Connect a mailing backend to deliver releases.');
  };

  return (
    <div className="flex w-full flex-col">
      {/* Top Context Strip */}
      <div className="w-full border-b border-outline-variant/40 bg-surface-container-lowest px-6 py-2.5 text-on-surface-variant lg:px-12">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 font-mono text-[11px] text-outline">
          <div className="flex flex-wrap items-center gap-3">
            <span className="font-medium text-primary">
              Diverge Perspectives
            </span>
            <span aria-hidden="true">·</span>
            <span>Company Philosophy, Product Notes &amp; Exploration</span>
          </div>
          <span>{1 + PERSPECTIVE_ARTICLES.length} Published Notes</span>
        </div>
      </div>

      {/* Masthead & Filters */}
      <section className="w-full bg-surface px-6 pt-12 pb-14 lg:px-12">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-3xl space-y-4">
            <div className="inline-flex items-center gap-2 font-mono text-xs font-medium uppercase tracking-wider text-primary">
              <BookOpen className="h-4 w-4" />
              <span>Perspectives &amp; Company Notes</span>
            </div>
            <h1
              className="font-display font-semibold leading-tight tracking-tight text-on-surface text-balance"
              style={{ fontSize: 'clamp(2.25rem, 3.8vw, 3.5rem)' }}
            >
              Thinking clearly about products, engineering, and{' '}
              <span className="text-primary">what comes next.</span>
            </h1>
            <p className="text-base leading-relaxed text-on-surface-variant sm:text-lg">
              Short essays and company notes outlining Diverge Inc.’s philosophy, the motivation behind our software products, and how we approach emerging technological disciplines.
            </p>
          </div>

          {/* Filter & Search Bar */}
          <div className="mt-10 flex flex-col items-stretch justify-between gap-4 rounded-lg border border-outline-variant/40 bg-surface-container-low p-3 md:flex-row md:items-center">
            <div
              className="flex items-center gap-1 overflow-x-auto pb-1 md:pb-0"
              role="tablist"
              aria-label="Filter perspectives by category"
            >
              {CATEGORY_TABS.map((tab) => {
                const active = activeCategory === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveCategory(tab.id)}
                    className={`shrink-0 whitespace-nowrap rounded px-3.5 py-2 font-mono text-xs transition-colors ${
                      active
                        ? 'bg-primary font-medium text-on-primary'
                        : 'text-on-surface-variant hover:bg-surface-container hover:text-on-surface'
                    }`}
                  >
                    {tab.label}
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
                placeholder="Search notes, topics..."
                aria-label="Search Diverge perspectives"
                className="w-full rounded border border-outline-variant/40 bg-surface-container-lowest py-2 pl-9 pr-3 text-sm text-on-surface placeholder:text-outline focus:border-primary focus:outline-none"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Main Articles & Featured Note */}
      <section className="w-full border-t border-outline-variant/40 bg-surface-container-lowest px-6 py-16 lg:px-12">
        <div className="mx-auto max-w-7xl space-y-12">
          {!hasResults ? (
            <div className="flex flex-col items-center justify-center space-y-4 rounded-lg border border-outline-variant/40 bg-surface-container p-12 text-center">
              <p className="text-base text-on-surface-variant">
                No perspectives matched “{searchQuery}”.
              </p>
              <button
                type="button"
                onClick={() => {
                  setActiveCategory('all');
                  setSearchQuery('');
                }}
                className="rounded bg-primary px-4 py-2 font-mono text-xs font-medium text-on-primary transition-colors hover:bg-primary-container"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <>
              {/* Featured Lead Perspective */}
              {matchesLead && (
                <article className="grid grid-cols-1 items-center gap-8 rounded-lg border border-outline-variant/40 bg-surface-container p-8 lg:grid-cols-12 lg:p-10">
                  <div className="space-y-5 lg:col-span-7">
                    <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-outline">
                      <span className="font-medium text-primary">
                        {LEAD_PERSPECTIVE.code}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{LEAD_PERSPECTIVE.readTime}</span>
                    </div>

                    <h2 className="font-display text-2xl font-semibold leading-tight text-on-surface sm:text-3xl text-balance">
                      {LEAD_PERSPECTIVE.title}
                    </h2>

                    <p className="text-base leading-relaxed text-on-surface-variant">
                      {LEAD_PERSPECTIVE.summary}
                    </p>

                    <div className="pt-1">
                      <button
                        type="button"
                        onClick={() => onOpenArticle(LEAD_PERSPECTIVE)}
                        className="inline-flex items-center gap-2 rounded bg-primary px-5 py-3 text-sm font-medium text-on-primary transition-colors hover:bg-primary-container"
                      >
                        <span>Read Full Note</span>
                        <ArrowRight className="h-4 w-4" />
                      </button>
                    </div>
                  </div>

                  {/* Conceptual Divergence Vector Graphic */}
                  <div className="lg:col-span-5">
                    <div className="rounded-lg border border-outline-variant/30 bg-surface-container-low p-5">
                      <svg
                        viewBox="0 0 380 210"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                        className="h-auto w-full"
                        role="img"
                        aria-label="Conceptual illustration of divergent thinking and exploration"
                      >
                        <rect
                          x="1"
                          y="1"
                          width="378"
                          height="208"
                          rx="4"
                          className="fill-surface-container-lowest stroke-outline-variant/30"
                        />
                        {/* Baseline conventional path */}
                        <path
                          d="M36 140H344"
                          className="stroke-outline-variant/50"
                          strokeWidth="1.5"
                          strokeDasharray="5 5"
                        />
                        {/* Divergent trajectories */}
                        <path
                          d="M36 140C106 140 132 140 170 110C214 75 256 54 334 46"
                          className="stroke-primary"
                          strokeWidth="2.4"
                          strokeLinecap="round"
                        />
                        <path
                          d="M170 110C212 96 258 94 334 94"
                          className="stroke-secondary"
                          strokeWidth="1.8"
                          strokeLinecap="round"
                        />
                        <path
                          d="M170 110C214 134 258 158 334 166"
                          className="stroke-outline"
                          strokeWidth="1.4"
                          strokeLinecap="round"
                        />
                        <circle cx="170" cy="110" r="5" className="fill-primary" />
                        <circle cx="334" cy="46" r="4" className="fill-primary" />
                        <circle
                          cx="334"
                          cy="94"
                          r="3.5"
                          className="fill-secondary"
                        />
                        <circle cx="334" cy="166" r="3" className="fill-outline" />
                        <text
                          x="36"
                          y="188"
                          className="fill-outline font-mono text-[10px]"
                        >
                          INDEPENDENT INQUIRY · MULTI-DISCIPLINE HORIZON
                        </text>
                      </svg>
                    </div>
                  </div>
                </article>
              )}

              {/* Filtered Perspectives Grid */}
              {filteredArticles.length > 0 && (
                <div className="space-y-6">
                  <div>
                    <span className="block font-mono text-xs uppercase tracking-widest text-secondary">
                      Notes Archive
                    </span>
                    <h2 className="font-display text-2xl font-semibold text-on-surface">
                      Product, Engineering &amp; Exploration Notes
                    </h2>
                  </div>

                  <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                    {filteredArticles.map((article) => (
                      <article
                        key={article.id}
                        className="group flex flex-col justify-between rounded-lg border border-outline-variant/40 bg-surface-container p-7 transition-colors hover:border-primary/60"
                      >
                        <div className="space-y-3">
                          <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] text-outline">
                            <span className="font-medium text-secondary">
                              {article.code}
                            </span>
                            <span>{article.readTime}</span>
                          </div>

                          <h3 className="font-display text-xl font-semibold leading-snug text-on-surface transition-colors group-hover:text-primary">
                            {article.title}
                          </h3>

                          <p className="text-sm leading-relaxed text-on-surface-variant">
                            {article.summary}
                          </p>
                        </div>

                        <div className="mt-6 flex items-center justify-between border-t border-outline-variant/30 pt-4">
                          <span className="font-mono text-[11px] text-outline">
                            {article.categoryLabel}
                          </span>
                          <button
                            type="button"
                            onClick={() => onOpenArticle(article)}
                            className="inline-flex items-center gap-1.5 font-mono text-xs font-medium uppercase text-primary transition-colors hover:text-on-surface"
                          >
                            <span>Read Note</span>
                            <ArrowRight className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </article>
                    ))}
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      </section>

      {/* Release & Perspectives Updates Section */}
      <section className="w-full border-t border-outline-variant/40 bg-surface-container-low px-6 py-16 lg:px-12">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 lg:grid-cols-12">
          <div className="space-y-3 lg:col-span-6">
            <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-primary">
              <Mail className="h-4 w-4" />
              <span>Release &amp; Essay Updates</span>
            </div>
            <h2 className="font-display text-2xl font-semibold text-on-surface sm:text-3xl">
              Follow Diverge’s product milestones and new notes.
            </h2>
            <p className="text-sm leading-relaxed text-on-surface-variant">
              Receive occasional announcements when PhotoLens Forensics reaches key release milestones or when Diverge publishes new company perspectives.
            </p>
          </div>

          <div className="lg:col-span-6">
            {subscribed ? (
              <div className="rounded-lg border border-primary/40 bg-surface-container p-6">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                  <div className="space-y-1.5">
                    <h3 className="font-display text-base font-semibold text-on-surface">
                      Subscription Preference Noted
                    </h3>
                    <p className="text-sm leading-relaxed text-on-surface-variant">
                      Thank you for your interest in Diverge Inc. This form is ready to be connected to Diverge’s official mailing list service before public launch.
                    </p>
                    <button
                      type="button"
                      onClick={() => setSubscribed(false)}
                      className="pt-1 font-mono text-xs text-primary hover:underline"
                    >
                      Register another address
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <form
                onSubmit={handleSubscribe}
                noValidate
                className="space-y-3 rounded-lg border border-outline-variant/40 bg-surface-container p-6"
              >
                <label
                  htmlFor="perspectives-email"
                  className="block font-mono text-xs uppercase tracking-wider text-on-surface-variant"
                >
                  Email Address
                </label>
                <div className="flex flex-col gap-3 sm:flex-row">
                  <input
                    id="perspectives-email"
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (emailError) setEmailError('');
                    }}
                    placeholder="you@domain.com"
                    className="flex-1 rounded border border-outline-variant/50 bg-surface-container-lowest px-4 py-3 text-sm text-on-surface placeholder:text-outline focus:border-primary focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded bg-primary px-5 py-3 text-sm font-medium text-on-primary transition-colors hover:bg-primary-container"
                  >
                    <span>Stay Updated</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
                {emailError && (
                  <p className="font-mono text-xs text-error" role="alert">
                    {emailError}
                  </p>
                )}
                <p className="font-mono text-[11px] text-outline">
                  No spam. Mailing service integration placeholder ready for Diverge Inc.
                </p>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
