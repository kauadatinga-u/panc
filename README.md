# PANC – Estoque e Vendas
Controle de estoque e vendas de uma loja-restaurante de PANCs,
feito com Next.js e SQLite para a disciplina de Programação 4.
 
## Como rodar
1. Instale o Node.js 20.9+
2. npm install
3. Copie .env.example para .env
4. npm run db:seed   (cria o banco com dados de exemplo)
5. npm run dev       (acesse http://localhost:3000)
 
## Contas de teste
- Administrador: admin@panc.com / admin123
- Funcionário: bia@panc.com / bia123

## Membros do Grupo 
- Kauã (admin@panc.com / admin123)
- Caio (caio@panc.com / caio123)
- Vinicius (vinicius@panc.com / vinicius123)
 
## Rotas da API

ENDPOINTS DA API: 
| Metodo             | URL                          | Ação                                                 |
|--------------------|------------------------------|------------------------------------------------------|
| POST               | /api/auth/login              | login (email e senha)                                |
| POST               | /api/auth/logout             | logout                                               |
| GET                | /api/produtos?busca=&baixo=1 | lista produtos (logado)                              |
| POST               | /api/produtos                | cadastra produto (admin)                             |
| GET / PUT / DELETE | /api/produtos/:id            | busca (log) / atualiza e exclui (admin)              |
| GET / POST         | /api/vendas                  | histórico / registra venda e baixa estoque (logado)  |
| GET                | /api/vendas                  | detalhes de venda com itens (logado)                 |
| GET / POST         | /api/usuarios                | lista / cadastra usuarios (apenas admin, um por vez) |
| DELETE             | /api/usuarios/:id            | exclui o usuario (apenas admin)                      |