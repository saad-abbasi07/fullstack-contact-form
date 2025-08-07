const mongoose = require("mongoose")
const schema = mongoose.Schema;

const recordsSchema = new mongoose.Schema({
    name : {
        type : String,
        required : true
    },
    email : {
        type : String,
        required : true,
        unique : true
    },
    message : {
        type : String,
        required : true
    }
})

const recordsModel = mongoose.model('Enquiry' , recordsSchema);
module.exports = recordsModel
