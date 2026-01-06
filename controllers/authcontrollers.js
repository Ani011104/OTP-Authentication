const User = require("../models/user");
const { verifyFirebaseToken } = require("../services/whatsappOtpService");
const phonevalidate = require("../utils/validatephone");
const generateJWT = require("../utils/generatejwt");

// Note: In Firebase Auth, the OTP is sent by the client.
// The backend only verifies the resulting IdToken.

exports.signup_verifyotp = async (req, res) => {
    try {
        const { idToken } = req.body;

        if (!idToken) {
            return res.status(400).json({ message: "ID Token is required" });
        }

        // Verify the token with Firebase Admin
        const decodedToken = await verifyFirebaseToken(idToken);
        const { phone_number: phone } = decodedToken;

        if (!phone) {
            return res.status(400).json({ message: "Invalid token: Phone number not found" });
        }

        const isvalid = phonevalidate(phone);
        if (isvalid.error) {
            return res.status(400).json({ message: "Firebase returned an invalid phone format" });
        }

        // Check if user already exists
        let user = await User.findOne({ phone });
        if (user) {
            return res.status(400).json({ message: "User already registered" });
        }

        // Create new user
        user = await User.create({ phone, isVerified: true });

        const token = generateJWT(user);
        return res.status(201).json({ message: "User created successfully", token });

    } catch (error) {
        console.error("Signup verification error:", error);
        res.status(401).json({ message: error.message || "Authentication failed" });
    }
};

exports.login_verifyotp = async (req, res) => {
    try {
        const { idToken } = req.body;

        if (!idToken) {
            return res.status(400).json({ message: "ID Token is required" });
        }

        // Verify the token with Firebase Admin
        const decodedToken = await verifyFirebaseToken(idToken);
        const { phone_number: phone } = decodedToken;

        if (!phone) {
            return res.status(400).json({ message: "Invalid token: Phone number not found" });
        }

        // Check if user exists
        const user = await User.findOne({ phone });
        if (!user) {
            return res.status(404).json({ message: "User not found. Please sign up first." });
        }

        // Update verification status if needed
        if (!user.isVerified) {
            user.isVerified = true;
            await user.save();
        }

        const token = generateJWT(user);
        return res.status(200).json({ message: "Login successful", token });

    } catch (error) {
        console.error("Login verification error:", error);
        res.status(401).json({ message: error.message || "Authentication failed" });
    }
};
