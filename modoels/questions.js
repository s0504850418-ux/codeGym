const mongoose = require('mongoose');

const questionSchema = new mongoose.Schema({
   
        id: Number,
        category: String,
        level: Number,
        type: String,
        question: String,
        options: [String],
        correctAnswer: String,
        explanation: String
    
});


const Questionschema = mongoose.model('Question', questionSchema);// יצירת מודל של מסד הנתונים

module.exports = Questionschema;//ייצוא המודל 