const mongoose = require('mongoose');

// Counts the assistant messages of one person (or of the whole site) for one day
const usageSchema = mongoose.Schema({
    key: { type: String, required: true },   // u:<user id>, ip:<address> or global
    day: { type: String, required: true },   // YYYY-MM-DD (India time)
    count: { type: Number, default: 0 },
    createdAt: { type: Date, default: Date.now, expires: 2 * 24 * 60 * 60 } // old counters delete themselves
});
usageSchema.index({ key: 1, day: 1 }, { unique: true });

module.exports = mongoose.model('AssistantUsage', usageSchema);
