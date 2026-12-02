import { useEffect, useState, type FormEvent } from 'react';
import { CheckCircle2, Send, X } from 'lucide-react';
import { UI_COPY, VISIBLE_TOPICS } from '../data/topics';
import type { PageRoute } from '../types/content';

interface FeedbackModalProps {
  open: boolean;
  activeRoute: PageRoute;
  onClose: () => void;
}

const OTHER_TOPIC_VALUE = 'other';

function resolveInitialTopic(route: PageRoute): string {
  if (route === 'overview') {
    return UI_COPY.navigation.backToOverview;
  }
  const matched = VISIBLE_TOPICS.find((topic) => topic.id === route);
  return matched ? matched.title : OTHER_TOPIC_VALUE;
}

/**
 * Renders a calm, accessible modal for reporting content corrections or
 * suggestions via Web3Forms without exposing the maintainer's email address.
 */
export function FeedbackModal({ open, activeRoute, onClose }: FeedbackModalProps) {
  const [selectedTopic, setSelectedTopic] = useState(() => resolveInitialTopic(activeRoute));
  const [message, setMessage] = useState('');
  const [contact, setContact] = useState('');
  const [botcheck, setBotcheck] = useState(false);
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [errorText, setErrorText] = useState('');

  useEffect(() => {
    if (!open) {
      return;
    }

    setSelectedTopic(resolveInitialTopic(activeRoute));
    setStatus('idle');
    setErrorText('');

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [open, activeRoute, onClose]);

  if (!open) {
    return null;
  }

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (botcheck) {
      return;
    }

    const trimmedMessage = message.trim();
    if (!trimmedMessage) {
      setStatus('error');
      setErrorText(UI_COPY.feedback.emptyMessageError);
      return;
    }

    if (typeof navigator !== 'undefined' && !navigator.onLine) {
      setStatus('error');
      setErrorText(UI_COPY.feedback.offlineError);
      return;
    }

    const accessKey = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY?.trim();
    if (!accessKey) {
      setStatus('error');
      setErrorText(UI_COPY.feedback.missingKeyError);
      return;
    }

    const topicDisplay =
      selectedTopic === OTHER_TOPIC_VALUE ? UI_COPY.feedback.otherTopicOption : selectedTopic;

    setStatus('submitting');
    setErrorText('');

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: accessKey,
          subject: `${UI_COPY.brandTitle} (${UI_COPY.brandSubtitle}) — ${topicDisplay}`,
          from_name: UI_COPY.brandSubtitle,
          topic: topicDisplay,
          message: trimmedMessage,
          contact: contact.trim() || 'দেওয়া হয়নি',
          botcheck: '',
        }),
      });

      const data = (await response.json()) as { success?: boolean; message?: string };
      if (!response.ok || !data.success) {
        setStatus('error');
        setErrorText(UI_COPY.feedback.genericError);
        return;
      }

      setStatus('success');
      setMessage('');
      setContact('');
    } catch {
      setStatus('error');
      setErrorText(UI_COPY.feedback.genericError);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        onClick={onClose}
        className="absolute inset-0 bg-[#1C2421]/40 backdrop-blur-[1px]"
      />

      {/* Modal Surface */}
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="feedback-modal-title"
        className="relative z-10 w-full max-w-md overflow-hidden rounded-xl border border-[#E5DFD3] bg-[#FAF8F4] shadow-xl"
      >
        <div className="flex items-start justify-between gap-3 border-b border-[#E5DFD3] bg-[#F3EFE6] px-5 py-4">
          <div>
            <h2
              id="feedback-modal-title"
              className="text-[18px] font-bold leading-snug text-[#1C2421]"
            >
              {UI_COPY.feedback.modalTitle}
            </h2>
            <p className="mt-0.5 text-[13.5px] leading-snug text-[#5A6560]">
              {UI_COPY.feedback.modalSubtitle}
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label={UI_COPY.feedback.closeLabel}
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#E5DFD3] bg-white text-[#5A6560] transition-colors duration-150 hover:border-[#9CC7B4] hover:text-[#1C2421]"
          >
            <X className="h-4 w-4" strokeWidth={2} />
          </button>
        </div>

        {status === 'success' ? (
          <div className="p-5 sm:p-6">
            <div className="rounded-xl border border-[#9CC7B4] bg-[#EAF5F0] px-4 py-4">
              <div className="flex items-center gap-2 text-[#0F5C43]">
                <CheckCircle2 className="h-5 w-5 shrink-0" strokeWidth={2} aria-hidden="true" />
                <span className="text-[16px] font-semibold">
                  {UI_COPY.feedback.successTitle}
                </span>
              </div>
              <p className="mt-2 text-[14.5px] leading-relaxed text-[#1C2421]">
                {UI_COPY.feedback.successMessage}
              </p>
            </div>

            <button
              type="button"
              onClick={onClose}
              className="mt-4 inline-flex min-h-11 w-full items-center justify-center rounded-xl border border-[#9CC7B4] bg-white px-4 py-2 text-[14.5px] font-semibold text-[#0F5C43] transition-colors duration-150 hover:border-[#0F5C43] hover:bg-[#EAF5F0]"
            >
              {UI_COPY.feedback.closeLabel}
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4 p-5 sm:p-6">
            {/* Hidden Honeypot against automated spam */}
            <input
              type="checkbox"
              name="botcheck"
              checked={botcheck}
              onChange={(event) => setBotcheck(event.target.checked)}
              tabIndex={-1}
              autoComplete="off"
              className="hidden"
              aria-hidden="true"
            />

            <div>
              <label
                htmlFor="feedback-topic"
                className="mb-1.5 block text-[13.5px] font-semibold text-[#1C2421]"
              >
                {UI_COPY.feedback.topicLabel}
              </label>
              <select
                id="feedback-topic"
                value={selectedTopic}
                onChange={(event) => setSelectedTopic(event.target.value)}
                className="min-h-11 w-full rounded-lg border border-[#E5DFD3] bg-white px-3 py-2 text-[14.5px] text-[#1C2421] transition-colors duration-150 focus:border-[#0F5C43] focus:outline-none"
              >
                <option value={UI_COPY.navigation.backToOverview}>
                  {UI_COPY.navigation.backToOverview}
                </option>
                {VISIBLE_TOPICS.map((topic) => (
                  <option key={topic.id} value={topic.title}>
                    {topic.title}
                  </option>
                ))}
                <option value={OTHER_TOPIC_VALUE}>{UI_COPY.feedback.otherTopicOption}</option>
              </select>
            </div>

            <div>
              <label
                htmlFor="feedback-message"
                className="mb-1.5 block text-[13.5px] font-semibold text-[#1C2421]"
              >
                {UI_COPY.feedback.messageLabel}
              </label>
              <textarea
                id="feedback-message"
                rows={4}
                required
                value={message}
                onChange={(event) => setMessage(event.target.value)}
                placeholder={UI_COPY.feedback.messagePlaceholder}
                className="min-h-28 w-full resize-y rounded-lg border border-[#E5DFD3] bg-white px-3 py-2.5 text-[14.5px] leading-relaxed text-[#1C2421] placeholder:text-[#5A6560]/75 transition-colors duration-150 focus:border-[#0F5C43] focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="feedback-contact"
                className="mb-1.5 block text-[13.5px] font-semibold text-[#1C2421]"
              >
                {UI_COPY.feedback.contactLabel}
              </label>
              <input
                id="feedback-contact"
                type="text"
                value={contact}
                onChange={(event) => setContact(event.target.value)}
                placeholder={UI_COPY.feedback.contactPlaceholder}
                className="min-h-11 w-full rounded-lg border border-[#E5DFD3] bg-white px-3 py-2 text-[14.5px] text-[#1C2421] placeholder:text-[#5A6560]/75 transition-colors duration-150 focus:border-[#0F5C43] focus:outline-none"
              />
            </div>

            {status === 'error' && errorText && (
              <p
                role="alert"
                className="rounded-lg border border-[#E5C5C0] bg-[#FDF4F3] px-3.5 py-2.5 text-[13.5px] leading-snug text-[#8C2D25]"
              >
                {errorText}
              </p>
            )}

            <button
              type="submit"
              disabled={status === 'submitting'}
              className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl border border-[#0F5C43] bg-[#0F5C43] px-4 py-2.5 text-[15px] font-semibold text-white transition-colors duration-150 hover:bg-[#0B4A35] disabled:cursor-not-allowed disabled:opacity-65"
            >
              <Send className="h-4 w-4 shrink-0" strokeWidth={2} aria-hidden="true" />
              <span>
                {status === 'submitting'
                  ? UI_COPY.feedback.submittingLabel
                  : UI_COPY.feedback.submitLabel}
              </span>
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
