const express = require('express');
const router = express.Router();
const {
  getAllPermissions,
  getPermissionById,
  createPermission,
  updatePermission,
  deletePermission
} = require('../controllers/permission.controller');
const { validatePermission } = require('../middleware/validation');

router.get('/', getAllPermissions);

router.get('/:id', getPermissionById);

router.post('/', validatePermission, createPermission);

router.put('/:id', validatePermission, updatePermission);

router.delete('/:id', deletePermission);

module.exports = router;
