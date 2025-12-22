const userPermissionModel = require('../models/userPermission.model');
const { v4: uuidv4 } = require('uuid');

const getAllUserPermissions = (req, res) => {
  try {
    const userPermissions = userPermissionModel.getAll();
    res.status(200).json({
      success: true,
      data: userPermissions,
      count: userPermissions.length
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching user permissions',
      error: error.message
    });
  }
};

const getUserPermissionById = (req, res) => {
  try {
    const { id } = req.params;
    const userPermission = userPermissionModel.getById(id);
    
    if (!userPermission) {
      return res.status(404).json({
        success: false,
        message: 'User permission not found'
      });
    }
    
    res.status(200).json({
      success: true,
      data: userPermission
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching user permission',
      error: error.message
    });
  }
};

const getUserPermissionsByUserId = (req, res) => {
  try {
    const { userId } = req.params;
    const userPermissions = userPermissionModel.getByUserId(userId);
    
    res.status(200).json({
      success: true,
      data: userPermissions,
      count: userPermissions.length
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching user permissions',
      error: error.message
    });
  }
};

const createUserPermission = (req, res) => {
  try {
    const { userId, permissionId } = req.body;
    
    if (!userId || !permissionId) {
      return res.status(400).json({
        success: false,
        message: 'Missing required fields: userId, permissionId'
      });
    }
    
    const userPermissionData = {
      id: uuidv4(),
      userId,
      permissionId
    };
    
    const newUserPermission = userPermissionModel.create(userPermissionData);
    
    res.status(201).json({
      success: true,
      message: 'User permission created successfully',
      data: newUserPermission
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error creating user permission',
      error: error.message
    });
  }
};

const updateUserPermission = (req, res) => {
  try {
    const { id } = req.params;
    const { userId, permissionId } = req.body;
    
    const updatedUserPermission = userPermissionModel.update(id, {
      userId,
      permissionId
    });
    
    if (!updatedUserPermission) {
      return res.status(404).json({
        success: false,
        message: 'User permission not found'
      });
    }
    
    res.status(200).json({
      success: true,
      message: 'User permission updated successfully',
      data: updatedUserPermission
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error updating user permission',
      error: error.message
    });
  }
};

const deleteUserPermission = (req, res) => {
  try {
    const { id } = req.params;
    const deleted = userPermissionModel.delete(id);
    
    if (!deleted) {
      return res.status(404).json({
        success: false,
        message: 'User permission not found'
      });
    }
    
    res.status(200).json({
      success: true,
      message: 'User permission deleted successfully'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error deleting user permission',
      error: error.message
    });
  }
};

module.exports = {
  getAllUserPermissions,
  getUserPermissionById,
  getUserPermissionsByUserId,
  createUserPermission,
  updateUserPermission,
  deleteUserPermission
};
