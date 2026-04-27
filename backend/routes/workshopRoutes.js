const express = require('express');
const router = express.Router();
const {
  getWorkshops,
  getWorkshopById,
  getMyRegisteredWorkshops,
  createWorkshop,
  updateWorkshop,
  deleteWorkshop,
  registerForWorkshop
} = require('../controllers/workshopController');
const { protect, adminOnly } = require('../middleware/authMiddleware');

// Public routes
router.get('/', getWorkshops);
router.get('/me/registered', protect, getMyRegisteredWorkshops);
router.get('/:id', getWorkshopById);

// Admin only routes
router.post('/', protect, adminOnly, createWorkshop);
router.put('/:id', protect, adminOnly, updateWorkshop);
router.delete('/:id', protect, adminOnly, deleteWorkshop);

// Logged in user routes
router.post('/:id/register', protect, registerForWorkshop);

module.exports = router;
