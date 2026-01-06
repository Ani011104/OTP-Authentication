//controllers/auth_controllers.js
const Otp = require("../models/otp");
const User = require("../models/user");
const generateOtp = require("../utils/generateotp");
const hashOtp = require("../utils/hashotp");
const verifyOtp = require("../utils/verifyotp");
const whatsappSendOtp = require("../services/whatsappOtpService")
const phonevalidate = require("../utils/validatephone")
const generateJWT = require("../utils/generatejwt");

exports.signup_sendotp = async (req, res) => {
    try {
        const { phone } = req.body;
        const isvalid = phonevalidate(phone);
        //check if the phone number is valid
        if (isvalid.error) {
            return res.status(400).json({ message: isvalid.error.details[0].message });
        }
        //immediately check if the phone number is already registered
        const user = await User.findOne({ phone });
        if (user) {
            return res.status(400).json({ message: "Phone number already registered" });
        }
        //generate otp
        const otp = generateOtp();
        //send the otp using whatsapp services
        await whatsappSendOtp(phone, otp); // ----------- not ready yet we need the credentials
        //hash the otp
        const otpHashed = hashOtp(otp);
        //store the otp in the database EDGE CASE , making sure only one active otp exists
        const otpdata = await Otp.findOneAndUpdate(
            { phone },
            {
                phone,
                otpHashed,
                expiresAt: new Date(Date.now() + 10 * 60 * 1000)
            },
            { upsert: true, new: true, setDefaultsOnInsert: true }
        );
        //return success response
        return res.status(200).json({ message: "OTP sent successfully" });


    } catch (error) {
        console.log(error);
        res.status(500).json({ message: "Internal Server Error" });
    }

};

exports.signup_verifyotp = async (req, res) => {
    try {
        const { phone, otp } = req.body;
        const isvalid = phonevalidate(phone);
        //check if the phone number is valid
        if (isvalid.error) {
            return res.status(400).json({ message: isvalid.error.details[0].message });
        }
        //no need to check if use exists beacuse thats aleady done in the prev called api
        //check if otp model is saved for the given phone number
        const storedotpdata = await Otp.findOne({ phone });
        if (!storedotpdata) {
            return res.status(400).json({ message: "Invalid OTP" });
        }
        //check if otp is valid , we need to check 2 paramters 1. otp 2. expireAt
        //first verify the otp
        const storedhashedotp = storedotpdata.otpHashed;
        const isvalidotp = verifyOtp(otp, storedhashedotp);
        if (!isvalidotp) {
            return res.status(400).json({ message: "Invalid OTP" });
        }
        //second verify the expireAt
        //otp expires in 30mins of the created time 
        const isvalidexpiry = storedotpdata.expiresAt > Date.now();
        if (!isvalidexpiry) {
            return res.status(400).json({ message: "Invalid OTP" });
        }
        //if otp is valid then create a new user
        //if otp is valid then create a new user
        const user = await User.create({ phone, isVerified: true });
        // Delete OTP after successful verification to prevent replay
        await Otp.deleteOne({ phone });

        const token = generateJWT(user); // Generate token for signup too for better UX
        return res.status(201).json({ message: "User created successfully", token });

    } catch (error) {
        console.log(error);
        res.status(500).json({ message: "Internal Server Error" });
    }

};

exports.login_sendotp = async (req, res) => {
    try {
        const { phone } = req.body;
        const isvalid = phonevalidate(phone);
        //check if the phone number is valid
        if (isvalid.error) {
            return res.status(400).json({ message: isvalid.error.details[0].message });
        }
        //immediately check if the phone number is already registered
        const user = await User.findOne({ phone });
        if (!user) {
            return res.status(400).json({ message: "Invalid Phone Number" });
        }
        //generate otp
        const otp = generateOtp();
        //send the otp using whatsapp services
        await whatsappSendOtp(phone, otp); // ----------- not ready yet we need the credentials
        //hash the otp
        const otpHashed = hashOtp(otp);
        //store the otp in the database EDGE CASE , making sure only one active otp exists
        const otpdata = await Otp.findOneAndUpdate(
            { phone },
            {
                phone,
                otpHashed,
                expiresAt: new Date(Date.now() + 10 * 60 * 1000)
            },
            { upsert: true, new: true, setDefaultsOnInsert: true }
        );
        //return success response
        return res.status(200).json({ message: "OTP sent successfully" });

    } catch (error) {
        console.log(error);
        res.status(500).json({ message: "Internal Server Error" });
    }

};

exports.login_verifyotp = async (req, res) => {
    try {
        const { phone, otp } = req.body;
        const isvalid = phonevalidate(phone);
        //check if the phone number is valid
        if (isvalid.error) {
            return res.status(400).json({ message: isvalid.error.details[0].message });
        }
        //no need to check if use exists beacuse thats aleady done in the prev called api
        //check if otp model is saved for the given phone number
        const storedotpdata = await Otp.findOne({ phone });
        if (!storedotpdata) {
            return res.status(400).json({ message: "Invalid OTP" });
        }
        //check if otp is valid , we need to check 2 paramters 1. otp 2. expireAt
        //first verify the otp
        const storedhashedotp = storedotpdata.otpHashed;
        const isvalidotp = verifyOtp(otp, storedhashedotp);
        if (!isvalidotp) {
            return res.status(400).json({ message: "Invalid OTP" });
        }
        //second verify the expireAt
        //otp expires in 30mins of the created time 
        const isvalidexpiry = storedotpdata.expiresAt > Date.now();
        if (!isvalidexpiry) {
            return res.status(400).json({ message: "Invalid OTP" });
        }
        //otp is valid so we send generate and send jwt
        const user = await User.findOneAndUpdate({ phone }, { isVerified: true }, { new: true });

        // Delete OTP after successful verification to prevent replay
        await Otp.deleteOne({ phone });

        const token = generateJWT(user);
        return res.status(200).json({ message: "Login successful", token });


    } catch (error) {
        console.log(error);
        res.status(500).json({ message: "Internal Server Error" });
    }

};
