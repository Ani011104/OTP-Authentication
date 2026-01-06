//utils/otp_generator.js
const crypto = require("crypto");

const generateOtp = () => {
    return crypto.randomInt(100000, 1000000).toString();
}

module.exports = generateOtp;

