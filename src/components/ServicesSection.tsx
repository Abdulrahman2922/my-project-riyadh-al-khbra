import { FormEvent, useState } from 'react';
import { CheckCircle2, RotateCcw, Star } from 'lucide-react';
import { TranslationDict } from '../i18n/translations';
import { ServiceRequestType, ServiceSubmission } from '../types/content';

import { CreateSubmissionInput } from '../utils/submissionsService';

interface ServicesSectionProps {
  onAddSubmission: (input: CreateSubmissionInput) => Promise<ServiceSubmission>;
  t: TranslationDict;
}

const REQUEST_TYPES: ServiceRequestType[] = ['شكوى', 'طلب خدمة', 'اقتراح', 'استفسار'];
const ROLE_VALUES = ['مقيم في المحافظة', 'زائر', 'طالب', 'معلم'] as const;

export function ServicesSection({ onAddSubmission, t }: ServicesSectionProps) {
  const [type, setType] = useState<ServiceRequestType>('شكوى');
  const [senderRole, setSenderRole] = useState<string>('مقيم في المحافظة');
  const [subject, setSubject] = useState('');
  const [details, setDetails] = useState('');
  const [rating, setRating] = useState<number>(5);
  const [hoverRating, setHoverRating] = useState<number>(0);
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submittedItem, setSubmittedItem] = useState<ServiceSubmission | null>(null);

  const typeLabel = (val: ServiceRequestType) => {
    if (val === 'شكوى') return t.reqComplaint;
    if (val === 'طلب خدمة') return t.reqService;
    if (val === 'اقتراح') return t.reqSuggestion;
    return t.reqInquiry;
  };

  const roleLabel = (val: string) => {
    if (val === 'مقيم في المحافظة') return t.roleResident;
    if (val === 'زائر') return t.roleVisitor;
    if (val === 'طالب') return t.roleStudent;
    return t.roleTeacher;
  };

  const ratingLabel = (n: number) => {
    if (n === 1) return t.rating1;
    if (n === 2) return t.rating2;
    if (n === 3) return t.rating3;
    if (n === 4) return t.rating4;
    return t.rating5;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (submitting) return;
    const cleanSubject = subject.trim().slice(0, 160);
    const cleanDetails = details.trim().slice(0, 2000);
    if (cleanSubject.length < 3) {
      setError(t.servicesErrSubject);
      return;
    }
    if (cleanDetails.length < 10) {
      setError(t.servicesErrDetails);
      return;
    }

    setSubmitting(true);
    setError('');
    setSubmittedItem(null);
    try {
      const saved = await onAddSubmission({
        type,
        subject: cleanSubject,
        details: cleanDetails,
        senderRole,
        rating,
      });
      setSubmittedItem(saved);
      setSubject('');
      setDetails('');
      setRating(5);
    } catch {
      setError(t.servicesErrSend);
    } finally {
      setSubmitting(false);
    }
  };

  const handleReset = () => {
    setSubject('');
    setDetails('');
    setRating(5);
    setError('');
    setSubmittedItem(null);
  };

  const activeStars = hoverRating || rating;

  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="py-20 border-t border-[#DFDAD0] bg-[#FFFFFF]"
    >
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5">
            <p className="text-xs font-medium text-[#8A6035] mb-2">{t.servicesKicker}</p>
            <h2 id="services-heading" className="text-3xl md:text-4xl font-bold text-[#1A1816] mb-4">
              {t.servicesTitle}
            </h2>
            <p className="text-[15px] text-[#5C574F] leading-relaxed max-w-prose mb-6">
              {t.servicesSubtitle}
            </p>
            <div className="p-4 rounded-lg bg-[#EFECE5] border border-[#DFDAD0] text-sm text-[#1A1816] leading-relaxed">
              <strong className="font-semibold block mb-1">{t.servicesPrivacyTitle}</strong>
              {t.servicesPrivacyText}
            </div>
          </div>

          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="bg-[#F8F7F4] border border-[#DFDAD0] rounded-lg p-6 md:p-8"
            >
              <fieldset className="space-y-5">
                <legend className="font-display text-2xl font-bold text-[#1A1816] pb-3 border-b border-[#DFDAD0] w-full">
                  {t.servicesLegend}
                </legend>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="srv-type"
                      className="block text-sm font-medium text-[#1A1816] mb-1.5"
                    >
                      {t.servicesTypeLabel}
                    </label>
                    <select
                      id="srv-type"
                      value={type}
                      onChange={(e) => setType(e.target.value as ServiceRequestType)}
                      className="w-full px-3.5 py-2.5 text-sm bg-[#FFFFFF] border border-[#DFDAD0] rounded-md text-[#1A1816] focus:border-[#1B4332]"
                    >
                      {REQUEST_TYPES.map((opt) => (
                        <option key={opt} value={opt}>
                          {typeLabel(opt)}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="srv-role"
                      className="block text-sm font-medium text-[#1A1816] mb-1.5"
                    >
                      {t.servicesRoleLabel}
                    </label>
                    <select
                      id="srv-role"
                      value={senderRole}
                      onChange={(e) => setSenderRole(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm bg-[#FFFFFF] border border-[#DFDAD0] rounded-md text-[#1A1816] focus:border-[#1B4332]"
                    >
                      {ROLE_VALUES.map((opt) => (
                        <option key={opt} value={opt}>
                          {roleLabel(opt)}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="srv-subject"
                    className="block text-sm font-medium text-[#1A1816] mb-1.5"
                  >
                    {t.servicesSubjectLabel}
                  </label>
                  <input
                    id="srv-subject"
                    type="text"
                    maxLength={160}
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    placeholder={t.servicesSubjectPlaceholder}
                    className="w-full px-3.5 py-2.5 text-sm bg-[#FFFFFF] border border-[#DFDAD0] rounded-md text-[#1A1816] placeholder:text-[#5C574F]/70 focus:border-[#1B4332]"
                    required
                  />
                </div>

                <div>
                  <label
                    htmlFor="srv-details"
                    className="block text-sm font-medium text-[#1A1816] mb-1.5"
                  >
                    {t.servicesDetailsLabel}
                  </label>
                  <textarea
                    id="srv-details"
                    rows={4}
                    maxLength={2000}
                    value={details}
                    onChange={(e) => setDetails(e.target.value)}
                    placeholder={t.servicesDetailsPlaceholder}
                    className="w-full px-3.5 py-2.5 text-sm bg-[#FFFFFF] border border-[#DFDAD0] rounded-md text-[#1A1816] placeholder:text-[#5C574F]/70 focus:border-[#1B4332] leading-relaxed"
                    required
                  />
                </div>

                <div className="pt-2 border-t border-[#DFDAD0]">
                  <span className="block text-sm font-medium text-[#1A1816] mb-2">
                    {t.servicesRatingLabel}
                  </span>
                  <div className="flex flex-wrap items-center gap-3">
                    <div
                      role="radiogroup"
                      aria-label={t.servicesRatingLabel}
                      className="inline-flex items-center gap-1"
                    >
                      {[1, 2, 3, 4, 5].map((num) => {
                        const filled = num <= activeStars;
                        return (
                          <button
                            key={num}
                            type="button"
                            role="radio"
                            aria-checked={rating === num}
                            aria-label={`${num} / 5 — ${ratingLabel(num)}`}
                            onClick={() => setRating(num)}
                            onMouseEnter={() => setHoverRating(num)}
                            onMouseLeave={() => setHoverRating(0)}
                            className="p-1.5 rounded-md hover:bg-[#EFECE5] transition-colors cursor-pointer"
                          >
                            <Star
                              className={`w-6 h-6 transition-colors ${
                                filled
                                  ? 'fill-[#D97706] text-[#D97706]'
                                  : 'fill-transparent text-[#A8A29E]'
                              }`}
                              aria-hidden="true"
                            />
                          </button>
                        );
                      })}
                    </div>
                    <span className="text-xs font-medium text-[#5C574F] tabular-nums">
                      {activeStars} / 5 · {ratingLabel(activeStars)}
                    </span>
                  </div>
                </div>

                {error && (
                  <p role="alert" className="text-xs font-medium text-[#991B1B]">
                    {error}
                  </p>
                )}

                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <button
                    type="submit"
                    disabled={submitting}
                    className="px-5 py-2.5 text-sm font-semibold text-white bg-[#1B4332] hover:bg-[#143325] disabled:opacity-60 rounded-md transition-colors cursor-pointer whitespace-nowrap"
                  >
                    {submitting ? t.servicesSending : t.servicesSubmit}
                  </button>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 text-sm font-medium text-[#5C574F] hover:text-[#1A1816] border border-[#DFDAD0] bg-[#FFFFFF] rounded-md transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <RotateCcw className="w-4 h-4" aria-hidden="true" />
                    <span>{t.servicesReset}</span>
                  </button>
                </div>
              </fieldset>
            </form>

            {submittedItem && (
              <div
                role="status"
                className="mt-5 p-5 rounded-lg bg-[#FFFFFF] border border-[#1B4332] text-sm"
              >
                <div className="flex items-center gap-2 font-semibold text-[#1B4332] mb-2">
                  <CheckCircle2 className="w-5 h-5 shrink-0" aria-hidden="true" />
                  <span>{t.servicesSuccess}</span>
                </div>
                <p className="text-xs text-[#5C574F] leading-relaxed">
                  {typeLabel(submittedItem.type)} ·{' '}
                  <strong className="text-[#1A1816]">{submittedItem.subject}</strong> ·{' '}
                  <strong className="text-[#1A1816] tabular-nums">{submittedItem.rating} / 5</strong>
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
