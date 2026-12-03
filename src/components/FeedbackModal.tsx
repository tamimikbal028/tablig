import { useEffect, useRef, useState, type ChangeEvent, type FormEvent } from 'react';
import { CheckCircle2, ImagePlus, Send, X } from 'lucide-react';
import { UI_COPY, VISIBLE_TOPICS } from '../data/topics';
import { FEEDBACK_BUCKET, isSupabaseConfigured, supabase } from '../lib/supabase';
import type { PageRoute } from '../types/content';
import { toBengaliDigits } from '../utils/formatters';

export type FeedbackType = 'correction' | 'suggestion';

interface SelectedImage {
  id: string;
  file: File;
  previewUrl: string;
}

interface FeedbackModalProps {
  open: boolean;
  activeRoute: PageRoute;
  onClose: () => void;
}

const OTHER_TOPIC_VALUE = 'other';
const ENABLE_IMAGE_UPLOAD = false;
const MAX_IMAGES = 5;
const MAX_IMAGE_BYTES = 5 * 1024 * 1024;
const ALLOWED_MIME_TYPES = new Set(['image/jpeg', 'image/png', 'image/webp']);

function resolveInitialTopic(route: PageRoute): string {
  if (route === 'overview') {
    return UI_COPY.navigation.backToOverview;
  }
  const matched = VISIBLE_TOPICS.find((topic) => topic.id === route);
  return matched ? matched.title : OTHER_TOPIC_VALUE;
}

function createUniqueFilePath(file: File): string {
  const datePrefix = new Date().toISOString().slice(0, 10);
  const rawExt = file.name.split('.').pop()?.toLowerCase().replace(/[^a-z0-9]/g, '') ?? '';
  const fallbackExt =
    file.type === 'image/png' ? 'png' : file.type === 'image/webp' ? 'webp' : 'jpg';
  const ext = rawExt || fallbackExt;
  const uniqueId =
    typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function'
      ? crypto.randomUUID()
      : `${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
  return `${datePrefix}/${uniqueId}.${ext}`;
}

/**
 * Renders an accessible modal for submitting corrections or suggestions—with
 * optional personal info and multiple image attachments—directly to Supabase.
 */
export function FeedbackModal({ open, activeRoute, onClose }: FeedbackModalProps) {
  const [feedbackType, setFeedbackType] = useState<FeedbackType>('correction');
  const [selectedTopic, setSelectedTopic] = useState(() => resolveInitialTopic(activeRoute));
  const [message, setMessage] = useState('');
  const [senderName, setSenderName] = useState('');
  const [contactInfo, setContactInfo] = useState('');
  const [images, setImages] = useState<SelectedImage[]>([]);
  const [status, setStatus] = useState<'idle' | 'uploading' | 'submitting' | 'success' | 'error'>('idle');
  const [errorText, setErrorText] = useState('');

  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const imagesRef = useRef<SelectedImage[]>(images);
  imagesRef.current = images;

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

  useEffect(() => {
    return () => {
      for (const item of imagesRef.current) {
        URL.revokeObjectURL(item.previewUrl);
      }
    };
  }, []);

  if (!open) {
    return null;
  }

  const clearSelectedImages = () => {
    for (const item of images) {
      URL.revokeObjectURL(item.previewUrl);
    }
    setImages([]);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleImagePick = (event: ChangeEvent<HTMLInputElement>) => {
    const fileList = Array.from(event.target.files ?? []);
    event.target.value = '';
    if (fileList.length === 0) {
      return;
    }

    setErrorText('');
    const nextImages: SelectedImage[] = [];

    for (const file of fileList) {
      if (images.length + nextImages.length >= MAX_IMAGES) {
        setStatus('error');
        setErrorText(UI_COPY.feedback.maxImagesError);
        break;
      }
      if (!ALLOWED_MIME_TYPES.has(file.type)) {
        setStatus('error');
        setErrorText(UI_COPY.feedback.invalidImageTypeError);
        continue;
      }
      if (file.size > MAX_IMAGE_BYTES) {
        setStatus('error');
        setErrorText(UI_COPY.feedback.imageTooLargeError);
        continue;
      }
      nextImages.push({
        id: `${file.name}-${file.lastModified}-${Math.random().toString(36).slice(2, 7)}`,
        file,
        previewUrl: URL.createObjectURL(file),
      });
    }

    if (nextImages.length > 0) {
      setImages((prev) => [...prev, ...nextImages]);
    }
  };

  const handleRemoveImage = (imageId: string) => {
    setImages((prev) => {
      const target = prev.find((item) => item.id === imageId);
      if (target) {
        URL.revokeObjectURL(target.previewUrl);
      }
      return prev.filter((item) => item.id !== imageId);
    });
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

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

    if (!isSupabaseConfigured || !supabase) {
      setStatus('error');
      setErrorText(UI_COPY.feedback.missingConfigError);
      return;
    }

    const topicDisplay =
      selectedTopic === OTHER_TOPIC_VALUE ? UI_COPY.feedback.otherTopicOption : selectedTopic;

    setErrorText('');

    try {
      const uploadedUrls: string[] = [];

      if (ENABLE_IMAGE_UPLOAD && images.length > 0) {
        setStatus('uploading');
        for (const item of images) {
          const objectPath = createUniqueFilePath(item.file);
          const { data: uploadData, error: uploadError } = await supabase.storage
            .from(FEEDBACK_BUCKET)
            .upload(objectPath, item.file, {
              contentType: item.file.type,
              upsert: false,
            });

          if (uploadError || !uploadData) {
            setStatus('error');
            setErrorText(
              uploadError?.message
                ? `${UI_COPY.feedback.uploadError} (${uploadError.message})`
                : UI_COPY.feedback.uploadError
            );
            return;
          }

          const { data: urlData } = supabase.storage
            .from(FEEDBACK_BUCKET)
            .getPublicUrl(uploadData.path);

          uploadedUrls.push(urlData.publicUrl || uploadData.path);
        }
      }

      setStatus('submitting');
      const { error: insertError } = await supabase.from('feedback_submissions').insert({
        feedback_type: feedbackType,
        topic: topicDisplay,
        page_path: window.location.pathname || '/',
        message: trimmedMessage,
        sender_name: senderName.trim() || null,
        contact_info: contactInfo.trim() || null,
        image_urls: uploadedUrls,
      });

      if (insertError) {
        setStatus('error');
        setErrorText(
          insertError.message
            ? `${UI_COPY.feedback.genericError} (${insertError.message})`
            : UI_COPY.feedback.genericError
        );
        return;
      }

      setStatus('success');
      setMessage('');
      setSenderName('');
      setContactInfo('');
      clearSelectedImages();
    } catch {
      setStatus('error');
      setErrorText(UI_COPY.feedback.genericError);
    }
  };

  const isBusy = status === 'uploading' || status === 'submitting';
  const submitButtonText =
    status === 'uploading'
      ? UI_COPY.feedback.uploadingImagesLabel
      : status === 'submitting'
        ? UI_COPY.feedback.submittingLabel
        : UI_COPY.feedback.submitLabel;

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
        className="relative z-10 flex max-h-[90dvh] w-full max-w-lg flex-col overflow-hidden rounded-xl border border-[#E5DFD3] bg-[#FAF8F4] shadow-xl"
      >
        <div className="flex shrink-0 items-start justify-between gap-3 border-b border-[#E5DFD3] bg-[#F3EFE6] px-5 py-4">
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

        <div className="overflow-y-auto p-5 sm:p-6">
          {status === 'success' ? (
            <div>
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
            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Type Selector: Correction vs Suggestion */}
              <div>
                <div className="mb-1.5 text-[13.5px] font-semibold text-[#1C2421]">
                  {UI_COPY.feedback.typeLabel}
                </div>
                <div
                  role="group"
                  aria-label={UI_COPY.feedback.typeLabel}
                  className="grid grid-cols-2 gap-1.5 rounded-lg border border-[#E5DFD3] bg-[#EAE4D8]/75 p-1"
                >
                  {(['correction', 'suggestion'] as const).map((typeKey) => {
                    const isSelected = feedbackType === typeKey;
                    return (
                      <button
                        key={typeKey}
                        type="button"
                        onClick={() => setFeedbackType(typeKey)}
                        aria-pressed={isSelected}
                        className={`min-h-10 rounded-md px-3 py-1.5 text-[14px] transition-colors duration-150 ${
                          isSelected
                            ? 'bg-white font-semibold text-[#0F5C43] shadow-[0_1px_2px_rgba(28,36,33,0.06)]'
                            : 'font-medium text-[#5A6560] hover:text-[#1C2421]'
                        }`}
                      >
                        {UI_COPY.feedback.types[typeKey]}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Topic / Page */}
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

              {/* Message Textarea */}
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

              {/* Optional Name & Personal Contact */}
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="feedback-name"
                    className="mb-1.5 block text-[13.5px] font-semibold text-[#1C2421]"
                  >
                    {UI_COPY.feedback.nameLabel}
                  </label>
                  <input
                    id="feedback-name"
                    type="text"
                    value={senderName}
                    onChange={(event) => setSenderName(event.target.value)}
                    placeholder={UI_COPY.feedback.namePlaceholder}
                    className="min-h-11 w-full rounded-lg border border-[#E5DFD3] bg-white px-3 py-2 text-[14.5px] text-[#1C2421] placeholder:text-[#5A6560]/75 transition-colors duration-150 focus:border-[#0F5C43] focus:outline-none"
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
                    value={contactInfo}
                    onChange={(event) => setContactInfo(event.target.value)}
                    placeholder={UI_COPY.feedback.contactPlaceholder}
                    className="min-h-11 w-full rounded-lg border border-[#E5DFD3] bg-white px-3 py-2 text-[14.5px] text-[#1C2421] placeholder:text-[#5A6560]/75 transition-colors duration-150 focus:border-[#0F5C43] focus:outline-none"
                  />
                </div>
              </div>

              {/* Multiple Image Attachment (hidden until Storage is enabled) */}
              {ENABLE_IMAGE_UPLOAD && (
                <div>
                  <div className="mb-1.5 flex items-center justify-between gap-2">
                    <span className="text-[13.5px] font-semibold text-[#1C2421]">
                      {UI_COPY.feedback.imagesLabel}
                    </span>
                    {images.length > 0 && (
                      <span className="text-[12.5px] font-medium tabular-nums text-[#0F5C43]">
                        {toBengaliDigits(images.length)}/{toBengaliDigits(MAX_IMAGES)}
                      </span>
                    )}
                  </div>

                  <input
                    ref={fileInputRef}
                    id="feedback-images"
                    type="file"
                    accept="image/jpeg,image/png,image/webp"
                    multiple
                    disabled={isBusy || images.length >= MAX_IMAGES}
                    onChange={handleImagePick}
                    className="hidden"
                  />

                  <label
                    htmlFor="feedback-images"
                    className={`flex min-h-11 w-full items-center justify-center gap-2 rounded-lg border border-dashed border-[#9CC7B4] bg-white px-3 py-2.5 text-[14px] font-medium text-[#0F5C43] transition-colors duration-150 ${
                      isBusy || images.length >= MAX_IMAGES
                        ? 'cursor-not-allowed opacity-50'
                        : 'cursor-pointer hover:border-[#0F5C43] hover:bg-[#EAF5F0]/60'
                    }`}
                  >
                    <ImagePlus className="h-4 w-4 shrink-0" strokeWidth={1.9} aria-hidden="true" />
                    <span>{UI_COPY.feedback.addImagesButton}</span>
                  </label>
                  <p className="mt-1 text-[12px] text-[#5A6560]">{UI_COPY.feedback.imagesHint}</p>

                  {images.length > 0 && (
                    <div className="mt-2.5 grid grid-cols-3 gap-2 sm:grid-cols-5">
                      {images.map((item) => (
                        <div
                          key={item.id}
                          className="group relative aspect-square overflow-hidden rounded-lg border border-[#E5DFD3] bg-white"
                        >
                          <img
                            src={item.previewUrl}
                            alt={item.file.name}
                            className="h-full w-full object-cover"
                          />
                          <button
                            type="button"
                            onClick={() => handleRemoveImage(item.id)}
                            disabled={isBusy}
                            aria-label={UI_COPY.feedback.removeImageAria}
                            className="absolute top-1 right-1 inline-flex h-6 w-6 items-center justify-center rounded-full bg-[#1C2421]/75 text-white transition-colors duration-150 hover:bg-[#1C2421]"
                          >
                            <X className="h-3.5 w-3.5" strokeWidth={2.2} />
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}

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
                disabled={isBusy}
                className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl border border-[#0F5C43] bg-[#0F5C43] px-4 py-2.5 text-[15px] font-semibold text-white transition-colors duration-150 hover:bg-[#0B4A35] disabled:cursor-not-allowed disabled:opacity-65"
              >
                <Send className="h-4 w-4 shrink-0" strokeWidth={2} aria-hidden="true" />
                <span>{submitButtonText}</span>
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
