const { isObjectIdOrHexString } = require("mongoose");
const Model = require("../models/cats");

exports.getCatById = async (req, res, next) => {
  try {
    const action = await Model.findById(req.params.id);
    if (action) {
      return res.send({
        msg: "Cat found",
        payload: action,
      });
    }
    return res.send({
      msg: "Cat was not found",
    });
  } catch (error) {
    console.log(error);
    res.send({
      msg: "Something went wrong!",
      err: error,
    });
  }
};
exports.getCats = async (req, res, next) => {
  try {
    const action = await Model.find();
    if (action && action.length !== 0)
      return res.status(200).send({
        msg: "Cats found",
        payload: action,
      });

    return res.status(201).send({
      msg: "Cats were not found",
    });
  } catch (error) {
    console.log(error);
    res.send({
      msg: "Something went wrong!",
      err: error,
    });
  }
};
exports.createCat = async (req, res, next) => {
  try {
    const object = new Model({
      name: req.body.name,
      surname: req.body.surname,
      old: req.body.old
    });
    const action = await object.save();
    if (action) {
      return res.status(201).send({
        msg: "Cat created",
        payload: action,
      });
    }
    return res.status(500).send({
      msg: "Cat was not created",
    });
  } catch (error) {
    console.log(error);
    res.send({
      msg: "Something went wrong!",
      err: error,
    });
  }
};
exports.updateCat = async (req, res, next) => {
  try {
    const object = {
        name: req.body.name,
        surname: req.body.surname,
        old: req.body.old
    };
    const action = await Model.findByIdAndUpdate(req.params.id, object);
    if (action) {
      return res.send({
        msg: "Cat updated",
        payload: action,
      });
    }
    return res.send({
      msg: "Cat was not updated",
    });
  } catch (error) {
    console.log(error);
    res.send({
      msg: "Something went wrong!",
      err: error,
    });
  }
};
exports.deleteCat = async (req, res, next) => {
  try {
    const action = await Model.findByIdAndDelete(req.params.id);
    if (action) {
      return res.send({
        msg: "Cat deleted",
        payload: action,
      });
    }
    return res.send({
      msg: "Cat was not deleted",
    });
  } catch (error) {
    console.log(error);
    res.send({
      msg: "Something went wrong!",
      err: error,
    });
  }
};
