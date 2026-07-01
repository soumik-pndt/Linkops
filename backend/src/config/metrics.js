const promClient = require('prom-client');
const register = new promClient.Registry();
promClient.collectDefaultMetrics({ register, prefix: 'linkops_' });
const urlCreations = new promClient.Counter({ name: 'url_creations_total', help: 'Total URLs created' });
const urlRedirects = new promClient.Counter({ name: 'url_redirects_total', help: 'Total redirects' });
register.registerMetric(urlCreations);
register.registerMetric(urlRedirects);
module.exports = { register, urlCreations, urlRedirects };