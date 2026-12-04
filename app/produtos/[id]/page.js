import Link from "next/link";
import { exigirLoginNaPagina } from "@/lib/auth";
import { buscarOu404 } from "@/lib/paginas";
import { buscarProduto } from "@/lib/services/produtos";
import { camposProduto } from "@/lib/formularios";
import { quantidade, reais } from "@/lib/formato";
import Formulario from "@/components/Formulario";
import BotaoAcao from "@/components/BotaoAcao";
 
export default async function DetalhesProduto({ params }) {
  const usuario = await exigirLoginNaPagina();
  const produto = await buscarOu404(params, buscarProduto);
 
  return (
    <div>
      <Link href="/produtos">← Voltar</Link>
      <h1>{produto.nome}</h1>
      <p>{produto.descricao || "Sem descrição."}</p>
      <p>
        Preço: <strong>{reais(produto.preco)}</strong> por {produto.unidade} · Estoque:{" "}
        <strong>{quantidade(produto.estoque, produto.unidade)}</strong> (mínimo{" "}
        {quantidade(produto.estoque_minimo, produto.unidade)})
      </p>
 
      {usuario.tipo === "admin" && (
        <>
          <h2>Editar / ajustar estoque</h2>
          <Formulario
            key={JSON.stringify(produto)}
            campos={camposProduto}
            valores={produto}
            url={`/api/produtos/${produto.id}`}
            metodo="PUT"
            destino={`/produtos/${produto.id}`}
          />
          <h2>Excluir</h2>
          <BotaoAcao
            url={`/api/produtos/${produto.id}`}
            metodo="DELETE"
            texto="Excluir produto"
            confirmar="Tem certeza que deseja excluir este produto?"
            destino="/produtos"
            perigo
          />
        </>
      )}
    </div>
  );
}