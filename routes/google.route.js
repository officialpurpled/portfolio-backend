const express = require("express")
const passport = require('passport');
const jwt = require('jsonwebtoken');

const route = express.Router()

const failed = "unable to authenticate google account"
const success = "successfully authenticated by google"

route.get('/google',
  passport.authenticate('google', { scope: ['profile', 'email'], session: false })
);

route.get('/google/callback',
  passport.authenticate('google', { session: false, failureRedirect: `${process.env.FRONTEND_URL}/#status=${failed}` }), //to login page
  (req, res) => {
    const token = jwt.sign(
      {
        username: req.user.username,
        email: req.user.email
      },
      process.env.ACCESS_KEY,
      { expiresIn: '30m' }
    );

    res.redirect(`${process.env.FRONTEND_URL}/#status=${success}&tid=${token}`) //to login page with success
  }
);

module.exports = route