import Resource from '../models/Resource.js';

export const createResource = async (req, res, next) => {
  try {
    const {
      title,
      category,
      subcategory,
      description,
      images,
      quantity,
      condition,
      listingType,
      price,
      location,
      pickupAvailable,
      deliveryAvailable,
      categoryDetails,
      availabilityEnd
    } = req.body;

    if (!title || !category || !subcategory || !description || quantity === undefined) {
      return res.status(400).json({
        success: false,
        message: 'Title, category, subcategory, description, and quantity are required.'
      });
    }

    const numPrice = Number(price) || 0;
    if (listingType === 'FREE' && numPrice !== 0) {
      return res.status(400).json({
        success: false,
        message: 'FREE resources must have a price of ₹0.'
      });
    }

    if (listingType === 'AFFORDABLE' && numPrice <= 0) {
      return res.status(400).json({
        success: false,
        message: 'AFFORDABLE resources must have a price greater than ₹0.'
      });
    }

    // Food expiry validation
    if (category === 'FOOD & GROCERIES' && categoryDetails?.expiryDate) {
      const expDate = new Date(categoryDetails.expiryDate);
      if (expDate < new Date()) {
        return res.status(400).json({
          success: false,
          message: 'Food expiry date cannot be in the past when creating a listing.'
        });
      }
    }

    const resourceLocation = location || {
      type: 'Point',
      coordinates: req.user?.location?.coordinates || [78.1460, 11.6643],
      address: req.user?.location?.address || 'Salem City',
      city: req.user?.location?.city || 'Salem',
      state: req.user?.location?.state || 'Tamil Nadu'
    };

    const newResource = await Resource.create({
      provider: req.user._id,
      title,
      category,
      subcategory,
      description,
      images: images || [],
      quantity: Number(quantity),
      availableQuantity: Number(quantity),
      condition: condition || 'GOOD',
      listingType: listingType || (numPrice === 0 ? 'FREE' : 'AFFORDABLE'),
      price: numPrice,
      location: resourceLocation,
      pickupAvailable: pickupAvailable !== undefined ? pickupAvailable : true,
      deliveryAvailable: deliveryAvailable !== undefined ? deliveryAvailable : true,
      categoryDetails: categoryDetails || {},
      availabilityEnd: availabilityEnd || null,
      status: 'AVAILABLE',
      verificationStatus: 'APPROVED'
    });

    const populated = await Resource.findById(newResource._id).populate('provider', 'name email phone location isVerified organizationDetails');

    res.status(201).json({
      success: true,
      message: 'Resource listed successfully!',
      data: populated
    });
  } catch (error) {
    next(error);
  }
};

export const getResources = async (req, res, next) => {
  try {
    const {
      search,
      category,
      subcategory,
      listingType,
      condition,
      minPrice,
      maxPrice,
      provider,
      sort,
      page = 1,
      limit = 12
    } = req.query;

    const filter = { status: { $in: ['AVAILABLE', 'RESERVED'] }, verificationStatus: 'APPROVED' };

    if (search) {
      filter.$or = [
        { title: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } },
        { category: { $regex: search, $options: 'i' } },
        { subcategory: { $regex: search, $options: 'i' } }
      ];
    }

    if (category) filter.category = category;
    if (subcategory) filter.subcategory = subcategory;
    if (listingType) filter.listingType = listingType;
    if (condition) filter.condition = condition;
    if (provider) filter.provider = provider;

    if (minPrice !== undefined || maxPrice !== undefined) {
      filter.price = {};
      if (minPrice !== undefined) filter.price.$gte = Number(minPrice);
      if (maxPrice !== undefined) filter.price.$lte = Number(maxPrice);
    }

    let sortOptions = { createdAt: -1 };
    if (sort === 'price_low') sortOptions = { price: 1 };
    if (sort === 'price_high') sortOptions = { price: -1 };
    if (sort === 'oldest') sortOptions = { createdAt: 1 };

    const pageNum = Math.max(1, parseInt(page));
    const limitNum = Math.max(1, parseInt(limit));
    const skip = (pageNum - 1) * limitNum;

    // Filter out expired food items automatically
    const now = new Date();

    const resources = await Resource.find(filter)
      .populate('provider', 'name email phone location isVerified organizationDetails')
      .sort(sortOptions)
      .skip(skip)
      .limit(limitNum);

    // Dynamic filtering for expired food
    const validResources = resources.filter(res => {
      if (res.category === 'FOOD & GROCERIES' && res.categoryDetails?.expiryDate) {
        return new Date(res.categoryDetails.expiryDate) > now;
      }
      return true;
    });

    const total = await Resource.countDocuments(filter);

    res.status(200).json({
      success: true,
      data: validResources,
      pagination: {
        page: pageNum,
        limit: limitNum,
        total,
        pages: Math.ceil(total / limitNum)
      }
    });
  } catch (error) {
    next(error);
  }
};

export const getResourceById = async (req, res, next) => {
  try {
    const resource = await Resource.findById(req.params.id)
      .populate('provider', 'name email phone location isVerified organizationDetails profileImage');

    if (!resource) {
      return res.status(404).json({ success: false, message: 'Resource not found.' });
    }

    res.status(200).json({ success: true, data: resource });
  } catch (error) {
    next(error);
  }
};

export const updateResource = async (req, res, next) => {
  try {
    const resource = await Resource.findById(req.params.id);
    if (!resource) {
      return res.status(404).json({ success: false, message: 'Resource not found.' });
    }

    if (resource.provider.toString() !== req.user._id.toString() && req.user.role !== 'ADMIN') {
      return res.status(403).json({ success: false, message: 'Not authorized to edit this resource.' });
    }

    Object.assign(resource, req.body);
    await resource.save();

    res.status(200).json({
      success: true,
      message: 'Resource updated successfully.',
      data: resource
    });
  } catch (error) {
    next(error);
  }
};

export const deleteResource = async (req, res, next) => {
  try {
    const resource = await Resource.findById(req.params.id);
    if (!resource) {
      return res.status(404).json({ success: false, message: 'Resource not found.' });
    }

    if (resource.provider.toString() !== req.user._id.toString() && req.user.role !== 'ADMIN') {
      return res.status(403).json({ success: false, message: 'Not authorized to delete this resource.' });
    }

    await resource.deleteOne();

    res.status(200).json({
      success: true,
      message: 'Resource removed successfully.'
    });
  } catch (error) {
    next(error);
  }
};

export const getNearbyResources = async (req, res, next) => {
  try {
    const { lat, lng, radiusKm = 20 } = req.query;

    const latitude = parseFloat(lat) || 11.6643;
    const longitude = parseFloat(lng) || 78.1460;
    const maxDistanceMeters = parseFloat(radiusKm) * 1000;

    const resources = await Resource.find({
      status: 'AVAILABLE',
      verificationStatus: 'APPROVED',
      location: {
        $near: {
          $geometry: { type: 'Point', coordinates: [longitude, latitude] },
          $maxDistance: maxDistanceMeters
        }
      }
    }).populate('provider', 'name email phone location isVerified organizationDetails');

    res.status(200).json({
      success: true,
      count: resources.length,
      data: resources
    });
  } catch (error) {
    // Fallback if 2dsphere index query fails or memory mongo handles differently
    const allResources = await Resource.find({ status: 'AVAILABLE' }).populate('provider', 'name email phone location isVerified organizationDetails');
    res.status(200).json({
      success: true,
      count: allResources.length,
      data: allResources
    });
  }
};
