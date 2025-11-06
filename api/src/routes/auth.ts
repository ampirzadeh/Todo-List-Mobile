import * as z from 'zod'
import { Handler } from "express";
import bcrypt from 'bcrypt'
import { sign } from 'jsonwebtoken'
import { SqliteError } from 'better-sqlite3'
import logger from "../lib/debug";
import db from '../lib/database'
import createHttpError from "http-errors";
import config from '../lib/config';

const SignIn = z.object({
  email: z.email().trim().toLowerCase(),
  password: z.string().trim()
})

const SignUp = z.object({
  name: z.string().trim(),
  email: z.email('Please provide a valid email address').trim().toLowerCase(),
  password: z.string().trim().regex(
    /^(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.*[!@#$%^&*])/,
    'Must include 1 uppercase, 1 lowercase, 1 number and 1 special case character',
  )
})

export const signUp: Handler = async (req, res, next) => {
  try {
    const userInfo = SignUp.safeParse(req.body)
    if (!userInfo.success) return next(createHttpError(400, "Invalid new user"))

    const hashed_password = await bcrypt.hash(userInfo.data.password, config.saltRounds);

    db.prepare('INSERT INTO users (name, email, password, createdAt) VALUES (?, ?, ?, unixepoch())').run(userInfo.data.name, userInfo.data.email, hashed_password)

    return res.json({ success: true, message: 'Created a new user' })
  } catch (e) {
    if (e instanceof SqliteError) {
      if (e.code === 'SQLITE_CONSTRAINT_UNIQUE')
        return next(createHttpError(400, "A user with given email already exists"))
    }
    logger("Server error while signin up", e)
    return next(createHttpError(500, "Server error"))
  }
}

export const signIn: Handler = async (req, res, next) => {
  try {
    const userInfo = SignIn.safeParse(req.body)
    if (!userInfo.success) return next(createHttpError(400, "Invalid credentials"))

    const user: any = db.prepare("SELECT id, name, email, password FROM users WHERE email = ?").get(userInfo.data.email)
    if (!user) return next(createHttpError(404, "This user doesn't exist"))
    const correctPassword = await bcrypt.compare(userInfo.data.password, user.password)

    if (correctPassword) {
      const jwt = sign({ email: userInfo.data.email }, config.jwtSecret, { expiresIn: config.jwtExpiry as any })

      return res.json({
        token: jwt
      })
    }

    return next(createHttpError(400, "Invalid credentials"))
  } catch (e) {
    logger("Server error while signing in", e)
    return next(createHttpError(500, "Server error"))
  }
}
