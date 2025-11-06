import { Handler, Router } from 'express'
import { getTodos, createTodo, deleteTodo } from './routes/todos'
import createHttpError from 'http-errors'
import { fromNodeHeaders } from 'better-auth/node'
import { auth } from './lib/auth'
import { Session, User } from 'better-auth/types'

declare global {
  namespace Express {
    export interface Request {
      session?: Session
      user?: User
    }
  }
}

const lockedRoute: Handler = async (req, _res, next) => {
  try {
    const session = await auth.api.getSession({
      headers: fromNodeHeaders(req.headers),
    });

    if (!session) return next(createHttpError(401, "Please sign in"))
    req.session = session.session
    req.user = session.user

    next()
  } catch (e) {
    return next(createHttpError(500, "Server error"))
  }
}


const router = Router()

router.get('/todos', lockedRoute, getTodos)
router.post('/todos', lockedRoute, createTodo)
router.delete('/todos/:id', lockedRoute, deleteTodo)

router.use((_req, _res, next) => next(createHttpError(404, "Not found")))

export default router
