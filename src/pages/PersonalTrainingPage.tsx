import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Check, CheckCircle2, Clock } from 'lucide-react';
import { COACHES, PERSONAL_TRAINING_SERVICES, getDisciplineById } from '../content';
import { ResponsiveImage } from '../components/ui/ResponsiveImage';
import { SeoHead } from '../components/ui/SeoHead';
import { useLocale } from '../hooks/useLocale';
import { formatPriceHuf } from '../lib/formatters';

export function PersonalTrainingPage() {
  const { locale, t, localizedPath } = useLocale();
  const [submitted, setSubmitted] = useState(false);

  const ptCoaches = COACHES.filter((c) => c.offersPersonalTraining);

  const schema = z.object({
    name: z.string().trim().min(2, t('trial.validation.nameRequired')),
    email: z.string().trim().email(t('trial.validation.emailInvalid')),
    coachId: z.string().min(1),
    serviceId: z.string().min(1),
  });

  type FormValues = z.infer<typeof schema>;
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      name: '',
      email: '',
      coachId: ptCoaches[0]?.id ?? '',
      serviceId: PERSONAL_TRAINING_SERVICES[0]?.id ?? '',
    },
  });

  const onSubmit = () => {
    setSubmitted(true);
    reset({ name: '', email: '', coachId: ptCoaches[0]?.id ?? '', serviceId: PERSONAL_TRAINING_SERVICES[0]?.id ?? '' });
  };

  return (
    <>
      <SeoHead
        title={t('personalTraining.pageTitle')}
        description={t('personalTraining.pageSubtitle')}
        locale={locale}
      />

      <section className="bg-[#0B0D0C] py-14 sm:py-20">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10 space-y-14">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center border-b border-[#303630] pb-12">
            <div className="lg:col-span-6 space-y-4">
              <span className="text-xs font-extrabold uppercase tracking-[0.22em] text-[#C6F432]">
                APEX // 1:1 COACHING
              </span>
              <h1 className="font-display text-5xl sm:text-7xl font-extrabold uppercase leading-[0.9]">
                {t('personalTraining.pageTitle')}
              </h1>
              <p className="text-sm sm:text-base text-[#929991]">
                {t('personalTraining.pageSubtitle')}
              </p>
            </div>

            <div className="lg:col-span-6">
              <div className="aspect-video overflow-hidden border border-[#303630] clip-chamfer-lg">
                <ResponsiveImage
                  imageId="personal-training-pads"
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
            </div>
          </div>

          {/* Demonstrációs árak és formátumok */}
          <div className="grid gap-6 md:grid-cols-3">
            {PERSONAL_TRAINING_SERVICES.map((srv) => (
              <div
                key={srv.id}
                className="flex flex-col justify-between border border-[#303630] bg-[#171A18] p-6 space-y-5"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-xs font-bold text-[#C6F432]">
                    <span>{srv.code}</span>
                    <span className="inline-flex items-center gap-1">
                      <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                      {srv.durationMinutes} {t('common.minutes')}
                    </span>
                  </div>
                  <h2 className="font-display text-3xl font-extrabold uppercase">
                    {srv.title[locale]}
                  </h2>
                  <p className="text-xs text-[#929991] leading-relaxed">{srv.summary[locale]}</p>
                  <p className="font-display text-4xl font-extrabold text-[#F5F7F2] pt-2">
                    {formatPriceHuf(srv.demoPriceHuf, locale)}
                  </p>
                </div>

                <ul className="space-y-2 border-t border-[#303630] pt-4 text-xs">
                  {srv.included[locale].map((inc) => (
                    <li key={inc} className="flex items-start gap-2">
                      <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#C6F432]" aria-hidden="true" />
                      <span>{inc}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Személyi edzést kínáló edzők */}
          <div className="space-y-5">
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold uppercase">
              {t('coaches.filterPtOnly')} ({ptCoaches.length})
            </h2>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {ptCoaches.map((c) => (
                <Link
                  key={c.id}
                  to={localizedPath(`coaches/${c.slug}`)}
                  className="flex items-center gap-4 border border-[#303630] bg-[#171A18] p-4 hover:border-[#C6F432]"
                >
                  <div className="h-20 w-16 shrink-0 overflow-hidden">
                    <ResponsiveImage imageId={c.imageId} sizes="80px" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[10px] font-bold uppercase text-[#C6F432]">
                      {c.disciplineIds.map((id) => getDisciplineById(id)?.name[locale]).join(' · ')}
                    </p>
                    <h3 className="font-display text-2xl font-extrabold uppercase">{c.name}</h3>
                    <p className="text-xs text-[#929991] line-clamp-2">{c.ptFocus[locale]}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>

          {/* Demonstrációs érdeklődési űrlap */}
          <div className="border border-[#303630] bg-[#171A18] p-6 sm:p-8 max-w-2xl space-y-5">
            <div>
              <h2 className="font-display text-3xl font-extrabold uppercase">
                {t('personalTraining.formTitle')}
              </h2>
              <p className="mt-1 text-xs text-[#929991]">{t('personalTraining.formNote')}</p>
            </div>

            {submitted ? (
              <div className="flex items-center gap-3 border border-[#C6F432] bg-[#0B0D0C] p-4 text-sm text-[#C6F432]">
                <CheckCircle2 className="h-5 w-5 shrink-0" aria-hidden="true" />
                <span>{t('personalTraining.formSuccess')}</span>
              </div>
            ) : (
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="pt-name" className="mb-1 block text-xs font-bold uppercase">
                      {t('trial.fields.name')}
                    </label>
                    <input
                      id="pt-name"
                      type="text"
                      {...register('name')}
                      className="w-full border border-[#303630] bg-[#0B0D0C] px-3 py-2.5 text-sm"
                    />
                    {errors.name && (
                      <p role="alert" className="mt-1 text-xs text-rose-300">
                        {errors.name.message}
                      </p>
                    )}
                  </div>
                  <div>
                    <label htmlFor="pt-email" className="mb-1 block text-xs font-bold uppercase">
                      {t('trial.fields.email')}
                    </label>
                    <input
                      id="pt-email"
                      type="email"
                      {...register('email')}
                      className="w-full border border-[#303630] bg-[#0B0D0C] px-3 py-2.5 text-sm"
                    />
                    {errors.email && (
                      <p role="alert" className="mt-1 text-xs text-rose-300">
                        {errors.email.message}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="pt-coach" className="mb-1 block text-xs font-bold uppercase">
                      {t('schedule.coachFilter')}
                    </label>
                    <select
                      id="pt-coach"
                      {...register('coachId')}
                      className="w-full border border-[#303630] bg-[#0B0D0C] px-3 py-2.5 text-xs"
                    >
                      {ptCoaches.map((c) => (
                        <option key={c.id} value={c.id}>
                          {c.name}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label htmlFor="pt-service" className="mb-1 block text-xs font-bold uppercase">
                      {t('nav.personalTraining')}
                    </label>
                    <select
                      id="pt-service"
                      {...register('serviceId')}
                      className="w-full border border-[#303630] bg-[#0B0D0C] px-3 py-2.5 text-xs"
                    >
                      {PERSONAL_TRAINING_SERVICES.map((s) => (
                        <option key={s.id} value={s.id}>
                          {s.title[locale]}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <button
                  type="submit"
                  className="bg-[#C6F432] px-6 py-3 text-xs font-extrabold uppercase tracking-widest text-[#101210] clip-chamfer cursor-pointer"
                >
                  {t('common.next')}
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
