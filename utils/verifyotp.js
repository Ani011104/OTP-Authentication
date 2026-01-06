// utils/verifyotp.js
const hashOtp = require("../utils/hashotp");

const verifyOtp = (inputOtp, storedHash) => {
    const hashedInputOtp = hashOtp(inputOtp);
    return hashedInputOtp === storedHash;
};

module.exports = verifyOtp;
