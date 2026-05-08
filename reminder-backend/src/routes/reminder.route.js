const express = require('express');
const router = express.Router();
const ReminderController = require('../controllers/reminder.controller');
const reminderController = new ReminderController();
const AuthMiddleware = require('../middlewares/auth.middleware');

router.post(
    '/create',
    AuthMiddleware,
    reminderController.create
);  

router.post(
    '/reschedule', 
    AuthMiddleware, 
    reminderController.autoReschedule
);

module.exports = router;

