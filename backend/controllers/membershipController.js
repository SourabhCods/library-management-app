import Membership from '../models/Membership.js';

export const getMemberships = async (req, res) => {
  try {
    const m = await Membership.find().sort({ firstName:1 });
    res.json(m);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};

export const addMembership = async (req, res) => {
  try {
    const { membershipId, firstName, lastName, contact, address, aadhar, startDate } = req.body;
    const sd = startDate ? new Date(startDate) : new Date();
    const ed = new Date(sd);
    ed.setMonth(ed.getMonth() + 6);
    const mem = await Membership.create({ membershipId, firstName, lastName, contact, address, aadhar, startDate: sd, endDate: ed, status: 'Active', finePending: 0 });
    res.status(201).json({ msg: 'Membership created', mem });
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};

export const updateMembership = async (req, res) => {
  try {
    const mem = await Membership.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json({ msg: 'Membership updated', mem });
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};
