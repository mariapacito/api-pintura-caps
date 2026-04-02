const express = require('express');
const { PrismaClient } = require('@prisma/client');
const cors = require('cors');
require('dotenv').config();

const app = express();
const prisma = new PrismaClient();
const port = 3001;

app.use(cors());
app.use(express.json());

// Rota Principal
app.get('/', (req, res) => {
  res.json({ message: "Servidor Pintura do CAPS - Backend em JS rodando! 🎨" });
});

// Rota para listar todos os usuários (Opcional)
app.get('/usuarios', async (req, res) => {
  const usuarios = await prisma.usuario.findMany();
  res.json(usuarios);
});

app.listen(port, () => {
  console.log(`Servidor backend rodando em http://localhost:${port}`);
});