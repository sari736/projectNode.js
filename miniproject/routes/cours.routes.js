import express from 'express'
import { getCourses,getCours,deleteCours,putCours, postCours} from '../controllers/cours.controllers.js'

const router = express.Router()

router.get('/', getCourses)

router.get('/:id', getCours)

router.delete('/:id', deleteCours)

router.put('/:id', putCours)

router.post('/', postCours)

export default router