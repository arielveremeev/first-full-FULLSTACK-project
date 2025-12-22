class Permission {
  constructor(id, name, description) {
    this.id = id;
    this.name = name;
    this.description = description;
    this.createdAt = new Date();
  }
}

let permissions = [];

const permissionModel = {
  getAll: () => {
    return permissions;
  },

  getById: (id) => {
    return permissions.find(permission => permission.id === id);
  },

  create: (permissionData) => {
    const permission = new Permission(
      permissionData.id,
      permissionData.name,
      permissionData.description
    );
    permissions.push(permission);
    return permission;
  },

  update: (id, permissionData) => {
    const index = permissions.findIndex(permission => permission.id === id);
    if (index === -1) return null;
    
    permissions[index] = {
      ...permissions[index],
      ...permissionData,
      id: permissions[index].id,
      createdAt: permissions[index].createdAt
    };
    return permissions[index];
  },

  delete: (id) => {
    const index = permissions.findIndex(permission => permission.id === id);
    if (index === -1) return false;
    
    permissions.splice(index, 1);
    return true;
  }
};

module.exports = permissionModel;
