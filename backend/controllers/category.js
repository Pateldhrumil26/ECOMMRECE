const Category = require("../models/Category");

// -------------------- GET ALL CATEGORIES --------------------
exports.getCategories = async (req, res) => {
  try {
    const categories = await Category.find().sort({ createdAt: -1 });
    res.json(categories);
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
};

// --------------------ADD CATEGORY--------------------------
exports.addCategory = async (req, res) => {
  try {
    const { name } = req.body;
    if (!name) return res.status(400).json({ error: "Name is required" });

    const exists = await Category.findOne({ name });
    if (exists) {
      return res.status(400).json({ error: "Category already exists" });
    }

    await Category.create({ name });
    res.json({ message: "Category added successfully" });
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
};

// -------------------- DELETE CATEGORY --------------------
exports.deleteCategory = async (req, res) => {
  try {
    const id = req.params.id;

    const result = await Category.findByIdAndDelete(id);
    if (!result) {
      return res.status(404).json({ error: "Category not found" });
    }

    res.json({ message: "Category deleted successfully" });
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
};

// -------------------- UPDATE CATEGORY --------------------
exports.updateCategory = async (req, res) => {
  try {
    const id = req.params.id;
    const { name } = req.body;

    if (!name) return res.status(400).json({ error: "Name is required" });

    const updated = await Category.findByIdAndUpdate(
      id,
      { name },
      { new: true }
    );

    if (!updated) {
      return res.status(404).json({ error: "Category not found" });
    }

    res.json({ message: "Category updated successfully", category: updated });
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
};

// -------------------- GET CATEGORY BY ID --------------------
exports.getCategoryById = async (req, res) => {
  try {
    const id = req.params.id;

    const category = await Category.findById(id);
    if (!category) {
      return res.status(404).json({ error: "Category not found" });
    }

    res.json(category);
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
};
