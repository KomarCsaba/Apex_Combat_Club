import { useEffect, useMemo, useRef, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useSearchParams } from 'react-router-dom';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  Clock,
  MapPin,
  Sparkles,
  User,
} from 'lucide-react';
import {
  DISCIPLINES,
  RECURRING_CLASSES,
  SCHEDULE_EXCEPTIONS,
  getCoachById,
  getDisciplineById,
  getRoomById,
} from '../../content';
import { LevelBadge } from '../../components/ui/LevelBadge';
import { useLocale } from '../../hooks/useLocale';
import { useNowBudapest } from '../../hooks/useNowBudapest';
import { formatDateLocalized } from '../../lib/formatters';
import { generateUpcomingOccurrences } from '../../lib/scheduleEngine';
import type { TrialExperienceLevel } from '../../types';

const SAMPLE_DEMO_CONTACT = {
  contactName: 'Minta Sportoló (Demo)',
  contactEmail: 'demo.sportolo@example.com',
  contactPhone: '+36 30 000 0000',
};

/**
 * Hatlépéses demonstrációs próbaedzés-jelentkezési felület React Hook Form + Zod validációval.
 * A folyamat végén automatikusan törli a kapcsolattartási mezőket.
 */
export function TrialBookingWizard() {
  const { locale, t } = useLocale();
  const now = useNowBudapest();
  const [searchParams] = useSearchParams();
  const headingRef = useRef<HTMLHeadingElement>(null);

  const upcomingTrialOccurrences = useMemo(() => {
    return generateUpcomingOccurrences(now, 14, RECURRING_CLASSES, SCHEDULE_EXCEPTIONS).filter(
      (occ) => occ.trialEligible && occ.status !== 'cancelled' && occ.startTimestampMs > now.getTime()
    );
  }, [now]);

  // A szerver az URL-paraméterek nélkül prerenderel, ezért az első kliensrender
  // sem veheti figyelembe a ?discipline=/?occurrence= előválasztást; azt csak
  // hydration után alkalmazzuk.
  const [step, setStep] = useState<number>(1);
  const [disciplineId, setDisciplineId] = useState<string>('undecided');
  const [experienceLevel, setExperienceLevel] =
    useState<TrialExperienceLevel>('complete-beginner');
  const [selectedOccurrenceId, setSelectedOccurrenceId] = useState<string>('');
  const didInitParams = useRef(false);

  useEffect(() => {
    if (didInitParams.current) return;
    const frame = window.requestAnimationFrame(() => {
      didInitParams.current = true;
      const paramDisc = searchParams.get('discipline');
      if (paramDisc && DISCIPLINES.some((d) => d.id === paramDisc || d.slug === paramDisc)) {
        setDisciplineId(
          DISCIPLINES.find((d) => d.id === paramDisc || d.slug === paramDisc)!.id
        );
      }
      const paramOcc = searchParams.get('occurrence');
      if (paramOcc && upcomingTrialOccurrences.some((o) => o.occurrenceId === paramOcc)) {
        setSelectedOccurrenceId(paramOcc);
        setStep(3);
      }
    });
    return () => window.cancelAnimationFrame(frame);
  }, [searchParams, upcomingTrialOccurrences]);
  const [confirmedSnapshot, setConfirmedSnapshot] = useState<{
    disciplineLabel: string;
    classTitle: string;
    dateLabel: string;
  } | null>(null);

  const contactSchema = useMemo(
    () =>
      z.object({
        contactName: z.string().trim().min(2, t('trial.validation.nameRequired')),
        contactEmail: z.string().trim().email(t('trial.validation.emailInvalid')),
        contactPhone: z
          .string()
          .trim()
          .refine((val) => val.replace(/\D/g, '').length >= 7, t('trial.validation.phoneInvalid')),
      }),
    [t]
  );

  type ContactFormValues = z.infer<typeof contactSchema>;

  const {
    register,
    handleSubmit,
    setValue,
    getValues,
    reset,
    formState: { errors },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    mode: 'onBlur',
    defaultValues: {
      contactName: '',
      contactEmail: '',
      contactPhone: '',
    },
  });

  useEffect(() => {
    headingRef.current?.focus();
  }, [step]);

  // Függő edzésválaszték szűrése sportág és tapasztalati szint szerint.
  const filteredOccurrences = useMemo(() => {
    return upcomingTrialOccurrences.filter((occ) => {
      if (disciplineId !== 'undecided' && occ.disciplineId !== disciplineId) {
        return false;
      }
      if (experienceLevel === 'complete-beginner') {
        return occ.level === 'beginner' || occ.level === 'all-levels';
      }
      if (experienceLevel === 'some-experience') {
        return occ.level === 'beginner' || occ.level === 'all-levels' || occ.level === 'intermediate';
      }
      return true;
    });
  }, [upcomingTrialOccurrences, disciplineId, experienceLevel]);

  // Ha sportág vagy szint módosul és a korábbi edzés már nincs a listában, visszaállítjuk.
  const handleDisciplineSelect = (nextDisc: string) => {
    setDisciplineId(nextDisc);
    if (
      selectedOccurrenceId &&
      nextDisc !== 'undecided' &&
      upcomingTrialOccurrences.find((o) => o.occurrenceId === selectedOccurrenceId)?.disciplineId !==
        nextDisc
    ) {
      setSelectedOccurrenceId('');
    }
  };

  const handleExperienceSelect = (nextExp: TrialExperienceLevel) => {
    setExperienceLevel(nextExp);
    setSelectedOccurrenceId('');
  };

  const selectedOccurrence = upcomingTrialOccurrences.find(
    (o) => o.occurrenceId === selectedOccurrenceId
  );

  const onContactValid = () => {
    setStep(5);
  };

  const handleConfirmDemo = () => {
    const discLabel =
      disciplineId === 'undecided'
        ? t('trial.undecidedDiscipline')
        : getDisciplineById(disciplineId)?.name[locale] ?? disciplineId;
    setConfirmedSnapshot({
      disciplineLabel: discLabel,
      classTitle: selectedOccurrence?.title[locale] ?? '',
      dateLabel: selectedOccurrence
        ? `${formatDateLocalized(selectedOccurrence.date, locale)} · ${selectedOccurrence.startTime}`
        : '',
    });
    // Kapcsolattartási adatok törlése a demonstrációs folyamat lezárásakor.
    reset({ contactName: '', contactEmail: '', contactPhone: '' });
    setStep(6);
  };

  const handleRestart = () => {
    setConfirmedSnapshot(null);
    setDisciplineId('undecided');
    setExperienceLevel('complete-beginner');
    setSelectedOccurrenceId('');
    reset({ contactName: '', contactEmail: '', contactPhone: '' });
    setStep(1);
  };

  const stepsLabels = [
    t('trial.step1'),
    t('trial.step2'),
    t('trial.step3'),
    t('trial.step4'),
    t('trial.step5'),
    t('trial.step6'),
  ];

  return (
    <div className="space-y-6">
      {/* Adatvédelmi és demonstrációs figyelmeztetés */}
      <div
        role="note"
        className="flex items-start gap-3 border border-[#C6F432]/50 bg-[#C6F432]/10 p-4 text-xs text-[#F5F7F2]"
      >
        <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-[#C6F432]" aria-hidden="true" />
        <p className="font-medium leading-relaxed">{t('trial.privacyAlert')}</p>
      </div>

      {/* Lépésjelző */}
      <nav aria-label="Trial booking progress" className="grid grid-cols-3 gap-2 sm:grid-cols-6">
        {stepsLabels.map((label, index) => {
          const num = index + 1;
          const active = num === step;
          const completed = num < step;
          return (
            <div
              key={label}
              className={`border px-3 py-2 text-[11px] font-bold uppercase tracking-wider ${
                active
                  ? 'border-[#C6F432] bg-[#C6F432] text-[#101210]'
                  : completed
                    ? 'border-[#C6F432]/50 bg-[#171A18] text-[#C6F432]'
                    : 'border-[#303630] bg-[#171A18] text-[#929991]'
              }`}
            >
              {label}
            </div>
          );
        })}
      </nav>

      <div className="border border-[#303630] bg-[#171A18] p-6 sm:p-8 space-y-6">
        {/* 1. lépés: Sportág */}
        {step === 1 && (
          <div className="space-y-5">
            <h2
              ref={headingRef}
              tabIndex={-1}
              className="font-display text-3xl sm:text-4xl font-extrabold uppercase focus:outline-none"
            >
              {t('trial.step1')}
            </h2>
            <button
              type="button"
              onClick={() => handleDisciplineSelect('undecided')}
              aria-pressed={disciplineId === 'undecided'}
              className={`flex w-full items-center justify-between border p-4 text-left text-sm font-bold cursor-pointer ${
                disciplineId === 'undecided'
                  ? 'border-[#C6F432] bg-[#C6F432]/15 text-[#C6F432]'
                  : 'border-[#303630] bg-[#0B0D0C] text-[#F5F7F2]'
              }`}
            >
              <span>{t('trial.undecidedDiscipline')}</span>
              {disciplineId === 'undecided' && <Check className="h-4 w-4" aria-hidden="true" />}
            </button>

            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {DISCIPLINES.map((d) => {
                const selected = disciplineId === d.id;
                return (
                  <button
                    key={d.id}
                    type="button"
                    onClick={() => handleDisciplineSelect(d.id)}
                    aria-pressed={selected}
                    data-testid={`trial-disc-${d.id}`}
                    className={`flex items-center justify-between border p-4 text-left cursor-pointer ${
                      selected
                        ? 'border-[#C6F432] bg-[#C6F432]/15 text-[#F5F7F2]'
                        : 'border-[#303630] bg-[#0B0D0C] text-[#F5F7F2] hover:border-[#C6F432]/60'
                    }`}
                  >
                    <div>
                      <span className="block text-[10px] font-bold uppercase text-[#C6F432]">
                        {d.code}
                      </span>
                      <span className="font-display text-xl font-extrabold uppercase">
                        {d.name[locale]}
                      </span>
                    </div>
                    {selected && <Check className="h-4 w-4 text-[#C6F432]" aria-hidden="true" />}
                  </button>
                );
              })}
            </div>

            <div className="flex justify-end pt-4 border-t border-[#303630]">
              <button
                type="button"
                onClick={() => setStep(2)}
                data-testid="trial-next-1"
                className="inline-flex items-center gap-1.5 bg-[#C6F432] px-6 py-3 text-xs font-extrabold uppercase tracking-widest text-[#101210] clip-chamfer cursor-pointer"
              >
                <span>{t('common.next')}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        )}

        {/* 2. lépés: Tapasztalati szint */}
        {step === 2 && (
          <div className="space-y-5">
            <div>
              <h2
                ref={headingRef}
                tabIndex={-1}
                className="font-display text-3xl sm:text-4xl font-extrabold uppercase focus:outline-none"
              >
                {t('trial.step2')}
              </h2>
              <p className="mt-1 text-xs text-[#929991]">{t('trial.experienceFilterNote')}</p>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              {(
                ['complete-beginner', 'some-experience', 'regular', 'advanced'] as const
              ).map((exp) => {
                const selected = experienceLevel === exp;
                return (
                  <button
                    key={exp}
                    type="button"
                    onClick={() => handleExperienceSelect(exp)}
                    aria-pressed={selected}
                    data-testid={`trial-exp-${exp}`}
                    className={`flex items-center justify-between border p-4 text-left text-sm font-bold cursor-pointer ${
                      selected
                        ? 'border-[#C6F432] bg-[#C6F432]/15 text-[#C6F432]'
                        : 'border-[#303630] bg-[#0B0D0C] text-[#F5F7F2]'
                    }`}
                  >
                    <span>{t(`trial.experiences.${exp}`)}</span>
                    {selected && <Check className="h-4 w-4" aria-hidden="true" />}
                  </button>
                );
              })}
            </div>

            <div className="flex justify-between pt-4 border-t border-[#303630]">
              <button
                type="button"
                onClick={() => setStep(1)}
                className="inline-flex items-center gap-1.5 border border-[#303630] bg-[#0B0D0C] px-4 py-2.5 text-xs font-bold uppercase tracking-wider cursor-pointer"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                <span>{t('common.back')}</span>
              </button>
              <button
                type="button"
                onClick={() => setStep(3)}
                data-testid="trial-next-2"
                className="inline-flex items-center gap-1.5 bg-[#C6F432] px-6 py-3 text-xs font-extrabold uppercase tracking-widest text-[#101210] clip-chamfer cursor-pointer"
              >
                <span>{t('common.next')}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        )}

        {/* 3. lépés: Közelgő próbaedzés kiválasztása */}
        {step === 3 && (
          <div className="space-y-5">
            <h2
              ref={headingRef}
              tabIndex={-1}
              className="font-display text-3xl sm:text-4xl font-extrabold uppercase focus:outline-none"
            >
              {t('trial.step3')}
            </h2>

            {filteredOccurrences.length === 0 ? (
              <div className="border border-[#303630] bg-[#0B0D0C] p-6 text-sm text-[#929991]">
                {t('trial.noClassesForSelection')}
              </div>
            ) : (
              <ul className="grid gap-3 md:grid-cols-2">
                {filteredOccurrences.slice(0, 12).map((occ) => {
                  const selected = selectedOccurrenceId === occ.occurrenceId;
                  const coach = getCoachById(occ.coachId);
                  const room = getRoomById(occ.roomId);
                  const disc = getDisciplineById(occ.disciplineId);

                  return (
                    <li key={occ.occurrenceId}>
                      <button
                        type="button"
                        onClick={() => setSelectedOccurrenceId(occ.occurrenceId)}
                        aria-pressed={selected}
                        data-testid={`trial-occ-${occ.occurrenceId}`}
                        className={`w-full border p-4 text-left transition-colors cursor-pointer ${
                          selected
                            ? 'border-[#C6F432] bg-[#C6F432]/15'
                            : 'border-[#303630] bg-[#0B0D0C] hover:border-[#C6F432]/60'
                        }`}
                      >
                        <div className="flex items-center justify-between text-xs font-bold text-[#C6F432]">
                          <span>
                            {formatDateLocalized(occ.date, locale)} · {occ.startTime}
                          </span>
                          <span>{disc?.name[locale]}</span>
                        </div>
                        <p className="mt-1 font-display text-2xl font-extrabold uppercase text-[#F5F7F2]">
                          {occ.title[locale]}
                        </p>
                        <div className="mt-2 flex flex-wrap items-center gap-3 text-xs text-[#929991]">
                          <span className="inline-flex items-center gap-1">
                            <User className="h-3.5 w-3.5 text-[#C6F432]" aria-hidden="true" />
                            {coach?.name}
                          </span>
                          <span className="inline-flex items-center gap-1">
                            <Clock className="h-3.5 w-3.5 text-[#C6F432]" aria-hidden="true" />
                            {occ.durationMinutes} {t('common.minutes')}
                          </span>
                          <span className="inline-flex items-center gap-1">
                            <MapPin className="h-3.5 w-3.5 text-[#C6F432]" aria-hidden="true" />
                            {room?.name[locale]}
                          </span>
                        </div>
                        <div className="mt-2 flex items-center justify-between">
                          <LevelBadge level={occ.level} />
                          <span className="text-[11px] text-[#929991]">
                            {t('schedule.demoCapacity', { count: occ.demoCapacity })}
                          </span>
                        </div>
                      </button>
                    </li>
                  );
                })}
              </ul>
            )}

            <div className="flex justify-between pt-4 border-t border-[#303630]">
              <button
                type="button"
                onClick={() => setStep(2)}
                className="inline-flex items-center gap-1.5 border border-[#303630] bg-[#0B0D0C] px-4 py-2.5 text-xs font-bold uppercase tracking-wider cursor-pointer"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                <span>{t('common.back')}</span>
              </button>
              <button
                type="button"
                disabled={!selectedOccurrence}
                onClick={() => setStep(4)}
                data-testid="trial-next-3"
                className="inline-flex items-center gap-1.5 bg-[#C6F432] px-6 py-3 text-xs font-extrabold uppercase tracking-widest text-[#101210] clip-chamfer disabled:opacity-40 cursor-pointer"
              >
                <span>{t('common.next')}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        )}

        {/* 4. lépés: Fiktív adatok */}
        {step === 4 && (
          <form onSubmit={handleSubmit(onContactValid)} className="space-y-5" noValidate>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2
                ref={headingRef}
                tabIndex={-1}
                className="font-display text-3xl sm:text-4xl font-extrabold uppercase focus:outline-none"
              >
                {t('trial.step4')}
              </h2>
              <button
                type="button"
                onClick={() => {
                  setValue('contactName', SAMPLE_DEMO_CONTACT.contactName, {
                    shouldValidate: true,
                  });
                  setValue('contactEmail', SAMPLE_DEMO_CONTACT.contactEmail, {
                    shouldValidate: true,
                  });
                  setValue('contactPhone', SAMPLE_DEMO_CONTACT.contactPhone, {
                    shouldValidate: true,
                  });
                }}
                data-testid="trial-fill-sample"
                className="inline-flex items-center gap-1.5 border border-[#C6F432] px-3.5 py-2 text-xs font-bold uppercase tracking-wider text-[#C6F432] hover:bg-[#C6F432] hover:text-[#101210] cursor-pointer"
              >
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{t('trial.fillSampleData')}</span>
              </button>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label htmlFor="trial-name" className="mb-1.5 block text-xs font-bold uppercase tracking-wider">
                  {t('trial.fields.name')}
                </label>
                <input
                  id="trial-name"
                  type="text"
                  {...register('contactName')}
                  className="w-full border border-[#303630] bg-[#0B0D0C] px-3.5 py-3 text-sm text-[#F5F7F2]"
                />
                {errors.contactName && (
                  <p role="alert" className="mt-1 text-xs text-rose-300">
                    {errors.contactName.message}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="trial-email" className="mb-1.5 block text-xs font-bold uppercase tracking-wider">
                  {t('trial.fields.email')}
                </label>
                <input
                  id="trial-email"
                  type="email"
                  {...register('contactEmail')}
                  className="w-full border border-[#303630] bg-[#0B0D0C] px-3.5 py-3 text-sm text-[#F5F7F2]"
                />
                {errors.contactEmail && (
                  <p role="alert" className="mt-1 text-xs text-rose-300">
                    {errors.contactEmail.message}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="trial-phone" className="mb-1.5 block text-xs font-bold uppercase tracking-wider">
                  {t('trial.fields.phone')}
                </label>
                <input
                  id="trial-phone"
                  type="tel"
                  {...register('contactPhone')}
                  className="w-full border border-[#303630] bg-[#0B0D0C] px-3.5 py-3 text-sm text-[#F5F7F2]"
                />
                {errors.contactPhone && (
                  <p role="alert" className="mt-1 text-xs text-rose-300">
                    {errors.contactPhone.message}
                  </p>
                )}
              </div>
            </div>

            <div className="flex justify-between pt-4 border-t border-[#303630]">
              <button
                type="button"
                onClick={() => setStep(3)}
                className="inline-flex items-center gap-1.5 border border-[#303630] bg-[#0B0D0C] px-4 py-2.5 text-xs font-bold uppercase tracking-wider cursor-pointer"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                <span>{t('common.back')}</span>
              </button>
              <button
                type="submit"
                data-testid="trial-next-4"
                className="inline-flex items-center gap-1.5 bg-[#C6F432] px-6 py-3 text-xs font-extrabold uppercase tracking-widest text-[#101210] clip-chamfer cursor-pointer"
              >
                <span>{t('common.next')}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </form>
        )}

        {/* 5. lépés: Összesítés szerkesztési lehetőségekkel */}
        {step === 5 && selectedOccurrence && (
          <div className="space-y-6">
            <h2
              ref={headingRef}
              tabIndex={-1}
              className="font-display text-3xl sm:text-4xl font-extrabold uppercase focus:outline-none"
            >
              {t('trial.step5')}
            </h2>

            <dl className="divide-y divide-[#303630] border border-[#303630] bg-[#0B0D0C] text-sm">
              <div className="flex items-center justify-between p-4">
                <div>
                  <dt className="text-[11px] uppercase tracking-wider text-[#929991]">
                    {t('schedule.disciplineFilter')}
                  </dt>
                  <dd className="font-bold">
                    {disciplineId === 'undecided'
                      ? t('trial.undecidedDiscipline')
                      : getDisciplineById(disciplineId)?.name[locale]}
                  </dd>
                </div>
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="text-xs font-bold uppercase text-[#C6F432] underline cursor-pointer"
                >
                  {t('common.edit')}
                </button>
              </div>

              <div className="flex items-center justify-between p-4">
                <div>
                  <dt className="text-[11px] uppercase tracking-wider text-[#929991]">
                    {t('trial.step3')}
                  </dt>
                  <dd className="font-bold">{selectedOccurrence.title[locale]}</dd>
                  <dd className="text-xs text-[#929991]">
                    {formatDateLocalized(selectedOccurrence.date, locale)} ·{' '}
                    {selectedOccurrence.startTime}–{selectedOccurrence.endTime} (
                    {selectedOccurrence.durationMinutes} {t('common.minutes')}) ·{' '}
                    {getCoachById(selectedOccurrence.coachId)?.name} ·{' '}
                    {getRoomById(selectedOccurrence.roomId)?.name[locale]}
                  </dd>
                </div>
                <button
                  type="button"
                  onClick={() => setStep(3)}
                  className="text-xs font-bold uppercase text-[#C6F432] underline cursor-pointer"
                >
                  {t('common.edit')}
                </button>
              </div>

              <div className="flex items-center justify-between p-4">
                <div>
                  <dt className="text-[11px] uppercase tracking-wider text-[#929991]">
                    {t('trial.step4')}
                  </dt>
                  <dd className="font-semibold">
                    {getValues('contactName')} · {getValues('contactEmail')}
                  </dd>
                </div>
                <button
                  type="button"
                  onClick={() => setStep(4)}
                  className="text-xs font-bold uppercase text-[#C6F432] underline cursor-pointer"
                >
                  {t('common.edit')}
                </button>
              </div>
            </dl>

            <p className="border-l-2 border-[#C6F432] bg-[#0B0D0C] p-4 text-xs text-[#929991]">
              {t('trial.summaryGearNote')}
            </p>

            <div className="flex justify-between pt-4 border-t border-[#303630]">
              <button
                type="button"
                onClick={() => setStep(4)}
                className="inline-flex items-center gap-1.5 border border-[#303630] bg-[#0B0D0C] px-4 py-2.5 text-xs font-bold uppercase tracking-wider cursor-pointer"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                <span>{t('common.back')}</span>
              </button>
              <button
                type="button"
                onClick={handleConfirmDemo}
                data-testid="trial-confirm-btn"
                className="inline-flex items-center gap-1.5 bg-[#C6F432] px-6 py-3 text-xs font-extrabold uppercase tracking-widest text-[#101210] clip-chamfer cursor-pointer"
              >
                <Check className="h-4 w-4" aria-hidden="true" />
                <span>{t('common.bookTrial')}</span>
              </button>
            </div>
          </div>
        )}

        {/* 6. lépés: Demonstrációs visszaigazolás */}
        {step === 6 && confirmedSnapshot && (
          <div
            data-testid="trial-confirmation"
            className="border-2 border-[#C6F432] bg-[#0B0D0C] p-6 sm:p-8 space-y-5"
          >
            <div className="flex items-center gap-3 text-[#C6F432]">
              <CheckCircle2 className="h-8 w-8 shrink-0" aria-hidden="true" />
              <h2
                ref={headingRef}
                tabIndex={-1}
                className="font-display text-4xl sm:text-5xl font-extrabold uppercase focus:outline-none"
              >
                {t('trial.confirmationTitle')}
              </h2>
            </div>

            <p className="text-lg font-bold text-[#F5F7F2]">{t('trial.confirmationMessage')}</p>

            <div className="border-y border-[#303630] py-4 text-xs space-y-1 text-[#929991]">
              <p>
                <strong className="text-[#F5F7F2]">{confirmedSnapshot.classTitle}</strong> —{' '}
                {confirmedSnapshot.dateLabel}
              </p>
              <p>{t('trial.confirmationCleared')}</p>
            </div>

            <button
              type="button"
              onClick={handleRestart}
              className="border border-[#C6F432] px-5 py-3 text-xs font-extrabold uppercase tracking-widest text-[#C6F432] hover:bg-[#C6F432] hover:text-[#101210] cursor-pointer"
            >
              {t('trial.newDemoBooking')}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
