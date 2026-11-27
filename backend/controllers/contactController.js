const Contact = require('../models/Contact');

const getContacts = async (req, res, next) => {
  try {
    const contacts = await Contact.find({ userId: req.user._id }).sort({ isPrimary: -1, priority: 1 });
    res.json({ success: true, data: contacts });
  } catch (error) {
    next(error);
  }
};

const addContact = async (req, res, next) => {
  try {
    const { name, mobile, email, relationship, priority, isPrimary } = req.body;
    if (!name || !mobile || !relationship) {
      return res.status(400).json({ success: false, message: 'Name, mobile and relationship are required' });
    }
    if (isPrimary) {
      await Contact.updateMany({ userId: req.user._id }, { isPrimary: false });
    }
    const contact = await Contact.create({ userId: req.user._id, name, mobile, email, relationship, priority, isPrimary });
    res.status(201).json({ success: true, message: 'Contact added successfully', data: contact });
  } catch (error) {
    next(error);
  }
};

const updateContact = async (req, res, next) => {
  try {
    const contact = await Contact.findOne({ _id: req.params.id, userId: req.user._id });
    if (!contact) return res.status(404).json({ success: false, message: 'Contact not found' });

    if (req.body.isPrimary) {
      await Contact.updateMany({ userId: req.user._id }, { isPrimary: false });
    }
    const updated = await Contact.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    res.json({ success: true, message: 'Contact updated successfully', data: updated });
  } catch (error) {
    next(error);
  }
};

const deleteContact = async (req, res, next) => {
  try {
    const contact = await Contact.findOneAndDelete({ _id: req.params.id, userId: req.user._id });
    if (!contact) return res.status(404).json({ success: false, message: 'Contact not found' });
    res.json({ success: true, message: 'Contact deleted successfully' });
  } catch (error) {
    next(error);
  }
};

module.exports = { getContacts, addContact, updateContact, deleteContact };
