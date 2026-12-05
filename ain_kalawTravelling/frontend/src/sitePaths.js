const basePath = import.meta.env.BASE_URL.replace(/\/$/, '')

// Application routes use a leading slash. External URLs and local fragments retain their meaning.
export function siteUrl(path) {
  if (!basePath || !path?.startsWith('/') || path.startsWith('//')) return path
  return basePath + path
}

export function appPathname(pathname) {
  if (pathname === basePath) return '/'
  return pathname.startsWith(basePath + '/') ? pathname.slice(basePath.length) : pathname
}
