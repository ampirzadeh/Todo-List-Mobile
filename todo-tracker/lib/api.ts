import useSWR from "swr";
import Storage from "./storage";

import { mutate as mutateGlobal } from 'swr';

import Axios from 'axios'

const baseUrl = "https://.ngrok-free.app" // <------ ngrok url here ------>
const AUTH_TOKEN_KEY = "token"

const axios = Axios.create({ baseURL: baseUrl })

export interface APIError {
  success: boolean
  message: string
}
export interface ITodoItem {
  id: number
  title: string
  description: string
  createdAt: number
  done: number
}
export type APITodos = { todos: ITodoItem[] }
export type APIResponse = APIError | APITodos


export const useTodoList = (done: boolean) => {
  const { data, isLoading, error, mutate } = useSWR<APIResponse>(`/todos?done=${done ? 1 : 0}`, fetcher);

  return {
    data,
    isLoading,
    error,
    mutate
  }
}

const fetcher = async (url: string) => {
  const token = Storage.getItem(AUTH_TOKEN_KEY);

  axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;

  const res = await axios(`${url}`);
  return res.data;
}

export const signIn = async (email: string, password: string) => {
  const r = await axios.post(`${baseUrl}/auth/sign-in`,
    { email, password },
  );
  const r_1 = await r.data;
  if (r_1?.success === false) throw new Error(r_1.message || "")
  else {
    Storage.setItem('token', r_1.token);
    mutateGlobal('/user')
    return r_1
  }
}

export const signUp = async (name: string, email: string, password: string) => {
  const r = await axios.post(`${baseUrl}/auth/sign-up`,
    { name, email, password }
  );
  const r_1 = await r.data
  if (r_1?.success === false) throw new Error(r_1.message || "")
  else return signIn(email, password)
}


export const signOut = () => {
  Storage.removeItem(AUTH_TOKEN_KEY)
  mutateGlobal('/user')
}

export const useUser = () => {
  const { data, isLoading, error } = useSWR<{ email: string, name: string }>(`/user`, fetcher);

  return {
    user: data,
    isLoading,
    isError: error
  }
}

export const createTodo = async (title: string, description: string = "") => {
  const r = await axios.post(`/todos`, { title, description })
  const r_1 = await r.data
  return r_1
}

export const deleteTodo = async (id: number) => {
  const r = await axios.delete(`/todos/${id}`)
  const r_1 = await r.data
  return r_1
}

export const toggleTodo = async (id: number) => {
  const r = await axios.put(`/todos/${id}`)
  const r_1 = await r.data
  return r_1
}
