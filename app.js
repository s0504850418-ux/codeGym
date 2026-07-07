const express=require('express');//ייבוא ספריית אקספרס
const app=express();//יצירת מופע של אקספרס
const port=5050;//הגדרת פורט
app.listen(port,()=>{// פונקציה שרצה לאחר שהשרת התחיל להאזין בהצלחה
    console.log('server is up')
});
const routercontroller=require('./routes/questions')//ייבוא הקובץ question.js





//  const router=require('./router')//ייבוא הקובץ ruuter.js
//  app.use(router)//שימוש בראוטר

app.use(express.json());

app.use('/questions', routercontroller)//שימוש בראוטר
