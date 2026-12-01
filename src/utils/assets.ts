export function publicAsset(relativePath: string): string {
  const cleanBase = import.meta.env.BASE_URL.endsWith('/')
    ? import.meta.env.BASE_URL
    : `${import.meta.env.BASE_URL}/`
  const cleanRel = relativePath.startsWith('/') ? relativePath.slice(1) : relativePath
  return `${cleanBase}${cleanRel}`
}
