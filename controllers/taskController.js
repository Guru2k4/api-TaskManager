const Task = require('../models/Task');

// ─── GET /api/tasks ───────────────────────────────────────────────────────────
exports.getAllTasks = async (req, res) => {
  try {
    const tasks = await Task.find();
    res.json({ success: true, count: tasks.length, data: tasks });
  } catch (err) {
    res.status(500).json({ success: false, error: 'Server error' });
  }
};

// ─── GET /api/tasks/:id ───────────────────────────────────────────────────────  ← ADD THIS
exports.getTaskById = async (req, res) => {
  try {
    if (!req.params.id.match(/^[a-fA-F0-9]{24}$/)) {
      return res.status(400).json({ success: false, error: 'Invalid ID format' });
    }
    const task = await Task.findById(req.params.id);
    if (!task) return res.status(404).json({ success: false, error: 'Task not found' });
    res.json({ success: true, data: task });
  } catch (err) {
    res.status(500).json({ success: false, error: 'Server error' });
  }
};

// ─── POST /api/tasks ──────────────────────────────────────────────────────────  ← ADD THIS
exports.createTask = async (req, res) => {
  try {
    const task = await Task.create(req.body);
    res.status(201).json({ success: true, data: task });
  } catch (err) {
    if (err.name === 'ValidationError') {
      const messages = Object.values(err.errors).map(e => e.message);
      return res.status(400).json({ success: false, error: messages.join('. ') });
    }
    res.status(500).json({ success: false, error: 'Server error' });
  }
};

// ─── PUT /api/tasks/:id ───────────────────────────────────────────────────────
exports.updateTask = async (req, res) => {
  try {
    const task = await Task.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true
    });
    if (!task) return res.status(404).json({ success: false, error: 'Task not found' });
    res.json({ success: true, data: task });
  } catch (err) {
    res.status(500).json({ success: false, error: 'Server error' });
  }
};

// ─── DELETE /api/tasks/:id ────────────────────────────────────────────────────
exports.deleteTask = async (req, res) => {
  try {
    const task = await Task.findByIdAndDelete(req.params.id);
    if (!task) return res.status(404).json({ success: false, error: 'Task not found' });
    res.json({ success: true, message: 'Task deleted' });
  } catch (err) {
    res.status(500).json({ success: false, error: 'Server error' });
  }
};

exports.getStats = async (req, res) => {
  try {
    const [total, pending, inProgress, completed] = await Promise.all([
      Task.countDocuments(),
      Task.countDocuments({ status: 'pending' }),
      Task.countDocuments({ status: 'in-progress' }),
      Task.countDocuments({ status: 'completed' }),
    ]);

    res.json({
      success: true,
      data: { total, pending, inProgress, completed }
    });
  } catch (err) {
    res.status(500).json({ success: false, error: 'Server error' });
  }
};