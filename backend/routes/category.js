const express = require("express");
const router = express.Router();
const categoryController = require("../controllers/category");

// Categories
router.get("/", categoryController.getCategories);
router.post("/", categoryController.addCategory);
router.delete("/:id", categoryController.deleteCategory);
router.put("/:id", categoryController.updateCategory);
router.get("/:id", categoryController.getCategoryById);

module.exports = router;
