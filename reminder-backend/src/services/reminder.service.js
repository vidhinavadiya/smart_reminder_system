const { Reminder, User } = require('../config/models');
const moment = require('moment-timezone');
const sendEmail = require('../utils/notification_email.util');
const sendPush = require('../utils/push-notification.util');

class ReminderService {
    constructor() {
        this.reminder = Reminder;
        this.user = User;
    }
    //create reminder
    createReminder = async (data, userId) => {
        const reminder = await this.reminder.create({
            ...data,
            userId
        });
        return reminder;
    };
    //get pending reminder
    getPendingReminders = async () => {
        return await this.reminder.findAll({
            where: { 
                status: 'pending'
            }
        });
    };
    //mark as done
    markAsDone = async (id) => {
        return await this.reminder.update({
            status: 'done'
        }, {
            where: {id}
        });
    };
    //handle reminder
    handleReminder = async (reminder) => {
        const user = await this.user.findByPk(reminder.userId);
        //PUSH NOTIFICATION
        if (user.fcmToken) {
            await sendPush(
                user.fcmToken,
                "Reminder 🔔",
                reminder.title
            );
        }
        //send email
        await sendEmail(
            user.email,
            'reminder alert',
            `reminder: ${reminder.title}`
        );
        console.log(`email send to ${ user.email }`);
        //auto reschedule
        if (reminder.repeatType === "daily") {
            reminder.scheduledTime = moment(reminder.scheduledTime).add(1, "day");
            reminder.status = "pending";
        } else if (reminder.repeatType === "weekly") {
            reminder.scheduledTime = moment(reminder.scheduledTime).add(7, "days");
            reminder.status = "pending";
        } else {
            reminder.status = "done";
        }
        await reminder.save();
    };
    //mark as missed
    markAsMissed = async (reminder) => {
        reminder.status = "missed";
        reminder.isMissed = true;
        await reminder.save();
    };
};

module.exports = ReminderService;