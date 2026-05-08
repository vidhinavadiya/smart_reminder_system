const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const morgan = require('morgan');
const logger = require('./src/utils/logger.util');
const startReminderJobs = require('./src/jobs/reminder.job');
const limiter = require('./src/middlewares/rateLimit.middleware');
const { requestLogger, errorHandler } = require('./src/middlewares/logger.middleware');

const { connectDB } = require('./src/config/config/database');
const userRoutes = require('./src/routes/user.route');
const remindeRoutes = require('./src/routes/reminder.route');

dotenv.config();

const app = express();

// middlewares
app.use(cors());
app.use(express.json());
app.use(morgan('dev'));
app.use(limiter);
app.use(requestLogger);

app.use('/api/users', userRoutes);
app.use('/api/reminders', remindeRoutes);

app.use(errorHandler);
// test route
app.get('/', (req, res) => {
    res.send('Smart Reminder System Running...');
});
logger.info("Server started...");
//db connect
connectDB();
//cron job start
startReminderJobs.startReminderJob();
// server start
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});