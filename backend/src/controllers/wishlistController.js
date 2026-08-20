import Wishlist from '../models/Wishlist.js';

export const getWishlist = async (req, res, next) => {
  try {
    let wishlist = await Wishlist.findOne({ user: req.user._id })
      .populate({
        path: 'resources',
        populate: { path: 'provider', select: 'name email phone location isVerified' }
      });

    if (!wishlist) {
      wishlist = await Wishlist.create({ user: req.user._id, resources: [] });
    }

    res.status(200).json({ success: true, data: wishlist.resources });
  } catch (error) {
    next(error);
  }
};

export const addToWishlist = async (req, res, next) => {
  try {
    const { resourceId } = req.params;
    let wishlist = await Wishlist.findOne({ user: req.user._id });

    if (!wishlist) {
      wishlist = await Wishlist.create({ user: req.user._id, resources: [resourceId] });
    } else {
      if (!wishlist.resources.includes(resourceId)) {
        wishlist.resources.push(resourceId);
        await wishlist.save();
      }
    }

    res.status(200).json({ success: true, message: 'Added to wishlist!', data: wishlist.resources });
  } catch (error) {
    next(error);
  }
};

export const removeFromWishlist = async (req, res, next) => {
  try {
    const { resourceId } = req.params;
    let wishlist = await Wishlist.findOne({ user: req.user._id });

    if (wishlist) {
      wishlist.resources = wishlist.resources.filter(id => id.toString() !== resourceId);
      await wishlist.save();
    }

    res.status(200).json({ success: true, message: 'Removed from wishlist.', data: wishlist ? wishlist.resources : [] });
  } catch (error) {
    next(error);
  }
};
