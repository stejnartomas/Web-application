const express = require('express');
const router = express.Router();

const carsController = require('../controllers/cars')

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
router.get('/:id', carsController.getCarById);
router.get('/', carsController.getCars);
router.post('/', carsController.createCar);
router.put('/:id', carsController.updateCar);
router.delete('/:id', carsController.deleteCar);

module.exports = router;