require('dotenv').config();

const express=require('express');//ייבוא ספריית אקספרס

const app=express();//יצירת מופע של אקספרס

const connectDB = require('./config/db');//ייבוא הקובץ db.js

const routercontroller=require('./routes/questions')//ייבוא הקובץ question.js

const port=5050;//הגדרת פורט

app.use(express.json());//הגדרת פורמט הנתונים שהשרת יקבל

connectDB();//חיבור למסד הנתונים

app.use('/questions', routercontroller)//שימוש בראוטר


app.listen(port,()=>{// פונקציה שרצה לאחר שהשרת התחיל להאזין בהצלחה
    console.log('server is up')
});








