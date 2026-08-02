const userschema = require('../models/user');

const bcrypt = require('bcrypt');//ייבוא של ספריית bcrypt 

const jwt = require('jsonwebtoken');//ייבוא של ספריית jwt

module.exports = {

    register: async (req, res) => {
        try {
            const data = req.body;
            const fields = ['email', 'hashPassword', 'name'];//רשימת שדות מותרים לשליחה 
            for (let i = 0; i < fields.length; i++) {
                let field = fields[i];//בכל איטרציה נכנס שדה אחד למשתנה
                if (data[field] == null) {//אם המערך ריק 
                    return res.status(400).json(field + " is missing!")//מחזיר את שם השדה הריק 
                }
            }
            const userfield = Object.keys(data);//יצירת מערך עם שמות השדות שנשלחו בבקשה
            for (let i = 0; i < userfield.length; i++) {
                let field = userfield[i];//בכל איטרציה מכניס את השדה שהמשתמש שלח
                if (!fields.includes(field)) {//בדיקה האם קיים ברשימת שדות מותרים
                    return res.status(409).json({ message: `${field} is not a valid field` });//אם לא מחזיר שגיאה
                }
            }
            const adduser = await userschema.findOne({ email: data.email });//אם הגיע לכאן זה אומר שזה תקין ובודק האם קיים במסד הנתונים משתמש עם מייל זה
            if (adduser != null) {
                return res.status(409).json({ msg: 'user Already Exist' });
            }
            else {
                //הפעלת הפונקציה האש שלוקחת את הסיסמא שהלקוח שלח ואת כמות הסיבובים שהגדרנווהופכת אותו למחרוזת סטרינג מעורבבת 
                const hashPassword = await bcrypt.hash(data.hashPassword, 10);
                data.hashPassword = hashPassword;//מכניס לבאדי שהמשתמש שלח את הסיסמא לאחר ההצפנה 
                const neuuser = await userschema.create(data)//יוצר משתמש חדש
                return res.status(201).json("user added successfully");
            }
        }
        catch (error) {
            return res.status(500).json({ message: 'Server error' });
        }
    },

    login: async (req, res) => {
        try {
            const data = req.body;
            const fields = ['email', 'hashPassword'];
            for (let i = 0; i < fields.length; i++) {
                let field = fields[i];//בכל איטרציה נכנס שדה אחד למשתנה
                if (data[field] == null) {//אם המערך ריק 
                    return res.status(400).json(field + " is missing!")//מחזיר את שם השדה הריק 
                }
            }
            const userfeild = Object.keys(data);//יצירת מערך עם שמות השדות שנשלחו בבקשה
            for (let i = 0; i < userfeild.length; i++) {
                let field = userfeild[i];//בכל איטרציה מכניס את השדה שהמשתמש שלח
                if (!fields.includes(field)) {//בדיקה האם קיים ברשימת שדות מותרים
                    return res.status(409).json({ message: `${field} is not a valid field` });//אם לא מחזיר שגיאה
                }
            }
            const loginuser = await userschema.findOne({ email: data.email });//בודק האם קיים משתמש עם המייל שהמשתמש שלח
            if (loginuser == null) {
                return res.status(404).json({ message: 'user not found' });
            }
            const ismatch = await bcrypt.compare(data.hashPassword, loginuser.hashPassword);//בודק האם הסיסמא שהמשתמש שלח תואמת לסיסמא במסד הנתונים
            if (ismatch == false) {
                return res.status(401).json({ message: 'Invalid password' });
            }
            else {
                //אם תואם יוצר טוקן שישלח עם כל בקשה של המשתמש לצורך הזיהוי שלו 
                const token = jwt.sign({ id: loginuser._id }, process.env.SECRET_KEY, { expiresIn: '1h' });
                return res.status(200).json(token);
            }
        }
        catch (error) {
            console.error(error);
            return res.status(500).json({ message: 'Server error' });

        }
    }
};