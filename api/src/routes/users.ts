import { Handler } from "express"
import jsonwebtoken, { JsonWebTokenError } from 'jsonwebtoken'
import config from "../lib/config";
import logger from "../lib/debug";
import createHttpError from "http-errors";
import db from '../lib/database'

export const getUserInfo: Handler = async (req, res, next) => {
  try {
    return res.json(req.user)
    // const token = req.headers.authorization?.replace('Bearer', '').trim() || ""
    // if (!token) return next(createHttpError(401, "Please sign in"))
    //
    // const decoded = jsonwebtoken.verify(token, config.jwtSecret);
    // if (typeof decoded === 'string') { return res.send(401); }
    //
    // const r: any = db.prepare('SELECT name, email FROM users WHERE email = ?').get(decoded['email'])
    //
    // return res.json({ name: r.name, email: r.email })
  } catch (e) {
    if (e instanceof JsonWebTokenError) return next(createHttpError(401, "Please sign in again"))

    logger("Server error while getting user information", e)
    return next(createHttpError(500, "Server error"))
  }
}

export const deleteUser: Handler = async (req, res, next) => {
  try {
    const token = req.headers.authorization?.replace('Bearer', '').trim() || ""
    const decoded = jsonwebtoken.verify(token, config.jwtSecret);
    if (typeof decoded === 'string') { return res.send(401); }

    const user: any = db.prepare('SELECT name, email FROM users WHERE email = ?').get(decoded['email'])

    const changes = db.prepare('DELETE FROM users WHERE email = ?').run(decoded['email'])
    if (changes.changes === 0) return next(createHttpError(400, "User doesn't exist"))

    db.prepare('DELETE FROM todos WHERE user = ?').run(user.id)

    return res.json({
      success: true, message: "Successfully deleted user"
    })
  } catch (e) {
    logger("Server error while deleting user information", e)
    return next(createHttpError(500, "Server error"))
  }
}
