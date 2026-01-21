const resumeModel = require('../models/resumeModel');

const submitResume = async (req, res) => {
  try {
    await resumeModel.insertResume(req.body);
    res.status(201).json({ message: 'Resume submitted successfully' });
  } catch (error) {
    console.error('Error submitting resume:', error.message);
    res.status(500).json({ error: 'Server error' });
  }
};


const searchResume = async (req, res) => {
  try {
    const { type, value } = req.query;

    if (!type || !value) {
      return res.status(400).json({ error: 'Missing type or value' });
    }

    const resumes = await resumeModel.searchResumeByField(type, value);
    res.status(200).json(resumes.rows);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

module.exports = {
  submitResume,
  searchResume
};
