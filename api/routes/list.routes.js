import express from 'express'
import { getAll, create } from '../controllers/list.controller.js'

const router = express.Router()
// Mes routes
router.get('/', getAll)
router.post('/', create)

export default router