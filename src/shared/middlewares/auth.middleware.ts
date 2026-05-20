import Boom from '@hapi/boom'
import type { NextFunction, Request, Response } from 'express'
import jwt, { type JwtPayload } from 'jsonwebtoken'
import { env } from '../../config/env.js'

// Interfaz genérica para el payload del JWT
export interface JwtAuthPayload extends JwtPayload {
  userId: string
}

function ensureSecret(value: string, name: string): string {
  if (!value) {
    throw Boom.internal(`Falta configurar ${name}`)
  }

  return value
}

export const authVerify = (
  req: Request,
  _res: Response,
  next: NextFunction,
) => {
  const token = req.cookies.auth_token
  if (!token) throw Boom.unauthorized('Sesión caducada')

  const payload = verifyToken(token)
  req.user = { id: payload.userId }
  next()
}

export const authVerifyRefreshToken = (
  req: Request,
  _res: Response,
  next: NextFunction,
) => {
  const refreshToken = req.cookies.refresh_token
  if (!refreshToken) throw Boom.unauthorized('Inicia sesión')

  const payload = verifyTokenRefresh(refreshToken)
  req.user_refresh = { id: payload.userId }
  next()
}

export const verifyToken = (token: string): JwtAuthPayload => {
  return jwt.verify(
    token,
    ensureSecret(env.JWT_SECRET_AUTH, 'JWT_SECRET_AUTH'),
  ) as JwtAuthPayload
}

export const verifyTokenRefresh = (refreshToken: string): JwtAuthPayload => {
  return jwt.verify(
    refreshToken,
    ensureSecret(env.JWT_SECRET_REFRESH, 'JWT_SECRET_REFRESH'),
  ) as JwtAuthPayload
}
