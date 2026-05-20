import Boom from '@hapi/boom'
import type { NextFunction, Request, Response } from 'express'
import { logger as log } from '../logger/config.logger.js'
import { errJwt, errorZod } from '../utils/errorsApp.js'

export const errorHandler = (
  err: unknown,
  _req: Request,
  res: Response,
  next: NextFunction,
) => {
  void next

  if (Boom.isBoom(err)) {
    log.error(
      `BoomError: ${err.output.payload.message} - Status: ${err.output.statusCode}`,
    )
    return res
      .status(err.output.statusCode)
      .json({ type: 'AppBoom', message: err.output.payload.message })
  }

  const errZod = errorZod(err)
  if (errZod) {
    console.log(
      `ZodError: ${JSON.stringify(errZod.mensajes)} - Status: ${errZod.statusCode}`,
    )
    return res
      .status(errZod.statusCode)
      .json({ type: 'ZodError', msg: errZod.mensajes })
  }

  const errorJwt = errJwt(err)
  if (errorJwt) {
    log.error(`JwtError: ${errorJwt.mensaje} - Status: ${errorJwt.statusCode}`)
    return res
      .status(errorJwt.statusCode)
      .json({ type: 'JwtError', msg: errorJwt.mensaje })
  }

  // Error no controlado
  const errorMsg = err instanceof Error ? err.message : String(err)
  log.error(`Unhandled error: ${errorMsg}`)
  res.status(500).json({
    status: 'error',
    message: 'Error interno del servidor',
  })
}
