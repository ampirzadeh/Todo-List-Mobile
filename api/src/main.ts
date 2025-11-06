import express, { ErrorRequestHandler, json } from 'express'
import { toNodeHandler } from "better-auth/node";
import router from './router'
import { auth } from './lib/auth';
import morgan from 'morgan';
import helmet from 'helmet';
import cors from 'cors'

const app = express()

const errorHandler: ErrorRequestHandler = (err, _req, res, _next) => {
  res.status(err.status).json({ success: false, message: err.message })
}

app.use(helmet())
app.use(morgan('dev'))
app.use(cors({
  origin: "http://localhost:8081",
  methods: ["GET", "POST", "PUT", "DELETE"],
  credentials: true,
}))
app.all("/api/auth/*splat", toNodeHandler(auth))
app.use(json())
app.use(router)
app.use(errorHandler)

export default app
