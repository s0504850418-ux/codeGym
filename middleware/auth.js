const jwt = require('jsonwebtoken');//ייבוא של ספריית jwt

function auth(req, res, next) {

    const authheader = req.headers.authorization;//בודק האם קיים כותרת בשם authorization

    if (authheader == null) {//אם לא קיים מחזיר שגיאה
        return res.status(401).json({ message: 'unauthorized' })
    }
    const token = authheader.split(' ')[1];//אם קיים מחלק את המחרוזת למערך ומכניס למשתנה את האיבר השני במערך שהוא הטוקן עצמו
    try {
        const goodtoken = jwt.verify(token, process.env.SECRET_KEY);//בודק האם הטוקן תקין ואם כן מחזיר את המידע שהכנסנו בטוקן עצמו
        req.user = goodtoken; next();//מכניס את המידע שהכנסנו בטוקן עצמו למשתנה חדש בשם יוזר וממשיך לפונקציה הבאה
    } catch (error) {
        return res.status(401).json({ message: 'Invalid token' });
    }
}
module.exports = auth
