const mongoose = require('mongoose')

const schema = mongoose.Schema({
    name: { type: String, required: true },
    surname: { type: String, required: true },
    isic: { type: Number, required: true },
    adult: { type: Boolean, required: true }
});

module.exports = mongoose.model("Students", schema);