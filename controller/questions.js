// const questionscontroller=require('../questions')//ייבוא הקובץ question.js

const questions=require('../questions')//ייבוא הקובץ question.js


module.exports = {

    getAll: (req, res) => {//הגדרת ראוט שמחזיר את כל השאלות
        res.json(questions)
    },

    getById: (req, res) => {//הגדרת ראוט שמחזיר שאלה לפי מספר id   
        const id = Number(req.params.id);
        for (let i = 0; i < questions.length; i++) {
            if (questions[i].id == id) {
                return res.status(200).json(questions[i])
            }
        }
        return res.status(404).json({ message: 'not found' })
    },

    delete: (req, res) => {//הגדרת ראוט שמוחק שאלה לפי מספר id
        const id = Number(req.params.id);
        for (let i = 0; i < questions.length; i++) {
            if (questions[i].id == id) {
                const index = i;
                questions.splice(index, 1)//מחיקת השאלה מהמערך   
                return res.status(200).json('is deleted')
            }
        }
        return res.status(404).json({ message: 'not found' })
    },


    update: (req, res) => {//הגדרת ראוט שמעדכן שאלה לפי מספר id
        const id = Number(req.params.id);
        const data = req.body;
        for (let i = 0; i < questions.length; i++) {
            if (questions[i].id === id) {
                const keys = Object.keys(data);
                for (let j = 0; j < keys.length; j++) {
                    const field = keys[j];
                    questions[i][field] = data[field];
                }
                return res.status(200).json("is updated");
            }
        }
        return res.status(404).json({ message: "not found" });
    },

    add: (req, res) => {//הגדרת ראוט שמוסיף שאלה חדשה למערך
        const id = (req.params);
        const data = req.body;
        for (let i = 0; i < questions.length; i++) {
            if (questions[i].id == data.id) {
                return res.status(401).json({ msg: "Already Exist" });
            }
        }
        questions.push(data)
        return res.status(201).json("is adit");
    }
}
