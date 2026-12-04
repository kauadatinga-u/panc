-- Script de criação das tabelas (SQLite)
-- "IF NOT EXISTS" permite rodar o script várias vezes sem erro.
 
CREATE TABLE IF NOT EXISTS usuarios (
  id         INTEGER PRIMARY KEY AUTOINCREMENT,
  nome       TEXT NOT NULL,
  email      TEXT NOT NULL UNIQUE,
  senha_hash TEXT NOT NULL,
  tipo       TEXT NOT NULL CHECK (tipo IN ('admin', 'funcionario'))
);
 
-- Uma linha por login ativo (o token fica no cookie do navegador)
CREATE TABLE IF NOT EXISTS sessoes (
  token      TEXT PRIMARY KEY,
  usuario_id INTEGER NOT NULL REFERENCES usuarios(id) ON DELETE CASCADE,
  expira_em  TEXT NOT NULL
);
 
CREATE TABLE IF NOT EXISTS produtos (
  id             INTEGER PRIMARY KEY AUTOINCREMENT,
  nome           TEXT NOT NULL UNIQUE,
  descricao      TEXT,
  unidade        TEXT NOT NULL CHECK (unidade IN ('un', 'kg', 'maço', 'pote')),
  preco          REAL NOT NULL CHECK (preco >= 0),
  estoque        REAL NOT NULL DEFAULT 0 CHECK (estoque >= 0),
  estoque_minimo REAL NOT NULL DEFAULT 0 CHECK (estoque_minimo >= 0)
);
 
CREATE TABLE IF NOT EXISTS vendas (
  id         INTEGER PRIMARY KEY AUTOINCREMENT,
  usuario_id INTEGER NOT NULL REFERENCES usuarios(id),
  data       TEXT NOT NULL DEFAULT (datetime('now', 'localtime')),
  total      REAL NOT NULL
);
 
CREATE TABLE IF NOT EXISTS itens_venda (
  venda_id       INTEGER NOT NULL REFERENCES vendas(id) ON DELETE CASCADE,
  produto_id     INTEGER NOT NULL REFERENCES produtos(id),
  quantidade     REAL NOT NULL CHECK (quantidade > 0),
  preco_unitario REAL NOT NULL,
  PRIMARY KEY (venda_id, produto_id)
);