const mongoose=require("mongoose")

const employeeschema = new mongoose.Schema({
    name: String,
    salary: Number,
    language: String,
    city: String,
    isManager: Boolean
});
module.exports = mongoose.model('Employee', employeeschema);
// module.export = Employee;