const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const tareasRoutes = require('./routes/tareas');


const app = express();

// Habilita CORS y lectura de JSON en las peticiones
app.use(cors());
app.use(express.json());

app.use('/api/tareas', tareasRoutes);


// Ruta simple para confirmar que el servidor responde
app.get('/', (req, res) => {
    res.json({ message: "Servidor funcionando correctamente" });
});

// Conecta con la base de datos MongoDB local
mongoose.connect('mongodb://127.0.0.1:27017/examen_final')
    .then(() => console.log("MongoDB conectado"))
    .catch(err => console.log(err));

// Puerto donde escuchara el servidor
const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Servidor corriendo en puerto ${PORT}`);
});
