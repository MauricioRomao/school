import express from 'express';
import cors from 'cors';
import medicamentoRoutes from './routes/medicamentoRoutes.js';
import vendaRoutes from './routes/vendaRoutes.js';
import relatorioRoutes from './routes/relatorioRoutes.js';
import fornecedorRoutes from './routes/fornecedorRoutes.js';
import roleRoutes from './routes/roleRoutes.js';
import authRoutes from './routes/authRoutes.js';
import { sequelize, User } from './models/index.js';
import  curso  from './routes/Curso.js';
import user from "./routes/User.js"
import  PeriodoMatricula  from './routes/Matriculas.js';
import  Aluno  from './routes/Aluno.js';
import Listar from "./routes/ListarMatriculas.js"
const app = express();

app.use(cors());
app.use(express.json());

app.use('', authRoutes);
app.use('/api/medicamentos', medicamentoRoutes);
app.use('/api/vendas', vendaRoutes);
app.use('/api/relatorios', relatorioRoutes);
app.use('/api/fornecedores', fornecedorRoutes);
app.use('/api/funcionarios', roleRoutes);
app.use('', curso)
app.use('', PeriodoMatricula)
app.use('', Aluno)
app.use('', Listar)
app.use('', user)
const PORT = process.env.PORT || 5000;

sequelize.sync().then(() => {
  app.listen(PORT, () => {
    console.log(` Servidor rodando na porta ${PORT}`);
  });
});
