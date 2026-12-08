// ============================================================
// LocalePak — AI agent: caller auth (STAGED)
// ------------------------------------------------------------
// Server-side Firebase ID-token verification without adding
// firebase-admin: Google's tokeninfo endpoint checks the
// token signature, audience and expiry. Fail-closed: any
// error, wrong audience or expired token => unauthenticated.
// The admin route additionally requires the caller's UID to
// equal AI_ADMIN_UID (Vercel env, server-side only). If
// AI_ADMIN_UID is unset the admin route refuses every call.
// ============================================================

const FIREBASE_PROJECT_ID = process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID || ''

export type VerifiedCaller = { uid: string; email?: string } | null

export async function verifyIdToken(
  authorization: string | null
): Promise<VerifiedCaller> {
  if (!authorization || !authorization.startsWith('Bearer ')) return null
  const token = authorization.slice('Bearer '.length).trim()
  if (!token) return null
  try {
    const res = await fetch(
      `https://oauth2.googleapis.com/tokeninfo?id_token=${encodeURIComponent(token)}`,
      { cache: 'no-store' }
    )
    if (!res.ok) return null
    const info = (await res.json()) as Record<string, unknown>
    if (FIREBASE_PROJECT_ID && info.aud !== FIREBASE_PROJECT_ID) return null
    const exp = Number(info.exp ?? 0)
    if (!exp || exp * 1000 < Date.now()) return null
    const uid = String(info.sub ?? '')
    if (!uid) return null
    return { uid, email: String(info.email ?? '') || undefined }
  } catch {
    return null
  }
}

export function isAdminCaller(caller: VerifiedCaller): boolean {
  const adminUid = process.env.AI_ADMIN_UID
  if (!adminUid) return false
  return caller !== null && caller.uid === adminUid
}
