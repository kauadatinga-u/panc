import Link from "next/link";

export default function NotFound() {
  return (
    <main>
      <h1>PÃ¡gina nÃ£o encontrada</h1>
      <p>O recurso solicitado nÃ£o existe.</p>
      <Link href="/">Voltar ao inÃ­cio</Link>
    </main>
  );
}