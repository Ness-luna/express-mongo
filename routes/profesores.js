const express = require('express');
const router = express.Router();
const{
    getProfesores,addProfesor,updateProfesor,
    deleteProfesor, getProfesor
} = require('../controllers/profesores');

router.get('/', getProfesores);
router.get('/:numPersonal', getProfesor);
router.post('/', addProfesor);
router.put('/:numPersonal', updateProfesor);
router.delete('/:numPersonal', deleteProfesor);

module.exports = router;