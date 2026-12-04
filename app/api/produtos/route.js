import { connection } from "next/server";
import { lerCorpo, respostaDeErro } from "@/lib/api";
import { produtoSchema } from "@/lib/validacao";
import { criarProduto, listarProdutos } from "@/lib/services/produtos";
import { exigirUsuario } from "@/lib/auth";
 
// GET /api/produtos?busca=texto&baixo=1  (usuário logado)
export async function GET(request) {
  await connection(); // sempre buscar dados novos no banco
  try {
    await exigirUsuario();
    const p = request.nextUrl.searchParams;
    return Response.json(listarProdutos({
      busca: p.get("busca") || "",
      soBaixo: p.get("baixo") === "1",
    }));
  } catch (erro) {
    return respostaDeErro(erro, request);
  }
}
 
// POST /api/produtos  (somente admin)
export async function POST(request) {
  try {
    await exigirUsuario("admin");
    const dados = await lerCorpo(request, produtoSchema);
    return Response.json(criarProduto(dados), { status: 201 });
  } catch (erro) {
    return respostaDeErro(erro, request);
  }
}