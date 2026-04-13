const mongoose = require('mongoose');

const presetSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        trim: true
    },
    reportName: {
        type: String,
        trim: true
    },
    dateRange: {
        type: Object,
        default: {}
    },
    sections: {
        type: mongoose.Schema.Types.Mixed,
        default: {}
    },
    doctors: {
        type: Array,
        default: []
    },
    filters: {
        type: Object,
        default: {}
    },
    createdAt: {
        type: Date,
        default: Date.now
    }
});

module.exports = mongoose.model('Preset', presetSchema);
