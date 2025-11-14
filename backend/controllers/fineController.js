import Fine from '../models/Fine.js';

export const payFine = async (req, res) => {
  try {
    const { membershipId, serialNo, amount } = req.body;
    const fine = await Fine.create({ membershipId, serialNo, fineAmount: amount, finePaid: true, paidAt: new Date() });
    res.json({ msg: 'Fine paid', fine });
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};
