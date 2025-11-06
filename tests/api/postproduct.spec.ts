import {test, expect} from '@playwright/test';

test("Add a new product", async ({ request }) => {
    const newProduct = {
        "name": "Test HS",
        "description": "Description HS test",
        "price": 2.39,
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
