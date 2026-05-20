import { doubleCsrf } from 'csrf-csrf'
import { env } from '../../config/env.js'

const { doubleCsrfProtection, generateCsrfToken } = doubleCsrf({
  getSecret: () => env.CSRF_SECRET || 'secreto_seguro_para_csrf_de_emergencia',
  cookieName: 'x-csrf-token',
  cookieOptions: {
    httpOnly: true,
    sameSite: 'lax',
    secure: env.NODE_ENV === 'production',
    path: '/',
  },
  getCsrfTokenFromRequest: (req) => req.headers['x-csrf-token'],

  // Vincula el CSRF al JWT actual. Si el usuario no está logueado, usa un string genérico.
  getSessionIdentifier: (req) => req.cookies?.auth_token || 'anonymous',
})

export { doubleCsrfProtection, generateCsrfToken }
