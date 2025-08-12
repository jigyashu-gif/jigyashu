// List all grounds for admin
export const listAdminGrounds = async (req, res) => {
  try {
    const grounds = await Ground.findAll();
    res.json({ success: true, data: { grounds } });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to fetch grounds' });
  }
};

// Create ground (admin)
export const createAdminGround = async (req, res) => {
  try {
    const { name, location, isAvailable } = req.body;
    const ground = await Ground.create({ name, location, isAvailable });
    res.status(201).json({ success: true, data: { ground } });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to create ground' });
  }
};

// Update ground (admin)
export const updateAdminGround = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, location, isAvailable } = req.body;
    const ground = await Ground.findByPk(id);
    if (!ground) return res.status(404).json({ success: false, message: 'Ground not found' });
    ground.name = name ?? ground.name;
    ground.location = location ?? ground.location;
    if (typeof isAvailable !== 'undefined') ground.isAvailable = isAvailable;
    await ground.save();
    res.json({ success: true, data: { ground } });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to update ground' });
  }
};

// Delete ground (admin)
export const deleteAdminGround = async (req, res) => {
  try {
    const { id } = req.params;
    const ground = await Ground.findByPk(id);
    if (!ground) return res.status(404).json({ success: false, message: 'Ground not found' });
    await ground.destroy();
    res.json({ success: true, message: 'Ground deleted' });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to delete ground' });
  }
};
import { Ground } from '../models/index.js';
import { Op } from 'sequelize';

export const getAllGrounds = async (req, res) => {
  try {
    const { status, search } = req.query;
    
    const whereCondition = {};
    
    // Filter by status if provided
    if (status) {
      whereCondition.status = status;
    }
    
    // Search by name or location if provided
    if (search) {
      whereCondition[Op.or] = [
        { name: { [Op.like]: `%${search}%` } },
        { location: { [Op.like]: `%${search}%` } }
      ];
    }

    const grounds = await Ground.findAll({
      where: whereCondition,
      order: [['name', 'ASC']]
    });

    res.json({
      success: true,
      data: {
        grounds,
        count: grounds.length
      }
    });
  } catch (error) {
    console.error('Get grounds error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch grounds',
      error: process.env.NODE_ENV === 'development' ? error.message : 'Internal server error'
    });
  }
};

export const getGroundById = async (req, res) => {
  try {
    const { id } = req.params;

    const ground = await Ground.findByPk(id);

    if (!ground) {
      return res.status(404).json({
        success: false,
        message: 'Ground not found'
      });
    }

    res.json({
      success: true,
      data: {
        ground
      }
    });
  } catch (error) {
    console.error('Get ground by ID error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch ground',
      error: process.env.NODE_ENV === 'development' ? error.message : 'Internal server error'
    });
  }
};

export const createGround = async (req, res) => {
  try {
    const { name, location, hourly_rate, description, status } = req.body;

    const ground = await Ground.create({
      name,
      location,
      hourly_rate,
      description,
      status: status || 'available'
    });

    res.status(201).json({
      success: true,
      message: 'Ground created successfully',
      data: {
        ground
      }
    });
  } catch (error) {
    console.error('Create ground error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to create ground',
      error: process.env.NODE_ENV === 'development' ? error.message : 'Internal server error'
    });
  }
};

export const updateGround = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, location, hourly_rate, description, status } = req.body;

    const [updatedRowsCount] = await Ground.update(
      { name, location, hourly_rate, description, status },
      { where: { id } }
    );

    if (updatedRowsCount === 0) {
      return res.status(404).json({
        success: false,
        message: 'Ground not found'
      });
    }

    const updatedGround = await Ground.findByPk(id);

    res.json({
      success: true,
      message: 'Ground updated successfully',
      data: {
        ground: updatedGround
      }
    });
  } catch (error) {
    console.error('Update ground error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to update ground',
      error: process.env.NODE_ENV === 'development' ? error.message : 'Internal server error'
    });
  }
};

export const deleteGround = async (req, res) => {
  try {
    const { id } = req.params;

    const deletedRowsCount = await Ground.destroy({
      where: { id }
    });

    if (deletedRowsCount === 0) {
      return res.status(404).json({
        success: false,
        message: 'Ground not found'
      });
    }

    res.json({
      success: true,
      message: 'Ground deleted successfully'
    });
  } catch (error) {
    console.error('Delete ground error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to delete ground',
      error: process.env.NODE_ENV === 'development' ? error.message : 'Internal server error'
    });
  }
};
