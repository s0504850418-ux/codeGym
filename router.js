const router=require('express').Router()//שימוש בפונקציית ראוטר של אקספרס

const questions=require('./questions')//ייבוא הקובץ question.js


router.get('/questions',(req,res)=>{//הגדרת ראוט שמחזיר את כל השאלות
    res.json(questions)
});

router.get('/questions/:id', (req, res) => {//הגדרת ראוט שמחזיר שאלה לפי מספר id   
    const id = Number(req.params.id);
    for (let i = 0; i < questions.length; i++) {
        if (questions[i].id == id) {
           return res.status(200).json(questions[i])
        }
    }
    return res.status(404).json({ message: 'not found' })
});

router.delete('/questions/:id',(req,res)=>{//הגדרת ראוט שמוחק שאלה לפי מספר id
    const id = Number(req.params.id);


    for (let i = 0; i < questions.length; i++) {
        if (questions[i].id == id) {
        const index=i;
        questions.splice(index,1)//מחיקת השאלה מהמערך   
       return res.status(200).json('is deleted')
        }




    }

                   return res.status(404).json({ message: 'not found' })

});




module.exports=router//ייצוא המודול 