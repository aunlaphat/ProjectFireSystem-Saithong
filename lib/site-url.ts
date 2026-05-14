export function getSiteUrl() {
  const configuredUrl = process.env.NEXT_PUBLIC_SITE_URL || process.env.SITE_URL
  const vercelUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL || process.env.VERCEL_URL
  const baseUrl = configuredUrl || (vercelUrl ? `https://${vercelUrl}` : "https://firesafety.co.th")

  return baseUrl.replace(/\/$/, "")
}
