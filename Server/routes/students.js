const express = require('express');
const router = express.Router();

const studentsController = require('../controllers/students')

/*
CRUD
create, read, update, delete
*/

/**
 * Getting student from database
 * URL: /students/:id
 * Example: /students/685fadsf58asf8
 * Method: GET
 */
router.get('/:id', studentsController.getStudentById);
router.get('/', studentsController.getStudents);
router.post('/', studentsController.createStudent);
router.put('/:id', studentsController.updateStudent);
router.delete('/:id', studentsController.deleteStudent);

module.exports = router;
