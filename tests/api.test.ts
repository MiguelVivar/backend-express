import type { Express } from 'express'
import request from 'supertest'
import { beforeAll, describe, expect, it } from 'vitest'
import { Server } from '../src/server.js'

describe('Pruebas E2E - API Base', () => {
  let app: Express

  // Se ejecuta antes de todas las pruebas
  beforeAll(() => {
    const server = new Server()
    app = server.app // Extraemos la instancia de Express
  })

  it('Debería retornar pong y status 200 en GET /api/ping', async () => {
    // Supertest hace una petición HTTP simulada
    const response = await request(app).get('/api/ping')

    // Evaluamos el resultado usando Vitest
    expect(response.status).toBe(200)
    expect(response.body).toHaveProperty('message')
    expect(response.body.message).toBe('pong')
  })

  it('Debería retornar error 404 para una ruta inexistente', async () => {
    const response = await request(app).get('/api/ruta-que-no-existe')

    // Si no tienes un middleware de 404, devolverá un error HTML genérico de Express
    // Lo ideal es que valide que no se encuentra la ruta
    expect(response.status).toBe(404)
  })
})
