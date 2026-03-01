const mongoose = require('mongoose')

const schema = mongoose.Schema({
    name: { type: String, required: true },
    surname: { type: String, required: true },
    old: { type: Number, required: true },
    
});

module.exports = mongoose.model("Dogs", schema);