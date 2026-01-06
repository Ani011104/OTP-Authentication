const axios = require('axios');
require('dotenv').config();

const whatsappSendOtp = async (phone, otp) => {
    try {
        const authKey = process.env.MSG91_AUTH_KEY;
        const integratedNumber = process.env.MSG91_INTEGRATED_NUMBER;
        const templateName = process.env.MSG91_TEMPLATE_NAME;
        const namespace = process.env.MSG91_TEMPLATE_NAMESPACE;

        const url = "https://control.msg91.com/api/v5/whatsapp/whatsapp-outbound-message/bulk/";

        const data = {
            "integrated_number": integratedNumber,
            "content_type": "template",
            "payload": {
                "messaging_product": "whatsapp",
                "type": "template",
                "template": {
                    "name": templateName,
                    "language": {
                        "code": "en",
                        "policy": "deterministic"
                    },
                    "namespace": namespace,
                    "to_and_components": [
                        {
                            "to": [
                                phone
                            ],
                            "components": {
                                "body_1": {
                                    "type": "text",
                                    "value": otp
                                },
                                "button_1": {
                                    "subtype": "url",
                                    "type": "text",
                                    "value": otp
                                }
                            }
                        }
                    ]
                }
            }
        };

        const config = {
            headers: {
                'accept': 'application/json',
                'authkey': authKey,
                'content-type': 'application/json'
            }
        };

        const response = await axios.post(url, data, config);
        console.log("Msg91 Response:", response.data);
        return response.data;

    } catch (error) {
        console.error("Error sending WhatsApp OTP:", error.response ? error.response.data : error.message);
        throw new Error("Failed to send OTP via WhatsApp");
    }
};

module.exports = whatsappSendOtp;
