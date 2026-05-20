import compression from 'compression'
import cookieParser from 'cookie-parser'
import cors from 'cors'
import express, { type Express, type Request, type Response } from 'express'
import rateLimit from 'express-rate-limit'
import helmet from 'helmet'
import hpp from 'hpp'
import morgan from 'morgan'

import { env } from './config/env.js'
import routerApi from './modules/api/api.route.js'
import { logger } from './shared/logger/config.logger.js'
import {
  doubleCsrfProtection,
  generateCsrfToken,
} from './shared/middlewares/csrf.middleware.js'
import { errorHandler } from './shared/middlewares/error.middleware.js'

export class Server {
  app: Express
  PORT: number

  public constructor() {
    this.app = express()
    this.PORT = env.PORT
    this.middlewares()
    this.routes()
  }

  private middlewares() {
    // 1. Cabeceras de Seguridad (Lo primero que debe responder el servidor)
    this.app.use(helmet())

    // 2. CORS
    this.app.use(
      cors({
        origin: env.FRONTEND_URL || true,
        credentials: true,
        // IMPORTANTE: Debes permitir que el frontend te envíe el header del token CSRF
        allowedHeaders: ['Content-Type', 'Authorization', 'x-csrf-token'],
      }),
    )

    // 3. Rate Limiting (Bloquear atacantes antes de gastar CPU procesando JSONs)
    this.app.use(
      rateLimit({
        windowMs: 15 * 60 * 1000, // 15 minutos
        max: 100, // limitar a 100 solicitudes por IP
        message: {
          type: 'RateLimitError',
          message:
            'Demasiadas peticiones desde esta IP, por favor intenta de nuevo más tarde.',
        },
      }),
    )

    // 4. Compresión y Logging (Optimización de red y auditoría)
    this.app.use(compression())
    this.app.use(morgan('dev'))

    // 5. Parseo de Body y Cookies
    this.app.use(express.json())
    // Recomendado: Permite recibir datos de formularios URL-encoded estándar
    this.app.use(express.urlencoded({ extended: true }))
    this.app.use(cookieParser())

    // 6. Seguridad dependiente del Body (Se ejecutan DESPUÉS del parser)
    this.app.use(hpp()) // Limpia los parámetros contaminados en req.query y req.body

    // 7. Protección CSRF Global (Se ejecuta DESPUÉS de cookieParser)
    // csrf-csrf es inteligente: automáticamente ignorará peticiones GET, HEAD y OPTIONS.
    // Solo exigirá el token para POST, PUT, PATCH y DELETE.
    this.app.use(doubleCsrfProtection)
  }

  private routes() {
    // Ruta pública para que el frontend de Next.js/Astro solicite el token CSRF
    this.app.get('/api/csrf-token', (req: Request, res: Response) => {
      const csrfToken = generateCsrfToken(req, res)
      res.json({ csrfToken })
    })

    // Rutas de negocio
    this.app.use('/api/ping', routerApi)

    // El manejador de errores SIEMPRE va al final para atrapar cualquier fallo previo
    this.app.use(errorHandler)
  }

  public listener() {
    const server = this.app.listen(this.PORT, () => {
      logger.info(`Servidor en el puerto ${this.PORT}`)
    })

    // Apagado Elegante (Graceful Shutdown)
    const exitHandler = () => {
      if (server) {
        server.close(() => {
          logger.info('Servidor cerrado de forma segura.')
          process.exit(1)
        })
      } else {
        process.exit(1)
      }
    }

    process.on('uncaughtException', (error) => {
      logger.error(error, 'Excepción no capturada')
      exitHandler()
    })

    process.on('unhandledRejection', (error) => {
      logger.error(error, 'Promesa rechazada no manejada')
      exitHandler()
    })

    process.on('SIGTERM', () => {
      logger.info('Señal SIGTERM recibida.')
      exitHandler()
    })
  }
}
