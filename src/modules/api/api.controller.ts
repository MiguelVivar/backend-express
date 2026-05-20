import type { Request, Response } from 'express'
export class ApiController {
  ping = (_req: Request, res: Response): void => {
    res.status(200).json({ message: 'pong' })
  }
}
