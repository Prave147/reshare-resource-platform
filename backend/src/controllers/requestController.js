import Resource from '../models/Resource.js';
import ResourceRequest from '../models/ResourceRequest.js';
import DeliveryTask from '../models/DeliveryTask.js';
import Notification from '../models/Notification.js';
import { calculateDeliveryFee } from '../config/deliveryConfig.js';
import { emitToUser } from '../sockets/socketHandler.js';

export const createRequest = async (req, res, next) => {
  try {
    const {
      resourceId,
      requestedQuantity = 1,
      pickupMethod = 'SELF_PICKUP',
      deliveryAddress,
      notes
    } = req.body;

    const resource = await Resource.findById(resourceId).populate('provider');
    if (!resource) {
      return res.status(404).json({ success: false, message: 'Resource not found.' });
    }

    if (resource.status !== 'AVAILABLE') {
      return res.status(400).json({ success: false, message: 'This resource is currently unavailable.' });
    }

    if (resource.category === 'FOOD & GROCERIES' && resource.categoryDetails?.expiryDate) {
      if (new Date(resource.categoryDetails.expiryDate) < new Date()) {
        return res.status(400).json({
          success: false,
          message: 'Cannot request expired food items.'
        });
      }
    }

    const qty = Number(requestedQuantity);
    if (qty > resource.availableQuantity) {
      return res.status(400).json({
        success: false,
        message: `Cannot request ${qty} items. Only ${resource.availableQuantity} items are available.`
      });
    }

    if (resource.provider._id.toString() === req.user._id.toString()) {
      return res.status(400).json({
        success: false,
        message: 'You cannot request your own listed resource.'
      });
    }

    const resourceAmount = resource.listingType === 'FREE' ? 0 : resource.price * qty;

    const isDelivery = pickupMethod === 'DELIVERY';
    // Calculate distance demo (e.g. 3.5 km default or calculated)
    const distanceKm = 3.5;
    const deliveryFee = isDelivery ? calculateDeliveryFee(distanceKm) : 0;
    const totalAmount = resourceAmount + deliveryFee;

    const pickupOtp = Math.floor(1000 + Math.random() * 9000).toString();
    const deliveryOtp = Math.floor(1000 + Math.random() * 9000).toString();

    const request = await ResourceRequest.create({
      resource: resource._id,
      requester: req.user._id,
      provider: resource.provider._id,
      requestedQuantity: qty,
      listingType: resource.listingType,
      resourceAmount,
      deliveryRequired: isDelivery,
      deliveryFee,
      totalAmount,
      pickupMethod,
      pickupAddress: resource.location?.address || 'Provider Location',
      deliveryAddress: isDelivery ? (deliveryAddress || req.user.location?.address || 'Recipient Location') : '',
      status: 'PENDING',
      paymentStatus: totalAmount > 0 ? 'PENDING' : 'NOT_REQUIRED',
      pickupOtp,
      deliveryOtp,
      notes: notes || ''
    });

    // Persistent Notification & Socket event for Provider
    const notif = await Notification.create({
      recipient: resource.provider._id,
      type: 'REQUEST_SUBMITTED',
      title: 'New Resource Request',
      message: `${req.user.name} requested ${qty} unit(s) of "${resource.title}".`,
      relatedResource: resource._id,
      relatedRequest: request._id
    });

    emitToUser(resource.provider._id.toString(), 'new_notification', notif);

    res.status(201).json({
      success: true,
      message: 'Request submitted successfully!',
      data: request
    });
  } catch (error) {
    next(error);
  }
};

export const getMyRequests = async (req, res, next) => {
  try {
    const requests = await ResourceRequest.find({ requester: req.user._id })
      .populate({
        path: 'resource',
        populate: { path: 'provider', select: 'name email phone location organizationDetails' }
      })
      .populate('provider', 'name email phone location organizationDetails')
      .populate('deliveryPartner', 'name phone vehicleDetails')
      .sort({ createdAt: -1 });

    res.status(200).json({ success: true, data: requests });
  } catch (error) {
    next(error);
  }
};

export const getProviderRequests = async (req, res, next) => {
  try {
    const requests = await ResourceRequest.find({ provider: req.user._id })
      .populate('resource')
      .populate('requester', 'name email phone location organizationDetails')
      .populate('deliveryPartner', 'name phone vehicleDetails')
      .sort({ createdAt: -1 });

    res.status(200).json({ success: true, data: requests });
  } catch (error) {
    next(error);
  }
};

export const acceptRequest = async (req, res, next) => {
  try {
    const request = await ResourceRequest.findById(req.params.id)
      .populate('resource')
      .populate('requester');

    if (!request) {
      return res.status(404).json({ success: false, message: 'Request not found.' });
    }

    if (request.provider.toString() !== req.user._id.toString()) {
      return res.status(403).json({ success: false, message: 'Only the provider can accept this request.' });
    }

    if (request.status !== 'PENDING') {
      return res.status(400).json({ success: false, message: `Request is already ${request.status}.` });
    }

    const resource = await Resource.findById(request.resource._id);
    if (request.requestedQuantity > resource.availableQuantity) {
      return res.status(400).json({
        success: false,
        message: 'Cannot accept request. Insufficient available resource quantity.'
      });
    }

    // Deduct available quantity
    resource.availableQuantity -= request.requestedQuantity;
    if (resource.availableQuantity === 0) {
      resource.status = 'RESERVED';
    }
    await resource.save();

    request.status = request.pickupMethod === 'DELIVERY' ? 'DELIVERY_REQUESTED' : 'ACCEPTED';
    if (request.totalAmount > 0) {
      request.paymentStatus = 'PAID'; // Demo payment status set to paid upon acceptance
    }
    await request.save();

    // If Delivery is requested, create a DeliveryTask for nearby partners
    let task = null;
    if (request.pickupMethod === 'DELIVERY') {
      task = await DeliveryTask.create({
        request: request._id,
        provider: request.provider,
        recipient: request.requester._id,
        pickupLocation: {
          address: request.pickupAddress,
          coordinates: resource.location?.coordinates || [78.1460, 11.6643]
        },
        deliveryLocation: {
          address: request.deliveryAddress,
          coordinates: request.requester.location?.coordinates || [78.1500, 11.6700]
        },
        distance: 3.5,
        deliveryFee: request.deliveryFee,
        earnings: request.deliveryFee,
        pickupOtp: request.pickupOtp,
        deliveryOtp: request.deliveryOtp,
        status: 'DELIVERY_REQUESTED'
      });
    }

    // Notify Recipient
    const notif = await Notification.create({
      recipient: request.requester._id,
      type: 'REQUEST_ACCEPTED',
      title: 'Resource Request Accepted!',
      message: `Your request for "${resource.title}" was accepted by ${req.user.name}.`,
      relatedResource: resource._id,
      relatedRequest: request._id
    });
    emitToUser(request.requester._id.toString(), 'new_notification', notif);

    res.status(200).json({
      success: true,
      message: request.pickupMethod === 'DELIVERY' 
        ? 'Request accepted! Delivery Partner task broadcasted.' 
        : 'Request accepted! Pickup can now be scheduled.',
      data: { request, task }
    });
  } catch (error) {
    next(error);
  }
};

export const rejectRequest = async (req, res, next) => {
  try {
    const request = await ResourceRequest.findById(req.params.id).populate('resource');
    if (!request) {
      return res.status(404).json({ success: false, message: 'Request not found.' });
    }

    if (request.provider.toString() !== req.user._id.toString()) {
      return res.status(403).json({ success: false, message: 'Only the provider can reject this request.' });
    }

    request.status = 'REJECTED';
    await request.save();

    const notif = await Notification.create({
      recipient: request.requester,
      type: 'REQUEST_REJECTED',
      title: 'Resource Request Declined',
      message: `Your request for "${request.resource.title}" was declined by the provider.`,
      relatedResource: request.resource._id,
      relatedRequest: request._id
    });
    emitToUser(request.requester.toString(), 'new_notification', notif);

    res.status(200).json({
      success: true,
      message: 'Request declined.',
      data: request
    });
  } catch (error) {
    next(error);
  }
};

export const confirmReceipt = async (req, res, next) => {
  try {
    const request = await ResourceRequest.findById(req.params.id).populate('resource');
    if (!request) {
      return res.status(404).json({ success: false, message: 'Request not found.' });
    }

    if (request.requester.toString() !== req.user._id.toString()) {
      return res.status(403).json({ success: false, message: 'Only the recipient can confirm receipt.' });
    }

    request.status = 'COMPLETED';
    await request.save();

    const resource = await Resource.findById(request.resource._id);
    if (resource && resource.availableQuantity === 0) {
      resource.status = 'COMPLETED';
      await resource.save();
    }

    // Notify Provider
    const notif = await Notification.create({
      recipient: request.provider,
      type: 'RESOURCE_COMPLETED',
      title: 'Resource Delivered & Completed!',
      message: `Recipient has confirmed receipt of "${resource.title}". Thank you for sharing!`,
      relatedResource: resource._id,
      relatedRequest: request._id
    });
    emitToUser(request.provider.toString(), 'new_notification', notif);

    res.status(200).json({
      success: true,
      message: 'Resource receipt confirmed! Thank you.',
      data: request
    });
  } catch (error) {
    next(error);
  }
};
