import express from 'express';
import { PeriodoMatricula } from '../models/Matriculas.js';

const router = express.Router();

router.get('/api/periodos', async (req, res) => {
    const periodos = await PeriodoMatricula.findAll({ order: [['data_inicio', 'ASC']] });
    res.json(periodos);
});

router.post('/api/periodos', async (req, res) => {
    try {
        const novo = await PeriodoMatricula.create(req.body);
        res.status(201).json(novo);
    } catch (err) {
        res.status(400).json({ error: "Erro ao criar período." });
    }
});

router.delete('/api/periodos/:id', async (req, res) => {
    await PeriodoMatricula.destroy({ where: { id: req.params.id } });
    res.json({ message: "Removido" });
});

export default router;
