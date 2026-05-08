const ReminderService = require('../services/reminder.service');
const { Reminder } = require('../config/models');

class ReminderController {
    constructor() {
        this.reminderService = new ReminderService();
        this.reminder = Reminder;
    }
    //create reminder
    create = async (req, res) => {
        try {
            const reminder = await this.reminderService.createReminder(
                req.body,
                req.user.id
            );
            res.status(201).json({
                success: true,
                message: 'reminder created',
                data: reminder
            });
        } catch (error) {
            res.status(500).json({
                success: false,
                message: error.message
            });
        };
    };
    //auto reschedule
    autoReschedule = async (req, res) => {
        try {
            const { id, newTime } = req.body;
            const reminder = await this.reminder.findByPk(id);
            if (!reminder) {
                return res.status(404).json({
                    success: false,
                    message: "Reminder not found"
                });
            }
            reminder.scheduledTime = newTime;
            reminder.status = "pending";
            await reminder.save();
            res.status(200).json({
                success: true,
                message: 'reminder rescheduled',
                data: reminder
            });
        } catch (error) {
            res.status(500).json({
                success: false,
                message: error.message
            });
        };
    };
};

module.exports = ReminderController;