export const SAAS_SITE_URL =
  process.env.NEXT_PUBLIC_SAAS_URL?.trim() || "https://service-drishx.vercel.app"

export const BACKEND_URL = (
  process.env.NEXT_PUBLIC_BACKEND_URL?.trim() ||
  "https://drishx-admin-backend.vercel.app"
).replace(/\/+$/, "")
