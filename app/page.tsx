'use client'
import useLogin from "./hooks/useLogin"

export default function Home(){
  const {form, handleChange } = useLogin();

  return (
    <section>
      <div className="image"></div>
      <div className="formulario">
        <form action="">
          <div className="logoTexto">
          <img className="logo" src="logo (4).png" alt="logotipo" />
          <h2>Sistema de gerenciamento</h2>
          </div>

          <label htmlFor="usuario">Usuário</label>
          <input onChange={handleChange} type="text" name="usuario"
          placeholder="Digite seu usuário" />

           <label htmlFor="senha">Senha</label>
          <input onChange={handleChange} type="text" name="senha"
          placeholder="Digite sua senha" />

          <button>Entrar</button>

          <a href="/">Não tem uma conta? Cadastre-se</a>
        </form>

        <table>
          <tr>
            <th>nome</th>
            <th>senha</th>
          </tr>
          <tr>
          <td>{form.usuario}</td>
          <td>{form.senha}</td>
          </tr>
        </table>
      </div>
    </section>
  )
}

