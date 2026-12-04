import db from "@/lib/db";
import { ErroDeNegocio, NaoEncontrado } from "@/lib/erros";
 
const SELECT_VENDA = `
  SELECT v.*, u.nome AS vendedor
  FROM vendas v JOIN usuarios u ON u.id = v.usuario_id`;
 
export function listarVendas() {
  return db.prepare(`${SELECT_VENDA} ORDER BY v.data DESC, v.id DESC`).all();
}
 
export function buscarVenda(id) {
  const venda = db.prepare(`${SELECT_VENDA} WHERE v.id = ?`).get(id);
  if (!venda) throw new NaoEncontrado("Venda não encontrada.");
  venda.itens = db
    .prepare(
      `SELECT i.*, p.nome AS produto_nome, p.unidade
       FROM itens_venda i JOIN produtos p ON p.id = i.produto_id
       WHERE i.venda_id = ?`
    )
    .all(id);
  return venda;
}
 
// Registra a venda e baixa o estoque, tudo dentro de uma TRANSAÇÃO:
// se qualquer item não tiver estoque, nada é gravado.
export function registrarVenda(dados, vendedor) {
  const buscar = db.prepare("SELECT * FROM produtos WHERE id = ?");
  const baixarEstoque = db.prepare("UPDATE produtos SET estoque = estoque - ? WHERE id = ?");
  const inserirItem = db.prepare(
    "INSERT INTO itens_venda (venda_id, produto_id, quantidade, preco_unitario) VALUES (?, ?, ?, ?)"
  );
 
  const registrar = db.transaction(() => {
    let total = 0;
    const itens = dados.itens.map((item) => {
      const produto = buscar.get(item.produto_id);
      if (!produto) throw new ErroDeNegocio(`Produto ${item.produto_id} não existe.`, 400);
      if (item.quantidade > produto.estoque) {
        throw new ErroDeNegocio(
          `Estoque insuficiente de "${produto.nome}": há ${produto.estoque} ${produto.unidade}.`
        );
      }
      total += produto.preco * item.quantidade;
      return { ...item, preco_unitario: produto.preco };
    });
 
    const { lastInsertRowid: vendaId } = db
      .prepare("INSERT INTO vendas (usuario_id, total) VALUES (?, ?)")
      .run(vendedor.id, Math.round(total * 100) / 100);
    for (const item of itens) {
      inserirItem.run(vendaId, item.produto_id, item.quantidade, item.preco_unitario);
      baixarEstoque.run(item.quantidade, item.produto_id); // atualização automática (RF04)
    }
    return vendaId;
  });
 
  return buscarVenda(registrar());
}
 
// Números para o painel (relatório simples de vendas)
export function resumoDeVendas() {
  const somar = (filtro) =>
    db.prepare(`SELECT COUNT(*) AS quantidade, COALESCE(SUM(total), 0) AS total FROM vendas WHERE ${filtro}`).get();
  return {
    hoje: somar("date(data) = date('now', 'localtime')"),
    mes: somar("strftime('%Y-%m', data) = strftime('%Y-%m', 'now', 'localtime')"),
    maisVendidos: db
      .prepare(
        `SELECT p.nome, p.unidade, SUM(i.quantidade) AS quantidade
         FROM itens_venda i JOIN produtos p ON p.id = i.produto_id
         GROUP BY p.id ORDER BY quantidade DESC LIMIT 3`
      )
      .all(),
  };
}