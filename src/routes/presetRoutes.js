const express = require('express');
const router = express.Router();
const {
    createPreset,
    getPresets,
    deletePreset,
    updatePreset
} = require('../controllers/presetController');

// Routes for /api/presets
router.route('/')
    .get(getPresets)
    .post(createPreset);

router.route('/:id')
    .put(updatePreset)
    .delete(deletePreset);

module.exports = router;
