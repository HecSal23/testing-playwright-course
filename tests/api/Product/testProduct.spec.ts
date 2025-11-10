import { test, expect } from '@playwright/test';

let createdProductId: number;

test.beforeAll(async ({ request }) => {
    // Crear un producto antes de los tests y guardar el ID
    const newProduct = {
        name: 'new product HS',
        description: 'Description for new product HS',
        price: 0.66,
        category_id: 1,
        brand_id: 1,
        product_image_id: 1,
    };
    const response = await request.post('https://api-v1.practicesoftwaretesting.com/products', {
        data: newProduct,
    });
    expect(response.status()).toBe(201);
    const json = await response.json();
    createdProductId = json.id;
});

test.afterAll(async ({ request }) => {
    // Eliminar el producto creado después de los tests
    if (createdProductId) {
        const response = await request.delete(`https://api-v1.practicesoftwaretesting.com/products/${createdProductId}`);
        expect([200, 204]).toContain(response.status());
    }
});

test('Get All Products', async ({ request }) => {
    const response = await request.get('https://api-v1.practicesoftwaretesting.com/products');
    const json = await response.json();
    console.log(json);
    expect(Array.isArray(json)).toBe(true);
    expect(json.some((p: any) => p.id === createdProductId)).toBe(true);
    expect(response.status()).toBe(200);
});

test('Get Product by ID', async ({ request }) => {
    const response = await request.get(`https://api-v1.practicesoftwaretesting.com/products/${createdProductId}`);
    const json = await response.json();
    console.log(json);
    expect(json).toHaveProperty('id', createdProductId);
    expect(response.status()).toBe(200);
});

test('Get Product by ID - Related products', async ({ request }) => {
    const response = await request.get(`https://api-v1.practicesoftwaretesting.com/products/${createdProductId}/related`);
    const json = await response.json();
    console.log(json);
    expect(Array.isArray(json)).toBe(true);
    if (json.length > 0) {
        expect(json[0]).toHaveProperty('id');
    }
    expect(response.status()).toBe(200);
});

test('Edit the created Product', async ({ request }) => {
    const editProduct = {
        name: 'Edited product HS',
        description: 'Description for edited product HS',
        price: 6.66,
        category_id: 1,
        brand_id: 1,
        product_image_id: 1,
    };
    const response = await request.put(`https://api-v1.practicesoftwaretesting.com/products/${createdProductId}`, {
        data: editProduct,
    });
    const json = await response.json();
    console.log(json);
    expect(response.status()).toBe(200);
    expect(json).toHaveProperty('success', true);
});

test('Delete the created Product', async ({ request }) => {
    const response = await request.delete(`https://api-v1.practicesoftwaretesting.com/products/${createdProductId}`);
    console.log(await response.text());
    expect([200, 204]).toContain(response.status());
    // Volver a crear el producto para los siguientes tests
    const newProduct = {
        name: 'new product HS',
        description: 'Description for new product HS',
        price: 0.66,
        category_id: 1,
        brand_id: 1,
        product_image_id: 1,
    };
    const recreate = await request.post('https://api-v1.practicesoftwaretesting.com/products', {
        data: newProduct,
    });
    expect(recreate.status()).toBe(201);
    const json = await recreate.json();
    createdProductId = json.id;
});