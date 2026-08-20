import DeliveryTask from '../models/DeliveryTask.js';
import ResourceRequest from '../models/ResourceRequest.js';
import Notification from '../models/Notification.js';
import { emitToUser } from '../sockets/socketHandler.js';

export const getAvailableTasks = async (req, res, next) => {
  try {
    const tasks = await DeliveryTask.find({ status: 'DELIVERY_REQUESTED' })
      .populate({
        path: 'request',
        populate: { path: 'resource' }
      })
      .populate('provider', 'name phone location')
      .populate('recipient', 'name phone location')
      .sort({ createdAt: -1 });

    res.status(200).json({ success: true, data: tasks });
  } catch (error) {
    next(error);
  }
};

export const acceptTask = async (req, res, next) => {
  try {
    if (req.user.role !== 'DELIVERY_PARTNER') {
      return res.status(403).json({ success: false, message: 'Only Delivery Partners can accept transportation tasks.' });
    }

    if (!req.user.isVerified) {
      return res.status(403).json({
        success: false,
        message: 'Your Delivery Partner account must be verified by an Administrator before accepting tasks.'
      });
    }

    const task = await DeliveryTask.findById(req.params.id)
      .populate({ path: 'request', populate: { path: 'resource' } })
      .populate('provider')
      .populate('recipient');

    if (!task) {
      return res.status(404).json({ success: false, message: 'Delivery task not found.' });
    }

    if (task.status !== 'DELIVERY_REQUESTED') {
      return res.status(400).json({ success: false, message: 'Task is no longer available.' });
    }

    task.deliveryPartner = req.user._id;
    task.status = 'ASSIGNED';
    await task.save();

    const request = await ResourceRequest.findById(task.request._id);
    request.deliveryPartner = req.user._id;
    request.status = 'PICKUP_SCHEDULED';
    await request.save();

    // Notify Provider & Recipient
    const notifProvider = await Notification.create({
      recipient: task.provider._id,
      type: 'DELIVERY_PARTNER_ASSIGNED',
      title: 'Delivery Partner Assigned',
      message: `${req.user.name} accepted delivery task for "${task.request.resource?.title}". Pickup OTP: ${task.pickupOtp}`,
      relatedDelivery: task._id
    });
    emitToUser(task.provider._id.toString(), 'new_notification', notifProvider);

    const notifRecipient = await Notification.create({
      recipient: task.recipient._id,
      type: 'DELIVERY_PARTNER_ASSIGNED',
      title: 'Delivery Partner Assigned',
      message: `${req.user.name} is assigned to deliver your resource. Delivery OTP: ${task.deliveryOtp}`,
      relatedDelivery: task._id
    });
    emitToUser(task.recipient._id.toString(), 'new_notification', notifRecipient);

    res.status(200).json({
      success: true,
      message: 'Delivery task accepted successfully!',
      data: task
    });
  } catch (error) {
    next(error);
  }
};

export const startPickup = async (req, res, next) => {
  try {
    const task = await DeliveryTask.findById(req.params.id);
    if (!task) return res.status(404).json({ success: false, message: 'Task not found' });

    if (task.deliveryPartner.toString() !== req.user._id.toString()) {
      return res.status(403).json({ success: false, message: 'Unauthorized task access.' });
    }

    task.status = 'PICKUP_STARTED';
    await task.save();

    res.status(200).json({ success: true, message: 'En route to pickup location.', data: task });
  } catch (error) {
    next(error);
  }
};

export const confirmPickup = async (req, res, next) => {
  try {
    const { otp } = req.body;
    const task = await DeliveryTask.findById(req.params.id).populate('request');

    if (!task) return res.status(404).json({ success: false, message: 'Task not found' });
    if (task.deliveryPartner.toString() !== req.user._id.toString()) {
      return res.status(403).json({ success: false, message: 'Unauthorized task access.' });
    }

    if (task.pickupOtp !== otp.toString().trim()) {
      return res.status(400).json({ success: false, message: 'Invalid Pickup OTP provided by Provider.' });
    }

    task.status = 'PICKED_UP';
    task.pickupConfirmedAt = new Date();
    await task.save();

    const request = await ResourceRequest.findById(task.request._id);
    request.status = 'OUT_FOR_DELIVERY';
    await request.save();

    // Notify Recipient
    const notif = await Notification.create({
      recipient: task.recipient,
      type: 'OUT_FOR_DELIVERY',
      title: 'Resource Out For Delivery!',
      message: `Delivery partner ${req.user.name} has picked up your resource and is on the way!`,
      relatedDelivery: task._id
    });
    emitToUser(task.recipient.toString(), 'new_notification', notif);

    res.status(200).json({
      success: true,
      message: 'Pickup verified successfully! Status updated to Out for Delivery.',
      data: task
    });
  } catch (error) {
    next(error);
  }
};

export const confirmDelivery = async (req, res, next) => {
  try {
    const { otp } = req.body;
    const task = await DeliveryTask.findById(req.params.id).populate({
      path: 'request',
      populate: { path: 'resource' }
    });

    if (!task) return res.status(404).json({ success: false, message: 'Task not found' });
    if (task.deliveryPartner.toString() !== req.user._id.toString()) {
      return res.status(403).json({ success: false, message: 'Unauthorized task access.' });
    }

    if (task.deliveryOtp !== otp.toString().trim()) {
      return res.status(400).json({ success: false, message: 'Invalid Delivery OTP provided by Recipient.' });
    }

    task.status = 'DELIVERED';
    task.deliveredAt = new Date();
    await task.save();

    const request = await ResourceRequest.findById(task.request._id);
    request.status = 'DELIVERED';
    await request.save();

    // Notify Recipient & Provider
    const notifRecipient = await Notification.create({
      recipient: task.recipient,
      type: 'DELIVERED',
      title: 'Package Delivered Successfully!',
      message: `Your resource "${task.request.resource?.title}" has been delivered. Please confirm receipt!`,
      relatedDelivery: task._id
    });
    emitToUser(task.recipient.toString(), 'new_notification', notifRecipient);

    res.status(200).json({
      success: true,
      message: 'Delivery confirmed successfully! Earnings added to your account.',
      data: task
    });
  } catch (error) {
    next(error);
  }
};

export const getHistory = async (req, res, next) => {
  try {
    const tasks = await DeliveryTask.find({
      deliveryPartner: req.user._id,
      status: { $in: ['DELIVERED', 'COMPLETED'] }
    })
      .populate({ path: 'request', populate: { path: 'resource' } })
      .populate('provider', 'name phone')
      .populate('recipient', 'name phone')
      .sort({ updatedAt: -1 });

    res.status(200).json({ success: true, data: tasks });
  } catch (error) {
    next(error);
  }
};

export const getEarnings = async (req, res, next) => {
  try {
    const tasks = await DeliveryTask.find({
      deliveryPartner: req.user._id,
      status: { $in: ['DELIVERED', 'COMPLETED'] }
    });

    const totalEarnings = tasks.reduce((sum, task) => sum + task.earnings, 0);
    const totalDeliveries = tasks.length;
    const totalDistance = tasks.reduce((sum, task) => sum + (task.distance || 0), 0);

    res.status(200).json({
      success: true,
      data: {
        totalEarnings,
        totalDeliveries,
        totalDistance: parseFloat(totalDistance.toFixed(1)),
        tasks
      }
    });
  } catch (error) {
    next(error);
  }
};

export const getActiveDelivery = async (req, res, next) => {
  try {
    const activeTask = await DeliveryTask.findOne({
      deliveryPartner: req.user._id,
      status: { $in: ['ASSIGNED', 'PICKUP_STARTED', 'PICKED_UP'] }
    })
      .populate({ path: 'request', populate: { path: 'resource' } })
      .populate('provider', 'name phone location')
      .populate('recipient', 'name phone location');

    res.status(200).json({ success: true, data: activeTask });
  } catch (error) {
    next(error);
  }
};
