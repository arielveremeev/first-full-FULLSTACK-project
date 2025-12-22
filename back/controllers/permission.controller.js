const permissionModel = require('../models/permission.model');
const { v4: uuidv4 } = require('uuid');

const getAllPermissions = (req, res) => {
  try {
    const permissions = permissionModel.getAll();
    res.status(200).json({
      success: true,
      data: permissions,
      count: permissions.length
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching permissions',
      error: error.message
    });
  }
};

const getPermissionById = (req, res) => {
  try {
    const { id } = req.params;
    const permission = permissionModel.getById(id);
    
    if (!permission) {
      return res.status(404).json({
        success: false,
        message: 'Permission not found'
      });
    }
    
    res.status(200).json({
      success: true,
      data: permission
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching permission',
      error: error.message
    });
  }
};

const createPermission = (req, res) => {
  try {
    const { name, description } = req.body;
    
    if (!name) {
      return res.status(400).json({
        success: false,
        message: 'Missing required field: name'
      });
    }
    
    const permissionData = {
      id: uuidv4(),
      name,
      description: description || ''
    };
    
    const newPermission = permissionModel.create(permissionData);
    
    res.status(201).json({
      success: true,
      message: 'Permission created successfully',
      data: newPermission
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error creating permission',
      error: error.message
    });
  }
};

const updatePermission = (req, res) => {
  try {
    const { id } = req.params;
    const { name, description } = req.body;
    
    const updatedPermission = permissionModel.update(id, {
      name,
      description
    });
    
    if (!updatedPermission) {
      return res.status(404).json({
        success: false,
        message: 'Permission not found'
      });
    }
    
    res.status(200).json({
      success: true,
      message: 'Permission updated successfully',
      data: updatedPermission
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error updating permission',
      error: error.message
    });
  }
};

const deletePermission = (req, res) => {
  try {
    const { id } = req.params;
    const deleted = permissionModel.delete(id);
    
    if (!deleted) {
      return res.status(404).json({
        success: false,
        message: 'Permission not found'
      });
    }
    
    res.status(200).json({
      success: true,
      message: 'Permission deleted successfully'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error deleting permission',
      error: error.message
    });
  }
};

module.exports = {
  getAllPermissions,
  getPermissionById,
  createPermission,
  updatePermission,
  deletePermission
};
