//models/otp.js
const mongoose = require("mongoose");

const otpSchema = mongoose.Schema({
    phone: {
        type: String,
        required: true,
        unique: true,
        validate: {
            validator: function (v) {
                return /^[6-9]\d{9}$/.test(v);
            },
            message: props => `${props.value} is not a valid Indian phone number!`
        }
    },
    otpHashed: {
        type: String,
        required: true
    },
    expiresAt: {
        type: Date,
        required: true
    }
})

const Otp = mongoose.model("Otp", otpSchema);
module.exports = Otp;
