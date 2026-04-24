import express from 'express';
import { Aluno } from '../models/Aluno.js';

const router = express.Router();

// 1. Listar todos os alunos (inscrições)
router.get('/api/alunos', async (req, res) => {
    try {
        const alunos = await Aluno.findAll({ 
            order: [['createdAt', 'DESC']] 
        });
        res.status(200).json(alunos);
    } catch (error) {
        console.error("Erro ao buscar alunos:", error);
        res.status(500).json({ error: "Erro ao carregar a lista de alunos." });
    }
});

// 2. Aprovar/Rejeitar Matrícula (PATCH)
router.patch('/api/alunos/:id/status', async (req, res) => {
    try {
        const { id } = req.params;
        const { status } = req.body; // Espera 'Aprovado' ou 'Rejeitado'

        const aluno = await Aluno.findByPk(id);
        if (!aluno) {
            return res.status(404).json({ error: "Aluno não encontrado." });
        }

        // Atualiza apenas o campo estado
        await Aluno.update({ estado: status }, { where: { id } });

        res.status(200).json({ 
            message: `Matrícula do aluno ${aluno.nomeCompleto} definida como ${status}.` 
        });
    } catch (err) {
        console.error("Erro ao atualizar status:", err);
        res.status(500).json({ error: "Erro interno ao atualizar status." });
    }
});

export default router;
