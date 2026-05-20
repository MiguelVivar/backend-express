import type { NextFunction, Request, Response } from 'express'
import type { ZodTypeAny } from 'zod'

export const validateSchema = (schema: ZodTypeAny) => {
  return (req: Request, _res: Response, next: NextFunction) => {
    req.validatedBody = schema.parse(req.body)
    next()
  }
}

export const validateParams = (schema: ZodTypeAny) => {
  return (req: Request, _res: Response, next: NextFunction) => {
    req.validatedParams = schema.parse(req.params)
    next()
  }
}

export const validateQuery = (schema: ZodTypeAny) => {
  return (req: Request, _res: Response, next: NextFunction) => {
    req.validatedQuery = schema.parse(req.query)
    next()
  }
}

export const validateFile = (schema: ZodTypeAny) => {
  return (req: Request, _res: Response, next: NextFunction) => {
    req.file = schema.parse(req.file)
    next()
  }
}
