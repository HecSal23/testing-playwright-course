import {test, expect} from '@playwright/test';

test("Get All Images", async ({ request }) => {
    const response = await request.get('https://api-v1.practicesoftwaretesting.com/images');
    const json = await response.json();
    console.log(json);
    expect(json[0]).toHaveProperty('id');
    expect(response.status()).toBe(200);     
});

