import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { ArrowUpRight, CheckCircle2, Clock, Info, Mail, MapPin, Phone } from 'lucide-react';
import { SITE_CONFIG } from '../config/site';
import { SeoHead } from '../components/ui/SeoHead';
import { useLocale } from '../hooks/useLocale';

export function ContactPage() {
  const { locale, t, localizedPath } = useLocale();
  const [sent, setSent] = useState(false);

  const schema = z.object({
    name: z.string().trim().min(2, t('trial.validation.nameRequired')),
    email: z.string().trim().email(t('trial.validation.emailInvalid')),
    message: z.string().trim().min(5, t('trial.validation.nameRequired')),
  });

  type FormValues = z.infer<typeof schema>;
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormValues>({ resolver: zodResolver(schema) });

  const onSubmit = () => {
    setSent(true);
    reset({ name: '', email: '', message: '' });
  };

  return (
    <>
      <SeoHead
        title={t('contact.pageTitle')}
        description={t('contact.pageSubtitle')}
        locale={locale}
      />

      <section className="bg-[#0B0D0C] py-14 sm:py-20">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10 space-y-12">
          <div className="border-b border-[#303630] pb-8 space-y-3">
            <span className="text-xs font-extrabold uppercase tracking-[0.22em] text-[#C6F432]">
              APEX // {t('common.demoBadge')}
            </span>
            <h1 className="font-display text-5xl sm:text-7xl font-extrabold uppercase tracking-tight">
              {t('contact.pageTitle')}
            </h1>
            <p className="max-w-2xl text-sm sm:text-base text-[#929991]">
              {t('contact.pageSubtitle')}
            </p>
            <div className="flex items-start gap-2 text-xs text-[#C6F432]">
              <Info className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{t('contact.demoNotice')}</span>
            </div>
          </div>

          <div className="grid gap-8 lg:grid-cols-12">
            {/* Lokáció & nyitvatartás */}
            <div className="lg:col-span-5 space-y-6">
              <div className="border border-[#303630] bg-[#171A18] p-6 space-y-4 text-sm">
                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#C6F432]" aria-hidden="true" />
                  <div>
                    <p className="text-xs font-bold uppercase text-[#929991]">Budapest</p>
                    <p className="font-semibold">{SITE_CONFIG.demoLocation[locale]}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Mail className="mt-0.5 h-5 w-5 shrink-0 text-[#C6F432]" aria-hidden="true" />
                  <div>
                    <p className="text-xs font-bold uppercase text-[#929991]">E-mail (DEMO)</p>
                    <p className="font-semibold">{SITE_CONFIG.demoEmail}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Phone className="mt-0.5 h-5 w-5 shrink-0 text-[#C6F432]" aria-hidden="true" />
                  <div>
                    <p className="text-xs font-bold uppercase text-[#929991]">Telefon (DEMO)</p>
                    <p className="font-semibold">{SITE_CONFIG.demoPhone}</p>
                  </div>
                </div>
              </div>

              <div className="border border-[#303630] bg-[#171A18] p-6 space-y-3 text-sm">
                <h2 className="flex items-center gap-2 font-display text-2xl font-extrabold uppercase">
                  <Clock className="h-5 w-5 text-[#C6F432]" aria-hidden="true" />
                  <span>{t('contact.hoursTitle')}</span>
                </h2>
                <dl className="space-y-2 text-xs">
                  <div className="flex justify-between border-b border-[#303630] pb-1.5">
                    <dt className="text-[#929991]">{t('contact.weekdays')}</dt>
                    <dd className="font-bold">{SITE_CONFIG.openingHours.weekdays}</dd>
                  </div>
                  <div className="flex justify-between border-b border-[#303630] pb-1.5">
                    <dt className="text-[#929991]">{t('contact.saturday')}</dt>
                    <dd className="font-bold">{SITE_CONFIG.openingHours.saturday}</dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="text-[#929991]">{t('contact.sunday')}</dt>
                    <dd className="font-bold">{SITE_CONFIG.openingHours.sunday}</dd>
                  </div>
                </dl>
              </div>

              <div className="flex flex-wrap gap-3">
                <Link
                  to={localizedPath('facilities')}
                  className="border border-[#303630] bg-[#171A18] px-4 py-3 text-xs font-bold uppercase tracking-wider hover:border-[#C6F432]"
                >
                  {t('nav.facilities')}
                </Link>
                <Link
                  to={localizedPath('schedule')}
                  className="border border-[#303630] bg-[#171A18] px-4 py-3 text-xs font-bold uppercase tracking-wider hover:border-[#C6F432]"
                >
                  {t('nav.schedule')}
                </Link>
                <Link
                  to={localizedPath('trial')}
                  className="inline-flex items-center gap-1.5 bg-[#C6F432] px-4 py-3 text-xs font-extrabold uppercase tracking-wider text-[#101210] clip-chamfer"
                >
                  <span>{t('common.trialCta')}</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            {/* Demonstrációs kapcsolatfelvételi űrlap */}
            <div className="lg:col-span-7 border border-[#303630] bg-[#171A18] p-6 sm:p-8 space-y-5">
              <h2 className="font-display text-3xl font-extrabold uppercase">
                {t('contact.formTitle')}
              </h2>

              {sent ? (
                <div className="flex items-center gap-3 border border-[#C6F432] bg-[#0B0D0C] p-5 text-sm text-[#C6F432]">
                  <CheckCircle2 className="h-5 w-5 shrink-0" aria-hidden="true" />
                  <span>{t('contact.formSuccess')}</span>
                </div>
              ) : (
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
                  <div>
                    <label htmlFor="contact-name" className="mb-1 block text-xs font-bold uppercase">
                      {t('trial.fields.name')}
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      {...register('name')}
                      className="w-full border border-[#303630] bg-[#0B0D0C] px-3.5 py-2.5 text-sm"
                    />
                    {errors.name && (
                      <p role="alert" className="mt-1 text-xs text-rose-300">
                        {errors.name.message}
                      </p>
                    )}
                  </div>
                  <div>
                    <label htmlFor="contact-email" className="mb-1 block text-xs font-bold uppercase">
                      {t('trial.fields.email')}
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      {...register('email')}
                      className="w-full border border-[#303630] bg-[#0B0D0C] px-3.5 py-2.5 text-sm"
                    />
                    {errors.email && (
                      <p role="alert" className="mt-1 text-xs text-rose-300">
                        {errors.email.message}
                      </p>
                    )}
                  </div>
                  <div>
                    <label htmlFor="contact-msg" className="mb-1 block text-xs font-bold uppercase">
                      {locale === 'hu' ? 'Üzenet (minta)' : 'Message (sample)'}
                    </label>
                    <textarea
                      id="contact-msg"
                      rows={4}
                      {...register('message')}
                      className="w-full border border-[#303630] bg-[#0B0D0C] px-3.5 py-2.5 text-sm"
                    />
                    {errors.message && (
                      <p role="alert" className="mt-1 text-xs text-rose-300">
                        {errors.message.message}
                      </p>
                    )}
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
        </div>
      </section>
    </>
  );
}
