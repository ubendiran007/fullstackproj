const express = require('express');
const { getJobs, getJob, createJob, updateJob, deleteJob } = require('../controllers/jobController');
const { protect, recruiterOnly } = require('../middleware/authMiddleware');

const router = express.Router();

router.route('/')
  .get(getJobs)
  .post(protect, recruiterOnly, createJob);

router.route('/:id')
  .get(getJob)
  .put(protect, recruiterOnly, updateJob)
  .delete(protect, recruiterOnly, deleteJob);

module.exports = router;