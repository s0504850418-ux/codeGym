const Questionschema = require('../models/questions')//ייבוא הסכמה של של השאלות 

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

    update: async (req, res) => {//הגדרת ר
        try {
            const id = Number(req.params.id);//הגד
            const data = req.body;
            const fields = Object.keys(data);
            if (fields.length == 0) {
                return res.status(400).json({ message: "body is empty" });
            }
            const allowedFields = ["type", "question", "options", "correctAnswer", "explanation"];
            for (let i = 0; i < fields.length; i++) {
                const field = fields[i];
                if (!allowedFields.includes(field)) {
                    return res.status(409).json({ message: `${field} cannot be updated` });
                }
                if (data[field] == undefined || data[field] == null || data[field] == "") {
                    return res.status(400).json({ message: `${field} is missing` });
                }
                if (typeof data[field] === "string") {
                    if (data[field].trim() === "") {
                        return res.status(400).json({ message: `${field} cannot be empty` });
                    }
                }
            }
            const updatedQuestion = await Questionschema.findOneAndUpdate({ id }, data,);
            if (updatedQuestion == null) {
                return res.status(404).json({ message: "question not found" });
            }
            return res.status(200).json(updatedQuestion);
        }
        catch (error) {
            return res.status(500).json({ message: "server error" });
        }
    },

    add: async (req, res) => {//הגדרת ראוט שמוסיף שאלה חדשה למערך
        try {
            const data = req.body;
            const fields = ["id", "cid", "lid", "type", "question", "options", "correctAnswer", "explanation"];
            const allowedFields = ["id", "cid", "lid", "type", "question", "options", "correctAnswer", "explanation"];
            for (let i = 0; i < fields.length; i++) {
                let field = fields[i]
                if (!data[field]) {
                    return res.status(400).json(field + " is missing!")
                }
                if (typeof data[field] === "string") {
                    if (data[field].trim() === "") {
                        return res.status(400).json({ message: `${field} cannot be empty` });
                    }
                }
            }
            const Userfields = Object.keys(data)
            for (let i = 0; i < Userfields.length; i++) {
                let field = Userfields[i]
                if (!allowedFields.includes(field)) {
                    return res.status(409).json({ message: `${field} is not a valid field` });
                }
            }
            const addquestion = await Questionschema.findOne({ id: data.id });
            if (addquestion != null) {
                return res.status(409).json({ msg: 'Question Already Exist' });
            }
            const neuQuestion = await Questionschema.create(data)
            return res.status(201).json("is adit");
        }
        catch (error) {
            return res.status(500).json({ message: 'Server error' });
        }
    }
};
