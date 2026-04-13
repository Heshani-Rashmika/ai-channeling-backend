const Preset = require('../models/Preset');

// @desc    Create a new preset
// @route   POST /api/presets
// @access  Private/Admin
const createPreset = async (req, res) => {
    try {
        const { name, reportName, dateRange, sections, doctors, filters } = req.body;
        
        if (!name) {
            return res.status(400).json({ success: false, message: 'Preset name is required' });
        }

        const preset = await Preset.create({
            name,
            reportName,
            dateRange,
            sections,
            doctors,
            filters
        });

        res.status(201).json({
            success: true,
            data: preset
        });
    } catch (error) {
        console.error('Error creating preset:', error);
        res.status(500).json({ success: false, message: 'Server Error', error: error.message });
    }
};

// @desc    Get all presets
// @route   GET /api/presets
// @access  Private/Admin
const getPresets = async (req, res) => {
    try {
        const presets = await Preset.find().sort({ createdAt: -1 });
        
        res.status(200).json({
            success: true,
            data: presets
        });
    } catch (error) {
        console.error('Error fetching presets:', error);
        res.status(500).json({ success: false, message: 'Server Error', error: error.message });
    }
};

// @desc    Delete a preset
// @route   DELETE /api/presets/:id
// @access  Private/Admin
const deletePreset = async (req, res) => {
    try {
        const preset = await Preset.findById(req.params.id);

        if (!preset) {
            return res.status(404).json({ success: false, message: 'Preset not found' });
        }

        await preset.remove();

        res.status(200).json({
            success: true,
            message: 'Preset removed'
        });
    } catch (error) {
        console.error('Error deleting preset:', error);
        res.status(500).json({ success: false, message: 'Server Error', error: error.message });
    }
};

// @desc    Update a preset
// @route   PUT /api/presets/:id
// @access  Private/Admin
const updatePreset = async (req, res) => {
    try {
        let preset = await Preset.findById(req.params.id);

        if (!preset) {
            return res.status(404).json({ success: false, message: 'Preset not found' });
        }

        preset = await Preset.findByIdAndUpdate(req.params.id, req.body, {
            new: true,
            runValidators: true
        });

        res.status(200).json({
            success: true,
            data: preset
        });
    } catch (error) {
        console.error('Error updating preset:', error);
        res.status(500).json({ success: false, message: 'Server Error', error: error.message });
    }
};

module.exports = {
    createPreset,
    getPresets,
    deletePreset,
    updatePreset
};
