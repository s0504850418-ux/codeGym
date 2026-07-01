const router=require('express').Router()//ייבוא הקובץ app.js


router.get('/',(req,res)=>{res.send('hello world')})//הגדרת ראוט שמחזיר הודעת שלום

module.exports=router//ייצוא המודול 