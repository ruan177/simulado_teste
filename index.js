const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 8080;

// Configurações do EJS
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Middleware
app.use(express.static(path.join(__dirname, 'public')));
app.use(express.urlencoded({ extended: true }));

// Variáveis globais para todas as views
app.locals.title = 'Meu Projeto';
app.locals.currentYear = new Date().getFullYear();

// Rotas
app.get('/', (req, res) => {
  const simulado = require('./simulado.json');
  res.render('index', {
    title: 'Página Inicial',
    message: 'Bem-vindo ao meu projeto Express + EJS!',
    simulado: simulado,
  });
});

app.listen(PORT, () => {
  console.log(`🚀 Servidor rodando em http://localhost:${PORT}`);
  console.log(`📱 Acesse: http://localhost:${PORT}`);
});
