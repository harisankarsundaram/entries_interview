const jwt=require('jsonwebtoken');
const authMiddleware=(req,res,next)=>{
	try{
		const token=req.header('Authorization');
		if(!token) {
			return res.status(400).json({message:"no token"});
		}
		const verified=jwt.verify(token,process.env.JWT_SECRET);
		if(!verified){
			return res.status(400).json({message:"Unauthorized"});
		}
		req.user=verified;
		next();
	}
	catch(error){
		res.status(500).json(error);
	}
}
module.exports=authMiddleware;