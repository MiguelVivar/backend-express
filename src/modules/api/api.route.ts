import { Router } from 'express'
import { ApiController } from './api.controller.js'

const routerApi = Router()
const apiController = new ApiController()

routerApi.get('/', apiController.ping)

export default routerApi
