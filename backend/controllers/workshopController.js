const Workshop = require('../models/Workshop');

// GET all workshops
const getWorkshops = async (req, res) => {
  try {
    const workshops = await Workshop.find();
    res.status(200).json(workshops);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// GET single workshop
const getWorkshopById = async (req, res) => {
  try {
    const workshop = await Workshop.findById(req.params.id);
    if (!workshop) {
      return res.status(404).json({ message: 'Workshop not found' });
    }
    res.status(200).json(workshop);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// CREATE workshop (admin only)
const createWorkshop = async (req, res) => {
  try {
    const { title, description, date, location, capacity, sessions } = req.body;
    const workshop = await Workshop.create({
      title,
      description,
      date,
      location,
      capacity,
      sessions: sessions || []
    });
    res.status(201).json({ message: 'Workshop created', workshop });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// UPDATE workshop (admin only)
const updateWorkshop = async (req, res) => {
  try {
    const workshop = await Workshop.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    if (!workshop) {
      return res.status(404).json({ message: 'Workshop not found' });
    }
    res.status(200).json({ message: 'Workshop updated', workshop });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// DELETE workshop (admin only)
const deleteWorkshop = async (req, res) => {
  try {
    const workshop = await Workshop.findByIdAndDelete(req.params.id);
    if (!workshop) {
      return res.status(404).json({ message: 'Workshop not found' });
    }
    res.status(200).json({ message: 'Workshop deleted' });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// REGISTER for a workshop
const registerForWorkshop = async (req, res) => {
  try {
    const workshop = await Workshop.findById(req.params.id);
    if (!workshop) {
      return res.status(404).json({ message: 'Workshop not found' });
    }

    // Check if already registered
    if (workshop.registeredUsers.includes(req.user.id)) {
      return res.status(400).json({ message: 'Already registered for this workshop' });
    }

    // Check capacity
    if (workshop.registeredUsers.length >= workshop.capacity) {
      return res.status(400).json({ message: 'Workshop is full' });
    }

    workshop.registeredUsers.push(req.user.id);
    await workshop.save();

    res.status(200).json({ message: 'Registered successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

module.exports = {
  getWorkshops,
  getWorkshopById,
  createWorkshop,
  updateWorkshop,
  deleteWorkshop,
  registerForWorkshop
};