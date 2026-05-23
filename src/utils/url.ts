export function withQuery(url: string, params?: Record<string, string | number | boolean | undefined | null>) {
  if (!params) return url

  const query = Object.entries(params)
    .filter(([, value]) => value !== undefined && value !== null && value !== '')
    .map(([key, value]) => `${encodeURIComponent(key)}=${encodeURIComponent(String(value))}`)
    .join('&')

  if (!query) return url
  return `${url}${url.includes('?') ? '&' : '?'}${query}`
}
