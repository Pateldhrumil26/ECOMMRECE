// const Contact = require("../models/Contact");

// exports.saveMessage = async (req, res) => {
//   const { name, email, message } = req.body;

//   if (!name || !email || !message) {
//     return res.status(400).json({ error: "All fields are required" });
//   }

//   try {
//     // MongoDB create
//     const newMessage = await Contact.create({
//       name,
//       email,
//       message,
//     });

//     res.json({
//       success: true,
//       message: "Message saved successfully",
//       id: newMessage._id, // MongoDB uses _id
//     });
//   } catch (err) {
//     console.error("Error saving contact message:", err);
//     res.status(500).json({ error: "Server error" });
//   }
// };


const Contact = require("../models/Contact");

exports.submitContact = async (req, res) => {
  try {
    const contact = new Contact(req.body);
    await contact.save();

    res.status(201).json({
      success: true,
      message: "Contact submitted successfully",
    });
  } catch (error) {
    res.status(500).json({ success: false, message: "Server error" });
  }
};

exports.getContacts = async (req, res) => {
  try {
    const contacts = await Contact.find().sort({ createdAt: -1 });

    res.json({ success: true, data: contacts });
  } catch (error) {
    res.status(500).json({ success: false, message: "Server error" });
  }
};

exports.deleteContact = async (req, res) => {
  try {
    await Contact.findByIdAndDelete(req.params.id);
    res.json({ success: true, message: "Contact deleted" });
  } catch (error) {
    res.status(500).json({ success: false, message: "Server error" });
  }
};