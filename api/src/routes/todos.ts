import * as z from "zod";
import { Handler } from 'express'
import createHttpError from 'http-errors'
import db from '../lib/database'
import logger from "../lib/debug";


const TODO_PER_PAGE = 30

const Done = z.enum(["0", "1"]).default("0")
const Id = z.coerce.number().int().positive()
const Skip = z.coerce.number().int().positive().default(1).optional().transform((x) => x ? x - 1 : 0)

export const getTodos: Handler = async (req, res, next) => {
  try {
    const done = Done.safeParse(req.query['done'])
    if (!done.success) return next(createHttpError(400, "Invalid 'done' filter"))

    const page = Skip.safeParse(req.query['page'])
    if (!page.success) return next(createHttpError(400, "Invalid 'page' filter"))
    const skip = page.data * TODO_PER_PAGE

    const todos = db.prepare('SELECT id, title, description, createdAt FROM todos WHERE done = ? LIMIT ? OFFSET ?').all(done.data, TODO_PER_PAGE, skip);

    res.json({ todos })
  } catch (e) {
    logger("Server error while getting to-dos", e)
    return next(createHttpError(500, "Server error"))
  }
}


const NewTodo = z.object({
  title: z.string().trim().max(64),
  description: z.string().trim().optional()
})

export const createTodo: Handler = async (req, res, next) => {
  try {
    const newTodo = NewTodo.safeParse(req.body)
    if (!newTodo.success) return next(createHttpError(400, "Invalid new todo"))

    const result = db.prepare('INSERT INTO todos (title, description, done, createdAt, user) VALUES (?, ?, ?, unixepoch(), ?)').run(newTodo.data.title, newTodo.data.description, 0, req.user!.id);

    res.json({ result: `Inserted to-do with id: ${result.lastInsertRowid}` })
  } catch (e) {
    console.log(e)
    logger("Server error while creating to-do", e)
    return next(createHttpError(500, "Server error"))
  }
}

export const deleteTodo: Handler = (req, res, next) => {
  try {
    const id = Id.safeParse(req.params['id'])
    if (!id.success) return next(createHttpError(400, "Invalid id"))

    const todo: any = db.prepare('SELECT user, id FROM todos WHERE id = ?').get(id.data);
    if (!todo) return next(createHttpError(400, "Todo id doesn't exist"))
    if (todo.user !== req.user!.id) return next(createHttpError(403, "That task doesn't belong to you"))

    db.prepare('DELETE FROM todos WHERE id = ?').run(todo.id);

    res.json({ success: true })
  } catch (e) {
    logger("Server error while deleting to-do", e)
    return next(createHttpError(500, "Server error"))
  }
}

export const toggleTodo: Handler = (req, res, next) => {
  try {
    const id = Id.safeParse(req.params['id'])
    if (!id.success) return next(createHttpError(400, "Invalid id"))

    const todo: any = db.prepare('SELECT user, done, id FROM todos WHERE id = ?').get(id.data);
    if (!todo) return next(createHttpError(400, "Todo id doesn't exist"))
    if (todo.user !== req.user!.id) return next(createHttpError(403, "That task doesn't belong to you"))

    if (todo.done === 0) {
      db.prepare('UPDATE todos SET done = ? WHERE id = ?').run(1, todo.id)
    } else {
      db.prepare('UPDATE todos SET done = ? WHERE id = ?').run(0, todo.id)
    }

    res.json({ success: true })
  } catch (e) {
    logger("Server error while deleting to-do", e)
    return next(createHttpError(500, "Server error"))
  }
}
