import Formulario from "@/components/Formulario";
 
const campos = [
  { nome: "email", rotulo: "E-mail", tipo: "email" },
  { nome: "senha", rotulo: "Senha", tipo: "password" },
];
 
// Não há cadastro aberto: novos usuários são criados pelo administrador
export default function PaginaLogin() {
  return (
    <div>
      <h1>Entrar</h1>
      <Formulario campos={campos} url="/api/auth/login" destino="/" textoBotao="Entrar" />
    </div>
  );
}