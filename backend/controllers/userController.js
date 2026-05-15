const User=require('../models/userSchema');
const bcrypt=require('bcrypt');
const jwt=require('jsonwebtoken');

exports.signup=async (req,res)=>{
	try{
		const {name,email,password}=req.body;
		const hashPassword=bcrypt(password,10);
		const response=await User.create({
			name:name,
			email:email,
			password:hashPassword
		});
		res.json(response);
	}
	catch(error){
		res.status(500).json(error);
	}
}

exports.login=async (req,res)=>{
	try{
		const {email,password}=req.body;
		const user=await User.find({email});
		if(!user){
			 return res.status(401).json({message:"User not found"});
		}
		const passMatch=bcrypt.compare(password,user.password);
		if(!passMatch){
			return res.status(401).json({message:"Invalid credentials"});
		}
		const token=jwt.sign(
			{'id':user._id},
			process.env.JWT_SECRET,
			{'expires':'1d'}
		);
		res.json({token});
	}
	catch(error){
		res.status(500).json(error);
	}
}