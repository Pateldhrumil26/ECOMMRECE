const Product = require("../models/Product");

// -------------------- ADD PRODUCT --------------------
exports.addProduct = async (req, res) => {
  try {
    const { name, description, category_id, subcategory_id, price, bestseller, size } = req.body;

    if (!req.file) {
      return res.status(400).json({ message: "Image file is required." });
    }

    if (!name || !category_id || !subcategory_id || !price) {
      return res.status(400).json({ message: "Missing required fields." });
    }

    await Product.create({
      name,
      description,
      category_id,
      subcategory_id,
      price,
      bestseller: bestseller == 1,
      image: req.file.filename,
      size,
    });

    res.status(201).json({ message: "Product created successfully" });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Server error" });
  }
};

// -------------------- GET ALL PRODUCTS --------------------
exports.getAllProducts = async (req, res) => {
  try {
    const products = await Product.find()
      .populate("category_id", "name")
      .populate("subcategory_id", "name")
      .sort({ createdAt: -1 });

    res.json(products);
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Server error" });
  }
};

// -------------------- DELETE PRODUCT --------------------
exports.deleteProduct = async (req, res) => {
  try {
    const id = req.params.id;

    const result = await Product.findByIdAndDelete(id);
    if (!result) {
      return res.status(404).json({ message: "Product not found" });
    }

    res.json({ message: "Product deleted successfully" });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Server error" });
  }
};

// -------------------- UPDATE PRODUCT --------------------
exports.updateProduct = async (req, res) => {
  try {
    const id = req.params.id;

    let updateData = { ...req.body };

    if (req.file) {
      updateData.image = req.file.filename;
    }

    const updated = await Product.findByIdAndUpdate(id, updateData, { new: true });

    if (!updated) {
      return res.status(404).json({ message: "Product not found" });
    }

    res.json({ message: "Product updated successfully", product: updated });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Server error" });
  }
};

// -------------------- GET PRODUCT BY ID --------------------
exports.getProductById = async (req, res) => {
  try {
    const id = req.params.id;

    const product = await Product.findById(id)
      .populate("category_id", "name")
      .populate("subcategory_id", "name");

    if (!product) return res.status(404).json({ message: "Product not found" });

    res.json(product);
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Server error" });
  }
};
