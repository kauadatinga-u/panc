"use client";
 
import { useState } from "react";
import { useRouter } from "next/navigation";
import { chamarApi } from "@/lib/cliente";
import { quantidade, reais } from "@/lib/formato";
 
// Formulário de venda em forma de "carrinho": escolhe o produto, a quantidade e adiciona
export default function NovaVendaForm({ produtos }) {
  const router = useRouter();
  const [carrinho, setCarrinho] = useState([]); // [{ produto, quantidade }]
  const [produtoId, setProdutoId] = useState("");
  const [qtd, setQtd] = useState("1");
  const [mensagem, setMensagem] = useState("");
  const [enviando, setEnviando] = useState(false);
 
  function adicionar() {
    const produto = produtos.find((p) => p.id === Number(produtoId));
    const valor = Number(qtd);
    if (!produto || !(valor > 0)) {
      setMensagem("Escolha um produto e uma quantidade maior que zero.");
      return;
    }
    setMensagem("");
    // Se o produto já está no carrinho, soma a quantidade
    const outros = carrinho.filter((i) => i.produto.id !== produto.id);
    const atual = carrinho.find((i) => i.produto.id === produto.id);
    setCarrinho([...outros, { produto, quantidade: (atual?.quantidade || 0) + valor }]);
    setProdutoId("");
    setQtd("1");
  }
 
  function remover(id) {
    setCarrinho(carrinho.filter((i) => i.produto.id !== id));
  }
 
  const total = carrinho.reduce((soma, i) => soma + i.produto.preco * i.quantidade, 0);
 
  async function finalizar() {
    setEnviando(true);
    setMensagem("");
    const resposta = await chamarApi("/api/vendas", "POST", {
      itens: carrinho.map((i) => ({ produto_id: i.produto.id, quantidade: i.quantidade })),
    });
    setEnviando(false);
    if (!resposta.ok) {
      setMensagem(resposta.dados.campos?.itens?.[0] || resposta.dados.erro);
      return;
    }
    router.push(`/vendas/${resposta.dados.id}`);
    router.refresh();
  }
 
  return (
    <div className="formulario" style={{ maxWidth: "none" }}>
      {mensagem && <p className="alerta">{mensagem}</p>}
 
      <div className="barra" style={{ justifyContent: "flex-start" }}>
        <select value={produtoId} onChange={(e) => setProdutoId(e.target.value)}>
          <option value="">Produto...</option>
          {produtos.map((p) => (
            <option key={p.id} value={p.id} disabled={p.estoque <= 0}>
              {p.nome} ({reais(p.preco)}/{p.unidade}, estoque {quantidade(p.estoque, p.unidade)})
            </option>
          ))}
        </select>
        <input type="number" min="0" step="0.001" value={qtd} onChange={(e) => setQtd(e.target.value)} style={{ width: 100 }} />
        <button type="button" className="botao-secundario" onClick={adicionar}>Adicionar</button>
      </div>
 
      {carrinho.length === 0 ? (
        <p>Nenhum produto adicionado.</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>Produto</th>
              <th>Quantidade</th>
              <th>Subtotal</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {carrinho.map((i) => (
              <tr key={i.produto.id}>
                <td>{i.produto.nome}</td>
                <td>{quantidade(i.quantidade, i.produto.unidade)}</td>
                <td>{reais(i.produto.preco * i.quantidade)}</td>
                <td><button type="button" className="botao-perigo" onClick={() => remover(i.produto.id)}>Remover</button></td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
 
      <p style={{ fontSize: "1.2rem" }}>Total: <strong>{reais(total)}</strong></p>
      <div>
        <button onClick={finalizar} disabled={enviando || carrinho.length === 0}>
          {enviando ? "Registrando..." : "Finalizar venda"}
        </button>
      </div>
    </div>
  );
}