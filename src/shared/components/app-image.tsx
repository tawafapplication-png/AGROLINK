import Image, { type ImageProps } from "next/image";

const OPTIMIZABLE = /^(\/|https:\/\/picsum\.photos\/)/;

/**
 * next/image مع دعم أي رابط خارجي يضيفه المدير:
 * الصور المحلية/المرفوعة تُحسَّن، والروابط الخارجية تُعرض كما هي.
 */
export function AppImage({ src, alt, ...rest }: Omit<ImageProps, "src"> & { src: string }) {
  if (!src) return <div className="absolute inset-0 bg-gradient-to-br from-primary-100 to-primary-50" aria-hidden />;
  return <Image src={src} alt={alt} unoptimized={!OPTIMIZABLE.test(src)} {...rest} />;
}
