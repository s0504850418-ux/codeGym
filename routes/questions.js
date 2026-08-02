const router = require('express').Router()//שימוש בפונקציית ראוטר של אקספרס

const auth=require('../middleware/auth');

const questionscontroller = require('../controller/questions')//ייבוא הקובץ question.js

router.get('/', questionscontroller.getAll)//הגדרת ראוט שמחזיר את כל השאלות

router.get('/:id', questionscontroller.getById);//הגדרת ראוט שמחזיר שאלה לפי מספר id   

router.delete('/:id',auth, questionscontroller.delete);//הגדרת ראוט שמוחק שאלה לפי מספר id

router.put('/:id',auth, questionscontroller.update);//הגדרת ראוט שמעדכן שאלה לפי מספר id

router.post('/',auth, questionscontroller.add);//הגדרת ראוט שמוסיף שאלה חדשה למערך    

module.exports = router//ייצוא המודול 