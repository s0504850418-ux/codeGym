const catgorySchema = require('../models/categorys');//ייבוא הסכמה של הקטגוריות 

module.exports = {//יצירת נקודות קצה לקטגוריות

    getAll: async (req, res) => {
        try {
            const allcategorys = await catgorySchema.find();//שליפת כל הקטגוריות ממסד הנתונים 
            return res.status(200).json(allcategorys)//החזרת כל הקטגוריות למשתמש
        }
        catch (error) {
            return res.status(500).json({ message: 'Server error' });
        }
    },

    getByid: async (req, res) => {
        try {
            const cid = Number(req.params.cid);//שליפת מספר ה-id מהפרמטרים של הבקשה
            const categoryBtId = await catgorySchema.findOne({ cid })
            if (categoryBtId != null) {
                return res.status(200).json(categoryBtId)
            }
            else {
                return res.status(404).json({ message: 'not found' })
            }
        }
        catch (error) {
            return res.status(500).json({ message: 'Server error' });
        }
    },


    delete: async (req, res) => {
        try {
            const cid = Number(req.params.cid);//הגד
            const deletecategory = await catgorySchema.findOneAndDelete({ cid });
            if (deletecategory != null)
                return res.status(200).json({ message: 'Question deleted successfully' })
            else {
                return res.status(404).json('not found');
            }
        }
        catch (error) {
            return res.status(500).json({ message: 'Server error' });
        }
    },

    update: async (req, res) => {
        try {
            const cid = Number(req.params.cid);
            const data = req.body;
            const fields = Object.keys(data);
            if (fields.length == 0) {
                return res.status(400).json({ message: "body is empty" });
            }
            const allowedFields = ["name", "description"];
            for (let i = 0; i < fields.length; i++) {
                let field = fields[i];
                if (!allowedFields.includes(field)) {
                    return res.status(409).json({ message: `${field} cannot be updated` });
                }
                if (
                    data[field] == undefined || data[field] == null || data[field] == "") {
                    return res.status(400).json({ message: `${field} is missing` });
                }
                if (typeof data[field] === "string") {
                    if (data[field].trim() === "") {
                        return res.status(400).json({ message: `${field} cannot be empty` });
                    }
                }
            }
            const updatecategory = await catgorySchema.findOneAndUpdate({ cid }, data);
            if (updatecategory == null) {
                return res.status(400).json({ message: "cid not found" });
            }
            return res.status(200).json(updatecategory);
        }
        catch (error) {
            return res.status(500).json({ message: "Server error" });
        }
    },

    add: async (req, res) => {
        try {
            const data = req.body;
            const fields = ["cid", "name", "description"];
            const allowedFields = ["cid", "name", "description"];
            for (let i = 0; i < fields.length; i++) {
                let field = fields[i];
                if (data[field] == null) {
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
            const addcategory = await catgorySchema.findOne({ cid: data.cid });
            if (addcategory != null) {
                return res.status(409).json({ msg: 'category Already Exist' });
            }
            else {
                const neucategory = await catgorySchema.create(data)
                return res.status(201).json("is adit");
            }
        }
        catch (error) {
            return res.status(500).json({ message: 'Server error' });
        }
    }
}