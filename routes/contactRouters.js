const express=require('express');
const validateToken = require('../middleware/validateTokenHandler');
const router=express.Router();
const {getContacts,deleteContact,createContact,getContact, putContact}=require('../controllers/contactControllers');
router.use(validateToken);
router.route('/').get(getContacts).post(createContact);
router.route('/:id').get(getContact).put(putContact).delete(deleteContact);
module.exports=router;
