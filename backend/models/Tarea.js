const mongoose = require('mongoose');

const tareaSchema = new mongoose.Schema({
    titulo: {
        type: String,
        required: true
    },
    descripcion: {
        type: String,
        required: true
    },
    fechaLimite: {
        type: Date,
        required: true
    },
    prioridad: {
        type: String,
        required: true
    },
    estado: {
        type: String,
        required: true
    }
}, { timestamps: true });

module.exports = mongoose.model('Tarea', tareaSchema);
