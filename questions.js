const questions = [
    {
        id: 1,
        category: "JavaScript",
        level: 1,
        type: "multiple-choice",
        question: "מה מחזירה find() אם לא נמצא איבר מתאים?",
        options: ["null", "undefined", "false", "0"],
        correctAnswer: "undefined",
        explanation: "find() מחזירה undefined אם לא נמצא איבר שעונה על התנאי."
    },

    {
        id: 2,
        category: "JavaScript",
        level: 1,
        type: "multiple-choice",
        question: "מה עושה map()?",
        options: [
            "מסנן איברים לפי תנאי",
            "מחזיר איבר אחד",
            "יוצר מערך חדש לאחר שינוי כל איבר",
            "ממיין את המערך"
        ],
        correctAnswer: "יוצר מערך חדש לאחר שינוי כל איבר",
        explanation: "map() מחזירה מערך חדש לאחר הפעלת פונקציה על כל איבר."
    },

    {
        id: 3,
        category: "JavaScript",
        level: 1,
        type: "multiple-choice",
        question: "מה עושה filter()?",
        options: [
            "מחזיר איבר אחד",
            "מסנן איברים לפי תנאי",
            "ממיין את המערך",
            "משנה את המערך המקורי"
        ],
        correctAnswer: "מסנן איברים לפי תנאי",
        explanation: "filter() מחזירה מערך חדש המכיל רק את האיברים שעומדים בתנאי."
    },

    {
        id: 4,
        category: "Node.js",
        level: 1,
        type: "multiple-choice",
        question: "מהו Express?",
        options: [
            "מסד נתונים",
            "Framework לבניית שרתי Node.js",
            "שפת תכנות",
            "מערכת הפעלה"
        ],
        correctAnswer: "Framework לבניית שרתי Node.js",
        explanation: "Express הוא Framework שמקל על בניית שרתי HTTP ב-Node.js."
    },

    


     {
        id: 5,
        category: "Express",
        level: 1,
        type: "multiple-choice",
        question: "באיזה אובייקט משתמשים כדי להחזיר תשובה ללקוח?",
        options: [
            "req",
            "res",
            "router",
            "app"
        ],
        correctAnswer: "res",
        explanation: "האובייקט res אחראי על שליחת תשובה ללקוח."
    },
    {
        id: 6,
        category: "HTTP",
        level: 1,
        type: "multiple-choice",
        question: "איזו מתודת HTTP משמשת בדרך כלל ליצירת משאב חדש?",
        options: [
            "GET",
            "POST",
            "PUT",
            "DELETE"
        ],
        correctAnswer: "POST",
        explanation: "POST משמשת בדרך כלל ליצירת משאב חדש."
    },

    {
        id: 7,
        category: "SQL",
        level: 1,
        type: "multiple-choice",
        question: "איזו פקודת SQL משמשת לשליפת נתונים?",
        options: [
            "INSERT",
            "UPDATE",
            "SELECT",
            "DELETE"
        ],
        correctAnswer: "SELECT",
        explanation: "SELECT משמשת לשליפת נתונים מטבלה."
    },

    {
        id: 8,
        category: "Authentication",
        level: 2,
        type: "multiple-choice",
        question: "למה משתמשים ב-JWT?",
        options: [
            "ליצירת טבלאות",
            "לאימות וזיהוי משתמשים",
            "למחיקת נתונים",
            "לשליחת מיילים"
        ],
        correctAnswer: "לאימות וזיהוי משתמשים",
        explanation: "JWT מאפשר לשרת לזהות משתמש לאחר שהתחבר."
    },

    {
        id: 9,
        category: "Express",
        level: 2,
        type: "multiple-choice",
        question: "מה תפקידו של Middleware?",
        options: [
            "לבצע פעולות לפני שהבקשה מגיעה ל-Controller",
            "לשמור נתונים במסד",
            "ליצור JWT",
            "להפעיל את השרת"
        ],
        correctAnswer: "לבצע פעולות לפני שהבקשה מגיעה ל-Controller",
        explanation: "Middleware מאפשר לבצע אימות, ולידציה, לוגים ועוד לפני המשך הטיפול בבקשה."
    },

    // {
    //     id: 10,
    //     category: "Architecture",
    //     level: 2,
    //     type: "multiple-choice",
    //     question: "למה נהוג להפריד בין Router ל-Controller?",
    //     options: [
    //         "כדי שהקוד יהיה מסודר וקל לתחזוקה",
    //         "כדי שהשרת יעבוד מהר יותר",
    //         "כדי לחסוך זיכרון",
    //         "אין לכך סיבה מיוחדת"
    //     ],
    //     correctAnswer: "כדי שהקוד יהיה מסודר וקל לתחזוקה",
    //     explanation: "Router אחראי על ניתוב הבקשות, ו-Controller אחראי על הלוגיקה העסקית."
    // }


 {
        id: 10,
        category: "Architecture",
        level: 2,
        type: "multiple-choice",
        question: "למה נהוג להפריד בין Router ל-Controller?",
        options: [
            "כדי שהקוד יהיה מסודר וקל לתחזוקה",
            "כדי שהשרת יעבוד מהר יותר",
            "כדי לחסוך זיכרון",
            "אין לכך סיבה מיוחדת"
        ],
        correctAnswer: "כדי שהקוד יהיה מסודר וקל לתחזוקה",
        explanation: "Router אחראי על ניתוב הבקשות, ו-Controller אחראי על הלוגיקה העסקית."
    }


];

module.exports = questions;