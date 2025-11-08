const mongoose = require('mongoose')

const studentSchema = new mongoose.Schema(
    {
        name:String,
        email:String,
        contactNumber:Number,
        course:String,
        joiningDate:String,
        batchCode:Number,
        remarks:String
    },
);

const student = mongoose.model("student",studentSchema);

module.exports = student;