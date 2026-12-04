import Link from "next/link";

// TODO: exibir a navegaÃ§Ã£o e o usuÃ¡rio autenticado.
export default function Menu() {
  return (
    <nav>
      <Link href="/">InÃ­cio</Link>
      {" | "}
      <Link href="/produtos">Produtos</Link>
      {" | "}
      <Link href="/vendas">Vendas</Link>
      {" | "}
      <Link href="/usuarios">UsuÃ¡rios</Link>
    </nav>
  );
}