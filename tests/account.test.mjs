import assert from 'node:assert/strict';
import test from 'node:test';
import { dereference, validate } from '@scalar/openapi-parser';
import Ajv from 'ajv/dist/2020.js';
import addFormats from 'ajv-formats';
import spec from '../contracts/v1/openapi.json' with { type: 'json' };

const operation = dereference(spec).schema.paths['/api/v1/account'].get;
const ajv = addFormats(new Ajv());

test('valid OpenAPI with bearer authentication and no account selector', async () => {
  const result = await validate(spec);
  assert.ok(result.valid, JSON.stringify(result.errors));
  assert.equal(operation.operationId, 'getCurrentAccount');
  assert.deepEqual(operation.security, [{ gymAccessToken: [] }]);
  assert.equal(spec.components.securitySchemes.gymAccessToken.scheme, 'bearer');
  assert.equal(operation.requestBody, undefined);
  assert.deepEqual(spec.paths['/api/v1/account'].parameters ?? [], []);
  assert.deepEqual(operation.parameters ?? [], []);
});

for (const status of [200, 401, 403]) {
  test(`account ${status} example and response boundaries`, () => {
    const { headers, content } = operation.responses[status];
    assert.equal(headers['Cache-Control'].required, true);
    assert.equal(headers['Cache-Control'].schema.const, 'no-store');
    const { schema, example } = content[status === 200 ? 'application/json' : 'application/problem+json'];
    const check = ajv.compile(schema);
    assert.ok(check(example), ajv.errorsText(check.errors));
    if (status === 200) {
      assert.deepEqual(Object.keys(example), ['accountId']);
      assert.ok(!check({}));
      assert.ok(!check({ accountId: 'invalid' }));
      assert.ok(!check({ ...example, membership: 'fictional' }));
    } else {
      if (status === 401) assert.equal(headers['WWW-Authenticate'].schema.const, 'Bearer');
      assert.equal(example.status, status);
      assert.equal(example.code, status === 401 ? 'AUTHENTICATION_REQUIRED' : 'ACCOUNT_ACCESS_DENIED');
      assert.ok(!check({ ...example, traceId: '' }));
      assert.ok(!check({ ...example, code: 'OTHER' }));
      assert.ok(!check({ ...example, status: 200 }));
      assert.ok(!check({ ...example, accountId: 'fictional' }));
    }
  });
}
