"use client";

export default function Error({ error, retry }) {
  return (
    <main>
      <h1>Algo deu errado</h1>
      <p>{error?.message ?? "Ocorreu um erro inesperado."}</p>
      <button type="button" onClick={() => retry()}>
        Tentar novamente
      </button>
    </main>
  );
}