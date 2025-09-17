
import express from 'express'
import router from './routes/todo-routes.js'
import { PORT } from './config/config.js'

const app = express()
app.use(express.json())
app.use("/api", router)


app.listen(PORT, ()=>{
    console.log(`App running at http://localhost:${PORT}`)
})