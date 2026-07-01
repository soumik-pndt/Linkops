const express = require('express');
const router = express.Router();
const { register } = require('../config/metrics');
const ctrl = require('../controllers/urlController');
const rateLimit = require('express-rate-limit');

router.get('/health', (req, res) => res.json({ status: 'healthy', uptime: process.uptime() }));
router.get('/ready', async (req, res) => { const db = require('../config/database').getStatus(); res.status(db.connected ? 200 : 503).json(db); });
router.get('/metrics', async (req, res) => { res.set('Content-Type', register.contentType); res.end(await register.metrics()); });

router.post('/api/urls', rateLimit({ windowMs: 60000, max: 20 }), ctrl.create);
router.get('/api/urls', ctrl.list);
router.delete('/api/urls/:id', ctrl.delete);
router.get('/:code', ctrl.redirect);

module.exports = router;