const express = require("express");
const app=express();
const router=express.Router();
const Student = require("../model/StudentModel");

router.get("/",async (req, res)=>{
   try{
     let student = await Student.find({});
     // console.log(student);
     // Send the student array as JSON directly to the browser
     res.json(student);
   }catch(err){
     console.error(err);
     res.status(500).send("AN Error");
   }

});


module.exports=router;