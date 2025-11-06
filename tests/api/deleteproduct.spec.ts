import {test, expect} from '@playwright/test';

test("Delete a Product", async ({ request }) => {
    const response = await request.delete('https://api-v1.practicesoftwaretesting.com/products/27');
    const json = await response.json();
    console.log(json);
    expect(response.status()).toBe(204); 
});