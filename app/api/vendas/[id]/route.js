import { connection } from "next/server";
import { lerId, respostaDeErro } from "@/lib/api";
import { buscarVenda } from "@/lib/services/vendas";
import { exigirUsuario } from "@/lib/auth";
 
// GET /api/vendas/1  (usuário logado)
export async function GET(request, { params }) {
  await connection();
  try {
    await exigirUsuario();
    const id = await lerId(params);
    return Response.json(buscarVenda(id));
  } catch (erro) {
    return respostaDeErro(erro, request);
  }
}