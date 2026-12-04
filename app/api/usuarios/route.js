import { connection } from "next/server";
import { lerCorpo, respostaDeErro } from "@/lib/api";
import { usuarioSchema } from "@/lib/validacao";
import { criarUsuario, listarUsuarios } from "@/lib/services/usuarios";
import { exigirUsuario } from "@/lib/auth";
 
// GET /api/usuarios  (somente admin)
export async function GET(request) {
  await connection(); // sempre buscar dados novos no banco
  try {
    await exigirUsuario("admin");
    return Response.json(listarUsuarios());
  } catch (erro) {
    return respostaDeErro(erro, request);
  }
}
 
// POST /api/usuarios  (somente admin)
export async function POST(request) {
  try {
    await exigirUsuario("admin");
    const dados = await lerCorpo(request, usuarioSchema);
    return Response.json(criarUsuario(dados), { status: 201 });
  } catch (erro) {
    return respostaDeErro(erro, request);
  }
}