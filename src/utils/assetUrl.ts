export function resolveAssetPath(
  relativePath: string,
  baseUrl: string = import.meta.env?.BASE_URL ?? '/'
): string {
  const cleanPath = relativePath.replace(/^\/+/, '');
  const normalizedBase = baseUrl || '/';
  return normalizedBase.endsWith('/')
    ? `${normalizedBase}${cleanPath}`
    : `${normalizedBase}/${cleanPath}`;
}
