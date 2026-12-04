import Link from "next/link";
import { exigirLoginNaPagina } from "@/lib/auth";
import { listarVendas } from "@/lib/services/vendas";
import { dataHoraBR, reais } from "@/lib/formato";
 
export default async function PaginaVendas() {
  await exigirLoginNaPagina();
  const vendas = listarVendas();
 
  return (
    <div>
      <div className="barra">
        <h1>Histórico de vendas</h1>
        <Link href="/vendas/nova" className="botao">+ Nova venda</Link>
      </div>
 
      {vendas.length === 0 ? (
        <p>Nenhuma venda registrada.</p>
      ) : (
        <div className="tabela-rolagem">
          <table>
            <thead>
              <tr>
                <th>Nº</th>
                <th>Data</th>
                <th>Vendedor</th>
                <th>Total</th>
              </tr>
            </thead>
            <tbody>
              {vendas.map((v) => (
                <tr key={v.id}>
                  <td><Link href={`/vendas/${v.id}`}>#{v.id}</Link></td>
                  <td>{dataHoraBR(v.data)}</td>
                  <td>{v.vendedor}</td>
                  <td>{reais(v.total)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}