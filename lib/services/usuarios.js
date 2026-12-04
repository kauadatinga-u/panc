import db from "@/lib/db";
import { gerarHash } from "@/lib/auth";
import { ErroDeNegocio, NaoEncontrado } from "@/lib/erros";
 
// Nunca devolvemos o senha_hash para fora do serviço
const CAMPOS = "id, nome, email, tipo";
 
export function listarUsuarios() {
  return db.prepare(`SELECT ${CAMPOS} FROM usuarios ORDER BY nome`).all();
}
 
export function buscarUsuario(id) {
  const usuario = db.prepare(`SELECT ${CAMPOS} FROM usuarios WHERE id = ?`).get(id);
  if (!usuario) throw new NaoEncontrado("Usuário não encontrado.");
  return usuario;
}
 
export function criarUsuario(dados) {
  const existe = db.prepare("SELECT id FROM usuarios WHERE email = ?").get(dados.email);
  if (existe) throw new ErroDeNegocio("Este e-mail já está cadastrado.");
  const resultado = db
    .prepare("INSERT INTO usuarios (nome, email, senha_hash, tipo) VALUES (?, ?, ?, ?)")
    .run(dados.nome, dados.email, gerarHash(dados.senha), dados.tipo);
  return buscarUsuario(resultado.lastInsertRowid);
}
 
// "quemPediu" é o usuário logado: ninguém pode excluir a própria conta
export function excluirUsuario(id, quemPediu) {
  buscarUsuario(id);
  if (id === quemPediu.id) throw new ErroDeNegocio("Você não pode excluir a sua própria conta.");
  const { total } = db.prepare("SELECT COUNT(*) AS total FROM vendas WHERE usuario_id = ?").get(id);
  if (total > 0) throw new ErroDeNegocio("Este usuário registrou vendas e não pode ser excluído.");
  db.prepare("DELETE FROM usuarios WHERE id = ?").run(id);
}