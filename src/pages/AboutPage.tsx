import { ArrowRight, Compass, Layers, ShieldCheck } from 'lucide-react';
import {
  BRAND,
  COMPANY_DETAILS,
  CORE_PRINCIPLES,
  EXPLORATION_AREAS,
} from '../data/divergeData';
import { InquiryTopic, RouteId } from '../types';

interface AboutPageProps {
  onNavigate: (
    route: RouteId,
    sectionId?: string,
    topic?: InquiryTopic
  ) => void;
}

export function AboutPage({ onNavigate }: AboutPageProps) {
  return (
    <div className="flex w-full flex-col">
      {/* SECTION 1: EDITORIAL HEADER & IDENTITY */}
      <section className="relative mx-auto w-full max-w-7xl overflow-hidden px-6 pt-12 pb-20 lg:px-12">
        <div className="pointer-events-none absolute -top-40 right-10 h-96 w-96 rounded-full bg-primary-container/10 blur-3xl" />

        <div className="flex flex-col space-y-8">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-outline-variant/30 pb-4">
            <span className="font-mono text-xs font-medium uppercase tracking-widest text-primary">
              About Diverge Inc. · Corporate Identity
            </span>
            <span className="font-mono text-[11px] text-outline">
              {BRAND.primaryTagline}
            </span>
          </div>

          <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
            <div className="space-y-6 lg:col-span-8">
              <h1
                className="font-display font-semibold leading-[1.06] tracking-tight text-on-surface text-balance"
                style={{ fontSize: 'clamp(2.25rem, 4.2vw, 3.75rem)' }}
              >
                An independent technology company built to explore what comes next.
              </h1>
              <p className="max-w-2xl text-base leading-relaxed text-on-surface-variant sm:text-lg">
                {BRAND.positioningLead}
              </p>
            </div>

            <div className="flex flex-col justify-end lg:col-span-4 lg:items-end">
              <div className="w-full max-w-sm space-y-4 rounded-lg border border-outline-variant/40 bg-surface-container-low p-6">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[11px] uppercase tracking-wider text-outline">
                    Identity Model
                  </span>
                  <span className="font-mono text-[11px] font-medium text-primary">
                    INDEPENDENT
                  </span>
                </div>
                <div className="space-y-1">
                  <div className="font-mono text-[11px] text-on-surface-variant">
                    Present Operational Foundation
                  </div>
                  <div className="text-sm text-outline">
                    Proprietary software products &amp; internal R&amp;D
                  </div>
                </div>
                <div className="border-t border-outline-variant/30 pt-3 font-mono text-xs text-outline">
                  Ambitious by design · Honest about today
                </div>
              </div>
            </div>
          </div>

          {/* Grounded Positioning Pillars */}
          <div className="grid grid-cols-1 gap-4 pt-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                label: 'Company Type',
                value: 'Independent',
                accent: 'text-on-surface',
                desc: 'Conceiving, building, and owning proprietary technology.',
              },
              {
                label: 'Current Focus',
                value: 'Software',
                accent: 'text-primary',
                desc: 'Practical applications across mobile and desktop platforms.',
              },
              {
                label: 'Ownership Model',
                value: 'First-Party IP',
                accent: 'text-on-surface',
                desc: 'Products and capabilities owned directly by Diverge Inc.',
              },
              {
                label: 'Long-Term Scope',
                value: 'Multi-Field',
                accent: 'text-secondary',
                desc: 'Structured to expand into new technological disciplines.',
              },
            ].map((item) => (
              <div
                key={item.label}
                className="rounded border border-outline-variant/40 bg-surface-container-low p-6 transition-colors hover:bg-surface-container"
              >
                <div className="mb-2 font-mono text-[11px] uppercase text-outline">
                  {item.label}
                </div>
                <div
                  className={`font-display text-2xl font-semibold tracking-tight ${item.accent}`}
                >
                  {item.value}
                </div>
                <p className="mt-1 text-sm text-outline">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 2: PHILOSOPHY, MISSION & VISION */}
      <section
        id="philosophy"
        className="w-full border-y border-outline-variant/40 bg-surface-container-lowest py-24"
      >
        <div className="mx-auto max-w-7xl px-6 lg:px-12">
          <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="space-y-10 lg:col-span-8">
              <div className="space-y-4">
                <span className="font-mono text-xs font-medium uppercase tracking-widest text-primary">
                  01. Company Philosophy
                </span>
                <h2 className="font-display text-3xl font-semibold tracking-tight text-on-surface sm:text-4xl text-balance">
                  The Meaning Behind Diverge
                </h2>
              </div>

              <div className="space-y-5 text-base leading-relaxed text-on-surface-variant sm:text-lg">
                <p>
                  The name Diverge represents a willingness to take a different direction, question comfortable assumptions, explore alternatives, and move past established limitations.
                </p>
                <p>
                  We believe meaningful progress rarely comes from simply repeating existing templates. Often it begins by pausing to ask whether the conventional way of building a tool or approaching a problem is genuinely the best one—and then putting disciplined engineering behind a better answer.
                </p>
              </div>

              <div className="rounded-lg border border-outline-variant/40 bg-surface-container p-8 md:p-10">
                <div className="space-y-4">
                  <div className="flex items-center gap-2 font-mono text-xs uppercase text-primary">
                    <Compass className="h-4 w-4" />
                    <span>Core Thesis</span>
                  </div>
                  <blockquote className="font-display text-xl font-medium leading-snug tracking-tight text-on-surface md:text-3xl text-balance">
                    “{BRAND.philosophyQuote}”
                  </blockquote>
                  <div className="pt-2 font-mono text-xs text-outline">
                    Diverge Inc. · Engineering Different Possibilities.
                  </div>
                </div>
              </div>

              {/* Architectural Positioning Comparison SVG */}
              <div className="space-y-5 rounded-lg border border-outline-variant/40 bg-surface-container-low p-6 md:p-8">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-xs uppercase tracking-wider text-on-surface">
                    How Diverge Evolves Over Time
                  </span>
                  <span className="font-mono text-[11px] text-primary">
                    Grounded Growth Model
                  </span>
                </div>
                <div className="w-full overflow-x-auto py-2">
                  <svg
                    className="h-auto w-full min-w-[560px] text-outline"
                    fill="none"
                    viewBox="0 0 680 155"
                    xmlns="http://www.w3.org/2000/svg"
                    aria-label="Diagram showing progression from proprietary software foundation to broader technological capabilities"
                  >
                    <rect
                      x="16"
                      y="24"
                      width="195"
                      height="96"
                      rx="4"
                      className="fill-surface-container stroke-primary"
                      strokeWidth="1.5"
                    />
                    <text
                      x="32"
                      y="48"
                      className="fill-primary font-mono"
                      fontSize="10"
                    >
                      TODAY · FOUNDATION
                    </text>
                    <text
                      x="32"
                      y="72"
                      className="fill-on-surface font-mono font-medium"
                      fontSize="12"
                    >
                      Proprietary Software
                    </text>
                    <text
                      x="32"
                      y="94"
                      className="fill-outline font-mono"
                      fontSize="10"
                    >
                      Neon · PhotoLens Forensics
                    </text>

                    <path
                      d="M218 72 H242 M236 66 L242 72 L236 78"
                      className="stroke-primary"
                      strokeWidth="1.5"
                    />

                    <rect
                      x="248"
                      y="24"
                      width="195"
                      height="96"
                      rx="4"
                      className="fill-surface-container stroke-outline-variant"
                      strokeWidth="1.2"
                    />
                    <text
                      x="264"
                      y="48"
                      className="fill-secondary font-mono"
                      fontSize="10"
                    >
                      ONGOING · EXPLORATION
                    </text>
                    <text
                      x="264"
                      y="72"
                      className="fill-on-surface font-mono font-medium"
                      fontSize="12"
                    >
                      Emerging Disciplines
                    </text>
                    <text
                      x="264"
                      y="94"
                      className="fill-outline font-mono"
                      fontSize="10"
                    >
                      AI · Forensics · Data · Tools
                    </text>

                    <path
                      d="M450 72 H474 M468 66 L474 72 L468 78"
                      className="stroke-secondary"
                      strokeWidth="1.5"
                    />

                    <rect
                      x="480"
                      y="24"
                      width="184"
                      height="96"
                      rx="4"
                      className="fill-surface-container stroke-outline-variant"
                      strokeDasharray="4 3"
                      strokeWidth="1.2"
                    />
                    <text
                      x="496"
                      y="48"
                      className="fill-outline font-mono"
                      fontSize="10"
                    >
                      HORIZON · AMBITION
                    </text>
                    <text
                      x="496"
                      y="72"
                      className="fill-on-surface font-mono font-medium"
                      fontSize="12"
                    >
                      Multi-Product IP
                    </text>
                    <text
                      x="496"
                      y="94"
                      className="fill-outline font-mono"
                      fontSize="10"
                    >
                      Enduring Tech Company
                    </text>
                  </svg>
                </div>
              </div>
            </div>

            {/* Right Sidecar: Mission, Vision & Positioning */}
            <div className="space-y-6 lg:sticky lg:top-24 lg:col-span-4">
              <div className="space-y-3 rounded-lg border border-outline-variant/40 bg-surface-container p-6">
                <span className="font-mono text-xs font-medium uppercase tracking-wider text-primary">
                  Our Mission
                </span>
                <p className="text-sm leading-relaxed text-on-surface">
                  {BRAND.mission}
                </p>
              </div>

              <div className="space-y-3 rounded-lg border border-outline-variant/40 bg-surface-container p-6">
                <span className="font-mono text-xs font-medium uppercase tracking-wider text-secondary">
                  Our Vision
                </span>
                <p className="text-sm leading-relaxed text-on-surface">
                  {BRAND.vision}
                </p>
              </div>

              <div className="space-y-4 rounded-lg border border-outline-variant/40 bg-surface-container p-6">
                <div className="flex items-center justify-between border-b border-outline-variant/30 pb-3">
                  <span className="font-mono text-xs uppercase text-primary">
                    What Diverge Is—And Is Not
                  </span>
                  <ShieldCheck className="h-4 w-4 text-outline" />
                </div>
                <ul className="space-y-3 text-sm text-on-surface-variant">
                  <li className="flex items-start gap-2.5">
                    <span className="font-mono text-xs font-bold text-primary">
                      01.
                    </span>
                    <span>
                      An independent technology and innovation company developing owned software products.
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="font-mono text-xs font-bold text-primary">
                      02.
                    </span>
                    <span>
                      Not limited to being a client-services agency, single-app publisher, or conventional IT consultancy.
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="font-mono text-xs font-bold text-primary">
                      03.
                    </span>
                    <span>
                      Transparent about active capabilities versus emerging areas we intend to explore over time.
                    </span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: THE SIX CORE PRINCIPLES */}
      <section id="principles" className="w-full bg-surface py-24">
        <div className="mx-auto max-w-7xl space-y-12 px-6 lg:px-12">
          <div className="flex flex-col justify-between gap-6 border-b border-outline-variant/40 pb-6 md:flex-row md:items-end">
            <div className="max-w-2xl space-y-3">
              <span className="font-mono text-xs font-medium uppercase tracking-widest text-primary">
                02. Core Principles
              </span>
              <h2 className="font-display text-3xl font-semibold tracking-tight text-on-surface sm:text-4xl">
                What Guides Our Work
              </h2>
              <p className="text-sm text-on-surface-variant sm:text-base">
                Every product decision and technical exploration at Diverge is measured against six foundational commitments.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {CORE_PRINCIPLES.map((item) => (
              <div
                key={item.number}
                className="flex flex-col justify-between space-y-4 rounded-lg border border-outline-variant/40 bg-surface-container-low p-7 transition-colors hover:bg-surface-container"
              >
                <div className="space-y-3">
                  <span className="font-mono text-xs font-semibold text-primary tabular-nums">
                    {item.number}.
                  </span>
                  <h3 className="font-display text-xl font-semibold text-on-surface">
                    {item.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-on-surface-variant">
                    {item.summary}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 4: AREAS OF INTEREST & CORPORATE PROFILE PLACEHOLDERS */}
      <section className="w-full border-t border-outline-variant/40 bg-surface-container-lowest py-24">
        <div className="mx-auto max-w-7xl space-y-16 px-6 lg:px-12">
          <div className="space-y-6">
            <div className="max-w-3xl space-y-3">
              <span className="font-mono text-xs font-medium uppercase tracking-widest text-primary">
                03. Broad Technological Horizon
              </span>
              <h2 className="font-display text-3xl font-semibold tracking-tight text-on-surface sm:text-4xl">
                Areas of Ongoing Interest
              </h2>
              <p className="text-base leading-relaxed text-on-surface-variant">
                While software product engineering is our present foundation, Diverge Inc. monitors and explores multiple technical disciplines where independent innovation can make a practical difference.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {EXPLORATION_AREAS.map((area) => (
                <div
                  key={area.id}
                  className="space-y-2 rounded-lg border border-outline-variant/40 bg-surface-container-low p-5"
                >
                  <div className="flex items-center justify-between font-mono text-[11px]">
                    <span className="text-primary">{area.number}.</span>
                    <span className="text-outline">{area.contextNote}</span>
                  </div>
                  <h3 className="font-display text-base font-semibold text-on-surface">
                    {area.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-on-surface-variant">
                    {area.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Verified Corporate Registration & Office Details */}
          <div className="space-y-6 rounded-lg border border-outline-variant/40 bg-surface-container p-8">
            <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
              <div>
                <span className="font-mono text-xs uppercase text-primary">
                  Corporate Registration
                </span>
                <h3 className="font-display text-xl font-semibold text-on-surface">
                  Registered Company Profile
                </h3>
              </div>
              <span className="font-mono text-[11px] text-secondary">
                Registered {COMPANY_DETAILS.registrationDate}
              </span>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              <div className="space-y-1.5 rounded border border-outline-variant/40 bg-surface-container-lowest p-4">
                <span className="block font-mono text-[11px] uppercase text-outline">
                  Registration &amp; D-U-N-S
                </span>
                <p className="font-mono text-xs text-on-surface">
                  Reg. No: {COMPANY_DETAILS.registrationNumber}
                </p>
                <p className="font-mono text-xs text-on-surface-variant">
                  D-U-N-S: {COMPANY_DETAILS.dunsNumber}
                </p>
                <p className="font-mono text-[11px] text-outline">
                  Registered: {COMPANY_DETAILS.registrationDate}
                </p>
              </div>

              <div className="space-y-1.5 rounded border border-outline-variant/40 bg-surface-container-lowest p-4">
                <span className="block font-mono text-[11px] uppercase text-outline">
                  Head Offices &amp; Postal Address
                </span>
                <p className="font-mono text-xs text-on-surface">
                  {COMPANY_DETAILS.headOffice}
                </p>
                <p className="font-mono text-[11px] text-outline">
                  {COMPANY_DETAILS.postalAddress}
                </p>
              </div>

              <div className="space-y-1.5 rounded border border-outline-variant/40 bg-surface-container-lowest p-4">
                <span className="block font-mono text-[11px] uppercase text-outline">
                  Official Contact Desk
                </span>
                <p className="font-mono text-xs text-on-surface">
                  Primary:{' '}
                  <a
                    href={`mailto:${COMPANY_DETAILS.primaryEmail}`}
                    className="text-primary hover:underline"
                  >
                    {COMPANY_DETAILS.primaryEmail}
                  </a>
                </p>
                <p className="font-mono text-xs text-on-surface-variant">
                  Support:{' '}
                  <a
                    href={`mailto:${COMPANY_DETAILS.supportEmail}`}
                    className="text-secondary hover:underline"
                  >
                    {COMPANY_DETAILS.supportEmail}
                  </a>
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 5: CLOSING CTA */}
      <section className="w-full border-t border-outline-variant/40 bg-surface py-20">
        <div className="mx-auto max-w-4xl space-y-6 px-6 text-center lg:px-12">
          <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-primary">
            <Layers className="h-4 w-4" />
            <span>Explore Diverge Inc.</span>
          </div>
          <h2 className="font-display text-3xl font-semibold tracking-tight text-on-surface sm:text-4xl text-balance">
            See what we are building today—and connect on what comes next.
          </h2>
          <div className="flex flex-col items-center justify-center gap-4 pt-2 sm:flex-row">
            <button
              type="button"
              onClick={() => onNavigate('products')}
              className="inline-flex w-full items-center justify-center gap-2 rounded bg-primary px-7 py-3.5 text-sm font-medium text-on-primary transition-colors hover:bg-primary-container sm:w-auto"
            >
              <span>View Our Products</span>
              <ArrowRight className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate('contact', undefined, 'collaboration')}
              className="inline-flex w-full items-center justify-center gap-2 rounded border border-outline-variant/60 bg-surface-container px-7 py-3.5 text-sm font-medium text-on-surface transition-colors hover:border-primary hover:text-primary sm:w-auto"
            >
              <span>Start a Conversation</span>
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
