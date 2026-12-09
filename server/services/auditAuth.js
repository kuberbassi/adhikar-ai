const { timingSafeEqual } = require('node:crypto');

// Audit records contain sensitive case information. Fail closed unless an
// operator has configured a bearer token; never expose it to the browser.
module.exports = function requireAuditToken(req, res, next) {
    const configured = process.env.AUDIT_ACCESS_TOKEN;
    if (!configured || !configured.trim()) {
        return res.status(503).json({ error: 'Audit access is not configured' });
    }

    const match = /^Bearer ([^\s]+)$/i.exec(req.get('authorization') || '');
    const expected = Buffer.from(configured, 'utf8');
    const provided = Buffer.from(match?.[1] || '', 'utf8');
    if (!match || expected.length !== provided.length || !timingSafeEqual(expected, provided)) {
        return res.status(401).json({ error: 'Unauthorized' });
    }
    return next();
};
