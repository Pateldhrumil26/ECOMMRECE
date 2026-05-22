const express = require("express");
const router = express.Router();
const subcategoryController = require("../controllers/subcategory");

router.get("/", subcategoryController.getAllSubcategories);
router.post("/", subcategoryController.addSubcategory);
router.delete("/:id", subcategoryController.deleteSubcategory);
router.put("/:id", subcategoryController.updateSubcategory);
router.get("/:id", subcategoryController.getSubcategoryById);

module.exports = router;
