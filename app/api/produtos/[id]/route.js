import { connection } from "next/server";
import { lerCorpo, lerId, respostaDeErro } from "@/lib/api";
import { produtoSchema } from "@/lib/validacao";
import { atualizarProduto, buscarProduto, excluirProduto } from "@/lib/services/produtos";
import { exigirUsuario } from "@/lib/auth";
 
// GET /api/produtos/1  (usuário logado)
export async function GET(request, { params }) {
  await connection();
  try {
    await exigirUsuario();
    const id = await lerId(params);
    return Response.json(buscarProduto(id));
  } catch (erro) {
    return respostaDeErro(erro, request);
  }
}
 
// PUT /api/produtos/1  (somente admin)
export async function PUT(request, { params }) {
  try {
    await exigirUsuario("admin");
    const id = await lerId(params);
    const dados = await lerCorpo(request, produtoSchema);
    return Response.json(atualizarProduto(id, dados));
  } catch (erro) {
    return respostaDeErro(erro, request);
  }
}
 
// DELETE /api/produtos/1  (somente admin)
export async function DELETE(request, { params }) {
  try {
    await exigirUsuario("admin");
    const id = await lerId(params);
    excluirProduto(id);
    return new Response(null, { status: 204 });
  } catch (erro) {
    return respostaDeErro(erro, request);
  }
}