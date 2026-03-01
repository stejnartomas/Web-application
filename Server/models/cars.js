const mongoose = require('mongoose')

const schema = mongoose.Schema({
    name: { type: String, required: true },
    model: { type: String, required: true },
    old: { type: Number, required: true },
    
});

module.exports = mongoose.model("Cars", schema);