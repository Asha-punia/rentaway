const User = require("../models/user.js");

module.exports.signup = async(req, res) => {
    try{
        let {username, email, password} = req.body;
        let newUser = new User({
            email: email,
            username: username,
        });
        let registeredUser = await User.register(newUser, password);
        req.login(registeredUser, (err) => {
            if(err) {
                return next(err);
            }
            req.flash("success", "Welcome to Wanderlust!");
            res.redirect("/listings");
        });
    }catch(err) {
        req.flash("error", err.message);
        res.redirect("/signup");
    }
}
module.exports.renderSignupForm = (req, res) => {
    res.render("users/signup.ejs");
}
module.exports.login = (req, res) => {
    req.flash("success", "Welcome back to Wanderlust!");
    res.redirect(res.locals.redirectUrl || "/listings");
}
module.exports.renderLoginForm = (req, res) => {
    res.render("users/login.ejs");
}
module.exports.logout = (req, res, next) => {
    req.logout((err) => {
        if(err) {
            return next(err);
        }
        req.flash("success", "You're logged out!");
        res.redirect("/listings");
    });
}
