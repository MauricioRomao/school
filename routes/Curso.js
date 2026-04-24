import express from 'express';
import { Curso } from '../models/Curso.js';

const router = express.Router();

// 1. LISTAR CURSOS
router.get('/api/cursos', async (req, res) => {
    try {
        const cursos = await Curso.findAll({
            order: [['createdAt', 'DESC']]
        });
        res.status(200).json(cursos);
    } catch (error) {
        res.status(500).json({ error: "Erro ao carregar a lista de cursos." });
    }
});

// 2. CRIAR NOVO CURSO (Atualizado com os novos campos)
router.post('/api/cursos', async (req, res) => {
    try {
        // Recebe todos os campos do frontend
        const { nome_curso, duracao, periodo, vagas, descricao, estado } = req.body;

        // Validação básica
        if (!nome_curso || !vagas) {
            return res.status(400).json({ error: "Nome do curso e vagas são obrigatórios." });
        }

        const novoCurso = await Curso.create({ 
            nome_curso, 
            duracao, 
            periodo, 
            vagas, 
            descricao, 
            estado 
        });

        res.status(201).json(novoCurso);
    } catch (error) {
        console.error("Erro ao salvar curso:", error);
        res.status(500).json({ error: "Erro ao salvar o curso no banco de dados." });
    }
});

// 3. DELETAR CURSO
router.delete('/api/cursos/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const apagado = await Curso.destroy({ where: { id } });
        
        if (!apagado) {
            return res.status(404).json({ error: "Curso não encontrado." });
        }

        res.status(200).json({ message: "Curso deletado com sucesso!" });
    } catch (error) {
        res.status(500).json({ error: "Erro ao tentar remover o curso." });
    }
});

export default router;
