//routes/auth.js
const router = require('express').Router();
const {
    signup_sendotp,
    signup_verifyotp,
    login_sendotp,
    login_verifyotp,
    //   admin_login
} = require('../controllers/authcontrollers');

//http://localhost:4000/api/auth

router.post('/signup/send-otp', signup_sendotp);
router.post('/signup/verify-otp', signup_verifyotp);
router.post('/login/send-otp', login_sendotp);
router.post('/login/verify-otp', login_verifyotp);
// router.post('/admin/login', admin_login);

module.exports = router;
