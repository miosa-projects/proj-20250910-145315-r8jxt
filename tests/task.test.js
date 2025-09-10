const request = require('supertest');
const app = require('../app');
const { sequelize, Task } = require('../src/models');

beforeAll(async () => {
  await sequelize.sync({ force: true });
});

afterAll(async () => {
  await sequelize.close();
});

describe('POST /api/v1/tasks', () => {
  it('should create a task', async () => {
    const res = await request(app)
      .post('/api/v1/tasks')
      .send({ title: 'Test task' });
    expect(res.statusCode).toBe(201);
    expect(res.body.title).toBe('Test task');
  });

  it('should reject empty title', async () => {
    const res = await request(app)
      .post('/api/v1/tasks')
      .send({ title: '' });
    expect(res.statusCode).toBe(400);
  });
});

describe('GET /api/v1/tasks', () => {
  beforeEach(async () => {
    await Task.bulkCreate([
      { title: 'Task 1', completed: false },
      { title: 'Task 2', completed: true },
    ]);
  });

  it('should list tasks', async () => {
    const res = await request(app).get('/api/v1/tasks');
    expect(res.statusCode).toBe(200);
    expect(res.body.total).toBeGreaterThanOrEqual(2);
  });

  it('should filter by completed', async () => {
    const res = await request(app).get('/api/v1/tasks?completed=true');
    expect(res.statusCode).toBe(200);
    expect(res.body.data.every(t => t.completed)).toBe(true);
  });
});