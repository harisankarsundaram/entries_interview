const mongoose=require('mongoose');

const employeeTable=new mongoose.Schema({
	name:String,
	email:String,
	department:String,
	salary:Number
});
module.exports=mongoose.model('Employee',employeeTable);