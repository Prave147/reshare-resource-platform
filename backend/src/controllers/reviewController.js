import Review from '../models/Review.js';

export const createReview = async (req, res, next) => {
  try {
    const { revieweeId, resourceId, requestId, deliveryTaskId, rating, comment } = req.body;

    if (!revieweeId || !rating) {
      return res.status(400).json({ success: false, message: 'Reviewee ID and rating are required.' });
    }

    const review = await Review.create({
      reviewer: req.user._id,
      reviewee: revieweeId,
      resource: resourceId || null,
      request: requestId || null,
      deliveryTask: deliveryTaskId || null,
      rating: Number(rating),
      comment: comment || ''
    });

    res.status(201).json({ success: true, message: 'Review submitted. Thank you!', data: review });
  } catch (error) {
    next(error);
  }
};

export const getResourceReviews = async (req, res, next) => {
  try {
    const reviews = await Review.find({ resource: req.params.resourceId })
      .populate('reviewer', 'name profileImage')
      .sort({ createdAt: -1 });

    res.status(200).json({ success: true, data: reviews });
  } catch (error) {
    next(error);
  }
};
