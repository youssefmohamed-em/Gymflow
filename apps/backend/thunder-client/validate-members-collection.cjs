// Offline checks only: no network, database, application startup, or environment reads.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const read = (name) => JSON.parse(fs.readFileSync(path.join(__dirname, name), 'utf8'));
const collection = read('thunder-collection_GymFlow-Members.json');
const environment = read('thunder-environment_GymFlow-Members.template.json');
assert.equal(collection.client, 'Thunder Client');
assert.equal(collection.version, '1.1');
assert.equal(collection.collectionName, 'GymFlow Members');
assert.equal(environment.client, 'Thunder Client');
assert.equal(environment.version, '1.0');
assert.equal(typeof environment.environmentName, 'string');
assert.equal(collection.requests.length, 21);
assert.equal(collection.folders.length, 5);
const variables = new Map(environment.variables.map(({ name, value }) => [name, value]));
assert.equal(variables.size, environment.variables.length);
for (const name of ['baseUrl', 'accessToken', 'gymId', 'memberId', 'foreignMemberId', 'trainerAccessToken', 'receptionistAccessToken']) {
  assert.ok(variables.has(name), 'Missing variable: ' + name);
  assert.equal(variables.get(name), name === 'baseUrl' ? 'http://localhost:3000' : '');
}
const ids = new Set();
const uuid = /^[a-f0-9]{8}-[a-f0-9]{4}-4[a-f0-9]{3}-[89ab][a-f0-9]{3}-[a-f0-9]{12}$/;
for (const item of [...collection.folders, ...collection.requests]) {
  assert.match(item._id, uuid);
  assert.ok(!ids.has(item._id), 'Duplicate ID');
  ids.add(item._id);
  assert.ok(Number.isInteger(item.sortNum));
  assert.ok(Number.isFinite(Date.parse(item.created)));
}
const folders = new Set(collection.folders.map(({ _id }) => _id));
const colIds = new Set(collection.requests.map(({ colId }) => colId));
assert.equal(colIds.size, 1);
assert.match([...colIds][0], uuid);
const routes = new Set(['GET /gyms/mine', 'GET /gyms/current', 'POST /members', 'GET /members', 'GET /members/:id', 'PATCH /members/:id', 'PATCH /members/:id/status']);
const covered = new Set();
let assertions = 0;
for (const request of collection.requests) {
  assert.ok(folders.has(request.containerId));
  assert.ok(Number.isFinite(Date.parse(request.modified)));
  assert.ok(request.url.startsWith('{{baseUrl}}/'));
  const route = request.method + ' ' + request.url.replace('{{baseUrl}}', '').split('?')[0]
    .replace(/{{(?:memberId|foreignMemberId)}}/, ':id');
  assert.ok(routes.has(route), 'Unexpected route: ' + route);
  covered.add(route);
  for (const match of JSON.stringify(request).matchAll(/{{([A-Za-z][A-Za-z0-9]*)}}/g)) {
    assert.ok(variables.has(match[1]), 'Unresolved variable: ' + match[1]);
  }
  const headers = new Map(request.headers.map(({ name, value }) => [name.toLowerCase(), value]));
  assert.equal(headers.size, request.headers.length);
  assert.equal(headers.get('accept'), 'application/json');
  if (request.name === 'Missing JWT') assert.ok(!headers.has('authorization'));
  else {
    const token = request.name.startsWith('Trainer -') ? 'trainerAccessToken'
      : request.name.startsWith('Receptionist -') ? 'receptionistAccessToken' : 'accessToken';
    assert.equal(headers.get('authorization'), 'Bearer {{' + token + '}}');
  }
  if (request.name === 'Missing Gym Context' || request.name === 'Get My Gyms') assert.ok(!headers.has('x-gym-id'));
  else assert.equal(headers.get('x-gym-id'), request.name === 'Invalid Gym ID' ? 'invalid-gym-id' : '{{gymId}}');
  // No implicit authentication may defeat a deliberately omitted header.
  assert.ok(!request.auth);
  const parsed = new URL(request.url.replace('{{baseUrl}}', 'http://localhost:3000'));
  assert.deepEqual(request.params, [...parsed.searchParams].map(([name, value]) => ({ name, value })));
  if (request.method === 'GET') assert.ok(!request.body);
  else {
    assert.equal(headers.get('content-type'), 'application/json');
    assert.equal(request.body.type, 'json');
    assert.deepEqual(request.body.form, []);
    const body = JSON.parse(request.body.raw);
    if (route.endsWith('/status')) {
      assert.deepEqual(Object.keys(body), ['status']);
      assert.ok(['ACTIVE', 'INACTIVE'].includes(body.status));
    } else {
      const allowed = new Set(['firstName', 'lastName', 'email', 'phone']);
      assert.ok(Object.keys(body).length > 0);
      assert.ok(Object.keys(body).every((key) => allowed.has(key)));
      for (const key of ['firstName', 'lastName']) {
        if (request.method === 'POST' || key in body) {
          assert.equal(typeof body[key], 'string');
          assert.ok(/\S/.test(body[key]) && body[key].length <= 50);
        }
      }
      if (body.email != null) assert.ok(body.email.length <= 254 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(body.email));
      if (body.phone != null) assert.ok(typeof body.phone === 'string' && /\S/.test(body.phone) && body.phone.length <= 20);
    }
  }
  const statuses = request.tests.filter(({ type }) => type === 'res-code');
  assert.equal(statuses.length, 1);
  const expected = request.name === 'Missing JWT' ? '401'
    : ['Missing Gym Context', 'Invalid Gym ID'].includes(request.name) ? '400'
    : request.name.startsWith('Cross-Gym') ? '404'
    : /^(Trainer|Receptionist) -/.test(request.name) ? '403'
    : request.method === 'POST' ? '201' : '200';
  assert.deepEqual(statuses[0], { type: 'res-code', custom: '', action: 'equal', value: expected });
  assertions++;
}
assert.deepEqual(covered, routes);
const mine = collection.requests.find(({ name }) => name === 'Get My Gyms');
const current = collection.requests.find(({ name }) => name === 'Get Current Gym');
assert.equal(mine.url, '{{baseUrl}}/gyms/mine');
assert.equal(current.url, '{{baseUrl}}/gyms/current');
assert.ok(mine.sortNum < current.sortNum);
assert.ok(current.sortNum < collection.requests.find(({ name }) => name === 'Create Member').sortNum);
// Gym selection is deliberate: never derive an arbitrary tenant from the list.
assert.ok(collection.requests.every(({ tests }) => tests.every((test) =>
  test.type !== 'set-env-var' || test.value !== '{{gymId}}')));
const create = collection.requests.find(({ name }) => name === 'Create Member');
assert.deepEqual(create.tests[1], { type: 'set-env-var', custom: 'json.id', action: 'setto', value: '{{memberId}}' });
assert.equal(collection.requests.filter(({ url }) => url.includes('{{foreignMemberId}}')).length, 3);
assert.equal(collection.requests.filter(({ name }) => name.startsWith('Trainer -')).length, 5);
console.log('PASS: native export structure, 21 requests, 5 folders, 7 variables, 2 Gym setup routes and all 5 Members routes, ' + assertions + ' status assertions, explicit Gym selection, memberId capture, headers, query consistency, and example payload checks.');
console.log('Offline structural/contract validation only; Thunder Client import and live HTTP results are not verified.');
