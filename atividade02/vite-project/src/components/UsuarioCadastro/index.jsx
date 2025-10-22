import { useState } from "react"
import "./styles.css"

export function UsuarioCadastro(){
    const [nome, setNome] = useState("")
    const [email, setEmail] = useState("")
    const [senha, setSenha] = useState("")

    const handleSubmit = async(e) => {
        e.preventDefault()

        const usuario = {
            nome, 
            email,
            senha
        }
        try {
            const response = await fetch("http://localhost:3333/api/usuarios",
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify(usuario)
                })

                const data = response.json()
                console.log(data)

                if(response.ok){
                    alert("Usuário cadastrado")
                    setNome("")
                    setEmail("")
                    setSenha("")
                }else{
                    alert(`Error: ${data.message}`)
                }
            
        } catch (error) {
            console.log(`Erro ao cadastrar dados:`, error)
        }
    }

    return(
        <form className="form-usuario" onSubmit={handleSubmit}>
            <h3>Cadastro de Usuários</h3>
            <label htmlFor="nome">Nome de usuário</label>
            <input 
              type="text"
              id="nome"
              name="nome"
              onChange={(e) => setNome(e.target.value)}
              placeholder="Insira o seu nome de usuário"
            />

            <label htmlFor="email">Email do usuário</label>
            <input type="email"
              id="email"            
              name="email"
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Insira o seu email de usuário"
            />

            <label htmlFor="senha">Senha do usuário</label>
            <input type="password"
              id="senha"
              name="senha"
              onChange={(e) => setSenha(e.target.value)}
            />

            <input type="submit" value="Cadastrar usuário" />
        </form>
    )
}