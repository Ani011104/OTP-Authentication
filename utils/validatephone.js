//utils/validatephone.js
const Joi = require('joi');

const validatePhone = (phone) => {
    const phoneSchema = Joi.string().pattern(/^91[6-9]\d{9}$/).required().messages({
        "string.pattern.base": "Phone number must start with 91 and be a valid Indian number."
    });
    return phoneSchema.validate(phone);
};

module.exports = validatePhone;