const { isObjectIdOrHexString } = require("mongoose");
const Model = require("../models/dogs");

exports.getDogById = async (req, res, next) => {
  try {
    const action = await Model.findById(req.params.id);
    if (action) {
      return res.send({
        msg: "Dog found",
        payload: action,
      });
    }
    return res.send({
      msg: "Dog was not found",
    });
  } catch (error) {
    console.log(error);
    res.send({
      msg: "Something went wrong!",
      err: error,
    });
  }
};
exports.getDogs = async (req, res, next) => {
  try {
    const action = await Model.find();
    if (action && action.length !== 0)
      return res.status(200).send({
        msg: "Dogs found",
        payload: action,
      });

    return res.status(201).send({
      msg: "Dogs were not found",
    });
  } catch (error) {
    console.log(error);
    res.send({
      msg: "Something went wrong!",
      err: error,
    });
  }
};
exports.createDog = async (req, res, next) => {
  try {
    const object = new Model({
      name: req.body.name,
      surname: req.body.surname,
      old: req.body.old
    });
    const action = await object.save();
    if (action) {
      return res.status(201).send({
        msg: "Dog created",
        payload: action,
      });
    }
    return res.status(500).send({
      msg: "Dog was not created",
    });
  } catch (error) {
    console.log(error);
    res.send({
      msg: "Something went wrong!",
      err: error,
    });
  }
};
exports.updateDog = async (req, res, next) => {
  try {
    const object = {
      name: req.body.name,
      surname: req.body.surname,
      old: req.body.old
    };
    const action = await Model.findByIdAndUpdate(req.params.id, object);
    if (action) {
      return res.send({
        msg: "Dog updated",
        payload: action,
      });
    }
    return res.send({
      msg: "Dog was not updated",
    });
  } catch (error) {
    console.log(error);
    res.send({
      msg: "Something went wrong!",
      err: error,
    });
  }
};
exports.deleteDog = async (req, res, next) => {
  try {
    const action = await Model.findByIdAndDelete(req.params.id);
    if (action) {
      return res.send({
        msg: "Dog deleted",
        payload: action,
      });
    }
    return res.send({
      msg: "Dog was not deleted",
    });
  } catch (error) {
    console.log(error);
    res.send({
      msg: "Something went wrong!",
      err: error,
    });
  }
};
