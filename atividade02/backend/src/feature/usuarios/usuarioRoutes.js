import { Router } from "express";
import { cadastroUsuario, listarUsuario } from "./usuarioController.js";

const router = Router()

router.post("/", cadastroUsuario)
router.get("/",  listarUsuario)

export default router;