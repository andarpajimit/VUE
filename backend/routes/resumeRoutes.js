const express = require('express');
const router = express.Router();
const resumeController = require('../controllers/resumeController');

router.post('/', resumeController.submitResume);
router.get('/search', resumeController.searchResume); // ← NEW ROUTE


module.exports = router;
