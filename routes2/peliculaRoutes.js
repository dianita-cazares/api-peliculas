const express = require('express');
const router = express.Router();
const peliculaController = require('../controllers/peliculaController');
const verificarToken = require('../middlewares/authMiddleware');

// Rutas de películas (CRUD)
router.get('/', peliculaController.obtenerTodas); // Cualquiera puede verlas
router.get('/:id', peliculaController.obtenerPorId);

// Rutas protegidas (Se necesita token para crear, actualizar y eliminar)
router.post('/', verificarToken, peliculaController.crear);
router.put('/:id', verificarToken, peliculaController.actualizar);
router.delete('/:id', verificarToken, peliculaController.eliminar);

module.exports = router;