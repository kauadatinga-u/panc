import { notFound } from "next/navigation";
import { NaoEncontrado } from "@/lib/erros";
import { lerId } from "@/lib/api";

// Busca um registro pela URL e transforma "não encontrado" na página 404.
export async function buscarOu404(params, buscar) {
  try {
    return buscar(await lerId(params));
  } catch (erro) {
    if (erro instanceof NaoEncontrado) notFound();
    throw erro;
  }
}
