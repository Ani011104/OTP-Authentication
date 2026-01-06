# WhatsApp OTP Authentication API

This is a backend service for Phone Authentication (Signup/Login) using **WhatsApp OTP** via **Msg91**.

## Tech Stack
- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MongoDB
- **OTP Provider**: Msg91 (WhatsApp)

## Setup

1.  **Clone & Install**
    ```bash
    git clone <repo_url>
    npm install
    ```

2.  **Environment Variables**
    Create a `.env` file in the root:
    ```env
    MONGO_URI=your_mongodb_connection_string
    PORT=3000
    JWT_SECRET=your_secret_key
    
    # Msg91 Credentials
    MSG91_AUTH_KEY=your_auth_key
    MSG91_INTEGRATED_NUMBER=your_integrated_number
    MSG91_TEMPLATE_NAME=your_template_name
    MSG91_TEMPLATE_NAMESPACE=your_template_namespace
    ```

## API Endpoints

### 1. Signup
- **Send OTP**: `POST /api/auth/signup/send-otp`
    - Body: `{ "phone": "91XXXXXXXXXX" }`
- **Verify OTP**: `POST /api/auth/signup/verify-otp`
    - Body: `{ "phone": "91XXXXXXXXXX", "otp": "123456" }`

### 2. Login
- **Send OTP**: `POST /api/auth/login/send-otp`
    - Body: `{ "phone": "91XXXXXXXXXX" }`
- **Verify OTP**: `POST /api/auth/login/verify-otp`
    - Body: `{ "phone": "91XXXXXXXXXX", "otp": "123456" }`

## Notes
- Phone numbers **must** start with `91` followed by the 10-digit number.
- OTPs expire in 10 minutes.
- OTPs are one-time use only (deleted after verification).
