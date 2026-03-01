const { isObjectIdOrHexString } = require("mongoose");
const Model = require("../models/students");

exports.getStudentById = async (req, res, next) => {
  try {
    const action = await Model.findById(req.params.id);
    if (action) {
      return res.status(200).send({
        msg: "Student found",
        payload: action,
      });
    }
    return res.status(500).send({
      msg: "Student was not found",
    });
  } catch (error) {
    console.log(error);
    res.status(500).send({
      msg: "Something went wrong!",
      err: error,
    });
  }
};
exports.getStudents = async (req, res, next) => {
  try {
    const action = await Model.find();
    if (action && action.length !== 0)
      return res.status(200).send({
        msg: "Students found",
        payload: action,
      });

    return res.status(500).send({
      msg: "Students were not found",
    });
  } catch (error) {
    console.log(error);
    res.send({
      msg: "Something went wrong!",
      err: error,
    });
  }
};
exports.createStudent = async (req, res, next) => {
  try {
    const object = new Model({
      name: req.body.name,
      surname: req.body.surname,
      isic: req.body.isic,
      adult: req.body.adult,
    });
    const action = await object.save();
    if (action) {
      return res.status(201).send({
        msg: "Student created",
        payload: action,
      });
    }
    return res.status(500).send({
      msg: "Student was not created",
    });
  } catch (error) {
    console.log(error);
    res.send({
      msg: "Something went wrong!",
      err: error,
    });
  }
};
exports.updateStudent = async (req, res, next) => {
  try {
    const object = {
      name: req.body.name,
      surname: req.body.surname,
      isic: req.body.isic,
      adult: req.body.adult,
    };
    const action = await Model.findByIdAndUpdate(req.params.id, object);
    if (action) {
      return res.status(200).send({
        msg: "Student updated",
        payload: action,
      });
    }
    return res.send({
      msg: "Student was not updated",
    });
  } catch (error) {
    console.log(error);
    res.send({
      msg: "Something went wrong!",
      err: error,
    });
  }
};
exports.deleteStudent = async (req, res, next) => {
  try {
    const action = await Model.findByIdAndDelete(req.params.id);
    if (action) {
      return res.status(200).send({
        msg: "Student deleted",
        payload: action,
      });
    }
    return res.status(500).send({
      msg: "Student was not deleted",
    });
  } catch (error) {
    console.log(error);
    res.send({
      msg: "Something went wrong!",
      err: error,
    });
  }
};
