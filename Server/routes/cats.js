const express = require('express');
const router = express.Router();

const catsController = require('../controllers/cats')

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
router.get('/:id', catsController.getCatById);
router.get('/', catsController.getCats);
router.post('/', catsController.createCat);
router.put('/:id', catsController.updateCat);
router.delete('/:id', catsController.deleteCat);

module.exports = router;