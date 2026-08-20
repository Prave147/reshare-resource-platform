import User from '../models/User.js';
import Resource from '../models/Resource.js';
import ResourceRequest from '../models/ResourceRequest.js';
import DeliveryTask from '../models/DeliveryTask.js';
import Report from '../models/Report.js';
import AuditLog from '../models/AuditLog.js';
import Notification from '../models/Notification.js';
import { emitToUser } from '../sockets/socketHandler.js';

export const getDashboardStats = async (req, res, next) => {
  try {
    const totalUsers = await User.countDocuments({});
    const providersCount = await User.countDocuments({ role: 'PROVIDER' });
    const ngosCount = await User.countDocuments({ role: 'NGO' });
    const deliveryPartnersCount = await User.countDocuments({ role: 'DELIVERY_PARTNER' });
    const individualsCount = await User.countDocuments({ role: 'INDIVIDUAL' });

    const totalResources = await Resource.countDocuments({});
    const freeResourcesCount = await Resource.countDocuments({ listingType: 'FREE' });
    const affordableResourcesCount = await Resource.countDocuments({ listingType: 'AFFORDABLE' });
    const activeResourcesCount = await Resource.countDocuments({ status: 'AVAILABLE' });

    const totalRequests = await ResourceRequest.countDocuments({});
    const completedRedistributions = await ResourceRequest.countDocuments({ status: 'COMPLETED' });
    const activeDeliveries = await DeliveryTask.countDocuments({ status: { $in: ['ASSIGNED', 'PICKUP_STARTED', 'PICKED_UP'] } });
    const pendingVerifications = await User.countDocuments({ verificationStatus: 'PENDING' });
    const openReports = await Report.countDocuments({ status: 'OPEN' });

    res.status(200).json({
      success: true,
      data: {
        users: {
          total: totalUsers,
          providers: providersCount,
          ngos: ngosCount,
          deliveryPartners: deliveryPartnersCount,
          individuals: individualsCount,
          pendingVerifications
        },
        resources: {
          total: totalResources,
          free: freeResourcesCount,
          affordable: affordableResourcesCount,
          active: activeResourcesCount
        },
        requests: {
          total: totalRequests,
          completed: completedRedistributions
        },
        deliveries: {
          active: activeDeliveries
        },
        reports: {
          open: openReports
        }
      }
    });
  } catch (error) {
    next(error);
  }
};

export const getUsers = async (req, res, next) => {
  try {
    const { role, verificationStatus, search } = req.query;
    const filter = {};
    if (role) filter.role = role;
    if (verificationStatus) filter.verificationStatus = verificationStatus;
    if (search) {
      filter.$or = [
        { name: { $regex: search, $options: 'i' } },
        { email: { $regex: search, $options: 'i' } }
      ];
    }

    const users = await User.find(filter).select('-passwordHash').sort({ createdAt: -1 });
    res.status(200).json({ success: true, data: users });
  } catch (error) {
    next(error);
  }
};

export const updateUserStatus = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { isActive } = req.body;

    const user = await User.findById(id);
    if (!user) return res.status(404).json({ success: false, message: 'User not found' });

    user.isActive = isActive !== undefined ? isActive : !user.isActive;
    await user.save();

    await AuditLog.create({
      admin: req.user._id,
      action: user.isActive ? 'ACTIVATE_USER' : 'DEACTIVATE_USER',
      targetModel: 'User',
      targetId: id,
      details: `User ${user.email} status set to ${user.isActive ? 'Active' : 'Inactive'}`
    });

    res.status(200).json({
      success: true,
      message: `User account ${user.isActive ? 'activated' : 'deactivated'}.`,
      data: user
    });
  } catch (error) {
    next(error);
  }
};

export const verifyUser = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { status, adminNotes } = req.body; // 'VERIFIED' or 'REJECTED'

    const user = await User.findById(id);
    if (!user) return res.status(404).json({ success: false, message: 'User not found' });

    user.verificationStatus = status;
    user.isVerified = status === 'VERIFIED';
    await user.save();

    await AuditLog.create({
      admin: req.user._id,
      action: status === 'VERIFIED' ? 'APPROVE_VERIFICATION' : 'REJECT_VERIFICATION',
      targetModel: 'User',
      targetId: id,
      details: `Verification status set to ${status}. Notes: ${adminNotes || 'None'}`
    });

    const notif = await Notification.create({
      recipient: user._id,
      type: status === 'VERIFIED' ? 'VERIFICATION_APPROVED' : 'VERIFICATION_REJECTED',
      title: status === 'VERIFIED' ? 'Verification Approved!' : 'Verification Rejected',
      message: status === 'VERIFIED' 
        ? 'Your organization/delivery partner verification has been approved. Full access unlocked!' 
        : `Your verification request was rejected. Reason: ${adminNotes || 'Incomplete documentation.'}`
    });
    emitToUser(user._id.toString(), 'new_notification', notif);

    res.status(200).json({
      success: true,
      message: `User verification set to ${status}.`,
      data: user
    });
  } catch (error) {
    next(error);
  }
};

export const getAdminResources = async (req, res, next) => {
  try {
    const resources = await Resource.find({})
      .populate('provider', 'name email phone role organizationDetails')
      .sort({ createdAt: -1 });

    res.status(200).json({ success: true, data: resources });
  } catch (error) {
    next(error);
  }
};

export const updateResourceStatus = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { status, verificationStatus } = req.body;

    const resource = await Resource.findById(id);
    if (!resource) return res.status(404).json({ success: false, message: 'Resource not found' });

    if (status) resource.status = status;
    if (verificationStatus) resource.verificationStatus = verificationStatus;
    await resource.save();

    await AuditLog.create({
      admin: req.user._id,
      action: 'UPDATE_RESOURCE_STATUS',
      targetModel: 'Resource',
      targetId: id,
      details: `Status: ${status}, Verification: ${verificationStatus}`
    });

    res.status(200).json({ success: true, message: 'Resource updated.', data: resource });
  } catch (error) {
    next(error);
  }
};

export const getAdminRequests = async (req, res, next) => {
  try {
    const requests = await ResourceRequest.find({})
      .populate('resource')
      .populate('requester', 'name email role')
      .populate('provider', 'name email role')
      .populate('deliveryPartner', 'name phone')
      .sort({ createdAt: -1 });

    res.status(200).json({ success: true, data: requests });
  } catch (error) {
    next(error);
  }
};

export const getAdminDeliveries = async (req, res, next) => {
  try {
    const deliveries = await DeliveryTask.find({})
      .populate({ path: 'request', populate: { path: 'resource' } })
      .populate('deliveryPartner', 'name phone vehicleDetails')
      .populate('provider', 'name phone')
      .populate('recipient', 'name phone')
      .sort({ createdAt: -1 });

    res.status(200).json({ success: true, data: deliveries });
  } catch (error) {
    next(error);
  }
};

export const getAdminReports = async (req, res, next) => {
  try {
    const reports = await Report.find({})
      .populate('reporter', 'name email role')
      .sort({ createdAt: -1 });

    res.status(200).json({ success: true, data: reports });
  } catch (error) {
    next(error);
  }
};

export const updateReportStatus = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { status, adminNotes } = req.body;

    const report = await Report.findById(id);
    if (!report) return res.status(404).json({ success: false, message: 'Report not found' });

    report.status = status;
    if (adminNotes) report.adminNotes = adminNotes;
    await report.save();

    res.status(200).json({ success: true, message: 'Report updated.', data: report });
  } catch (error) {
    next(error);
  }
};

export const createReport = async (req, res, next) => {
  try {
    const { targetType, targetId, reason, description } = req.body;

    if (!targetType || !targetId || !reason || !description) {
      return res.status(400).json({ success: false, message: 'Missing required report fields.' });
    }

    const report = await Report.create({
      reporter: req.user._id,
      targetType,
      targetId,
      reason,
      description,
      status: 'OPEN'
    });

    res.status(201).json({ success: true, message: 'Report submitted for review. Thank you.', data: report });
  } catch (error) {
    next(error);
  }
};

export const getAuditLogs = async (req, res, next) => {
  try {
    const logs = await AuditLog.find({})
      .populate('admin', 'name email')
      .sort({ createdAt: -1 })
      .limit(100);

    res.status(200).json({ success: true, data: logs });
  } catch (error) {
    next(error);
  }
};
