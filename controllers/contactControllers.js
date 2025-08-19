const asyncHandler = require("express-async-handler");
const Contact = require("../models/contactModels");
// @desc    Get all contacts
// @route   GET /api/contacts
// @access  Public
const getContacts =asyncHandler( async (req, res) => {
    const contacts = await Contact.find({user_id: req.user.id});
    res.status(200).json(contacts);
});

// @desc    Delete contact by ID
// @route   DELETE /api/contacts/:id
// @access  Public
const deleteContact = asyncHandler(async (req, res) => {
  const contact = await Contact.findById(req.params.id);

  if (!contact) {
    res.status(404);
    throw new Error("Contact not found");
  }

  if (contact.user_id.toString() !== req.user.id) {
    res.status(403);
    throw new Error("User not authorized");
  }

  // Delete by ID
  await Contact.findByIdAndDelete(req.params.id);

  res.status(200).json({ message: "Contact deleted", contact });
});

// @desc    Update contact by ID
// @route   PUT /api/contacts/:id
// @access  Public
const putContact =asyncHandler( async (req, res) => {
      const contact = await Contact.findById(req.params.id);
      if(!contact){
        res.status(404);
        throw new Error("Contact not found");
      }
      if(contact.user_id.toString() !== req.user.id){
        res.status(403);
        throw new Error("User not authorized");
      }
      const updatedContact = await Contact.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.status(200).json(updatedContact);
});

// @desc    Create new contact (Alternate POST method)
// @route   POST /api/contacts
// @access  Public
const postContact =asyncHandler( async (req, res) => {
  res.status(200).json({ message: "Post contact" });
});

// @desc    Get contact by ID
// @route   GET /api/contacts/:id
// @access  Public
const getContact =asyncHandler( async (req, res) => {
    const contact = await Contact.findById(req.params.id);
     
  res.status(200).json(req.body);
});

// @desc    Create new contact
// @route   POST /api/contacts
// @access  Public
const createContact =asyncHandler( async (req, res) => {
   console.log(req.body);
   const { name, email, phone } = req.body;
   if(!name || !email || !phone) {
    res.status(400);
    throw new Error("All fields are required");
   }
const contact = await Contact.create({ name, email, phone, user_id: req.user.id });
  res.status(200).json(contact);
});

module.exports = {
  getContacts,
  deleteContact,
  putContact,
  postContact,
  getContact,
  createContact
};
