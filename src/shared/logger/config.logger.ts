import pino from 'pino'
import { env } from '../../config/env.js'

const isDev = env.NODE_ENV !== 'production'
export const logger = pino(
  isDev
    ? {
        level: 'info',
        transport: {
          target: 'pino-pretty',
          options: {
            colorize: true,
            translateTime: 'SYS:HH:mm:ss',
            ignore: 'pid,hostname',
            singleLine: true,
          },
        },
      }
    : {
        level: 'info',
        base: undefined,
      },
)
