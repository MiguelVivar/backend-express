declare global {
  namespace Express {
    interface Request {
      user?: {
        id: string
      }
      user_refresh?: {
        id: string
      }
      file?: unknown
      validatedBody?: unknown
      validatedParams?: unknown
      validatedQuery?: unknown
    }
  }
}

export {}
