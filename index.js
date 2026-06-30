import express from 'express';
import cors from 'cors';

const app = express();
const PORT = 3000;

// Permite que o React acesse a API e que o Node entenda JSON no corpo das requisições
app.use(cors());
app.use(express.json());

// Banco de dados temporário em memória (um array de objetos)
// Já deixamos um item inicial para a tabela não começar vazia!
let entregas = [
  {
    id: 1,
    nomeCliente: 'Henrique Silva',
    dataEntrega: '2026-07-10',
    pontoPartida: 'Rua das Flores, 123',
    pontoDestino: 'Av. Paulista, 1000'
  }
];

// Rota 1: Listar todas as entregas (GET)
app.get('/api/entregas', (req, res) => {
  res.json(entregas);
});

// Rota 2: Cadastrar uma nova entrega (POST)
app.post('/api/entregas', (req, res) => {
  const { nomeCliente, dataEntrega, pontoPartida, pontoDestino } = req.body;

  // Validação simples dos campos obrigatórios
  if (!nomeCliente || !dataEntrega || !pontoPartida || !pontoDestino) {
    return res.status(400).json({ error: 'Todos os campos são obrigatórios!' });
  }

  // Cria o novo objeto gerando um ID único incremental
  const novaEntrega = {
    id: entregas.length + 1,
    nomeCliente,
    dataEntrega,
    pontoPartida,
    pontoDestino
  };

  // Salva no nosso array (simulando o banco de dados)
  entregas.push(novaEntrega);

  console.log('Nova entrega salva no Back-end:', novaEntrega);
  
  // Retorna o status 211 (Criado) com o objeto salvo
  res.status(201).json(novaEntrega);
});

// Inicia o servidor na porta 3000
app.listen(PORT, () => {
  console.log(`🚀 Servidor rodando em http://localhost:${PORT}`);
});