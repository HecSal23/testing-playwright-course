import {test, expect} from '@playwright/test';

test("Get All Brands", async ({ request }) => {
    const response = await request.get('https://api-v1.practicesoftwaretesting.com/brands');
    const json = await response.json();
    console.log(json);
    expect(json[0]).toHaveProperty('id');
    expect(response.status()).toBe(200);     
});

test("Get by specific Brand ID", async ({ request }) => {
    const response = await request.get('https://api-v1.practicesoftwaretesting.com/brands/1');
    const json = await response.json();
    console.log(json);
    expect(json).toHaveProperty('id');
    expect(response.status()).toBe(200);    
});

test("Add a new Brand", async ({ request }) => {
    const newBrand = {
        "name": "new brand HS",
        "slug": "new-brand HS"
        }; 
    const response = await request.post('https://api-v1.practicesoftwaretesting.com/brands', {
        data: newBrand
    });
    expect(response.status()).toBe(201);
    const json = await response.json();
    console.log(json);
    expect(json).toHaveProperty('id');
});

test("Put an existing Brand", async ({ request }) => {
    const editBrand = {
        "name": "updated2 brand HS",
        "slug": "updated2-brand HS"
        };  
    const response = await request.put('https://api-v1.practicesoftwaretesting.com/brands/3', {
        data: editBrand
    });
    const json = await response.json();
    console.log(json);
    expect(response.status()).toBe(200);
    expect(json).toHaveProperty('success', true);
});

test("Delete a Brand", async ({ request }) => {
    const response = await request.delete('https://api-v1.practicesoftwaretesting.com/brands/4');
    expect(response.status()).toBe(204); 
});