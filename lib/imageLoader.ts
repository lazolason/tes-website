// Custom loader for static export (`output: 'export'`).
// Next.js emits srcset entries that point at pre-generated WebP variants under
// /images/responsive/. Run `npm run optimize-images` after adding images.

const RESPONSIVE_WIDTHS = [160, 320, 480, 768, 1280, 1920] as const;

function nearestWidth(width: number): number {
  return RESPONSIVE_WIDTHS.reduce((best, candidate) =>
    Math.abs(candidate - width) < Math.abs(best - width) ? candidate : best,
  );
}

interface ImageLoaderProps {
  src: string;
  width: number;
  quality?: number;
}

export default function imageLoader({ src, width }: ImageLoaderProps): string {
  if (
    !src.startsWith("/") ||
    src.endsWith(".svg") ||
    src.startsWith("/images/responsive/")
  ) {
    return src;
  }

  const [pathname] = src.split("?");
  if (!/\.(webp|png|jpe?g)$/i.test(pathname)) {
    return src;
  }

  const relative = pathname
    .replace(/^\//, "")
    .replace(/\.(webp|png|jpe?g)$/i, "");

  return `/images/responsive/${relative}-${nearestWidth(width)}.webp`;
}
