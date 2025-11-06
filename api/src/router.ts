import { Handler, Router } from 'express'
import { getTodos, createTodo, deleteTodo, toggleTodo } from './routes/todos'
import createHttpError from 'http-errors'
import { signIn, signUp } from './routes/auth'
import jsonwebtoken, { JsonWebTokenError } from 'jsonwebtoken'
import { deleteUser, getUserInfo } from './routes/users'
import logger from './lib/debug'
import db from './lib/database'
import config from './lib/config'

declare global {
  namespace Express {
    export interface Request {
      user?: { email: string, id: string }
    }
  }
}

export const lockedRoute: Handler = async (req, res, next) => {
  try {
    const token = req.headers.authorization?.replace('Bearer', '').trim() || ""
    const decoded = jsonwebtoken.verify(token, config.jwtSecret);
    if (typeof decoded === 'string') { return res.send(401); }

    const r: any = db.prepare('SELECT id, email FROM users WHERE email = ?').get(decoded['email'])

    req.user = { email: r.email, id: r.id }

    next()
  } catch (e) {
    if (e instanceof JsonWebTokenError) return next(createHttpError(401, "Please sign in again"))

    logger("Server error while getting user information", e)
    return next(createHttpError(500, "Server error"))
  }
}

const router = Router()

router.post('/auth/sign-in', signIn)
router.post('/auth/sign-up', signUp)

router.get('/user', lockedRoute, getUserInfo)
router.delete('/user', lockedRoute, deleteUser)

router.get('/todos', lockedRoute, getTodos)
router.post('/todos', lockedRoute, createTodo)
router.delete('/todos/:id', lockedRoute, deleteTodo)
router.put('/todos/:id', lockedRoute, toggleTodo)

router.use((_req, _res, next) => next(createHttpError(404, "Not found")))

export default router
