import jwt from 'jsonwebtoken'
import { ZodError } from 'zod'

export const errorZod = (err: unknown) => {
  if (err instanceof ZodError) {
    const zodErrores = err.issues.map((e) => ({
      campo: e.path[0],
      mensaje: e.message,
    }))
    return { mensajes: zodErrores, statusCode: 400 }
  }

  return null
}

export const errJwt = (err: unknown) => {
  if (err instanceof jwt.TokenExpiredError) {
    return { mensaje: 'Token expiró', statusCode: 401 }
  }
  if (err instanceof jwt.JsonWebTokenError) {
    return { mensaje: 'Token inválido', statusCode: 401 }
  }
  return null
}
