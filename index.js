const express = require('express');
const app = express();

app.use(express.json());

let produtos = [
  { id: 1, nome: "Camiseta Unifil", preco: 75, categoria: "Roupa", estoque: 20 },
  { id: 2, nome: "Boné Computação", preco: 30, categoria: "Acessório", estoque: 28 },
  { id: 3, nome: "Camiseta Computação", preco: 45, categoria: "Roupa", estoque: 45 },
  { id: 4, nome: "Blusa Computação", preco: 80, categoria: "Roupa", estoque: 33 },
  { id: 5, nome: "Pulseira Unifil", preco: 10, categoria: "Acessório", estoque: 60 }
];

let proximoID = 6;

// GET de filtragem e listagem
app.get('/api/produtos', (req, res) => {

  const { categoria, preco_max, preco_min } = req.query;

  let resultado = [...produtos];

  if (categoria) {
    resultado = resultado.filter(p => p.categoria === categoria);
  }

  if (preco_max) {
    resultado = resultado.filter(p => p.preco <= parseFloat(preco_max));
  }

  if (preco_min) {
    resultado = resultado.filter(p => p.preco >= parseFloat(preco_min));
  }

  res.status(200).json(resultado);
});

// GET por ID
app.get('/api/produtos/:id', (req, res) => {

  const produto = produtos.find(p => p.id === parseInt(req.params.id));

  if (!produto) {
    return res.status(404).json({ erro: "Produto não encontrado" });
  }

  res.status(200).json(produto);
});

// POST: Cria os produtos
app.post('/api/produtos', (req, res) => {

  const { nome, preco, categoria, estoque } = req.body;

  // Validações do POST
  if (!nome || !preco || !categoria || !estoque) {
    return res.status(400).json({ erro: "Todos os campos são obrigatórios" });
  }

  if (typeof preco !== "number" || preco <= 0) {
    return res.status(400).json({ erro: "Preço deve ser um número válido" });
  }

  if (typeof estoque !== "number" || estoque < 0) {
    return res.status(400).json({ erro: "Estoque deve ser um número válido" });
  }

  const novoProduto = {
    id: proximoID++,
    nome,
    preco,
    categoria,
    estoque
  };

  produtos.push(novoProduto);

  res.status(201).json({
    mensagem: "Produto criado com sucesso!",
    produto: novoProduto
  });
});

app.listen(3000, () => {
  console.log('🚀 API rodando em http://localhost:3000');
});