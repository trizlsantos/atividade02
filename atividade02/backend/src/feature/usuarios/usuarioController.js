import { usuarioModel } from "../usuarios/usuarioModel.js";
import bcrypt from"bcrypt";

export async function cadastroUsuario(request, response, next) {
    const {nome, email, senha} = request.body;

    try{
        if (!nome) {
            const err = new Error("O campo nome é obrigatório");
            err.statusCode = 400;
            throw err;
        }
        if (!email){
            const err = new Error("O campo email é obrigatório");
            err.statusCode = 400;
            throw err;
        }
        if (!senha){
            const err = new Error("O campo senha é obrigatório");
            err.statusCode = 400;
            throw err;
        }

        const existente = await usuarioModel.findOne({ where: { email } })
        if (existente) {
            const err = new Error("Email já cadastrado")
            err.statusCode = 409
            throw err
        }

        const senhaHash = await bcrypt.hash(senha, 10)
        await usuarioModel.create({ nome, email, senha: senhaHash })

        response.status(201).json({
            mensagem: "Usuário cadastrado"
        })
    } catch (error) {
        next(error)
    }
}

export async function listarUsuario(request, response, next){
    try{
        const usuarios = await usuarioModel.findAll({
            attributes: ["id", "nome", "email", "senha"]
        })
        response.status(200).json({tarefas})
    }catch (error) {
        next(error)
    }
}