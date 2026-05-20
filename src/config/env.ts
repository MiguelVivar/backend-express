import 'dotenv/config'
import { z } from 'zod'

const envSchema = z.object({
  PORT: z.coerce.number().default(4000),
  NODE_ENV: z
    .enum(['development', 'production', 'test'])
    .default('development'),
  FRONTEND_URL: z.string().url(),
  JWT_SECRET_AUTH: z.string().min(10),
  JWT_SECRET_REFRESH: z.string().min(10),
  CSRF_SECRET: z.string().min(10),
})

// Esto lanzará un error FATAL si te falta alguna variable al iniciar el servidor
const parsedEnv = envSchema.safeParse(process.env)

if (!parsedEnv.success) {
  console.error('Variables de entorno inválidas:', parsedEnv.error.format())
  process.exit(1)
}

export const env = parsedEnv.data
