import express from 'express'
import { getUsers, getUser, deleteUsers, putUsers, postUsers } from '../controllers/users.controllers.js'

const router = express.Router()

router.get('/', getUsers)

router.get('/:id', getUser)

router.delete('/:id', deleteUsers)

router.put('/:id', putUsers)

router.post('/', postUsers)

export default router