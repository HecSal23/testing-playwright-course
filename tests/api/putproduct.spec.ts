import {test, expect} from '@playwright/test';

test("Put an existing product", async ({ request }) => {
    const editProduct = {
        "name": "Test HS UPDATED",
        "description": "Description HS test-UPDATED",
        "price": 2.55,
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
    expect(json).toHaveProperty('id', 27);
});
