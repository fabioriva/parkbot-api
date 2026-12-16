import { createHash, randomBytes } from 'node:crypto'
import { AuthorizationError } from './authorization.js'

export const PARTNER_TOKEN_COLLECTION = 'partner_tokens'
export const PARTNER_TOKEN_PREFIX = 'pbp_'

export function generatePartnerToken () {
  return PARTNER_TOKEN_PREFIX + randomBytes(32).toString('base64url')
}

export function hashPartnerToken (token) {
  return createHash('sha256').update(token).digest('hex')
}

export function createPartnerAuthorizer (findToken) {
  return async (token, aps) => {
    if (!token.startsWith(PARTNER_TOKEN_PREFIX) || !/^[A-Za-z0-9_-]{43}$/.test(token.slice(PARTNER_TOKEN_PREFIX.length))) {
      throw new AuthorizationError(401, 'Unauthorized')
    }
    const record = await findToken(hashPartnerToken(token))
    if (!record || record.revokedAt !== null || !(record.expiresAt instanceof Date && record.expiresAt > new Date())) {
      throw new AuthorizationError(401, 'Unauthorized')
    }
    if (typeof aps !== 'string' || !Array.isArray(record.aps) || !record.aps.includes(aps)) {
      throw new AuthorizationError(403, 'Forbidden')
    }
  }
}
