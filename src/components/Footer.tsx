import { ExternalLink } from 'lucide-react';
import { BRAND, COMPANY_DETAILS } from '../data/divergeData';
import { InquiryTopic, PerspectiveArticle, RouteId } from '../types';

interface FooterProps {
  onNavigate: (
    route: RouteId,
    sectionId?: string,
    topic?: InquiryTopic
  ) => void;
  onOpenNotice: (article: PerspectiveArticle) => void;
}

const LEGAL_NOTICES: Record<'privacy' | 'terms', PerspectiveArticle> = {
  privacy: {
    id: 'privacy-notice',
    code: 'LEGAL · PRIVACY NOTICE',
    title: 'Privacy Policy — Diverge Inc.',
    category: 'philosophy',
    categoryLabel: 'Company Notice',
    readTime: 'Notice',
    summary:
      'Official privacy contact and corporate identification details for Diverge Inc.',
    paragraphs: [
      'This section provides corporate identification for Diverge Inc. and is ready for publication of the company’s full, formally approved Privacy Policy covering website visitors, Neon users, and future software products.',
      `For privacy-related questions or data inquiries, please contact Diverge Inc. at ${COMPANY_DETAILS.primaryEmail} (or ${COMPANY_DETAILS.supportEmail} for product support).`,
    ],
    takeaways: [
      `Registered Entity: ${COMPANY_DETAILS.legalName} (Reg. No. ${COMPANY_DETAILS.registrationNumber} · D-U-N-S ${COMPANY_DETAILS.dunsNumber})`,
      `Registered Date: ${COMPANY_DETAILS.registrationDate}`,
      `Head Offices: ${COMPANY_DETAILS.headOffice}`,
      `Postal Address: ${COMPANY_DETAILS.postalAddress}`,
      `Contact: ${COMPANY_DETAILS.primaryEmail} · ${COMPANY_DETAILS.supportEmail}`,
    ],
  },
  terms: {
    id: 'terms-notice',
    code: 'LEGAL · TERMS NOTICE',
    title: 'Terms of Use — Diverge Inc.',
    category: 'philosophy',
    categoryLabel: 'Company Notice',
    readTime: 'Notice',
    summary:
      'Official corporate details and notice regarding website and software terms for Diverge Inc.',
    paragraphs: [
      'This section is reserved for Diverge Inc.’s full reviewed Terms of Use and product licensing terms covering its website, Neon, PhotoLens Forensics, and future software products.',
      `All proprietary software products and brand assets presented on this website are owned by ${COMPANY_DETAILS.legalName}. Direct legal or licensing inquiries to ${COMPANY_DETAILS.primaryEmail}.`,
    ],
    takeaways: [
      `Registered Entity: ${COMPANY_DETAILS.legalName} (Reg. No. ${COMPANY_DETAILS.registrationNumber} · D-U-N-S ${COMPANY_DETAILS.dunsNumber})`,
      `Registered Date: ${COMPANY_DETAILS.registrationDate}`,
      `Head Offices: ${COMPANY_DETAILS.headOffice}`,
      `Postal Address: ${COMPANY_DETAILS.postalAddress}`,
    ],
  },
};

export function Footer({ onNavigate, onOpenNotice }: FooterProps) {
  return (
    <footer className="w-full border-t border-outline-variant/40 bg-surface-container-lowest text-on-surface-variant">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-12">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-6">
          <div className="space-y-4 lg:col-span-2">
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="flex items-center gap-3 rounded text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              <svg
                width="26"
                height="26"
                viewBox="0 0 32 32"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
              >
                <rect
                  x="2"
                  y="2"
                  width="28"
                  height="28"
                  rx="4"
                  className="fill-surface-container stroke-outline-variant"
                  strokeWidth="1.2"
                />
                <path
                  d="M9 22L16 9L23 22"
                  className="stroke-primary"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M16 15L22 10"
                  className="stroke-secondary"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                />
                <circle cx="16" cy="9" r="2" className="fill-primary" />
              </svg>
              <span className="font-display text-lg font-semibold tracking-tight text-on-surface">
                {BRAND.name}
              </span>
            </button>
            <p className="max-w-sm text-sm leading-relaxed text-outline">
              {BRAND.primaryTagline} An independent technology and innovation company developing proprietary software products and exploring emerging digital possibilities.
            </p>
            <div className="space-y-1 pt-1 font-mono text-xs text-on-surface-variant">
              <div>
                <a
                  href={`mailto:${COMPANY_DETAILS.primaryEmail}`}
                  className="text-primary transition-colors hover:underline"
                >
                  {COMPANY_DETAILS.primaryEmail}
                </a>
                <span className="mx-2 text-outline" aria-hidden="true">
                  ·
                </span>
                <a
                  href={`mailto:${COMPANY_DETAILS.supportEmail}`}
                  className="transition-colors hover:text-primary"
                >
                  {COMPANY_DETAILS.supportEmail}
                </a>
              </div>
              <p className="text-[11px] text-outline">
                {COMPANY_DETAILS.headOffice}
              </p>
            </div>
          </div>

          <div className="space-y-3">
            <span className="block font-mono text-xs font-medium uppercase tracking-wider text-on-surface">
              Products
            </span>
            <ul className="space-y-2 text-sm text-on-surface-variant">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('neon')}
                  className="transition-colors hover:text-primary"
                >
                  Neon
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('photolens')}
                  className="transition-colors hover:text-primary"
                >
                  PhotoLens Forensics
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('products')}
                  className="transition-colors hover:text-primary"
                >
                  Product Portfolio
                </button>
              </li>
              <li>
                <a
                  href="https://play.google.com/store/apps/details?id=com.mpesaneon.app"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 transition-colors hover:text-primary"
                >
                  <span>Google Play (Neon)</span>
                  <ExternalLink className="h-3 w-3" />
                </a>
              </li>
            </ul>
          </div>

          <div className="space-y-3">
            <span className="block font-mono text-xs font-medium uppercase tracking-wider text-on-surface">
              Company
            </span>
            <ul className="space-y-2 text-sm text-on-surface-variant">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('about')}
                  className="transition-colors hover:text-primary"
                >
                  About Diverge
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('about', 'philosophy')}
                  className="transition-colors hover:text-primary"
                >
                  Philosophy &amp; Vision
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('about', 'principles')}
                  className="transition-colors hover:text-primary"
                >
                  Core Principles
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('home', 'exploration')}
                  className="transition-colors hover:text-primary"
                >
                  Areas of Exploration
                </button>
              </li>
            </ul>
          </div>

          <div className="space-y-3">
            <span className="block font-mono text-xs font-medium uppercase tracking-wider text-on-surface">
              Perspectives
            </span>
            <ul className="space-y-2 text-sm text-on-surface-variant">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('perspectives')}
                  className="transition-colors hover:text-primary"
                >
                  All Notes &amp; Essays
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('contact', undefined, 'photolens-updates')}
                  className="transition-colors hover:text-primary"
                >
                  PhotoLens Updates
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('contact', undefined, 'collaboration')}
                  className="transition-colors hover:text-primary"
                >
                  Collaboration
                </button>
              </li>
            </ul>
          </div>

          <div className="space-y-3">
            <span className="block font-mono text-xs font-medium uppercase tracking-wider text-on-surface">
              Legal &amp; Contact
            </span>
            <ul className="space-y-2 text-sm text-on-surface-variant">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className="transition-colors hover:text-primary"
                >
                  Contact Diverge
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenNotice(LEGAL_NOTICES.privacy)}
                  className="transition-colors hover:text-primary"
                >
                  Privacy Policy
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenNotice(LEGAL_NOTICES.terms)}
                  className="transition-colors hover:text-primary"
                >
                  Terms of Use
                </button>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-outline-variant/40 pt-8 font-mono text-[11px] text-outline md:flex-row">
          <p>
            © 2026 {COMPANY_DETAILS.legalName} · Registered{' '}
            {COMPANY_DETAILS.registrationDate}
          </p>
          <p className="text-center md:text-right">
            {COMPANY_DETAILS.registrationSummary}
          </p>
        </div>
      </div>
    </footer>
  );
}
