import {test, expect} from '@playwright/test';

test("Get All Products", async ({ request }) => {
    const response = await request.get('https://api-v1.practicesoftwaretesting.com/products');
    const json = await response.json();
    console.log(json);
    expect(json[0]).toHaveProperty('id');
    expect(response.status()).toBe(200);     
});

test("Get Product by ID", async ({ request }) => {
    const response = await request.get('https://api-v1.practicesoftwaretesting.com/products/1');
    const json = await response.json();
    console.log(json);
    expect(json).toHaveProperty('id');
    expect(response.status()).toBe(200);     
});

test("Get Product by ID - Related products", async ({ request }) => {
    const response = await request.get('https://api-v1.practicesoftwaretesting.com/products/1/related');
    const json = await response.json();
    console.log(json);
    expect(json[0]).toHaveProperty('id');
    expect(response.status()).toBe(200);
});

test("Add a new Product", async ({ request }) => {
    const newProduct = {
        "name": "new product HS",
        "description": "Description for new product HS",
        "price": 0.66,
        "category_id": 1,
        "brand_id": 1,
        "product_image_id": 1
    };
    const response = await request.post('https://api-v1.practicesoftwaretesting.com/products', {
        data: newProduct
    });
    expect(response.status()).toBe(201);
    const json = await response.json();
    console.log(json);
    expect(json).toHaveProperty('id');
});

test("Edit an existing Product", async ({ request }) => {
    const editProduct = {
        "name": "Edited product HS",
        "description": "Description for edited product HS",
        "price": 6.66,
        "category_id": 1,
        "brand_id": 1,
        "product_image_id": 1
    };
    const response = await request.put('https://api-v1.practicesoftwaretesting.com/products/27', {
        data: editProduct
    });
    const json = await response.json();
    console.log(json);
    expect(response.status()).toBe(200);
    expect(json).toHaveProperty('success', true);
});

test("Delete a Product", async ({ request }) => {
    const response = await request.delete('https://api-v1.practicesoftwaretesting.com/products/27');
    expect(response.status()).toBe(204);
});