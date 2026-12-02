import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Clock, ExternalLink } from 'lucide-react';
import { getArticleById, getArticleBySlug, getDisciplineById } from '../content';
import { ResponsiveImage } from '../components/ui/ResponsiveImage';
import { SeoHead } from '../components/ui/SeoHead';
import { useLocale } from '../hooks/useLocale';
import { formatDateLocalized } from '../lib/formatters';
import { NotFoundPage } from './NotFoundPage';

export function JournalArticlePage() {
  const { slug } = useParams<{ slug: string }>();
  const { locale, t, localizedPath } = useLocale();

  const article = slug ? getArticleBySlug(slug) : undefined;
  if (!article) {
    return <NotFoundPage />;
  }

  const relatedArticles = article.relatedArticleIds
    .map((id) => getArticleById(id))
    .filter((a): a is NonNullable<typeof a> => Boolean(a));

  return (
    <>
      <SeoHead
        title={article.title[locale]}
        description={article.excerpt[locale]}
        locale={locale}
      />

      <article className="bg-[#0B0D0C] py-12 sm:py-18">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-10 space-y-10">
          <Link
            to={localizedPath('journal')}
            className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#C6F432] hover:underline"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>{t('nav.journal')}</span>
          </Link>

          <header className="space-y-4">
            <div className="flex items-center gap-4 text-xs font-bold uppercase text-[#C6F432]">
              <span>{formatDateLocalized(article.publishedAt, locale)}</span>
              <span className="inline-flex items-center gap-1 text-[#929991]">
                <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                {t('journal.readingTime', { minutes: article.readingMinutes })}
              </span>
            </div>
            <h1 className="font-display text-4xl sm:text-6xl font-extrabold uppercase leading-[0.95]">
              {article.title[locale]}
            </h1>
            <p className="text-base leading-relaxed text-[#929991]">{article.excerpt[locale]}</p>
          </header>

          <div className="aspect-video overflow-hidden border border-[#303630] clip-chamfer-lg">
            <ResponsiveImage
              imageId={article.imageId}
              priority
              sizes="(max-width: 1024px) 100vw, 896px"
            />
          </div>

          <div className="space-y-8">
            {article.sections.map((sec) => (
              <section key={sec.heading[locale]} className="space-y-3">
                <h2 className="font-display text-3xl font-extrabold uppercase text-[#C6F432]">
                  {sec.heading[locale]}
                </h2>
                {sec.paragraphs[locale].map((p) => (
                  <p key={p} className="text-base leading-relaxed text-[#F5F7F2]/90">
                    {p}
                  </p>
                ))}
              </section>
            ))}
          </div>

          {article.references && article.references.length > 0 && (
            <div className="border border-[#303630] bg-[#171A18] p-5 space-y-2">
              <h2 className="text-xs font-extrabold uppercase tracking-widest text-[#C6F432]">
                {t('journal.referencesTitle')}
              </h2>
              <ul className="space-y-1.5 text-xs">
                {article.references.map((ref) => (
                  <li key={ref.url}>
                    <a
                      href={ref.url}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="inline-flex items-center gap-1.5 text-[#F5F7F2]/85 underline hover:text-[#C6F432]"
                    >
                      <span>{ref.label}</span>
                      <ExternalLink className="h-3 w-3" aria-hidden="true" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Kapcsolódó sportágak és cikkek */}
          <div className="grid gap-6 border-t border-[#303630] pt-8 md:grid-cols-2">
            <div>
              <h2 className="mb-3 text-xs font-extrabold uppercase tracking-widest text-[#929991]">
                {t('journal.relatedDisciplines')}
              </h2>
              <div className="flex flex-wrap gap-2">
                {article.relatedDisciplineIds.map((did) => {
                  const d = getDisciplineById(did);
                  if (!d) return null;
                  return (
                    <Link
                      key={did}
                      to={localizedPath(`disciplines/${d.slug}`)}
                      className="border border-[#303630] bg-[#171A18] px-3 py-1.5 text-xs font-bold uppercase hover:border-[#C6F432]"
                    >
                      {d.name[locale]}
                    </Link>
                  );
                })}
              </div>
            </div>

            <div>
              <h2 className="mb-3 text-xs font-extrabold uppercase tracking-widest text-[#929991]">
                {t('journal.relatedArticles')}
              </h2>
              <ul className="space-y-2 text-xs">
                {relatedArticles.map((ra) => (
                  <li key={ra.id}>
                    <Link
                      to={localizedPath(`journal/${ra.slug}`)}
                      className="font-bold text-[#C6F432] hover:underline"
                    >
                      {ra.title[locale]} →
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </article>
    </>
  );
}
