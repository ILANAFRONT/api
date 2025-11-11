const express = require('express');
const sqlite3 = require('sqlite3').verbose();
const bodyParser = require('body-parser');

const app = express();
app.use(bodyParser.json());

// Conecta ou cria o banco
const db = new sqlite3.Database('./banco.db', (err) => {
  if (err) console.error(err.message);
  else console.log('Conectado ao SQLite.');
});

// Cria a tabela usuarios
db.run(`
  CREATE TABLE IF NOT EXISTS usuarios (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    nome TEXT NOT NULL,
    email TEXT NOT NULL
  )
`);

// POST para cadastrar usuário
app.post('/usuarios', (req, res) => {
  const { nome, email } = req.body;
  db.run(
    'INSERT INTO usuarios (nome, email) VALUES (?, ?)',
    [nome, email],
    function(err) {
      if (err) res.status(500).send('Erro ao cadastrar usuário.');
      else res.status(201).send({ id: this.lastID, nome, email });
    }
  );
});

// GET para listar usuários
app.get('/usuarios', (req, res) => {
  db.all('SELECT * FROM usuarios', [], (err, rows) => {
    if (err) return res.status(500).send(err.message);
    res.send(rows);
  });
});

// Inicia o servidor
app.listen(3000, () => {
  console.log('Servidor rodando em http://localhost:3000');
});






