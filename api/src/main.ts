import express, { ErrorRequestHandler, json } from 'express'
import router from './router'
import morgan from 'morgan';
import helmet from 'helmet';
import cors from 'cors'
import config from './lib/config';

const app = express()

const errorHandler: ErrorRequestHandler = (err, _req, res, _next) => {
  res.status(err.status).json({ success: false, message: err.message })
}

app.use(helmet())
app.use(cors({
  origin: config.corsOrigin,
  methods: ["GET", "POST", "PUT", "DELETE"],
  credentials: true,
}))
app.use(morgan('dev'))
app.use(json())
app.use(router)
app.use(errorHandler)

export default app
