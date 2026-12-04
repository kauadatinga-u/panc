import Link from "next/link";
import { usuarioAtual } from "@/lib/auth";
import BotaoSair from "@/components/BotaoSair";
 
// Server Component: lê o cookie da sessão para saber quem está logado
export default async function Menu() {
  const usuario = await usuarioAtual();
 
  return (
    <header className="menu">
      <nav>
        <Link href="/" className="marca">🌿 PANCada</Link>
        {usuario && (
          <>
            <Link href="/vendas/nova">Nova venda</Link>
            <Link href="/vendas">Vendas</Link>
            <Link href="/produtos">Estoque</Link>
            {usuario.tipo === "admin" && <Link href="/usuarios">Usuários</Link>}
            <span className="usuario">{usuario.nome}</span>
            <BotaoSair />
          </>
        )}
      </nav>
    </header>
  );
}