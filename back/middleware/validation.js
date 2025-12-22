const validateUser = (req, res, next) => {
  const { firstName, lastName, email, phone } = req.body;
  
  if (req.method === 'POST') {
    if (!firstName || !lastName || !email) {
      return res.status(400).json({
        success: false,
        message: 'Missing required fields: firstName, lastName, email'
      });
    }
  }
  
  if (email && !isValidEmail(email)) {
    return res.status(400).json({
      success: false,
      message: 'Invalid email format'
    });
  }

  if (phone && !isValidPhone(phone)) {
    return res.status(400).json({
      success: false,
      message: 'Invalid phone format. Must be 10 digits starting with 0 (e.g., 0501234567)'
    });
  }
  
  next();
};

const validatePermission = (req, res, next) => {
  const { name } = req.body;
  
  if (req.method === 'POST' && !name) {
    return res.status(400).json({
      success: false,
      message: 'Missing required field: name'
    });
  }
  
  next();
};

const validateUserPermission = (req, res, next) => {
  const { userId, permissionId } = req.body;
  
  if (req.method === 'POST') {
    if (!userId || !permissionId) {
      return res.status(400).json({
        success: false,
        message: 'Missing required fields: userId, permissionId'
      });
    }
  }
  
  next();
};

const isValidEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

const isValidPhone = (phone) => {
  const phoneRegex = /^0\d{9}$/;
  return phoneRegex.test(phone);
};

module.exports = {
  validateUser,
  validatePermission,
  validateUserPermission
};
