// TODO: consultar, atualizar e excluir um usuÃ¡rio pelo id.
export async function GET(_request, { params }) {
  const { id } = await params;
  return Response.json(
    { id, erro: "Consulta de usuÃ¡rio ainda nÃ£o implementada." },
    { status: 501 },
  );
}

export async function PUT(_request, { params }) {
  const { id } = await params;
  return Response.json(
    { id, erro: "AtualizaÃ§Ã£o de usuÃ¡rio ainda nÃ£o implementada." },
    { status: 501 },
  );
}

export async function DELETE(_request, { params }) {
  const { id } = await params;
  return Response.json(
    { id, erro: "ExclusÃ£o de usuÃ¡rio ainda nÃ£o implementada." },
    { status: 501 },
  );
}