// const cron = require('node-cron');
// const moment = require('moment-timezone');
// const ReminderService = require('../services/reminder.service');

// class startReminderJobs {
//     constructor() {
//         this.reminderService = new ReminderService();
//     }

//     startReminderJob = async () => {
//         //har 1-1 minute check
//         cron.schedule('* * * * *', async() => {
//             console.log('checking reminders.....');

//             const reminders = await this.reminderService.getPendingReminders();
//             for (let reminder of reminders) {
//                 const now = moment().tz(reminder.timezone);
//                 const scheduled = moment(reminder.scheduledTime).tz(reminder.timezone);
                
//                 if (now.isSameOrAfter(scheduled)) {
//                     console.log(`reminder triggered:${ reminder.title }`);
//                     await this.reminderService.markAsDone(reminder.id);
//                 };
//             };
//         });
//     };
// }

// module.exports = new startReminderJobs();


const cron = require('node-cron');
const moment = require('moment-timezone');
const { Reminder } = require('../config/models');
const ReminderService = require('../services/reminder.service');

class startReminderJobs {
    constructor() {
        this.reminderService = new ReminderService();
        this.reminder = Reminder;
    }

    startReminderJob = async () => {
        //every minute
        cron.schedule('* * * * *', async() => {
            console.log('checking reminders.....');

            const reminders = await this.reminder.findAll({
                where: { status: "pending"}
            });

            // for (let reminder of reminders) {
            //     const now = moment().tz(reminder.timezone);
            //     const scheduled = moment(reminder.scheduledTime).tz(reminder.timezone);
            //     //missed - 5 min se jayada late
            //     const diff = now.diff(scheduled, "minutes");
            //     if (diff > 5 && reminder.status === "pending") {
            //         console.log(`missed: ${reminder.title}`);
            //         await this.reminderService.markAsMissed(reminder);
            //     }
            //     //trigger
            //     if (now.isSameOrAfter(scheduled)) {
            //         console.log(`reminder triggered:${ reminder.title }`);
            //         await this.reminderService.handleReminder(reminder);
            //     };
            // };
            for (let reminder of reminders) {
                const now = moment().tz(reminder.timezone);
                const scheduled = moment(reminder.scheduledTime).tz(reminder.timezone);

                const diff = now.diff(scheduled, "minutes");

                // future reminder
                if (diff < 0) {
                    continue;
                }

                // missed reminder
                if (diff > 5) {
                    console.log(`missed: ${reminder.title}`);
                    await this.reminderService.markAsMissed(reminder);
                    continue; // VERY IMPORTANT
                }

                // trigger only once
                console.log(`reminder triggered: ${reminder.title}`);
                await this.reminderService.handleReminder(reminder);
            };
        });
    };
};

module.exports = new startReminderJobs();
