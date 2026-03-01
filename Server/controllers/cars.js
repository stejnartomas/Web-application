const { isObjectIdOrHexString } = require("mongoose");
const Model = require("../models/cars");

exports.getCarById = async (req, res, next) => {
  try {
    const action = await Model.findById(req.params.id);
    if (action) {
      return res.send({
        msg: "Car found",
        payload: action,
      });
    }
    return res.send({
      msg: "Car was not found",
    });
  } catch (error) {
    console.log(error);
    res.send({
      msg: "Something went wrong!",
      err: error,
    });
  }
};
exports.getCars = async (req, res, next) => {
  try {
    const action = await Model.find();
    if (action && action.length !== 0)
      return res.status(200).send({
        msg: "Cars found",
        payload: action,
      });

    return res.status(201).send({
      msg: "Cars were not found",
    });
  } catch (error) {
    console.log(error);
    res.send({
      msg: "Something went wrong!",
      err: error,
    });
  }
};
exports.createCar = async (req, res, next) => {
  try {
    const object = new Model({
      name: req.body.name,
      model: req.body.model,
      old: req.body.old
    });
    const action = await object.save();
    if (action) {
      return res.status(201).send({
        msg: "Car created",
        payload: action,
      });
    }
    return res.status(500).send({
      msg: "Car was not created",
    });
  } catch (error) {
    console.log(error);
    res.send({
      msg: "Something went wrong!",
      err: error,
    });
  }
};
exports.updateCar = async (req, res, next) => {
  try {
    const object = {
        name: req.body.name,
        model: req.body.model,
        old: req.body.old
    };
    const action = await Model.findByIdAndUpdate(req.params.id, object);
    if (action) {
      return res.send({
        msg: "Car updated",
        payload: action,
      });
    }
    return res.send({
      msg: "Car was not updated",
    });
  } catch (error) {
    console.log(error);
    res.send({
      msg: "Something went wrong!",
      err: error,
    });
  }
};
exports.deleteCar = async (req, res, next) => {
  try {
    const action = await Model.findByIdAndDelete(req.params.id);
    if (action) {
      return res.send({
        msg: "Car deleted",
        payload: action,
      });
    }
    return res.send({
      msg: "Car was not deleted",
    });
  } catch (error) {
    console.log(error);
    res.send({
      msg: "Something went wrong!",
      err: error,
    });
  }
};
