import { TIPOS_USUARIO, UNIDADES } from "@/lib/validacao";
 
// Configuração dos campos de cada formulário (usada pelo componente Formulario)
 
export const camposProduto = [
  { nome: "nome", rotulo: "Nome" },
  { nome: "descricao", rotulo: "Descrição", tipo: "textarea", opcional: true },
  { nome: "unidade", rotulo: "Unidade", tipo: "select", opcoes: UNIDADES.map((u) => ({ valor: u, texto: u })) },
  { nome: "preco", rotulo: "Preço por unidade (R$)", tipo: "number", passo: "0.01" },
  { nome: "estoque", rotulo: "Estoque atual", tipo: "number", passo: "0.001" },
  { nome: "estoque_minimo", rotulo: "Estoque mínimo (alerta)", tipo: "number", passo: "0.001" },
];
 
export const camposUsuario = [
  { nome: "nome", rotulo: "Nome" },
  { nome: "email", rotulo: "E-mail", tipo: "email" },
  { nome: "senha", rotulo: "Senha inicial", tipo: "password" },
  { nome: "tipo", rotulo: "Tipo", tipo: "select", opcoes: TIPOS_USUARIO.map((t) => ({ valor: t, texto: t })) },
];