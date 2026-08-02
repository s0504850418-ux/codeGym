require('dotenv').config();

const express=require('express');//ייבוא ספריית אקספרס

const morgan = require('morgan');

const app=express();//יצירת מופע של אקספרס

const connectDB = require('./config/db');//ייבוא הקובץ db.js

const questionscontroller=require('./routes/questions')

const categoryscontroller=require('./routes/categorys')

const levelcontroller=require('./routes/level')

const usercontroller=require('./routes/user')

const port=5050;//הגדרת פורט

app.use(express.json());//הגדרת פורמט הנתונים שהשרת יקבל

connectDB();//חיבור למסד הנתונים

app.use('/questions', questionscontroller)//שימוש בראוטר

app.use('/categorys', categoryscontroller)//שימוש בראוטר

app.use('/level', levelcontroller)//שימוש בראוטר

app.use('/user', usercontroller)//שימוש בראוטר

app.listen(port,()=>{// פונקציה שרצה לאחר שהשרת התחיל להאזין בהצלחה
    console.log('server is up')
});








