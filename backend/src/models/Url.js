const mongoose = require('mongoose');
const shortid = require('shortid');
const urlSchema = new mongoose.Schema({
    originalUrl: { type: String, required: true },
    shortId: { type: String, unique: true, default: () => shortid.generate() },
    customAlias: { type: String, unique: true, sparse: true },
    clicks: { type: Number, default: 0 },
    active: { type: Boolean, default: true }
}, { timestamps: true });
urlSchema.virtual('shortUrl').get(function() { return process.env.BASE_URL + '/' + (this.customAlias || this.shortId); });
urlSchema.statics.findByCode = (c) => mongoose.findOne({ $or: [{shortId: c}, {customAlias: c}], active: true });
urlSchema.post('save', function(error, doc, next) { if (error.code === 11000) next(new Error('Alias already exists')); else next(error); });
module.exports = mongoose.model('Url', urlSchema);