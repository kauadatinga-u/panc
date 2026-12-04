// Popula o banco com dados de exemplo.
// Uso: npm run db:seed
const Database = require("better-sqlite3");
const bcrypt = require("bcryptjs");
const fs = require("node:fs");
const path = require("node:path");
 
const caminho = process.env.DATABASE_PATH || "data/panc.db";
fs.mkdirSync(path.dirname(caminho), { recursive: true });
 
const db = new Database(caminho);
db.pragma("foreign_keys = ON");
db.exec(fs.readFileSync(path.join(__dirname, "..", "db", "schema.sql"), "utf-8"));
 
// Apaga os dados antigos (na ordem certa por causa das chaves estrangeiras)
db.exec(`
  DELETE FROM itens_venda; DELETE FROM vendas; DELETE FROM produtos;
  DELETE FROM sessoes; DELETE FROM usuarios;
  DELETE FROM sqlite_sequence;
`);
 
// As senhas são guardadas com hash, nunca como texto
const inserirUsuario = db.prepare(
  "INSERT INTO usuarios (nome, email, senha_hash, tipo) VALUES (?, ?, ?, ?)"
);
inserirUsuario.run("Kauã (administrador)", "admin@panc.com", bcrypt.hashSync("admin123", 10), "admin");
inserirUsuario.run("Bia (funcionária)", "bia@panc.com", bcrypt.hashSync("bia123", 10), "funcionario");
 
const inserirProduto = db.prepare(
  `INSERT INTO produtos (nome, descricao, unidade, preco, estoque, estoque_minimo)
   VALUES (?, ?, ?, ?, ?, ?)`
);
inserirProduto.run("Ora-pro-nóbis", "Folhas frescas", "maço", 6, 20, 5);
inserirProduto.run("Peixinho-da-horta", "Folhas para empanar", "maço", 7.5, 3, 5);
inserirProduto.run("Taioba", "Folhas cozidas no vapor", "kg", 18, 4.5, 1);
inserirProduto.run("Pesto de capuchinha", "Pote de 200 g", "pote", 22, 12, 4);
inserirProduto.run("Bolinho de ora-pro-nóbis", "Unidade", "un", 4, 40, 10);
 
// Uma venda de exemplo, feita pela funcionária
db.prepare("INSERT INTO vendas (usuario_id, total) VALUES (?, ?)").run(2, 2 * 6 + 1 * 22);
const inserirItem = db.prepare(
  "INSERT INTO itens_venda (venda_id, produto_id, quantidade, preco_unitario) VALUES (?, ?, ?, ?)"
);
inserirItem.run(1, 1, 2, 6);
inserirItem.run(1, 4, 1, 22);
 
console.log("Banco populado com dados de exemplo em", caminho);