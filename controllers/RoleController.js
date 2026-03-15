import Role from '../models/Role.js';
import User from '../models/User.js';
import mongoose from 'mongoose';

// Create a new Role
export const createRole = async (req, res) => {
  try {
    const role = new Role(req.body);
    const savedRole = await role.save();
    res.status(201).json({ success: true, data: savedRole });
  } catch (error) {
    res.status(400).json({ success: false, error: error.message });
  }
};

// Get all non-deleted Roles
export const getRoles = async (req, res) => {
  try {
    const roles = await Role.find({ isDeleted: false });
    res.status(200).json({ success: true, data: roles });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

// Get non-deleted Role by ID
export const getRoleById = async (req, res) => {
  try {
    const role = await Role.findOne({ _id: req.params.id, isDeleted: false });
    if (!role) {
      return res.status(404).json({ success: false, error: 'Role not found or deleted' });
    }
    res.status(200).json({ success: true, data: role });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

// Update Role
export const updateRole = async (req, res) => {
  try {
    const updatedRole = await Role.findOneAndUpdate(
      { _id: req.params.id, isDeleted: false },
      req.body,
      { new: true, runValidators: true }
    );
    if (!updatedRole) {
      return res.status(404).json({ success: false, error: 'Role not found or deleted' });
    }
    res.status(200).json({ success: true, data: updatedRole });
  } catch (error) {
    res.status(400).json({ success: false, error: error.message });
  }
};

// Soft Delete Role
export const deleteRole = async (req, res) => {
  try {
    const deletedRole = await Role.findByIdAndUpdate(
      req.params.id,
      { isDeleted: true },
      { new: true }
    );
    if (!deletedRole) {
      return res.status(404).json({ success: false, error: 'Role not found' });
    }
    res.status(200).json({ success: true, data: deletedRole });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

// Get Users by Role ID
export const getUsersByRole = async (req, res) => {
  try {
    const { id } = req.params;
    
    // Check if ID is a valid ObjectId before querying to prevent CastError
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ success: false, error: 'Invalid Role ID format' });
    }

    const roleId = new mongoose.Types.ObjectId(id);

    // Only get users that are not soft-deleted
    const users = await User.find({ role: roleId, isDeleted: false }).populate('role');
    res.status(200).json({ success: true, data: users });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};
