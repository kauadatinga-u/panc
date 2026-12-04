import Link from "next/link";
import { exigirLoginNaPagina } from "@/lib/auth";
import { listarProdutos } from "@/lib/services/produtos";
import { camposProduto } from "@/lib/formularios";
import { quantidade, reais } from "@/lib/formato";
import Formulario from "@/components/Formulario";
 
export default async function PaginaProdutos({ searchParams }) {
  const usuario = await exigirLoginNaPagina();
  const { busca = "", baixo = "" } = await searchParams;
  const produtos = listarProdutos({ busca, soBaixo: baixo === "1" });
 
  return (
    <div>
      <h1>Estoque</h1>
 
      <form className="barra">
        <input name="busca" defaultValue={busca} placeholder="Buscar produto" />
        <label>
          <input type="checkbox" name="baixo" value="1" defaultChecked={baixo === "1"} /> Só estoque baixo
        </label>
        <button type="submit" className="botao-secundario">Filtrar</button>
      </form>
 
      {produtos.length === 0 ? (
        <p>Nenhum produto encontrado.</p>
      ) : (
        <div className="tabela-rolagem">
          <table>
            <thead>
              <tr>
                <th>Produto</th>
                <th>Preço</th>
                <th>Estoque</th>
                <th>Situação</th>
              </tr>
            </thead>
            <tbody>
              {produtos.map((p) => (
                <tr key={p.id}>
                  <td><Link href={`/produtos/${p.id}`}>{p.nome}</Link></td>
                  <td>{reais(p.preco)} / {p.unidade}</td>
                  <td>{quantidade(p.estoque, p.unidade)}</td>
                  <td>
                    {p.baixo ? <span className="etiqueta vermelha">Repor</span> : <span className="etiqueta">OK</span>}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
 
      {/* Só o administrador vê o formulário (e a API também confere) */}
      {usuario.tipo === "admin" && (
        <>
          <h2>Novo produto</h2>
          <Formulario campos={camposProduto} url="/api/produtos" textoBotao="Cadastrar produto" />
        </>
      )}
    </div>
  );
}