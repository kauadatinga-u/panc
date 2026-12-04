import { connection } from "next/server";
import { lerCorpo, respostaDeErro } from "@/lib/api";
import { vendaSchema } from "@/lib/validacao";
import { listarVendas, registrarVenda } from "@/lib/services/vendas";
import { exigirUsuario } from "@/lib/auth";
 
// GET /api/vendas  -> histórico de vendas (usuário logado)
export async function GET(request) {
  await connection();
  try {
    await exigirUsuario();
    return Response.json(listarVendas());
  } catch (erro) {
    return respostaDeErro(erro, request);
  }
}
 
// POST /api/vendas  -> registra uma venda e baixa o estoque (usuário logado)
export async function POST(request) {
  try {
    const vendedor = await exigirUsuario();
    const dados = await lerCorpo(request, vendaSchema);
    return Response.json(registrarVenda(dados, vendedor), { status: 201 });
  } catch (erro) {
    return respostaDeErro(erro, request);
  }
}