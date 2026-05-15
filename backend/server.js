const express=require('express');
const cors=require('cors');
const connectDB=require('./config/db');
const dotenv=require('dotenv');
const user=require('./routes/userRoutes');
const employee=require('./routes/employeeRoutes');
dotenv.config();
connectDB();
const app=express();
app.use(cors());
app.use(express.json());
app.use('/api/auth',user);
app.use('/api',employee);

app.get('/',(req,res)=>{
	res.send("API running");
});

PORT=process.env.PORT;
app.listen(PORT,()=>{
	console.log(`Server running on port {$ PORT}`);
});