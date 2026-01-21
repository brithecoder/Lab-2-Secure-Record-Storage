const router = require('express').Router();
const apiRoutes = require('./api'); // This looks for the 'api' folder

router.use('/api', apiRoutes);

// This exports the router so server.js can see it
module.exports = router;