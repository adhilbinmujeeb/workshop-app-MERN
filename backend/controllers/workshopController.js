const Workshop = require('../models/Workshop');
const mongoose = require('mongoose');
const { makeWorkshop, workshops } = require('../data/fallbackStore');

const isDbConnected = () => mongoose.connection.readyState === 1;

// GET all workshops
const getWorkshops = async (req, res) => {
  try {
    if (!isDbConnected()) {
      return res.status(200).json(workshops);
    }

    const dbWorkshops = await Workshop.find();
    res.status(200).json(dbWorkshops);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// GET single workshop
const getWorkshopById = async (req, res) => {
  try {
    if (!isDbConnected()) {
      const workshop = workshops.find((item) => item._id === req.params.id);
      if (!workshop) {
        return res.status(404).json({ message: 'Workshop not found' });
      }
      return res.status(200).json(workshop);
    }

    const workshop = await Workshop.findById(req.params.id);
    if (!workshop) {
      return res.status(404).json({ message: 'Workshop not found' });
    }
    res.status(200).json(workshop);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// GET workshops registered by current user
const getMyRegisteredWorkshops = async (req, res) => {
  try {
    if (!isDbConnected()) {
      const userWorkshops = workshops.filter((workshop) =>
        workshop.registeredUsers.includes(req.user.id)
      );
      return res.status(200).json(userWorkshops);
    }

    const dbWorkshops = await Workshop.find({ registeredUsers: req.user.id });
    res.status(200).json(dbWorkshops);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// CREATE workshop (admin only)
const createWorkshop = async (req, res) => {
  try {
    const { title, description, date, location, capacity, sessions } = req.body;
    if (!isDbConnected()) {
      const workshop = makeWorkshop({
        title,
        description,
        date,
        location,
        capacity,
        sessions: sessions || []
      });
      workshops.push(workshop);
      return res.status(201).json({ message: 'Workshop created', workshop });
    }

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
    if (!isDbConnected()) {
      const index = workshops.findIndex((workshop) => workshop._id === req.params.id);
      if (index === -1) {
        return res.status(404).json({ message: 'Workshop not found' });
      }

      workshops[index] = { ...workshops[index], ...req.body };
      return res.status(200).json({ message: 'Workshop updated', workshop: workshops[index] });
    }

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
    if (!isDbConnected()) {
      const index = workshops.findIndex((workshop) => workshop._id === req.params.id);
      if (index === -1) {
        return res.status(404).json({ message: 'Workshop not found' });
      }

      workshops.splice(index, 1);
      return res.status(200).json({ message: 'Workshop deleted' });
    }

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
    if (!isDbConnected()) {
      const workshop = workshops.find((item) => item._id === req.params.id);
      if (!workshop) {
        return res.status(404).json({ message: 'Workshop not found' });
      }

      if (workshop.registeredUsers.includes(req.user.id)) {
        return res.status(400).json({ message: 'Already registered for this workshop' });
      }

      if (workshop.registeredUsers.length >= workshop.capacity) {
        return res.status(400).json({ message: 'Workshop is full' });
      }

      workshop.registeredUsers.push(req.user.id);
      return res.status(200).json({ message: 'Registered successfully', workshop });
    }

    const workshop = await Workshop.findById(req.params.id);
    if (!workshop) {
      return res.status(404).json({ message: 'Workshop not found' });
    }

    // Check if already registered
    const alreadyRegistered = workshop.registeredUsers.some(
      (userId) => userId.toString() === req.user.id
    );

    if (alreadyRegistered) {
      return res.status(400).json({ message: 'Already registered for this workshop' });
    }

    // Check capacity
    if (workshop.registeredUsers.length >= workshop.capacity) {
      return res.status(400).json({ message: 'Workshop is full' });
    }

    workshop.registeredUsers.push(req.user.id);
    await workshop.save();

    res.status(200).json({ message: 'Registered successfully', workshop });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

module.exports = {
  getWorkshops,
  getWorkshopById,
  getMyRegisteredWorkshops,
  createWorkshop,
  updateWorkshop,
  deleteWorkshop,
  registerForWorkshop
};
