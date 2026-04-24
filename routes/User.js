import express from 'express';
import { User } from '../models/User.js';
const router = express.Router();

// Listar funcionários
router.get('/api/users', async (req, res) => {
    const users = await User.findAll({ order: [['nome', 'ASC']] });
    res.json(users);
});

// Criar funcionário
router.post('/api/users', async (req, res) => {
    try {
        const novo = await User.create(req.body);
        res.status(201).json(novo);
    } catch (err) {
        res.status(400).json({ error: "Erro ao criar. Verifique se o email já existe." });
    }
});

// Deletar funcionário
router.delete('/api/users/:id', async (req, res) => {
    await User.destroy({ where: { id: req.params.id } });
    res.json({ message: "Eliminado com sucesso" });
});

export default router;
