//models/otp.js
const mongoose = require("mongoose");

const otpSchema = mongoose.Schema({
    phone: {
        type: String,
        required: true,
        unique: true,
        validate: {
            validator: function (v) {
                return /^91[6-9]\d{9}$/.test(v);
            },
            message: props => `${props.value} is not a valid phone number! Must start with 91.`
        }
    },
    otpHashed: {
        type: String,
        required: true
    },
    expiresAt: {
        type: Date,
        required: true,
        index: { expires: 0 } // Document deletes when expiresAt is reached
    }
})

const Otp = mongoose.model("Otp", otpSchema);
module.exports = Otp;
