import express from 'express'
import { getAllTodos, getTodoById,updateTodo,deleteTodo,addTodo } from '../controllers/todo-controller.js'

// const express = express()
const router = express.Router()

router.get("/get", getAllTodos)

router.get("/get/:id", getTodoById)

router.post("/add", addTodo)

router.put("/update/:id",updateTodo)

router.delete("/delete/:id", deleteTodo)

export default router