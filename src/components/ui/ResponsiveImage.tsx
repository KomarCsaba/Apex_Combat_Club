import { getImageAsset } from '../../content';
import { useLocale } from '../../hooks/useLocale';

interface ResponsiveImageProps {
  imageId: string;
  sizes?: string;
  className?: string;
  imgClassName?: string;
  priority?: boolean;
  altOverride?: string;
}

/**
 * Optimalizált helyi AVIF + WebP képkomponens 640px és 1280px változatokkal.
 * Explicit width/height attribútummal segíti az elrendezés stabilitását (CLS = 0).
 */
export function ResponsiveImage({
  imageId,
  sizes = '(max-width: 768px) 100vw, 50vw',
  className = '',
  imgClassName = 'h-full w-full object-cover',
  priority = false,
  altOverride,
}: ResponsiveImageProps) {
  const { locale } = useLocale();
  const meta = getImageAsset(imageId);

  // Fiktív edzőkhöz nem társítunk valós személyekről készült fotót: determinisztikus
  // monogram-placeholdert rajzolunk, amely nem igényel bináris képfájlt.
  if (meta.kind === 'monogram') {
    return (
      <div
        role="img"
        aria-label={altOverride ?? meta.alt[locale]}
        className={`relative flex h-full w-full items-center justify-center overflow-hidden bg-[#141814] ${className}`}
        style={{ containerType: 'inline-size' }}
      >
        <div
          aria-hidden="true"
          className="absolute inset-0 opacity-25"
          style={{
            backgroundImage:
              'linear-gradient(135deg, #C6F432 0%, transparent 42%, transparent 58%, #C6F432 100%)',
          }}
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage:
              'repeating-linear-gradient(0deg, #F5F7F2 0px, #F5F7F2 1px, transparent 1px, transparent 14px)',
          }}
        />
        <span
          aria-hidden="true"
          className="relative font-display font-extrabold uppercase tracking-tight text-[#C6F432]"
          style={{ fontSize: 'clamp(1.25rem, 32cqw, 4.5rem)' }}
        >
          {meta.initials ?? 'APEX'}
        </span>
        <span
          aria-hidden="true"
          className="absolute bottom-1.5 left-2 right-2 text-[9px] font-bold uppercase tracking-[0.22em] text-[#929991]"
        >
          APEX COACH
        </span>
      </div>
    );
  }

  return (
    <picture className={className}>
      <source
        type="image/avif"
        srcSet={`/images/${meta.id}-640.avif 640w, /images/${meta.id}-1280.avif 1280w`}
        sizes={sizes}
      />
      <source
        type="image/webp"
        srcSet={`/images/${meta.id}-640.webp 640w, /images/${meta.id}-1280.webp 1280w`}
        sizes={sizes}
      />
      <img
        src={`/images/${meta.id}-1280.webp`}
        alt={altOverride ?? meta.alt[locale]}
        width={meta.width}
        height={meta.height}
        loading={priority ? 'eager' : 'lazy'}
        decoding={priority ? 'sync' : 'async'}
        fetchPriority={priority ? 'high' : 'auto'}
        className={`photo-editorial ${imgClassName}`}
      />
    </picture>
  );
}
