// TODO: encerrar a sessÃ£o e remover o cookie de autenticaÃ§Ã£o.
export async function POST() {
  return Response.json(
    { erro: "Logout ainda nÃ£o implementado." },
    { status: 501 },
  );
}