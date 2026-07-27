const levelschema = require('../models/level');

module.exports = {

    getAll: async (req, res) => {
        try {
            const allLevwls = await levelschema.find();
            return res.status(200).json(allLevwls);
        }
        catch (error) {
            return res.status(500).json({ message: 'Server error' })
        }
    },

    getByid: async (req, res) => {
        try {
            const lid = Number(req.params.lid);
            const levelByid = await levelschema.findOne({ lid });
            if (levelByid == null) {
                return res.status(404).json('not found')
            }
            return res.status(200).json(levelByid)
        }
        catch (error) {
            return res.status(500).json({ message: 'server error' })
        }
    },

    delete: async (req, res) => {
        try {
            const lid = Number(req.params.lid);
            const deletelevel = await levelschema.findOneAndDelete({ lid })
            if (deletelevel == null) {
                return res.status(404).json({ message: 'not found' })
            }
            return res.status(200).json({ message: 'level is delete' })
        }
        catch (error) {
            return res.status(500).json({ message: 'server error' })
        }
    },

    Update: async (req, res) => {
        try {
            const lid = Number(req.params.lid);
            const data = req.body;
            const fields = Object.keys(data);
            if (fields.length == 0) {
                return res.status(400).json({ message: "body is empty" });
            }
            const allowedFields = ["name", "description"]
            for (let i = 0; i < fields.length; i++) {
                let field = fields[i];
                if (!allowedFields.includes(field)) {
                    return res.status(400).json({ message: " cannot be updated" });
                }
                if (data[field] == null || data[field] == undefined || data[field] == "") {
                    return res.status(400).json({ message: `${field} is missing` });
                }
                if (typeof data[field] === "string") {
                    if (data[field].trim() === "") {
                        return res.status(400).json({
                            message: `${field} cannot be empty`
                        });
                    }
                }
            }
            const updatelevel = await levelschema.findOneAndUpdate({ lid }, data)
            if (updatelevel == null) {
                return res.status(404).json({ message: 'not found' })
            }
            return res.status(200).json(updatelevel);
        }
        catch (error) {
            return res.status(500).json({ message: 'server error' })
        }
    },

    add: async (req, res) => {
        try {
            const data = req.body;
            const fields = ["lid", "name", "description"];
            const allowedFields = ["lid", "name", "description"]
            for (let i = 0; i < fields.length; i++) {
                let field = fields[i];
                if (data[field] == null) {
                    return res.status(400).json(field + " is missing!")
                }
                if (typeof data[field] === "string") {
                    if (data[field].trim() === "") {
                        return res.status(400).json({
                            message: `${field} cannot be empty`
                        });
                    }
                }
            }
            const userfield = Object.keys(data);
            for (let i = 0; i < userfield.length; i++) {
                let field = userfield[i];
                if (!allowedFields.includes(field)) {
                    return res.status(409).json({ message: `${field} is not a valid field` });
                }
            }
            const addlevel = await levelschema.findOne({ lid: data.lid });
            if (addlevel != null) {
                return res.status(409).json({ msg: 'level Already Exist' });
            }
            else {
                const neulevel = await levelschema.create(data)
                return res.status(201).json("Level added successfully");
            }
        }
        catch (error) {
            return res.status(500).json({ message: 'Server error' });
        }
    }
};