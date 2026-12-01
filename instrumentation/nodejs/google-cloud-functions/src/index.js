const functions = require('@google-cloud/functions-framework');
const logger = require('pino')()
const opentelemetry = require('@opentelemetry/api');

const tracer = opentelemetry.trace.getTracer('google-cloud-function-nodejs-opentelemetry-example', '0.1.0');

// Escape HTML special characters so user input can't be interpreted as markup
const escapeHtml = (value) =>
    String(value)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');

functions.http('helloHttp', (req, res) => {

    tracer.startActiveSpan('google-cloud-function-nodejs-http-trigger', (span) => {
        logger.info(`helloHttp handler was invoked`);
        const name = escapeHtml(req.query.name || (req.body && req.body.name) || 'World');
        // Respond as plain text so browsers never render the response as HTML
        res.type('text/plain').send(`Hello ${name}!`);
        span.end();
    });

});
