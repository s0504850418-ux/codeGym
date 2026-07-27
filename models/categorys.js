const mongoose=require('mongoose');//ייבוא ספרייה

const categorySchema=new mongoose.Schema({

cid:Number,
name:String,
description:String

});

const categoryschema=mongoose.model('category',categorySchema);// יצירת מודל של מסד נתונים

module.exports=categoryschema;//ייצוא המודול 