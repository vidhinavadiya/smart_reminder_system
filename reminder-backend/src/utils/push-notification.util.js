const admin = require('../config/config/firebase');

const sendPushNotification = async (token, title, body) => {
    try {
        const message = {
            token: token,
            notification: {
                title,
                body
            }
        };
        const response = await admin.messaging().send(message);
        console.log("Push sent:", response);
    } catch (error) {
        console.error("Push error:", error.message);
    }
};

module.exports = sendPushNotification;