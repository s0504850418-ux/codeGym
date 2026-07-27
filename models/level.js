const mongoose=require('mongoose');//ייבוא ספרייה 

const levelSchema=new mongoose.Schema({

lid:Number,
name:String,
description:String

})

const levelschema=mongoose.model('level',levelSchema)//יצירת מסד נתונים

module.exports=levelschema;//ייצוא המודול