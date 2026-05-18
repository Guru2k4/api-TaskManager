const mongoose = require('mongoose');

const taskSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Task name is required'],  // ← custom error message
    maxlength: 100
  },
  description: { type: String, default: '' },
  status: {
    type: String,
    enum: ['pending', 'in-progress', 'completed'],
    default: 'pending'
  }
}, { timestamps: true });  // ← adds createdAt + updatedAt automatically

module.exports = mongoose.model('Task', taskSchema);