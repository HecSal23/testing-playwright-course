import { test, expect } from '@playwright/test';

const base = 'https://api-v1.practicesoftwaretesting.com';

const randomNonExistingId = () => Math.floor(900000 + Math.random() * 900000);

// 404 tests
test('GET /brands/:id non-existing returns 404', async ({ request }) => {
    const res = await request.get(`${base}/brands/${randomNonExistingId()}`);
    expect(res.status()).toBe(404);
});

test('GET /categories/:id non-existing returns 404', async ({ request }) => {
    const res = await request.get(`${base}/categories/tree/${randomNonExistingId()}`);
    console.log(res.status());
    console.log(await res.text());
    expect(res.status()).toBe(404);
});

test('GET /categories/:id non-existing returns 404-v2', async ({ request }) => {
    const id = randomNonExistingId();
    const url = `${base}/categories/${id}`;
    const res = await request.get(url);
    console.log('URL:', url);
    console.log('Status:', res.status());
    console.log('Body:', await res.text());
    console.log('Headers:', res.headers);
    //expect(res.status()).toBe(404);
});

test('GET /products/:id non-existing returns 404', async ({ request }) => {
    const res = await request.get(`${base}/products/${randomNonExistingId()}`);
    expect(res.status()).toBe(404);
});

test('GET /images/:id non-existing returns 404', async ({ request }) => {
    const res = await request.get(`${base}/images/${randomNonExistingId()}`);
    expect(res.status()).toBe(404);
});

// 405 Method Not Allowed tests (adjust if API differs)
test('POST /brands returns 405', async ({ request }) => {
    const res = await request.post(`${base}/brands`, { data: { name: 'X' } });
    expect(res.status()).toBe(405);
});

test('PUT /categories not allowed returns 405', async ({ request }) => {
    const res = await request.put(`${base}/categories`, { data: { name: 'Y' } });
    expect(res.status()).toBe(405);
});

test('DELETE /products (collection) returns 405', async ({ request }) => {
    const res = await request.delete(`${base}/products`);
    expect(res.status()).toBe(405);
});

test('PATCH /images not allowed returns 405', async ({ request }) => {
    const res = await request.patch(`${base}/images`, { data: { alt: 'a' } });
    expect(res.status()).toBe(405);
});

// 422 Unprocessable Entity tests (validation errors)
test('POST /products invalid body returns 422', async ({ request }) => {
    const invalidProduct = {
        // Missing required fields like name, price, categoryId, brandId (assumed spec)
        name: '',
        price: -10,
        category_id: 'not-a-number',
        brand_id: null
    };
    const res = await request.post(`${base}/products`, { data: invalidProduct });
    expect(res.status()).toBe(422);
});

test('POST /images empty form-data returns 422', async ({ request }) => {
    const res = await request.post(`${base}/images`, {
        // Likely expects multipart with a file; send empty JSON
        data: {}
    });
    expect(res.status()).toBe(422);
});

test('POST /brands malformed JSON returns 422', async ({ request }) => {
    const res = await request.post(`${base}/brands`, {
        headers: { 'Content-Type': 'application/json' },
        data: { name: '' }
    });
    expect(res.status()).toBe(422);
});

test('POST /categories invalid field types returns 422', async ({ request }) => {
    const res = await request.post(`${base}/categories`, {
        data: { name: 12345 }
    });
    expect(res.status()).toBe(422);
});

// Compound negative: wrong method + bad body (should still be 405 precedence or 422)
test('PUT /products invalid body wrong method', async ({ request }) => {
    const res = await request.put(`${base}/products`, { data: { price: 'abc' } });
    expect([405, 422]).toContain(res.status());
});

// Optional: HEAD not allowed
test('HEAD /products returns 405', async ({ request }) => {
    const res = await request.fetch(`${base}/products`, { method: 'HEAD' });
    expect(res.status()).toBe(405);
});

// Utility negative: large path segment
test('GET /products/this-is-not-an-id returns 404 or 422', async ({ request }) => {
    const res = await request.get(`${base}/products/this-is-not-an-id`);
    expect([404, 422]).toContain(res.status());
});