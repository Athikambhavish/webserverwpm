const express = require('express');
const router = express.Router();
const ctrlLocations = require('../controllers/locations');

// Homepage route (already exists)
router.get('/', ctrlLocations.homelist);

// ADD THIS NEW ROUTE
router.get('/location', ctrlLocations.locationInfo);

module.exports = router;