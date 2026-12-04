export default async function VendaPage({ params }) {
  const { id } = await params;

  return (
    <main>
      <h1>Venda {id}</h1>
      <p>Detalhes da venda (implementaÃ§Ã£o pendente).</p>
    </main>
  );
}