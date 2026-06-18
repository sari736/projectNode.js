import express from 'express'
import cors from 'cors'
import coursRouter from './routes/cours.routes.js'
import usersRouter from './routes/users.routes.js'


const app = express()

app.use(express.json())
app.use(cors())


app.use('/cours', coursRouter)
app.use('/users', usersRouter)

export default app
