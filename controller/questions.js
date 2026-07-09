// const questionscontroller=require('../questions')//ייבוא הקובץ question.js

const Questionschema = require('../modoels/questions')//ייבוא הקובץ question.js


module.exports = {

    getAll: async (req, res) => {//הגדרת נקודת קצה שמחזיר את כל השאלות
        try {
            const allQuestions = await Questionschema.find();//שליפת כל השאלות ממסד הנתונים 
            return res.status(200).json(allQuestions)//החזרת כל השאלות למשתמש
        }
        catch (error) {
            return res.status(500).json({ message: 'Server error' });
        }
    },

    getById: async (req, res) => {//הגדרת נקודת קצה שמחזיר שאלה לפי מספר id
        try {
            const id = Number(req.params.id);//שליפת מספר ה-id מהפרמטרים של הבקשה   
            const questinByid = await Questionschema.findOne({ id })//שליפת השאלה ממסד הנתונים לפי מספר ה-id
            if (questinByid != null) {
                return res.status(200).json(questinByid)
            }
            else {
                return res.status(404).json('not found')
            }
        }
        catch (error) {
            return res.status(500).json({ message: 'Server error' });
        }
    },

    delete: async (req, res) => {//הגדרת נקודת קצה שמוחק שאלה לפי מספר id
        try {
            const id = Number(req.params.id);//הכנסת המספר שאלה למשתנה
            const deleteQuestion = await Questionschema.findOneAndDelete({ id });//מציאת השאלה ומחיקה 
            if (deleteQuestion != null) {
                return res.status(200).json({ message: 'Question deleted successfully', question: deleteQuestion });
            }
            else {
                return res.status(404).json('not found')
            }
        }
        catch (error) {
            return res.status(500).json({ message: 'Server error' });
        }
    },

    update: async (req, res) => {//הגדרת ראוט שמעדכן שאלה לפי מספר id
        try {
            const id = Number(req.params.id);//
            const data = req.body;
            const updateQuestion = await Questionschema.findOneAndUpdate({ id }, data)
            if (updateQuestion != null) {
                return res.status(200).json({ message: 'update Question' })
            }
            else {
                return res.status(404).json('not found')
            }
        }
        catch (error) {
            return res.status(500).json({ message: 'Server error' });
        }
    },

    add: async (req, res) => {//הגדרת ראוט שמוסיף שאלה חדשה למערך
        try {
            const data = req.body;
            const addquestion = await Questionschema.findOne({id:data.id });
            if (addquestion != null) {
                return res.status(200).json({ msg: 'User Already Exist' });
            }
            else {
                const neuQuestion = await Questionschema.create(data)
                return res.status(201).json("is adit");
            }
        }
        catch (error) {
            return res.status(500).json({ message: 'Server error' });
        }
    }
};
