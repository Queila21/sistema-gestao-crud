import express from 'express';
import cors from 'cors';
import produtoRoutes from './routes/produtoRoutes.js';
import libroRoutes from './routes/livroRoutes.js';

const app = express();

app.use(cors()); // Permite que o frontend acesse o backend mesmo estando em portas diferentes [cite: 1014]
app.use(express.json()); // Permite que o servidor entenda dados enviados no formato JSON [cite: 1015]

// Registrando as rotas com seus respectivos prefixos [cite: 981, 993]
app.use('/produtos', produtoRoutes);
app.use('/livros', libroRoutes);

app.get('/', (req, res) => {
  res.json({ mensagem: "API do Sistema unificado rodando com sucesso!" });
});

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Servidor rodando alegremente em http://localhost:${PORT}`);
});