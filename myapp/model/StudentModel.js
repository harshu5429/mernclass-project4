const mongoose = require("mongoose");

const Schema = mongoose.Schema;


const studentSchema=new Schema({
    name: String,
    rno: Number,
    branch: String,
})

const Student = mongoose.model("Student", studentSchema, "student");

module.exports= Student;