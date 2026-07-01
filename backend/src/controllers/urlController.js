const Url = require('../models/Url');
const validUrl = require('valid-url');
const shortid = require('shortid');
const { urlCreations, urlRedirects } = require('../config/metrics');

exports.create = async (req, res, next) => {
    try {
        let { originalUrl, customAlias } = req.body;
        if (!validUrl.isUri(originalUrl)) return res.status(400).json({ success: false, message: 'Invalid URL' });
        if (!originalUrl.startsWith('http')) originalUrl = 'https://' + originalUrl;
        
        let url, attempts = 0;
        while(attempts < 3) {
            try { url = await Url.create({ originalUrl, customAlias: customAlias || null }); break; }
            catch(e) { if(e.message.includes('already exists') && attempts < 2) { customAlias = shortid.generate(); attempts++; } else throw e; }
        }
        urlCreations.inc();
        res.status(201).json({ success: true, data: url });
    } catch(e) { next(e); }
};

exports.redirect = async (req, res, next) => {
    try {
        const url = await Url.findByCode(req.params.code);
        if (!url) return res.status(404).send('URL Not Found');
        url.clicks++;
        await url.save();
        urlRedirects.inc();
        res.redirect(301, url.originalUrl);
    } catch(e) { next(e); }
};

exports.list = async (req, res, next) => {
    try {
        const urls = await Url.find({active: true}).sort({createdAt: -1}).limit(50);
        res.json({ success: true, data: urls });
    } catch(e) { next(e); }
};

exports.delete = async (req, res, next) => {
    try {
        await Url.findByIdAndDelete(req.params.id);
        res.json({ success: true, message: 'Deleted' });
    } catch(e) { next(e); }
};