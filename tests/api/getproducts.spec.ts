import {test, expect} from '@playwright/test';

test("Get All Products", async ({ request }) => {
    const response = await request.get('https://api-v1.practicesoftwaretesting.com/products');
    const json = await response.json();
    console.log(json);
    expect(response.status()).toBe(200); 
});

test("Get by specific product", async ({ request }) => {
    const response = await request.get('https://api-v1.practicesoftwaretesting.com/products?by_category=3');
    const json = await response.json();
    console.log(json);
    expect(response.status()).toBe(200); 
});