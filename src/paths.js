export const siteBase = import.meta.env.BASE_URL

export function assetPath(path) {
  return `${siteBase}${path.replace(/^\/+/, '')}`
}

export function sitePath(path = '') {
  return `${siteBase}${path.replace(/^\/+/, '')}`
}
