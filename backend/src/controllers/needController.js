import ResourceNeed from '../models/ResourceNeed.js';

export const createNeed = async (req, res, next) => {
  try {
    const { title, category, subcategory, description, quantityRequired, urgency, location, neededBefore } = req.body;

    if (!title || !category || !description || !quantityRequired) {
      return res.status(400).json({
        success: false,
        message: 'Title, category, description, and quantity required are mandatory.'
      });
    }

    const needLocation = location || {
      type: 'Point',
      coordinates: req.user.location?.coordinates || [78.1460, 11.6643],
      address: req.user.location?.address || 'NGO Office Salem',
      city: req.user.location?.city || 'Salem'
    };

    const need = await ResourceNeed.create({
      organization: req.user._id,
      title,
      category,
      subcategory: subcategory || '',
      description,
      quantityRequired: Number(quantityRequired),
      urgency: urgency || 'MEDIUM',
      location: needLocation,
      neededBefore: neededBefore || null,
      status: 'OPEN'
    });

    const populated = await ResourceNeed.findById(need._id).populate('organization', 'name email phone organizationDetails');

    res.status(201).json({
      success: true,
      message: 'Resource need posted successfully!',
      data: populated
    });
  } catch (error) {
    next(error);
  }
};

export const getNeeds = async (req, res, next) => {
  try {
    const { category, urgency, status, search } = req.query;

    const filter = {};
    if (category) filter.category = category;
    if (urgency) filter.urgency = urgency;
    if (status) filter.status = status;
    if (search) {
      filter.$or = [
        { title: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } }
      ];
    }

    const needs = await ResourceNeed.find(filter)
      .populate('organization', 'name email phone organizationDetails location')
      .sort({ createdAt: -1 });

    res.status(200).json({ success: true, data: needs });
  } catch (error) {
    next(error);
  }
};

export const getNeedById = async (req, res, next) => {
  try {
    const need = await ResourceNeed.findById(req.params.id)
      .populate('organization', 'name email phone organizationDetails location');

    if (!need) {
      return res.status(404).json({ success: false, message: 'Need post not found.' });
    }

    res.status(200).json({ success: true, data: need });
  } catch (error) {
    next(error);
  }
};

export const updateNeed = async (req, res, next) => {
  try {
    const need = await ResourceNeed.findById(req.params.id);
    if (!need) {
      return res.status(404).json({ success: false, message: 'Need post not found.' });
    }

    if (need.organization.toString() !== req.user._id.toString() && req.user.role !== 'ADMIN') {
      return res.status(403).json({ success: false, message: 'Unauthorized to update this need post.' });
    }

    Object.assign(need, req.body);
    await need.save();

    res.status(200).json({ success: true, message: 'Need post updated.', data: need });
  } catch (error) {
    next(error);
  }
};

export const deleteNeed = async (req, res, next) => {
  try {
    const need = await ResourceNeed.findById(req.params.id);
    if (!need) {
      return res.status(404).json({ success: false, message: 'Need post not found.' });
    }

    if (need.organization.toString() !== req.user._id.toString() && req.user.role !== 'ADMIN') {
      return res.status(403).json({ success: false, message: 'Unauthorized to delete this need post.' });
    }

    await need.deleteOne();
    res.status(200).json({ success: true, message: 'Need post deleted.' });
  } catch (error) {
    next(error);
  }
};
