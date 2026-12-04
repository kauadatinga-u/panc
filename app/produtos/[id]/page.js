export default async function ProdutoPage({ params }) {
  const { id } = await params;

  return (
    <main>
      <h1>Produto {id}</h1>
      <p>Detalhes do produto (implementaÃ§Ã£o pendente).</p>
    </main>
  );
}