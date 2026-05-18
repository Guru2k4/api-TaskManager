const express = require('express');
const router = express.Router();
const authenticate = require('../middleware/auth');
const {
  getAllTasks,
  getTaskById,   // ← added
  createTask,
  updateTask,
  deleteTask,
  getStats,      // ← added
} = require('../controllers/taskController');

router.use(authenticate);  // ← added (protects all routes)

router.get('/stats', getStats);   // ← added
router.get('/', getAllTasks);
router.get('/:id', getTaskById);  // ← added
router.post('/', createTask);
router.put('/:id', updateTask);
router.delete('/:id', deleteTask);

module.exports = router;