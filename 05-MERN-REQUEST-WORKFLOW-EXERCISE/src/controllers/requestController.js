const Request = require('../models/Request');

const createRequest = async (req, res, next) => {
  try {
    const { title, description, category } = req.body;
    const doc = await Request.create({
      title,
      description,
      category,
      createdBy: req.user.id,
    });
    res.status(201).json(doc);
  } catch (err) {
    next(err);
  }
};

const listRequests = async (req, res, next) => {
  try {
    const filter =
      req.user.role === 'admin' ? {} : { createdBy: req.user.id };
    const docs = await Request.find(filter)
      .populate('createdBy', 'name email role')
      .sort({ createdAt: -1 });
    res.json(docs);
  } catch (err) {
    next(err);
  }
};

const reviewRequest = async (req, res, next) => {
  try {
    const { status, reviewerNote } = req.body;
    if (!['approved', 'rejected'].includes(status)) {
      return res.status(400).json({ message: 'Status must be approved or rejected' });
    }

    const updated = await Request.findByIdAndUpdate(
      req.params.id,
      {
        status,
        reviewerNote: reviewerNote || '',
        reviewedBy: req.user.id,
      },
      { new: true, runValidators: true }
    );

    if (!updated) {
      return res.status(404).json({ message: 'Request not found' });
    }
    res.json(updated);
  } catch (err) {
    next(err);
  }
};

module.exports = { createRequest, listRequests, reviewRequest };