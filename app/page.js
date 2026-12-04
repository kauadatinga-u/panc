import Link from "next/link";

export default function Home() {
  return (
    <main>
      <h1>PANC</h1>
      <p>Sistema de gestÃ£o de produtos, vendas e usuÃ¡rios.</p>

      <nav>
        <Link href="/produtos">Produtos</Link>
        {" | "}
        <Link href="/vendas">Vendas</Link>
        {" | "}
        <Link href="/usuarios">UsuÃ¡rios</Link>
        {" | "}
        <Link href="/login">Entrar</Link>
      </nav>
    </main>
  );
}