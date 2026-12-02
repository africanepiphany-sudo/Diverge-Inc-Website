import { FormEvent, useEffect, useState } from 'react';
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  ExternalLink,
  Mail,
  MapPin,
  MessageSquare,
  Send,
  ShieldCheck,
} from 'lucide-react';
import {
  COMPANY_DETAILS,
  PRODUCTS,
  TARGET_AUDIENCES,
} from '../data/divergeData';
import { InquiryTopic } from '../types';

interface ContactPageProps {
  initialTopic?: InquiryTopic;
  onNotify: (msg: string) => void;
}

const TOPIC_OPTIONS: {
  id: InquiryTopic;
  code: string;
  label: string;
  helper: string;
}[] = [
  {
    id: 'product-support',
    code: '01',
    label: 'Product Feedback & Support',
    helper: 'Questions, feedback, or support related to Neon or Diverge software.',
  },
  {
    id: 'photolens-updates',
    code: '02',
    label: 'PhotoLens Release Updates',
    helper: 'Follow development progress and upcoming Windows release news for PhotoLens Forensics.',
  },
  {
    id: 'collaboration',
    code: '03',
    label: 'Collaboration & Partnerships',
    helper: 'Explore aligned technological partnerships, joint ideas, or distribution discussions.',
  },
  {
    id: 'technical',
    code: '04',
    label: 'Developer & Technical Dialogue',
    helper: 'Connect with Diverge around software engineering, forensics, or emerging tools.',
  },
  {
    id: 'stakeholder',
    code: '05',
    label: 'Stakeholder & General Inquiries',
    helper: 'Company direction, long-term stakeholder questions, or general correspondence.',
  },
];

interface FormErrors {
  fullName?: string;
  email?: string;
  message?: string;
}

export function ContactPage({ initialTopic, onNotify }: ContactPageProps) {
  const [topic, setTopic] = useState<InquiryTopic>(
    initialTopic ?? 'collaboration'
  );
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [organization, setOrganization] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (initialTopic) {
      setTopic(initialTopic);
      setSubmitted(false);
    }
  }, [initialTopic]);

  const activeTopicMeta =
    TOPIC_OPTIONS.find((item) => item.id === topic) ?? TOPIC_OPTIONS[0];
  const recipientEmail =
    topic === 'product-support'
      ? COMPANY_DETAILS.supportEmail
      : COMPANY_DETAILS.primaryEmail;
  const neonProduct = PRODUCTS.find((p) => p.id === 'neon');

  const mailtoHref = `mailto:${recipientEmail}?subject=${encodeURIComponent(
    `[Diverge Inc.] ${activeTopicMeta.label}`
  )}&body=${encodeURIComponent(
    `Name: ${fullName.trim()}\nEmail: ${email.trim()}${
      organization.trim() ? `\nOrganization: ${organization.trim()}` : ''
    }\nTopic: ${activeTopicMeta.label}\n\n${message.trim()}`
  )}`;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const nextErrors: FormErrors = {};
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!fullName.trim()) {
      nextErrors.fullName = 'Please enter your name.';
    }
    if (!email.trim() || !emailRegex.test(email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (message.trim().length < 10) {
      nextErrors.message =
        'Please share a brief message (at least 10 characters).';
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setErrors({});
    setSubmitted(true);
    onNotify(`Inquiry prepared for ${recipientEmail}.`);
  };

  const resetForm = () => {
    setFullName('');
    setEmail('');
    setOrganization('');
    setMessage('');
    setErrors({});
    setSubmitted(false);
  };

  return (
    <div className="flex w-full flex-col">
      {/* Top Context Strip */}
      <div className="w-full border-b border-outline-variant/40 bg-surface-container-lowest px-6 py-2.5 text-on-surface-variant lg:px-12">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 font-mono text-[11px] text-outline">
          <div className="flex flex-wrap items-center gap-3">
            <span className="font-medium text-primary">
              Contact &amp; Inquiries
            </span>
            <span aria-hidden="true">·</span>
            <span>Diverge Inc.</span>
          </div>
          <span>Product Feedback · Collaborations · Release Updates</span>
        </div>
      </div>

      {/* Header Section */}
      <section className="w-full bg-surface px-6 pt-12 pb-12 lg:px-12">
        <div className="mx-auto max-w-7xl space-y-4">
          <div className="inline-flex items-center gap-2 font-mono text-xs font-medium uppercase tracking-wider text-primary">
            <MessageSquare className="h-4 w-4" />
            <span>Start a Conversation</span>
          </div>
          <h1
            className="max-w-3xl font-display font-semibold leading-tight tracking-tight text-on-surface text-balance"
            style={{ fontSize: 'clamp(2.25rem, 3.8vw, 3.5rem)' }}
          >
            Connect with{' '}
            <span className="text-primary">Diverge Inc.</span>
          </h1>
          <p className="max-w-2xl text-base leading-relaxed text-on-surface-variant sm:text-lg">
            Whether you are sharing feedback on Neon, following the development of PhotoLens Forensics, or exploring collaboration with Diverge Inc., we welcome clear and thoughtful correspondence.
          </p>
        </div>
      </section>

      {/* Main Two-Column Contact Layout */}
      <section className="w-full border-t border-outline-variant/40 bg-surface-container-lowest px-6 py-16 lg:px-12">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Left Column: Direct Inquiry Form */}
          <div className="lg:col-span-7">
            <div className="rounded-lg border border-outline-variant/40 bg-surface-container p-6 sm:p-8">
              <div className="mb-6 space-y-1">
                <span className="block font-mono text-xs uppercase tracking-widest text-secondary">
                  Direct Inquiry
                </span>
                <h2 className="font-display text-2xl font-semibold text-on-surface">
                  Send a Message
                </h2>
              </div>

              {submitted ? (
                <div className="space-y-5 rounded-lg border border-primary/40 bg-surface-container-low p-6">
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                    <div className="space-y-2">
                      <h3 className="font-display text-lg font-semibold text-on-surface">
                        Inquiry Ready to Send
                      </h3>
                      <p className="text-sm leading-relaxed text-on-surface-variant">
                        Thank you, {fullName}. Your inquiry under{' '}
                        <span className="font-medium text-on-surface">
                          {activeTopicMeta.label}
                        </span>{' '}
                        is addressed to{' '}
                        <a
                          href={`mailto:${recipientEmail}`}
                          className="font-mono text-primary hover:underline"
                        >
                          {recipientEmail}
                        </a>
                        .
                      </p>
                      <p className="font-mono text-xs leading-relaxed text-outline">
                        Use the button below to open your email client with your message pre-filled, or write directly to {COMPANY_DETAILS.primaryEmail} (or {COMPANY_DETAILS.supportEmail} for support).
                      </p>
                    </div>
                  </div>
                  <div className="flex flex-wrap items-center gap-3 pt-1">
                    <a
                      href={mailtoHref}
                      className="inline-flex items-center gap-2 rounded bg-primary px-4 py-2.5 font-mono text-xs font-medium text-on-primary transition-colors hover:bg-primary-container"
                    >
                      <Mail className="h-3.5 w-3.5" />
                      <span>Open in Email Client</span>
                    </a>
                    <button
                      type="button"
                      onClick={resetForm}
                      className="inline-flex items-center gap-2 rounded border border-outline-variant/60 bg-surface-container px-4 py-2.5 font-mono text-xs font-medium text-on-surface transition-colors hover:border-primary hover:text-primary"
                    >
                      <span>Draft Another Inquiry</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-6">
                  {/* Topic Selector */}
                  <div className="space-y-2.5">
                    <span className="block font-mono text-xs uppercase tracking-wider text-on-surface-variant">
                      1. Select Inquiry Topic
                    </span>
                    <div
                      className="grid grid-cols-1 gap-2 sm:grid-cols-2"
                      role="radiogroup"
                      aria-label="Inquiry topic"
                    >
                      {TOPIC_OPTIONS.map((item) => {
                        const selected = topic === item.id;
                        return (
                          <button
                            key={item.id}
                            type="button"
                            role="radio"
                            aria-checked={selected}
                            onClick={() => setTopic(item.id)}
                            className={`flex items-center gap-2.5 rounded border px-3.5 py-2.5 text-left text-xs transition-colors ${
                              selected
                                ? 'border-primary bg-primary/15 font-medium text-on-surface'
                                : 'border-outline-variant/40 bg-surface-container-low text-on-surface-variant hover:border-outline-variant hover:text-on-surface'
                            }`}
                          >
                            <span
                              className={`font-mono ${
                                selected ? 'text-primary' : 'text-outline'
                              }`}
                            >
                              {item.code}.
                            </span>
                            <span>{item.label}</span>
                          </button>
                        );
                      })}
                    </div>
                    <p className="text-xs text-outline">
                      {activeTopicMeta.helper}
                    </p>
                  </div>

                  {/* Name & Email */}
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div className="space-y-1.5">
                      <label
                        htmlFor="contact-name"
                        className="block font-mono text-xs uppercase tracking-wider text-on-surface-variant"
                      >
                        Full Name *
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        value={fullName}
                        onChange={(e) => {
                          setFullName(e.target.value);
                          if (errors.fullName) {
                            setErrors((prev) => ({
                              ...prev,
                              fullName: undefined,
                            }));
                          }
                        }}
                        placeholder="Your name"
                        className="w-full rounded border border-outline-variant/50 bg-surface-container-lowest px-3.5 py-2.5 text-sm text-on-surface placeholder:text-outline focus:border-primary focus:outline-none"
                      />
                      {errors.fullName && (
                        <p className="font-mono text-xs text-error" role="alert">
                          {errors.fullName}
                        </p>
                      )}
                    </div>

                    <div className="space-y-1.5">
                      <label
                        htmlFor="contact-email"
                        className="block font-mono text-xs uppercase tracking-wider text-on-surface-variant"
                      >
                        Email Address *
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        value={email}
                        onChange={(e) => {
                          setEmail(e.target.value);
                          if (errors.email) {
                            setErrors((prev) => ({
                              ...prev,
                              email: undefined,
                            }));
                          }
                        }}
                        placeholder="you@domain.com"
                        className="w-full rounded border border-outline-variant/50 bg-surface-container-lowest px-3.5 py-2.5 text-sm text-on-surface placeholder:text-outline focus:border-primary focus:outline-none"
                      />
                      {errors.email && (
                        <p className="font-mono text-xs text-error" role="alert">
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Organization (Optional) */}
                  <div className="space-y-1.5">
                    <label
                      htmlFor="contact-org"
                      className="block font-mono text-xs uppercase tracking-wider text-on-surface-variant"
                    >
                      Organization or Context (Optional)
                    </label>
                    <input
                      id="contact-org"
                      type="text"
                      value={organization}
                      onChange={(e) => setOrganization(e.target.value)}
                      placeholder="Individual user, company, independent developer..."
                      className="w-full rounded border border-outline-variant/50 bg-surface-container-lowest px-3.5 py-2.5 text-sm text-on-surface placeholder:text-outline focus:border-primary focus:outline-none"
                    />
                  </div>

                  {/* Message */}
                  <div className="space-y-1.5">
                    <label
                      htmlFor="contact-message"
                      className="block font-mono text-xs uppercase tracking-wider text-on-surface-variant"
                    >
                      Message *
                    </label>
                    <textarea
                      id="contact-message"
                      rows={5}
                      value={message}
                      onChange={(e) => {
                        setMessage(e.target.value);
                        if (errors.message) {
                          setErrors((prev) => ({
                            ...prev,
                            message: undefined,
                          }));
                        }
                      }}
                      placeholder="Share your feedback, inquiry, or collaboration context..."
                      className="w-full rounded border border-outline-variant/50 bg-surface-container-lowest px-3.5 py-2.5 text-sm text-on-surface placeholder:text-outline focus:border-primary focus:outline-none"
                    />
                    {errors.message && (
                      <p className="font-mono text-xs text-error" role="alert">
                        {errors.message}
                      </p>
                    )}
                  </div>

                  <div className="flex flex-col items-start justify-between gap-4 border-t border-outline-variant/30 pt-5 sm:flex-row sm:items-center">
                    <span className="font-mono text-[11px] text-outline">
                      Fields marked with * are required.
                    </span>
                    <button
                      type="submit"
                      className="inline-flex w-full shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded bg-primary px-6 py-3 text-sm font-medium text-on-primary transition-colors hover:bg-primary-container sm:w-auto"
                    >
                      <Send className="h-4 w-4" />
                      <span>Submit Inquiry</span>
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>

          {/* Right Column: Official Contact & Verified Channels */}
          <div className="space-y-6 lg:col-span-5">
            {/* Official Contact & Registered Corporate Details */}
            <div className="space-y-5 rounded-lg border border-outline-variant/40 bg-surface-container p-6">
              <div>
                <span className="block font-mono text-xs uppercase tracking-wider text-primary">
                  Official Corporate Desk
                </span>
                <h2 className="mt-1 font-display text-lg font-semibold text-on-surface">
                  Contact &amp; Registered Offices
                </h2>
              </div>

              <div className="space-y-4 border-t border-outline-variant/30 pt-4 text-xs">
                <div className="flex items-start gap-3">
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                  <div className="space-y-0.5">
                    <span className="block font-mono uppercase text-outline">
                      Primary Contact Email
                    </span>
                    <a
                      href={`mailto:${COMPANY_DETAILS.primaryEmail}`}
                      className="font-mono text-sm font-medium text-primary hover:underline"
                    >
                      {COMPANY_DETAILS.primaryEmail}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-secondary" />
                  <div className="space-y-0.5">
                    <span className="block font-mono uppercase text-outline">
                      Secondary &amp; Product Support
                    </span>
                    <a
                      href={`mailto:${COMPANY_DETAILS.supportEmail}`}
                      className="font-mono text-sm text-on-surface transition-colors hover:text-primary hover:underline"
                    >
                      {COMPANY_DETAILS.supportEmail}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Building2 className="mt-0.5 h-4 w-4 shrink-0 text-outline" />
                  <div className="space-y-0.5">
                    <span className="block font-mono uppercase text-outline">
                      Head Offices
                    </span>
                    <span className="block font-mono leading-relaxed text-on-surface">
                      {COMPANY_DETAILS.headOffice}
                    </span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-outline" />
                  <div className="space-y-0.5">
                    <span className="block font-mono uppercase text-outline">
                      Postal Address
                    </span>
                    <span className="block font-mono leading-relaxed text-on-surface-variant">
                      {COMPANY_DETAILS.postalAddress}
                    </span>
                  </div>
                </div>

                <div className="flex items-start gap-3 border-t border-outline-variant/30 pt-4">
                  <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-secondary" />
                  <div className="space-y-1">
                    <span className="block font-mono uppercase text-outline">
                      Corporate Registration
                    </span>
                    <span className="block font-mono text-on-surface">
                      Reg. No: {COMPANY_DETAILS.registrationNumber} · D-U-N-S:{' '}
                      {COMPANY_DETAILS.dunsNumber}
                    </span>
                    <span className="block font-mono text-[11px] text-outline">
                      Registered: {COMPANY_DETAILS.registrationDate}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Verified Product Channels */}
            <div className="space-y-4 rounded-lg border border-outline-variant/40 bg-surface-container p-6">
              <span className="block font-mono text-xs uppercase tracking-wider text-secondary">
                Verified Product Distribution
              </span>
              <div className="space-y-3 text-sm text-on-surface-variant">
                <div className="rounded border border-outline-variant/30 bg-surface-container-low p-4">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-display font-semibold text-on-surface">
                      Neon (Android)
                    </span>
                    <span className="font-mono text-[11px] text-primary">
                      Available Now
                    </span>
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-outline">
                    Publicly distributed on the Google Play Store.
                  </p>
                  {neonProduct?.externalUrl && (
                    <a
                      href={neonProduct.externalUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2.5 inline-flex items-center gap-1.5 font-mono text-xs font-medium text-primary hover:underline"
                    >
                      <span>Open Google Play Listing</span>
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  )}
                </div>

                <div className="rounded border border-outline-variant/30 bg-surface-container-low p-4">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-display font-semibold text-on-surface">
                      PhotoLens Forensics (Windows)
                    </span>
                    <span className="font-mono text-[11px] text-outline">
                      In Development
                    </span>
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-outline">
                    Planned for distribution via the Microsoft Store. Not yet publicly available.
                  </p>
                </div>
              </div>
            </div>

            {/* Audiences Welcomed */}
            <div className="space-y-3 rounded-lg border border-outline-variant/40 bg-surface-container p-6">
              <span className="block font-mono text-xs uppercase tracking-wider text-outline">
                Who We Welcome Hearing From
              </span>
              <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                {TARGET_AUDIENCES.map((group) => (
                  <li
                    key={group.title}
                    className="rounded border border-outline-variant/25 bg-surface-container-low px-3 py-2 text-xs text-on-surface-variant"
                  >
                    {group.title}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
