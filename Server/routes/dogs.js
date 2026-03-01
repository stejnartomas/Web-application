const express = require('express');
const router = express.Router();

const dogsController = require('../controllers/dogs')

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
router.get('/:id', dogsController.getDogById);
router.get('/', dogsController.getDogs);
router.post('/', dogsController.createDog);
router.put('/:id', dogsController.updateDog);
router.delete('/:id', dogsController.deleteDog);

module.exports = router;
