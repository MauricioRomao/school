import express from 'express';
import bcrypt from 'bcryptjs';
import { Aluno } from '../models/Aluno.js';

const router = express.Router();

router.post('/api/alunos/register', async (req, res) => {
  try {
    const { 
      nomeCompleto, dataNascimento, numeroBi, 
      email, telefone, endereco, curso, periodo, senha 
    } = req.body;

    // Verificar se o BI já existe
    const existe = await Aluno.findOne({ where: { numeroBi } });
    if (existe) return res.status(400).json({ message: "Este Nº de BI já está registado." });

    // Encriptar senha
    const salt = await bcrypt.genSalt(10);
    const senhaHash = await bcrypt.hash(senha, salt);

    const novoAluno = await Aluno.create({
      nomeCompleto, dataNascimento, numeroBi,
      email, telefone, endereco, curso, periodo,
      senha: senhaHash
    });

    res.status(201).json({ message: "Aluno registado com sucesso!" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Erro interno ao registar aluno." });
  }
});

export default router;
