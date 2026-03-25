const Review = require('../models/Review');

// @desc    Create new review
// @route   POST /api/reviews
// @access  Private
exports.createReview = async (req, res) => {
    try {
        const { destination, rating, comment } = req.body;

        const review = await Review.create({
            user: req.user.id,
            destination,
            rating,
            comment
        });

        res.status(201).json(review);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// @desc    Get reviews for a destination
// @route   GET /api/reviews/:destinationId
// @access  Public
exports.getReviews = async (req, res) => {
    try {
        const reviews = await Review.find({ destination: req.params.destinationId }).populate('user', 'name');
        res.status(200).json(reviews);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
