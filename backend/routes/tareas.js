const express = require('express');
const router = express.Router();
const Tarea = require('../models/Tarea');

// Crea una tarea nueva y la guarda en la base de datos
router.post('/', async (req, res) => {
    try {
        const nuevaTarea = new Tarea(req.body);
        const tareaGuardada = await nuevaTarea.save();
        res.status(201).json(tareaGuardada);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
});

// Devuelve todas las tareas guardadas
router.get('/', async (req, res) => {
    try {
        const tareas = await Tarea.find();
        res.json(tareas);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

module.exports = router;
