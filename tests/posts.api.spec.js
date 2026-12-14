const { test, expect } = require('@playwright/test');
const { PostsClient } = require('../clients/PostsClient');
const { assertPostContract } = require('../schemas/postSchema');

test.describe('REST API Automation Suite — /posts', () => {
  test('API-01 - GET /posts should return 200, valid contract and meet response time SLA', async ({ request }) => {
    const client = new PostsClient(request);
    const start = Date.now();
    const response = await client.getAllPosts();
    const durationMs = Date.now() - start;

    expect(response.status()).toBe(200);
    expect(durationMs).toBeLessThan(3000);

    const body = await response.json();
    expect(Array.isArray(body)).toBeTruthy();
    expect(body.length).toBe(100);
    assertPostContract(body[0]);
  });

  test('API-02 - GET /posts/1 should return expected resource with valid schema', async ({ request }) => {
    const client = new PostsClient(request);
    const response = await client.getPostById(1);

    expect(response.status()).toBe(200);
    const body = await response.json();
    assertPostContract(body);
    expect(body.id).toBe(1);
    expect(body.userId).toBe(1);
  });

  test('API-03 - GET /posts/999999 should return 404 for non-existent resource (Negative)', async ({ request }) => {
    const client = new PostsClient(request);
    const response = await client.getPostById(999999);

    expect(response.status()).toBe(404);
    const body = await response.json();
    expect(body).toEqual({});
  });

  test('API-04 - POST /posts should create a new resource and return 201', async ({ request }) => {
    const client = new PostsClient(request);
    const payload = {
      title: 'QA Automation with Playwright API',
      body: 'Automated REST API contract and CRUD verification.',
      userId: 10
    };

    const response = await client.createPost(payload);
    expect(response.status()).toBe(201);

    const body = await response.json();
    assertPostContract(body);
    expect(body.title).toBe(payload.title);
    expect(body.body).toBe(payload.body);
    expect(body.userId).toBe(payload.userId);
  });

  test('API-05 - PUT /posts/1 should update an existing resource and return 200', async ({ request }) => {
    const client = new PostsClient(request);
    const payload = {
      id: 1,
      title: 'Updated QA Title',
      body: 'Updated body content',
      userId: 1
    };

    const response = await client.updatePost(1, payload);
    expect(response.status()).toBe(200);

    const body = await response.json();
    assertPostContract(body);
    expect(body.title).toBe(payload.title);
    expect(body.body).toBe(payload.body);
  });

  test('API-06 - DELETE /posts/1 should return 200', async ({ request }) => {
    const client = new PostsClient(request);
    const response = await client.deletePost(1);

    expect(response.status()).toBe(200);
  });
});
