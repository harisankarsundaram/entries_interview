const express=require('express');
const router=express.Router();
const {getEmployee,addEmployee,updateEmployee,deleteEmployee}=require('../controllers/employeeController');

const authMiddleware=require('../middleware/authMiddleware');
router.get('/employees',authMiddleware,getEmployee);
router.post('/employees',authMiddleware,addEmployee);
router.put('/employees/:id',authMiddleware,updateEmployee);
router.delete('/employees/:id',authMiddleware,deleteEmployee);

module.exports=router;