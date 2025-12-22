class UserPermission {
  constructor(id, userId, permissionId) {
    this.id = id;
    this.userId = userId;
    this.permissionId = permissionId;
    this.createdAt = new Date();
  }
}

let userPermissions = [];

const userPermissionModel = {
  getAll: () => {
    return userPermissions;
  },

  getById: (id) => {
    return userPermissions.find(up => up.id === id);
  },

  getByUserId: (userId) => {
    return userPermissions.filter(up => up.userId === userId);
  },

  getByPermissionId: (permissionId) => {
    return userPermissions.filter(up => up.permissionId === permissionId);
  },

  create: (userPermissionData) => {
    const userPermission = new UserPermission(
      userPermissionData.id,
      userPermissionData.userId,
      userPermissionData.permissionId
    );
    userPermissions.push(userPermission);
    return userPermission;
  },

  update: (id, userPermissionData) => {
    const index = userPermissions.findIndex(up => up.id === id);
    if (index === -1) return null;
    
    userPermissions[index] = {
      ...userPermissions[index],
      ...userPermissionData,
      id: userPermissions[index].id,
      createdAt: userPermissions[index].createdAt
    };
    return userPermissions[index];
  },

  delete: (id) => {
    const index = userPermissions.findIndex(up => up.id === id);
    if (index === -1) return false;
    
    userPermissions.splice(index, 1);
    return true;
  }
};

module.exports = userPermissionModel;
