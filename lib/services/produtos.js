import db from "@/lib/db";
import { ErroDeNegocio, NaoEncontrado } from "@/lib/erros";
 
// "baixo" = 1 quando o estoque chegou ao mínimo (o SQLite devolve 0 ou 1)
const SELECT_PRODUTO = "SELECT *, estoque <= estoque_minimo AS baixo FROM produtos";
 
export function listarProdutos({ busca = "", soBaixo = false } = {}) {
  return db
    .prepare(
      `${SELECT_PRODUTO}
       WHERE nome LIKE @termo AND (@soBaixo = 0 OR estoque <= estoque_minimo)
       ORDER BY nome`
    )
    .all({ termo: `%${busca}%`, soBaixo: soBaixo ? 1 : 0 });
}
 
export function buscarProduto(id) {
  const produto = db.prepare(`${SELECT_PRODUTO} WHERE id = ?`).get(id);
  if (!produto) throw new NaoEncontrado("Produto não encontrado.");
  return produto;
}
 
function conferirNome(nome, idAtual = 0) {
  const outro = db.prepare("SELECT id FROM produtos WHERE nome = ? AND id <> ?").get(nome, idAtual);
  if (outro) throw new ErroDeNegocio("Já existe um produto com este nome.");
}
 
export function criarProduto(dados) {
  conferirNome(dados.nome);
  const resultado = db
    .prepare(
      `INSERT INTO produtos (nome, descricao, unidade, preco, estoque, estoque_minimo)
       VALUES (@nome, @descricao, @unidade, @preco, @estoque, @estoque_minimo)`
    )
    .run(dados);
  return buscarProduto(resultado.lastInsertRowid);
}
 
export function atualizarProduto(id, dados) {
  buscarProduto(id);
  conferirNome(dados.nome, id);
  db.prepare(
    `UPDATE produtos SET nome = @nome, descricao = @descricao, unidade = @unidade, preco = @preco,
       estoque = @estoque, estoque_minimo = @estoque_minimo
     WHERE id = @id`
  ).run({ ...dados, id });
  return buscarProduto(id);
}
 
export function excluirProduto(id) {
  buscarProduto(id);
  const { total } = db.prepare("SELECT COUNT(*) AS total FROM itens_venda WHERE produto_id = ?").get(id);
  if (total > 0) throw new ErroDeNegocio("Este produto já foi vendido e não pode ser excluído.");
  db.prepare("DELETE FROM produtos WHERE id = ?").run(id);
}