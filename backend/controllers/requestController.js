import IssueRequest from '../models/IssueRequest.js';

export const createRequest = async (req, res) => {
  try {
    const reqq = await IssueRequest.create({ ...req.body, requestedDate: new Date() });
    res.status(201).json({ msg: 'Request created', reqq });
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};

export const completeRequest = async (req, res) => {
  try {
    const done = await IssueRequest.findByIdAndUpdate(req.params.id, { fulfilledDate: new Date() }, { new: true });
    res.json({ msg: 'Request completed', done });
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};
