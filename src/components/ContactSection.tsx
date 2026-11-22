import { useState, type FormEvent } from 'react';
import {
  Check,
  ChevronDown,
  Copy,
  Mail,
  MessageCircle,
  Phone,
  Send,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { getLocalizedPortfolio, type AppLanguage } from '../data/localization';
import { PROFILE } from '../data/portfolioData';
import { useGlassSpotlight } from '../hooks/useGlassSpotlight';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { copyToClipboard } from '../utils/clipboard';
import { formatInquiryText } from '../utils/commandPalette';
import {
  ENTRY_VIEWPORT,
  SECTION_HEADER_INITIAL,
  SECTION_HEADER_VISIBLE,
  getStaggerTransition,
} from '../utils/motionPresets';
import { validateContactForm, type ContactFormInput } from '../utils/portfolioFilters';
import { getGlassSurfaceClass } from '../utils/uiClasses';
import { GitHubMark, LinkedInMark } from './BrandLogo';

interface ContactSectionProps {
  language: AppLanguage;
  asPage?: boolean;
}

export function ContactSection({ language, asPage = false }: ContactSectionProps) {
  const { contact, hero } = getLocalizedPortfolio(language);
  const [copied, setCopied] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState(false);
  const [copiedDraft, setCopiedDraft] = useState(false);
  const [formState, setFormState] = useState<ContactFormInput>({
    name: '',
    email: '',
    inquiryType: contact.inquiryTypeOptions[0],
    preferredReply: 'Email',
    includeCvBrief: true,
    message: '',
  });
  const [errors, setErrors] = useState<Partial<Record<keyof ContactFormInput, string>>>({});
  const [submittedName, setSubmittedName] = useState<string | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const formReveal = useScrollReveal<HTMLDivElement>({ delayIndex: 1 });
  const spotlight = useGlassSpotlight();

  const showToast = (msg: string) => {
    setToastMessage(msg);
    window.setTimeout(() => {
      setToastMessage((prev) => (prev === msg ? null : prev));
    }, 2800);
  };

  const handleCopyEmail = async () => {
    const success = await copyToClipboard(PROFILE.email);
    if (success) {
      setCopied(true);
      showToast(contact.copiedToast);
      window.setTimeout(() => setCopied(false), 2400);
    } else {
      setCopied(false);
    }
  };

  const handleCopyPhone = async () => {
    const success = await copyToClipboard(PROFILE.phone);
    if (success) {
      setCopiedPhone(true);
      showToast(contact.copiedPhoneToast);
      window.setTimeout(() => setCopiedPhone(false), 2400);
    } else {
      setCopiedPhone(false);
    }
  };

  const activeInquiryType = contact.inquiryTypeOptions.includes(formState.inquiryType ?? '')
    ? formState.inquiryType!
    : contact.inquiryTypeOptions[0];
  const activeChannel = formState.preferredReply || 'Email';

  const handleCopyDraft = async () => {
    const formatted = formatInquiryText(
      {
        ...formState,
        inquiryType: activeInquiryType,
        preferredReply: activeChannel,
      },
      language
    );
    const success = await copyToClipboard(formatted);
    if (success) {
      setCopiedDraft(true);
      showToast(contact.copiedMessageToast);
      window.setTimeout(() => setCopiedDraft(false), 2400);
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const validation = validateContactForm(formState, language);
    if (!validation.valid) {
      setErrors(validation.errors);
      return;
    }

    setErrors({});
    setSubmittedName(formState.name.trim());
    showToast(contact.successToast);
  };

  const mailtoHref = `mailto:${PROFILE.email}?subject=${encodeURIComponent(
    `[${activeInquiryType}] Inquiry from ${formState.name.trim() || 'Visitor'}`
  )}&body=${encodeURIComponent(
    formatInquiryText(
      {
        ...formState,
        inquiryType: activeInquiryType,
        preferredReply: activeChannel,
      },
      language
    )
  )}`;

  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-glass-mesh-contact py-12 md:py-16"
    >
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        {/* Aligned Section Header matching Journey, Work & Credentials */}
        <motion.div
          initial={SECTION_HEADER_INITIAL}
          whileInView={SECTION_HEADER_VISIBLE}
          viewport={ENTRY_VIEWPORT}
          transition={getStaggerTransition(0)}
          className="grid grid-cols-1 gap-4 border-b border-[var(--border-hairline)] pb-6 lg:grid-cols-12 lg:items-end lg:gap-10"
        >
          <div className="lg:col-span-4">
            <p className="font-mono-tabular text-xs font-semibold tracking-[0.06em] text-[var(--accent)]">
              {contact.sectionLabel}
            </p>
          </div>
          <div className="lg:col-span-8">
            {asPage ? (
              <h1
                className="text-3xl font-bold tracking-[-0.025em] text-[var(--text-primary)] md:text-[2.25rem]"
                style={{ textWrap: 'balance' }}
              >
                {contact.heading}
              </h1>
            ) : (
              <h2
                className="text-3xl font-bold tracking-[-0.025em] text-[var(--text-primary)] md:text-[2.25rem]"
                style={{ textWrap: 'balance' }}
              >
                {contact.heading}
              </h2>
            )}
            <p
              className="mt-2 max-w-[60ch] text-[15px] leading-[1.65] text-[var(--text-secondary)]"
              style={{ textWrap: 'pretty' }}
            >
              {contact.subheading}
            </p>
          </div>
        </motion.div>

        <div className="mt-8 grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Contact Details Sidebar */}
          <div className="lg:col-span-4">
            <div
              onMouseMove={spotlight.onMouseMove}
              className={`flex h-full flex-col justify-between space-y-5 rounded-2xl p-6 ${getGlassSurfaceClass('card', true)}`}
            >
              <div className="space-y-6 text-xs">
                <div>
                  <p className="font-semibold text-[var(--text-muted)]">{contact.emailLabel}</p>
                  <div className="mt-2 flex flex-wrap items-center gap-2">
                    <a
                      href={`mailto:${PROFILE.email}`}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--accent)] transition-colors hover:text-[var(--accent-hover)]"
                    >
                      <Mail className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>{PROFILE.email}</span>
                    </a>
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      aria-label={`Copy ${PROFILE.email} to clipboard`}
                      className="glass-chip inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-[11px] font-semibold text-[var(--text-secondary)] hover:border-[var(--accent)] hover:text-[var(--accent)] print:hidden cursor-pointer"
                    >
                      {copied ? (
                        <>
                          <Check className="h-3 w-3 text-[var(--accent)]" aria-hidden="true" />
                          <span className="text-[var(--accent)]">{contact.copiedLabel}</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3 w-3" aria-hidden="true" />
                          <span>{contact.copyLabel}</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>

                {/* Permanent Direct Phone Number + Quick Copy */}
                <div>
                  <p className="font-semibold text-[var(--text-muted)]">{contact.phoneLabel}</p>
                  <div className="mt-2 flex flex-wrap items-center gap-2">
                    <a
                      href={`tel:${PROFILE.phone.replace(/[^\d+]/g, '')}`}
                      className="inline-flex items-center gap-2 font-mono-tabular text-sm font-semibold text-[var(--text-primary)] transition-colors hover:text-[var(--accent)]"
                    >
                      <Phone className="h-3.5 w-3.5 shrink-0 text-[var(--accent)]" aria-hidden="true" />
                      <span>{PROFILE.phone}</span>
                    </a>
                    <button
                      type="button"
                      onClick={handleCopyPhone}
                      aria-label={`Copy ${PROFILE.phone} to clipboard`}
                      className="glass-chip inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-[11px] font-semibold text-[var(--text-secondary)] hover:border-[var(--accent)] hover:text-[var(--accent)] print:hidden cursor-pointer"
                    >
                      {copiedPhone ? (
                        <>
                          <Check className="h-3 w-3 text-[var(--accent)]" aria-hidden="true" />
                          <span className="text-[var(--accent)]">{contact.copiedLabel}</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3 w-3" aria-hidden="true" />
                          <span>{contact.copyPhoneLabel}</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>

                {/* Quick Contact Buttons (WhatsApp, LinkedIn, GitHub) */}
                <div>
                  <p className="font-semibold text-[var(--text-muted)]">{contact.linksLabel}</p>
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    <a
                      href={PROFILE.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="glass-chip inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 font-semibold text-[var(--accent)] hover:border-[var(--accent)]"
                    >
                      <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{contact.whatsappLabel}</span>
                    </a>
                    <a
                      href={PROFILE.linkedinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="glass-chip inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 font-semibold text-[var(--highlight)] hover:border-[var(--highlight)]"
                    >
                      <LinkedInMark className="h-3.5 w-3.5" />
                      <span>{hero.linkedinLabel}</span>
                    </a>
                    <a
                      href={PROFILE.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="glass-chip inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 font-semibold text-[var(--text-secondary)] hover:border-[var(--accent)] hover:text-[var(--text-primary)]"
                    >
                      <GitHubMark className="h-3.5 w-3.5" />
                      <span>GitHub</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Form Column — 100% Pure Frontend UI Flow */}
          <div className="lg:col-span-8">
            <motion.div
              ref={formReveal.ref}
              {...formReveal.revealProps}
              onMouseMove={spotlight.onMouseMove}
              className={`h-full rounded-2xl p-6 md:p-8 print:hidden ${getGlassSurfaceClass('card', true)}`}
            >
              {submittedName ? (
                <div className="space-y-4 py-3" role="status" aria-live="polite">
                  <p className="font-mono-tabular text-xs font-medium text-[var(--highlight)]">
                    {contact.readyLabel}
                  </p>
                  <h3 className="text-2xl font-bold tracking-tight text-[var(--text-primary)]">
                    {contact.thankYouPrefix} {submittedName}.
                  </h3>
                  <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                    {contact.readyDescription}
                  </p>
                  <div className="flex flex-wrap items-center gap-3 pt-2">
                    <a
                      href={mailtoHref}
                      className="inline-flex items-center gap-2 rounded-xl bg-[var(--accent)] px-4 py-2 text-xs font-semibold text-[var(--accent-contrast)] transition-colors duration-150 hover:bg-[var(--accent-hover)]"
                    >
                      <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{contact.openEmailClient}</span>
                    </a>
                    <button
                      type="button"
                      onClick={handleCopyDraft}
                      className="glass-chip inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold text-[var(--text-primary)] hover:border-[var(--accent)] hover:text-[var(--accent)] cursor-pointer"
                    >
                      {copiedDraft ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
                          <span className="text-[var(--accent)]">{contact.copiedMessageLabel}</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>{contact.copyMessageLabel}</span>
                        </>
                      )}
                    </button>
                    <button
                      type="button"
                      onClick={() => setSubmittedName(null)}
                      className="text-xs font-semibold text-[var(--accent)] transition-colors hover:text-[var(--accent-hover)] cursor-pointer"
                    >
                      {contact.writeAnother}
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-xs font-medium text-[var(--text-secondary)]"
                      >
                        {contact.nameLabel}
                      </label>
                      <input
                        id="contact-name"
                        name="name"
                        type="text"
                        value={formState.name}
                        onChange={(e) => {
                          setFormState((prev) => ({ ...prev, name: e.target.value }));
                          if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                        }}
                        placeholder={contact.namePlaceholder}
                        aria-invalid={Boolean(errors.name)}
                        className="mt-2 w-full rounded-lg border border-[var(--glass-border)] bg-[var(--glass-bg-subtle)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] transition-colors duration-150 focus:border-[var(--accent)] focus:bg-[var(--glass-bg-elevated)] focus:ring-2 focus:ring-[var(--accent-subtle)] focus:outline-none"
                      />
                      {errors.name && (
                        <p className="mt-1.5 text-xs text-rose-600 dark:text-rose-400" role="alert">
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-xs font-medium text-[var(--text-secondary)]"
                      >
                        {contact.emailFieldLabel}
                      </label>
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        value={formState.email}
                        onChange={(e) => {
                          setFormState((prev) => ({ ...prev, email: e.target.value }));
                          if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                        }}
                        placeholder={contact.emailPlaceholder}
                        aria-invalid={Boolean(errors.email)}
                        className="mt-2 w-full rounded-lg border border-[var(--glass-border)] bg-[var(--glass-bg-subtle)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] transition-colors duration-150 focus:border-[var(--accent)] focus:bg-[var(--glass-bg-elevated)] focus:ring-2 focus:ring-[var(--accent-subtle)] focus:outline-none"
                      />
                      {errors.email && (
                        <p className="mt-1.5 text-xs text-rose-600 dark:text-rose-400" role="alert">
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-inquiry-type"
                        className="block text-xs font-medium text-[var(--text-secondary)]"
                      >
                        {contact.inquiryTypeLabel}
                      </label>
                      <div className="relative mt-2">
                        <select
                          id="contact-inquiry-type"
                          name="inquiryType"
                          value={activeInquiryType}
                          onChange={(e) =>
                            setFormState((prev) => ({ ...prev, inquiryType: e.target.value }))
                          }
                          className="w-full appearance-none rounded-lg border border-[var(--glass-border)] bg-[var(--glass-bg-subtle)] py-2.5 pl-3.5 pr-9 text-sm text-[var(--text-primary)] transition-colors duration-150 focus:border-[var(--accent)] focus:bg-[var(--glass-bg-elevated)] focus:ring-2 focus:ring-[var(--accent-subtle)] focus:outline-none cursor-pointer"
                        >
                          {contact.inquiryTypeOptions.map((option) => (
                            <option key={option} value={option} className="bg-[var(--surface-elevated)] text-[var(--text-primary)]">
                              {option}
                            </option>
                          ))}
                        </select>
                        <ChevronDown
                          className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--text-muted)]"
                          aria-hidden="true"
                        />
                      </div>
                    </div>

                    <fieldset>
                      <legend className="block text-xs font-medium text-[var(--text-secondary)]">
                        {contact.preferredChannelLabel}
                      </legend>
                      <div className="mt-2 grid grid-cols-3 gap-2">
                        {contact.channelOptions.map((option) => {
                          const checked = activeChannel === option.value;
                          return (
                            <label
                              key={option.value}
                              className={`flex items-center justify-center gap-1.5 rounded-lg border px-2.5 py-2.5 text-xs font-medium transition-colors cursor-pointer ${
                                checked
                                  ? 'border-[var(--accent)] bg-[var(--accent-subtle)] text-[var(--accent)] font-semibold'
                                  : 'border-[var(--glass-border)] bg-[var(--glass-bg-subtle)] text-[var(--text-secondary)] hover:border-[var(--glass-border-strong)]'
                              }`}
                            >
                              <input
                                type="radio"
                                name="preferredReply"
                                value={option.value}
                                checked={checked}
                                onChange={() =>
                                  setFormState((prev) => ({ ...prev, preferredReply: option.value }))
                                }
                                className="sr-only"
                              />
                              <span
                                aria-hidden="true"
                                className={`h-2 w-2 rounded-full ${
                                  checked ? 'bg-[var(--accent)]' : 'bg-[var(--border-strong)]'
                                }`}
                              />
                              <span className="truncate">{option.label}</span>
                            </label>
                          );
                        })}
                      </div>
                    </fieldset>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-xs font-medium text-[var(--text-secondary)]"
                    >
                      {contact.messageLabel}
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={4}
                      value={formState.message}
                      onChange={(e) => {
                        setFormState((prev) => ({ ...prev, message: e.target.value }));
                        if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }));
                      }}
                      placeholder={contact.messagePlaceholder}
                      aria-invalid={Boolean(errors.message)}
                      className="mt-2 w-full resize-y rounded-lg border border-[var(--glass-border)] bg-[var(--glass-bg-subtle)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] transition-colors duration-150 focus:border-[var(--accent)] focus:bg-[var(--glass-bg-elevated)] focus:ring-2 focus:ring-[var(--accent-subtle)] focus:outline-none"
                    />
                    {errors.message && (
                      <p className="mt-1.5 text-xs text-rose-600 dark:text-rose-400" role="alert">
                        {errors.message}
                      </p>
                    )}
                  </div>

                  <label
                    htmlFor="contact-include-cv"
                    className="flex items-start gap-2.5 text-xs leading-relaxed text-[var(--text-secondary)] cursor-pointer select-none"
                  >
                    <input
                      id="contact-include-cv"
                      name="includeCvBrief"
                      type="checkbox"
                      checked={Boolean(formState.includeCvBrief)}
                      onChange={(e) =>
                        setFormState((prev) => ({ ...prev, includeCvBrief: e.target.checked }))
                      }
                      className="mt-0.5 h-4 w-4 shrink-0 rounded border-[var(--glass-border-strong)] accent-[var(--accent)] cursor-pointer"
                    />
                    <span>{contact.includeCvLabel}</span>
                  </label>

                  <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                    <p className="inline-flex items-center gap-1.5 text-xs text-[var(--text-muted)]">
                      <Mail className="h-3.5 w-3.5 text-[var(--highlight)]" aria-hidden="true" />
                      <span>{contact.directDelivery}</span>
                    </p>
                    <button
                      type="submit"
                      className="inline-flex items-center gap-2 rounded-xl bg-[var(--accent)] px-5 py-2.5 text-xs font-semibold text-[var(--accent-contrast)] whitespace-nowrap shrink-0 shadow-[0_8px_18px_-6px_rgba(0,125,130,0.40)] transition-colors duration-150 hover:bg-[var(--accent-hover)] cursor-pointer"
                    >
                      <span>{contact.submitButton}</span>
                      <Send className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </form>
              )}
            </motion.div>
          </div>
        </div>
      </div>

      {/* Live Toast Feedback */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            transition={{ duration: 0.15 }}
            role="status"
            aria-live="polite"
            className={`fixed bottom-5 left-1/2 z-40 flex -translate-x-1/2 items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-semibold text-[var(--text-primary)] shadow-xl print:hidden ${getGlassSurfaceClass('elevated')}`}
          >
            <Check className="h-4 w-4 text-[var(--highlight)]" aria-hidden="true" />
            <span>{toastMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
