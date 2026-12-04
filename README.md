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
---------------------------------------------------------------------------------------------------------------------------
| Método | URL | Ação                                                                                                      
---------------------------------------------------------------------------------------------------------------------------
POST   | /api/auth/login | Login (e-mail e senha)                                                                          |
----------------------------------------------------------------------------------------------------------------------------                                                     
POST   |               /api/auth/logout	|             Logout                                                               |
----------------------------------------------------------------------------------------------------------------------------
GET	   |         /api/produtos?busca=&baixo=1	|     Lista produtos (logado)                                              |
----------------------------------------------------------------------------------------------------------------------------
POST   |	                 /api/produtos	         |    Cadastra produto (admin)                                         |
----------------------------------------------------------------------------------------------------------------------------
GET / PUT / DELETE  |	/api/produtos/:id	      |   Busca (logado) / atualiza e exclui (admin)                           |
----------------------------------------------------------------------------------------------------------------------------
GET / POST	       |     /api/vendas	              |   Histórico / registra venda e baixa estoque (logado)              |
----------------------------------------------------------------------------------------------------------------------------
GET	              |      /api/vendas/:id	         |    Detalhes da venda com itens (logado)                             |
----------------------------------------------------------------------------------------------------------------------------
GET / POST	      |      /api/usuarios	        |     Lista / cadastra usuários (admin)                                    |
---------------------------------------------------------------------------------------------------------------------------
DELETE	          |      /api/usuarios/:id	    |     Exclui usuário (admin)                                               |
---------------------------------------------------------------------------------------------------------------------------