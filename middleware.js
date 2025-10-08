const Listing = require("./models/listing.js");
const Review = require("./models/review.js");
const ExpressError = require("./utils/ExpressError.js");
const {listingSchema, reviewSchema} = require("./schema.js");

const isLoggedIn = (req, res, next) => {
    if(!req.isAuthenticated()) {
        req.session.redirectUrl = req.originalUrl;
        req.flash("error", "You must be logged in!");
        return res.redirect("/login");
    }
    next();
}

const saveRedirectUrl = (req, res, next) => {
    if(req.session.redirectUrl) {
        res.locals.redirectUrl = req.session.redirectUrl;
    }
    next();
}

const isOwner = async(req, res, next) => {
    let { id } = req.params;
    let listing = await Listing.findById(id);
    console.log(listing);
    if(!listing.owner.equals(res.locals.currUser._id)) {
        req.flash("error", "You aren't the owner of this listing!");
        return res.redirect(`/listings/${id}`);
    }
    next();
}
//server-side validation
const validateListing = (req, res, next) => {
    console.log(req.body);
    let result = listingSchema.validate(req.body);
    if(result.error) {
        throw new ExpressError(400, result.error);
    }else{
        next();
    }
};
const validateReview = (req, res, next) => {
    console.log(req.body);
    let {error} = reviewSchema.validate(req.body);
    if(error) {
        throw new ExpressError(400, result.error);
    }else {
        next();
    }
};
const isReviewAuthor = async(req, res, next) => {
    let { id , reviewId } = req.params;
    let review = await Review.findById(reviewId);
    console.log(review);
    if(!review.author.equals(res.locals.currUser._id)) {
        req.flash("error", "You aren't the author of this review!");
        return res.redirect(`/listings/${id}`);
    }
    next();
}
module.exports = {
    isLoggedIn,
    saveRedirectUrl,
    isOwner,
    validateListing,
    validateReview,
    isReviewAuthor,
};