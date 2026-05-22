const Subcategory = require("../models/subcategory");

// Get all Subcategories (with Category name)
exports.getAllSubcategories = async (req, res) => {
    try {
        const subcategories = await Subcategory.find().populate("category_id", "name");
        res.json(subcategories);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

// Get Subcategory by ID
exports.getSubcategoryById = async (req, res) => {
    try {
        const subcategory = await Subcategory.findById(req.params.id).populate("category_id", "name");

        if (!subcategory) return res.status(404).json({ error: "Subcategory not found" });

        res.json(subcategory);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

// Add Subcategory
exports.addSubcategory = async (req, res) => {
    const { name, category_id } = req.body;

    if (!name || !category_id) {
        return res.status(400).json({ error: "Name and category_id are required" });
    }

    try {
        const newSubcategory = new Subcategory({ name, category_id });
        await newSubcategory.save();

        res.json({ message: "Subcategory added successfully" });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

// Update Subcategory
exports.updateSubcategory = async (req, res) => {
    const { name, category_id } = req.body;

    if (!name || !category_id) {
        return res.status(400).json({ error: "Name and category_id are required" });
    }

    try {
        const updated = await Subcategory.findByIdAndUpdate(
            req.params.id,
            { name, category_id },
            { new: true }
        );

        if (!updated) return res.status(404).json({ error: "Subcategory not found" });

        res.json({ message: "Subcategory updated successfully" });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

// Delete Subcategory
exports.deleteSubcategory = async (req, res) => {
    try {
        const deleted = await Subcategory.findByIdAndDelete(req.params.id);

        if (!deleted) return res.status(404).json({ error: "Subcategory not found" });

        res.json({ message: "Subcategory deleted successfully" });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};
