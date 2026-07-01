const express = require('express');
const helmet = require('helmet');
const cors = require('cors');
const mongoSanitize = require('express-mongo-sanitize');
const hpp = require('hpp');
const database = require('./config/database');
const logger = require('./config/logger');
const routes = require('./routes');

const app = express();
app.use(helmet({ contentSecurityPolicy: false }));
app.use(cors());
app.use(express.json({ limit: '10kb' }));
app.use(mongoSanitize());
app.use(hpp());
app.use(routes);

app.use((err, req, res, next) => {
    logger.error(err.message);
    res.status(err.statusCode || 500).json({ success: false, message: err.message || 'Server Error' });
});

const start = async () => {
    await database.connect();
    app.listen(3000, '0.0.0.0', () => logger.info('LinkOps API running on port 3000'));
};
process.on('SIGTERM', async () => { logger.info('Shutting down...'); await database.disconnect(); process.exit(0); });
start();