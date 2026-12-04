// next/image loader for the static export: images are served as-is, with the
// base path added to local paths (next/image doesn't add it to string srcs).
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

export default function imageLoader({ src }: { src: string; width: number; quality?: number }) {
  return src.startsWith("/") && !src.startsWith(basePath + "/") ? `${basePath}${src}` : src;
}
