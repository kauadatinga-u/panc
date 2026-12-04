import { lerId, respostaDeErro } from "@/lib/api";
import { excluirUsuario } from "@/lib/services/usuarios";
import { exigirUsuario } from "@/lib/auth";
 
// DELETE /api/usuarios/1  (somente admin)
export async function DELETE(request, { params }) {
  try {
    const admin = await exigirUsuario("admin");
    const id = await lerId(params);
    excluirUsuario(id, admin);
    return new Response(null, { status: 204 });
  } catch (erro) {
    return respostaDeErro(erro, request);
  }
}