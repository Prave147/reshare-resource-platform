import bcrypt from 'bcryptjs';
import User from '../models/User.js';
import { generateToken } from '../utils/generateToken.js';

export const register = async (req, res, next) => {
  try {
    const { name, email, phone, password, role, location, organizationDetails, vehicleDetails } = req.body;

    if (!name || !email || !password || !phone) {
      return res.status(400).json({
        success: false,
        message: 'Name, email, phone, and password are required fields.'
      });
    }

    const existingUser = await User.findOne({ email: email.toLowerCase() });
    if (existingUser) {
      return res.status(400).json({
        success: false,
        message: 'An account with this email address already exists.'
      });
    }

    const salt = await bcrypt.genSalt(10);
    const passwordHash = await bcrypt.hash(password, salt);

    const isOrgRole = ['PROVIDER', 'NGO'].includes(role);
    const isDeliveryRole = role === 'DELIVERY_PARTNER';

    const newUser = await User.create({
      name,
      email: email.toLowerCase(),
      phone,
      passwordHash,
      role: role || 'INDIVIDUAL',
      location: location || {
        type: 'Point',
        coordinates: [78.1460, 11.6643],
        address: 'Salem City, Tamil Nadu',
        city: 'Salem',
        state: 'Tamil Nadu'
      },
      organizationDetails: isOrgRole ? organizationDetails : {},
      vehicleDetails: isDeliveryRole ? vehicleDetails : {},
      verificationStatus: isOrgRole || isDeliveryRole ? 'PENDING' : 'VERIFIED',
      isVerified: !(isOrgRole || isDeliveryRole)
    });

    const token = generateToken(newUser._id, newUser.role);
    const userObj = newUser.toObject();
    delete userObj.passwordHash;

    res.status(201).json({
      success: true,
      message: 'Account created successfully!',
      data: {
        token,
        role: newUser.role,
        user: userObj
      }
    });
  } catch (error) {
    next(error);
  }
};

export const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: 'Please provide email and password.'
      });
    }

    const user = await User.findOne({ email: email.toLowerCase() });
    if (!user) {
      return res.status(401).json({
        success: false,
        message: 'Invalid email or password.'
      });
    }

    const isMatch = await bcrypt.compare(password, user.passwordHash);
    if (!isMatch) {
      return res.status(401).json({
        success: false,
        message: 'Invalid email or password.'
      });
    }

    if (!user.isActive) {
      return res.status(403).json({
        success: false,
        message: 'Your account has been deactivated by administration.'
      });
    }

    const token = generateToken(user._id, user.role);
    const userObj = user.toObject();
    delete userObj.passwordHash;

    res.status(200).json({
      success: true,
      message: 'Login successful!',
      data: {
        token,
        role: user.role,
        user: userObj
      }
    });
  } catch (error) {
    next(error);
  }
};

export const getMe = async (req, res, next) => {
  try {
    const user = await User.findById(req.user._id).select('-passwordHash');
    res.status(200).json({
      success: true,
      data: {
        user,
        role: user.role
      }
    });
  } catch (error) {
    next(error);
  }
};

export const logout = async (req, res) => {
  res.status(200).json({
    success: true,
    message: 'Logged out successfully.'
  });
};
