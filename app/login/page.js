"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { chamarApi } from "@/lib/cliente";

export default function LoginPage() {
  const router = useRouter();
  const [dados, setDados] = useState({ email: "", senha: "" });
  const [erro, setErro] = useState("");
  const [enviando, setEnviando] = useState(false);

  function alterar(evento) {
    const { name, value } = evento.target;
    setDados((atual) => ({ ...atual, [name]: value }));
  }

  async function enviar(evento) {
    evento.preventDefault();
    setEnviando(true);
    setErro("");

    const resposta = await chamarApi("/api/auth/login", "POST", dados);

    setEnviando(false);
    if (!resposta.ok) {
      setErro(resposta.dados?.erro || "Não foi possível entrar.");
      return;
    }

    router.push("/");
    router.refresh();
  }

  return (
    <div>
      <h1>Entrar</h1>
      <form onSubmit={enviar} className="formulario" noValidate>
        {erro && <p className="alerta">{erro}</p>}

        <label>
          E-mail
          <input name="email" type="email" value={dados.email} onChange={alterar} />
        </label>

        <label>
          Senha
          <input name="senha" type="password" value={dados.senha} onChange={alterar} />
        </label>

        <div>
          <button type="submit" disabled={enviando}>
            {enviando ? "Entrando..." : "Entrar"}
          </button>
        </div>
      </form>
    </div>
  );
}
