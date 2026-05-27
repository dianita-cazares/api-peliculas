require('dotenv').config();
const express = require('express');
const sequelize = require('./config/db');

// Importar rutas
const authRoutes = require('./routes/authRoutes');
const peliculaRoutes = require('./routes/peliculaRoutes');

const app = express();
app.use(express.json()); // Permite recibir formato JSON en las peticiones

// Vincular rutas a la aplicación
app.use('/api/auth', authRoutes);
app.use('/api/peliculas', peliculaRoutes);

const PORT = process.env.PORT || 4000;

// Sincronizar Base de Datos y encender servidor
sequelize.sync({ force: false }) // false evita que se borren los datos cada que reinicias
  .then(() => {
    console.log('¡Base de datos SQLite conectada con éxito!');
    app.listen(PORT, () => {
      console.log(`Servidor corriendo perfectamente en el puerto ${PORT}`);
    });
  })
  .catch(error => {
    console.error('Error al conectar la base de datos:', error);
  });