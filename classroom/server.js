const express = require("express");
const app = express();
const session = require("express-session");
const flash = require("connect-flash");
const path = require("path");

 
const sessionOptions = {
    secret: "mySecretSessionId",
    resave: false,
    saveUninitialized: true
};
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.use(session(sessionOptions));
app.use(flash());

app.get("/register", (req, res) => {
    let {name = "anonymous"} = req.query;
    req.session.name = name;
    if(name === "anonymous"){
        req.flash("error", "User not registered!");
    }else{
        req.flash("success", "User registered successfully!");
    }
    res.redirect("/hi");
});
app.get("/hi", (req, res) => {
    res.locals.successMsg = req.flash("success");
    res.locals.errorMsg = req.flash("error");
    res.render("page.ejs",{name: req.session.name});
});

// app.get("/reqcount", (req, res) => {
//     if(req.session.count) {
//         req.session.count++;
//     }else{
//         req.session.count = 1;
//     }
//     res.send(`You sent a request ${req.session.count} times!`);
// });

app.listen(3000, () => {
    console.log("Server is listening on port : 3000");
});