const express = require('express');
const router = express.Router();
const {
  getAllUserPermissions,
  getUserPermissionById,
  getUserPermissionsByUserId,
  createUserPermission,
  updateUserPermission,
  deleteUserPermission
} = require('../controllers/userPermission.controller');
const { validateUserPermission } = require('../middleware/validation');

router.get('/', getAllUserPermissions);

router.get('/:id', getUserPermissionById);

router.get('/user/:userId', getUserPermissionsByUserId);

router.post('/', validateUserPermission, createUserPermission);

router.put('/:id', updateUserPermission);

router.delete('/:id', deleteUserPermission);

module.exports = router;
