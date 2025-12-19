const mongoose = require('mongoose');

const metaSchema= new mongoose.Schema({
  firstEntryDate: { type: Date, required: true }
});

module.exports = mongoose.model('Meta', metaSchema);