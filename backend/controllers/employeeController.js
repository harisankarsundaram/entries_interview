const Employee=require('../models/employeeSchema');

exports.getEmployee=async (req,res)=>{
	try{
		const employees=await Employee.find();
		res.json(employees);
	}
	catch(error){
		res.status(500).json(error);
	}
}
exports.addEmployee=async (req,res)=>{
	try{
		const employee=await Employee.create(req.body);
		res.status(201).json(employee);
	}
	catch(error){
		res.status(500).json(error);
	}
}
exports.updateEmployee=async (req,res)=>{
	try{
		const employee=await Employee.findByIdAndUpdate(
			req.params.id,
			req.body,
			{new:true}
		);
		res.json(employee);
	}
	catch(error){
		res.status(500).json(error);
	}
}
exports.deleteEmployee=async (req,res)=>{
	try{
		await Employee.findByIdAndDelete(req.params.id);
		res.json({message:"Employee deleted Sucessuly"});
	}
	catch{
		res.status(500).json(error);
	}
}