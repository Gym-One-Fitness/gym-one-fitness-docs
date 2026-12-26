import assert from 'node:assert/strict';
import test from 'node:test';
import { dereference, validate } from '@scalar/openapi-parser';
import Ajv from 'ajv/dist/2020.js';
import addFormats from 'ajv-formats';
import spec from '../contracts/v1/openapi.json' with { type: 'json' };

const operation = dereference(spec).schema.paths['/api/v1/account'].get;
const ajv = addFormats(new Ajv());
const seedAccountId = '01a27100-0000-7000-8000-000000000001';
const excludedKeys = new Set([
  'issuer', 'subject', 'sub', 'contact', 'email', 'phone',
  'role', 'roles', 'membership', 'memberships', 'health', 'profile',
]);

function assertNoExcludedKeys(value, path = 'example') {
  if (Array.isArray(value)) {
    value.forEach((item, index) => assertNoExcludedKeys(item, `${path}[${index}]`));
    return;
  }
  if (value && typeof value === 'object') {
    for (const [key, child] of Object.entries(value)) {
      assert.ok(!excludedKeys.has(key.toLowerCase()), `${path}.${key} is excluded from the account contract`);
      assertNoExcludedKeys(child, `${path}.${key}`);
    }
  }
}

test('valid OpenAPI with bearer authentication and no account selector', async () => {
  const result = await validate(spec);
  assert.ok(result.valid, JSON.stringify(result.errors));
  assert.equal(spec.openapi, '3.1.0');
  assert.equal(spec.info.version, '1.0.0');
  assert.equal(operation.operationId, 'getCurrentAccount');
  assert.deepEqual(operation.security, [{ gymAccessToken: [] }]);
  assert.equal(spec.components.securitySchemes.gymAccessToken.scheme, 'bearer');
  assert.equal(spec.components.securitySchemes.gymAccessToken.bearerFormat, 'JWT');
  assert.equal(operation.requestBody, undefined);
  assert.deepEqual(spec.paths['/api/v1/account'].parameters ?? [], []);
  assert.deepEqual(operation.parameters ?? [], []);
  assert.deepEqual(Object.keys(operation.responses).sort(), ['200', '401', '403']);
  const { content } = operation.responses[200];
  assert.deepEqual(Object.keys(content), ['application/json']);
  const { example, schema } = content['application/json'];
  assert.deepEqual(example, { accountId: seedAccountId });
  assert.deepEqual(Object.keys(example), ['accountId']);
  assert.equal(schema.type, 'object');
  assert.deepEqual(spec.components.schemas.CurrentAccount.required, ['accountId']);
  assert.equal(spec.components.schemas.CurrentAccount.additionalProperties, false);
  assert.equal(spec.components.schemas.CurrentAccount.maxProperties, 1);
  for (const status of ['401', '403']) {
    const response = spec.paths['/api/v1/account'].get.responses[status];
    const errorExample = operation.responses[status].content['application/problem+json'].example;
    assert.equal(response.content['application/problem+json'].schema.$ref, status === '401'
      ? '#/components/schemas/AuthenticationRequired'
      : '#/components/schemas/AccountAccessDenied');
    assertNoExcludedKeys(errorExample, `responses.${status}`);
  }
  assertNoExcludedKeys(example, 'responses.200');
});

for (const status of [200, 401, 403]) {
  test(`account ${status} example and response boundaries`, () => {
    const { headers, content } = operation.responses[status];
    const mediaType = status === 200 ? 'application/json' : 'application/problem+json';
    assert.deepEqual(Object.keys(content), [mediaType]);
    assert.equal(headers['Cache-Control'].required, true);
    assert.equal(headers['Cache-Control'].schema.const, 'no-store');
    const { schema, example } = content[mediaType];
    const check = ajv.compile(schema);
    assert.ok(check(example), ajv.errorsText(check.errors));
    assertNoExcludedKeys(example, `responses.${status}`);
    if (status === 200) {
      assert.deepEqual(Object.keys(example), ['accountId']);
      assert.equal(example.accountId, seedAccountId);
      assert.ok(!check({}));
      assert.ok(!check({ accountId: 'invalid' }));
      assert.ok(!check({ ...example, membership: 'fictional' }));
      assert.ok(!check({ ...example, issuer: 'fictional-issuer' }));
      assert.ok(!check({ accountId: `${seedAccountId} ` }));
    } else {
      if (status === 401) {
        assert.equal(headers['WWW-Authenticate'].required, true);
        assert.equal(headers['WWW-Authenticate'].schema.const, 'Bearer');
      }
      assert.equal(example.status, status);
      assert.equal(example.code, status === 401 ? 'AUTHENTICATION_REQUIRED' : 'ACCOUNT_ACCESS_DENIED');
      assert.ok(!check({ ...example, traceId: '' }));
      assert.ok(!check({ ...example, traceId: undefined }));
      assert.ok(!check({ ...example, title: '' }));
      assert.ok(!check({ ...example, detail: '' }));
      assert.ok(!check({ ...example, type: 'not-a-uri' }));
      assert.ok(!check({ ...example, code: 'OTHER' }));
      assert.ok(!check({ ...example, status: 200 }));
      assert.ok(!check({ ...example, accountId: 'fictional' }));
      assert.ok(!check({ ...example, membership: 'fictional' }));
      assert.ok(!check({ ...example, extraField: true }));
      assert.ok(!check(Object.fromEntries(Object.entries(example).filter(([key]) => key !== 'traceId'))));
    }
  });
}
