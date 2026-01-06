//models/user.js
const mongoose = require('mongoose');

const userSchema = mongoose.Schema({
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
    username: {
        type: String,
        unique: true,
        sparse: true,
        minlength: 3,
        maxlength: 20
    },
    email: {
        type: String,
        unique: true,
        sparse: true,
        validate: {
            validator: function (v) {
                return /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(v);
            },
            message: props => `${props.value} is not a valid email address!`
        }
    },
    password: {
        type: String,
        minlength: 6
    },
    role: {
        type: String,
        enum: ['user', 'admin'],
        default: 'user'
    },
    createdAt: {
        type: Date,
        default: Date.now

    },
    isPhoneVerified: {
        type: Boolean,
        default: false
    }


})

const User = mongoose.model('User', userSchema);
module.exports = User;
