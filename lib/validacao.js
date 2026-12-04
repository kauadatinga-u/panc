import { z } from "zod";
 
export const UNIDADES = ["un", "kg", "maço", "pote"];
export const TIPOS_USUARIO = ["admin", "funcionario"];
 
export const loginSchema = z.object({
  email: z.email("Informe um e-mail válido."),
  senha: z.string().min(1, "Informe a senha."),
});
 
export const usuarioSchema = z.object({
  nome: z.string().trim().min(2, "Informe o nome.").max(100, "Máximo de 100 caracteres."),
  email: z.email("Informe um e-mail válido.").max(100),
  senha: z.string().min(6, "A senha deve ter pelo menos 6 caracteres.").max(72),
  tipo: z.enum(TIPOS_USUARIO, { error: "Escolha o tipo de usuário." }),
});
 
export const produtoSchema = z.object({
  nome: z.string().trim().min(2, "Informe o nome.").max(100, "Máximo de 100 caracteres."),
  descricao: z.string().trim().max(300, "Máximo de 300 caracteres.").nullable(),
  unidade: z.enum(UNIDADES, { error: "Escolha a unidade." }),
  preco: z.number({ error: "Informe o preço." }).min(0, "O preço não pode ser negativo."),
  estoque: z.number({ error: "Informe o estoque." }).min(0, "O estoque não pode ser negativo."),
  estoque_minimo: z.number({ error: "Informe o estoque mínimo." }).min(0, "Não pode ser negativo."),
});
 
export const vendaSchema = z
  .object({
    itens: z
      .array(
        z.object({
          produto_id: z.number().int().positive(),
          quantidade: z.number().positive("A quantidade deve ser maior que zero."),
        })
      )
      .min(1, "Adicione pelo menos um produto."),
  })
  .refine((v) => new Set(v.itens.map((i) => i.produto_id)).size === v.itens.length, {
    message: "O mesmo produto foi informado duas vezes.",
    path: ["itens"],
  });