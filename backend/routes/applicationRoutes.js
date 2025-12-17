const express = require('express');
const { applyJob, getUserApplications, getJobApplications, updateApplicationStatus } = require('../controllers/applicationController');
const { protect, recruiterOnly } = require('../middleware/authMiddleware');
const upload = require('../middleware/uploadMiddleware');

const router = express.Router();

router.post('/', protect, upload.single('resume'), applyJob);
router.get('/my-applications', protect, getUserApplications);
router.get('/job/:jobId', protect, recruiterOnly, getJobApplications);
router.put('/:id/status', protect, recruiterOnly, updateApplicationStatus);

module.exports = router;