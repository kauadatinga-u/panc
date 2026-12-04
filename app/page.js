import Link from "next/link";
import { exigirLoginNaPagina } from "@/lib/auth";
import { listarProdutos } from "@/lib/services/produtos";
import { resumoDeVendas } from "@/lib/services/vendas";
import { quantidade, reais } from "@/lib/formato";
 
export default async function Inicio() {
  // exigirLoginNaPagina confere o login e chama connection() (página gerada a cada acesso)
  const usuario = await exigirLoginNaPagina();
  const resumo = resumoDeVendas();
  const baixos = listarProdutos({ soBaixo: true });
 
  return (
    <div>
      <div className="barra">
        <h1>Olá, {usuario.nome}!</h1>
        <Link href="/vendas/nova" className="botao">+ Nova venda</Link>
      </div>
 
      <div className="cartoes">
        <div className="cartao">
          <strong>{reais(resumo.hoje.total)}</strong> em {resumo.hoje.quantidade} venda(s) hoje
        </div>
        <div className="cartao">
          <strong>{reais(resumo.mes.total)}</strong> em {resumo.mes.quantidade} venda(s) no mês
        </div>
        <Link href="/produtos?baixo=1" className="cartao">
          <strong>{baixos.length}</strong> produto(s) com estoque baixo
        </Link>
      </div>
 
      {baixos.length > 0 && (
        <p className="alerta">
          Repor: {baixos.map((p) => `${p.nome} (${quantidade(p.estoque, p.unidade)})`).join(", ")}
        </p>
      )}
 
      <h2>Mais vendidos</h2>
      {resumo.maisVendidos.length === 0 ? (
        <p>Nenhuma venda registrada.</p>
      ) : (
        <ol>
          {resumo.maisVendidos.map((p) => (
            <li key={p.nome}>{p.nome}: {quantidade(p.quantidade, p.unidade)}</li>
          ))}
        </ol>
      )}
    </div>
  );
}