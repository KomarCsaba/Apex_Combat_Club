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
