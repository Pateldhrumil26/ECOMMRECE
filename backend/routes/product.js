const express = require("express");
const router = express.Router();
const upload = require("../config/multer");
const {
  addProduct,
  getAllProducts,
  deleteProduct,
  updateProduct,
  getProductById
} = require("../controllers/product");

router.post("/", upload.single("image"), addProduct);
router.get("/", getAllProducts);
router.delete("/:id", deleteProduct);
router.put("/:id", upload.single("image"), updateProduct);
router.get("/:id", getProductById);

module.exports = router;
