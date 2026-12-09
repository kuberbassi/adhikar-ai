const test = require('node:test');
const assert = require('node:assert/strict');

// Isolate the endpoint from Firebase; the route must not read a record until
// the request is authenticated.
let reads = 0;
const firebasePath = require.resolve('../services/firebase');
require.cache[firebasePath] = {
    id: firebasePath, filename: firebasePath, loaded: true,
    exports: {
        checkConnection: async () => false,
        logActivity: async () => {},
        getCaseRecord: async () => { reads++; return { caseDetails: 'private' }; },
        getLegalDatabase: async () => null,
        setLegalDatabase: async () => false,
        saveCaseRecord: async () => null,
        updateCaseRecord: async () => null,
        checkNoticeLimit: async () => ({ allowed: true }),
        incrementNoticeCount: async () => {},
    },
};
const app = require('../server');

test('audit access fails closed and requires the configured bearer token', async (t) => {
    const previous = process.env.AUDIT_ACCESS_TOKEN;
    delete process.env.AUDIT_ACCESS_TOKEN;
    const server = await new Promise(resolve => {
        const s = app.listen(0, '127.0.0.1', () => resolve(s));
    });
    t.after(() => {
        server.close();
        if (previous === undefined) delete process.env.AUDIT_ACCESS_TOKEN;
        else process.env.AUDIT_ACCESS_TOKEN = previous;
    });
    const url = `http://127.0.0.1:${server.address().port}/api/audit/case-12345678`;
    let response = await fetch(url);
    assert.equal(response.status, 503);
    assert.equal(reads, 0);

    process.env.AUDIT_ACCESS_TOKEN = 'example-long-secret';
    for (const authorization of [undefined, 'Bearer wrong-secret', 'Basic example-long-secret', 'Bearer example-long-secreX']) {
        response = await fetch(url, { headers: authorization ? { authorization } : {} });
        assert.equal(response.status, 401);
        assert.equal(reads, 0);
    }
    response = await fetch(url, { headers: { authorization: 'Bearer example-long-secret' } });
    assert.equal(response.status, 200);
    assert.deepEqual(await response.json(), { caseDetails: 'private' });
    assert.equal(reads, 1);
});
