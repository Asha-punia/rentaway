const express = require("express");
const router = express.Router({mergeParams: true});
const wrapAsync = require("../utils/wrapAsync.js");
const {validateReview, isLoggedIn, isReviewAuthor} = require("../middleware");
const reviewController = require("../controllers/reviews.js");


//Reviews
//Post review route
router.post("/", validateReview, isLoggedIn, wrapAsync(reviewController.createReview));
//Delete review route
router.delete("/:reviewId",isLoggedIn, isReviewAuthor, reviewController.destroyReview);

module.exports = router;