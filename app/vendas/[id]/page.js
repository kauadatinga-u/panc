import Link from "next/link";
import { exigirLoginNaPagina } from "@/lib/auth";
import { buscarOu404 } from "@/lib/paginas";
import { buscarVenda } from "@/lib/services/vendas";
import { dataHoraBR, quantidade, reais } from "@/lib/formato";
 
export default async function DetalhesVenda({ params }) {
  await exigirLoginNaPagina();
  const venda = await buscarOu404(params, buscarVenda);
 
  return (
    <div>
      <Link href="/vendas">← Voltar</Link>
      <h1>Venda #{venda.id}</h1>
      <p>{dataHoraBR(venda.data)} · Vendedor: {venda.vendedor}</p>
 
      <div className="tabela-rolagem">
        <table>
          <thead>
            <tr>
              <th>Produto</th>
              <th>Quantidade</th>
              <th>Preço</th>
              <th>Subtotal</th>
            </tr>
          </thead>
          <tbody>
            {venda.itens.map((i) => (
              <tr key={i.produto_id}>
                <td>{i.produto_nome}</td>
                <td>{quantidade(i.quantidade, i.unidade)}</td>
                <td>{reais(i.preco_unitario)}</td>
                <td>{reais(i.preco_unitario * i.quantidade)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p style={{ fontSize: "1.2rem" }}>Total: <strong>{reais(venda.total)}</strong></p>
    </div>
  );
}