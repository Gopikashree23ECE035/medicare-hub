const express = require('express');
const router = express.Router();
const LabReport = require('../models/LabReport');

// POST: Lab assistant uploads report
router.post('/', async (req, res) => {
  try {
    const report = new LabReport(req.body);
    await report.save();
    res.status(201).json(report);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET: Patient views lab reports
router.get('/:patientId', async (req, res) => {
  try {
    const reports = await LabReport.find({ patientId: req.params.patientId });
    res.json(reports);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
