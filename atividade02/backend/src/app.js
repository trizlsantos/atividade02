import express from 'express';
import cors from "cors";
import { errorHandler } from '../middleware/errorHandler.js';
import { conn } from "./config/sequelize.js"

//importar model
import { usuarioModel } from './feature/usuarios/usuarioModel.js';
//importar routes
 import usuarioRoutes from "./feature/usuarios/usuarioRoutes.js";

const app = express()

conn.sync()

app.use(cors({
    origin: "*",
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE"],
    credentials: true
})) 
app.use(express.json())

// app.use("/api/usuarios", usuarioRoutes)

app.use((request, response) =>{
    response.status(404).json({mensagem: "Rota não existe"})
})

app.use(errorHandler)

export default app;