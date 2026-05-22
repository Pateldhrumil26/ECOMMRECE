

const express = require("express");
const router = express.Router();

const contactController = require("../controllers/contact");

router.post("/", contactController.submitContact);
router.get("/", contactController.getContacts);
router.delete("/:id", contactController.deleteContact);

module.exports = router;