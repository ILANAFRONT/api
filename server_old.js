const express = require('express');
const app = express();
const port = 3000;

// Middleware para ler JSON
app.use(express.json());

// "Banco de dados" temporário em memória
let usuarios = [];

// Rota POST - cadastrar usuário
app.post('/usuarios', (req, res) => {
  const usuario = req.body;

  if (!usuario.nome || !usuario.email) {
    return res.status(400).json({ erro: 'Nome e email são obrigatórios!' });
  }

  usuarios.push(usuario);
  res.status(201).json({ mensagem: 'Usuário cadastrado com sucesso!', usuario });
});

// Rota GET - listar usuários
app.get('/usuarios', (req, res) => {
  res.json(usuarios);
});

// Inicia o servidor
app.listen(port, () => {
  console.log(`Servidor rodando em http://localhost:${port}`);
});

