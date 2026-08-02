const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({

email: { type: String, unique: true },
    hashPassword:String,
    name:String

});

const userschema = mongoose.model('user', userSchema);

module.exports = userschema;