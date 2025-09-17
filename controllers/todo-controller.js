import { Todo } from "../models/ToDoModel.js"
let TodoList =[]
export function getAllTodos(req,res){

    if(TodoList.length>0){
        res.status(200).json({
            success: true,
            todos: TodoList
        })
    }else{
        res.status(404).json({
            success: false,
            message: "No to dos found"
        })
    }
}

export function getTodoById(req,res){
    const id = req.params.id
    const todo = TodoList.find(todo=> todo.id ==id)
    if(todo){
        res.status(200).json({
            success: true,
            todo:todo
        })
    }else{
        res.status(404).json({
            success: false,
            message: "No to do found with that id"
        })
    }
}

export function addTodo(req,res){
    const id = TodoList.length+1
    const {title} = req.body
    
    if(title.trim().length>0){
        
        const todo = new Todo(id, title)
        TodoList.push(todo)
        res.status(201).json({
            success: true,
            todo: todo
        })
    }else{
        res.status(400).json({
            success: false,
            message:"no to do found to be added"
        })
    }
}

export function updateTodo(req,res) {

    const id = req.params.id
    const {title} = req.body
    const todo = TodoList.find((todo)=>todo.id==id)

    if(todo){
        const updatedTodo = new Todo(id, title.trim())
        TodoList = TodoList.map((todo)=>todo.id == id? updatedTodo: todo)
        res.status(200).json({
            success:true,
            updatedTodo: updatedTodo
        })
    }else{
        res.status(404).json({
            success: false,
            message: "To do to be updated not found"
        })
    }
    
}

export function deleteTodo(req,res){
    const id = req.params.id
    const todo = TodoList.find(todo=>todo.id==id)
    if(todo){
        TodoList = TodoList.splice(TodoList.indexOf(todo,1))

        res.status(200).json({
            success: true,
            todos: TodoList
        })
    }else{
        res.status(404).json({
            success: false,
            message: "To do with specified Id not found"
        })
    }
}