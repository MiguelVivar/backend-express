import jwt from 'jsonwebtoken'
import { env } from '../../config/env.js'

export const createToken = (userId: string): string => {
  // El payload ahora usa una llave genérica 'userId'
  const token = jwt.sign({ userId }, env.JWT_SECRET_AUTH, {
    expiresIn: '15m',
  })

  return token
}

export const createRefreshToken = (userId: string): string => {
  const refreshToken = jwt.sign({ userId }, env.JWT_SECRET_REFRESH, {
    expiresIn: '3d',
  })

  return refreshToken
}
