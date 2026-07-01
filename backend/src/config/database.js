const mongoose = require('mongoose');
const logger = require('./logger');
class Database {
    constructor() { this.isConnected = false; }
    async connect() {
        if (this.isConnected) return;
        try {
            await mongoose.connect(process.env.MONGODB_URI, { maxPoolSize: 10, retryWrites: true, w: 'majority' });
            this.isConnected = true;
            logger.info('✓ MongoDB connected');
        } catch (e) { logger.error('DB Connection Failed: ' + e.message); throw e; }
    }
    async disconnect() { await mongoose.disconnect(); this.isConnected = false; }
    getStatus() { return { connected: this.isConnected }; }
}
module.exports = new Database();