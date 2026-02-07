import express, { json } from 'express'
import cors from 'cors'
import { router } from './router/router.js'
import { DB } from './DB/DB.js'
import { corsOptions } from './config/cors.js'

const app = express()

const PORT = process.env.PORT ?? 8080

DB.authenticate()
  .then(() => console.log('Base de datos conectada'))
  .catch(error => console.log(error))

DB.sync()

app.use(cors(corsOptions))

app.disable('x-powered-by')

app.use(json())

app.use('/api', router)

app.listen(PORT, () => console.log(`http://localhost:${PORT}/api`))