import express from 'express'
import bodyParser from 'body-parser'
import 'dotenv/config'
import cors from 'cors'
import swaggerUi from 'swagger-ui-express'
import swaggerJSDoc from 'swagger-jsdoc'
import path from 'path'
import { fileURLToPath } from 'url'
import { ensureAuthenticated } from './src/middleware/auth.js'
import authRouter from './src/router/auth.js'
import postsRouter from './src/router/post.js'
import usersRouter from './src/router/user.js'
import connectToDb from './src/services/db.js'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

const swaggerSpec = {
  definition: {
    openapi: '3.1.0',
    info: {
      title: 'Food social media API',
      version: '1.0.0',
    },
    servers: [
      {
        url: process.env.API_URL || 'http://localhost:8080',
      },
    ],
  },
  apis: [`${path.join(__dirname, './src/router/*.js')}`],
}


const startApp = async () => {
  const app = express()
  const port = process.env.PORT || 8080

  app.use(
    cors({
      origin: process.env.CORS_ORIGIN
        ? process.env.CORS_ORIGIN.split(',').map((o) => o.trim().replace(/\/+$/, ''))
        : '*',
    })
  )

  app.use(bodyParser.json())
  app.use(
    bodyParser.urlencoded({
      extended: true,
    })
  )

  app.use(
    '/api-doc',
    swaggerUi.serve,
    swaggerUi.setup(swaggerJSDoc(swaggerSpec))
  )

  app.use(ensureAuthenticated)
  app.use('/auth', authRouter)
  app.use('/posts', postsRouter)
  app.use('/users', usersRouter)


  try {
    await connectToDb()
    app.listen(port, () => {
      console.log(`Server start in ${port}`)
    })
  } catch (e) {
    console.log(e)
    process.exit(1)
  }
}

startApp()
