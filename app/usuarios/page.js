import { exigirLoginNaPagina } from "@/lib/auth";
import { listarUsuarios } from "@/lib/services/usuarios";
import { camposUsuario } from "@/lib/formularios";
import Formulario from "@/components/Formulario";
import BotaoAcao from "@/components/BotaoAcao";
 
// Página exclusiva do administrador (RF06)
export default async function PaginaUsuarios() {
  const admin = await exigirLoginNaPagina("admin");
  const usuarios = listarUsuarios();
 
  return (
    <div>
      <h1>Usuários</h1>
      <div className="tabela-rolagem">
        <table>
          <thead>
            <tr>
              <th>Nome</th>
              <th>E-mail</th>
              <th>Tipo</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {usuarios.map((u) => (
              <tr key={u.id}>
                <td>{u.nome}</td>
                <td>{u.email}</td>
                <td><span className={`etiqueta ${u.tipo === "admin" ? "amarela" : ""}`}>{u.tipo}</span></td>
                <td>
                  {u.id !== admin.id && (
                    <BotaoAcao url={`/api/usuarios/${u.id}`} metodo="DELETE" texto="Excluir" confirmar={`Excluir ${u.nome}?`} perigo />
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
 
      <h2>Novo usuário</h2>
      <Formulario campos={camposUsuario} url="/api/usuarios" textoBotao="Cadastrar usuário" />
    </div>
  );
}