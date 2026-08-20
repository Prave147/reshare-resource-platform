import User from '../models/User.js';

export const getProfile = async (req, res, next) => {
  try {
    const user = await User.findById(req.user._id).select('-passwordHash');
    res.status(200).json({ success: true, data: user });
  } catch (error) {
    next(error);
  }
};

export const updateProfile = async (req, res, next) => {
  try {
    const { name, phone, location, organizationDetails, vehicleDetails, profileImage } = req.body;
    const user = await User.findById(req.user._id);

    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }

    if (name) user.name = name;
    if (phone) user.phone = phone;
    if (profileImage) user.profileImage = profileImage;
    if (location) user.location = { ...user.location, ...location };
    if (organizationDetails) user.organizationDetails = { ...user.organizationDetails, ...organizationDetails };
    if (vehicleDetails) user.vehicleDetails = { ...user.vehicleDetails, ...vehicleDetails };

    await user.save();

    const userObj = user.toObject();
    delete userObj.passwordHash;

    res.status(200).json({
      success: true,
      message: 'Profile updated successfully!',
      data: userObj
    });
  } catch (error) {
    next(error);
  }
};
