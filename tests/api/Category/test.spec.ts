import {test, expect} from '@playwright/test';

test("Get All Categories", async ({ request }) => {
    const response = await request.get('https://api-v1.practicesoftwaretesting.com/categories');
    const json = await response.json();
    console.log(json);
    expect(json[0]).toHaveProperty('id');
    expect(response.status()).toBe(200);     
});

test("Get tree Categories - including subcategories", async ({ request }) => {
    const response = await request.get('https://api-v1.practicesoftwaretesting.com/categories/tree');
    const json = await response.json();
    console.log(json);
    expect(json[0]).toHaveProperty('id');
    expect(response.status()).toBe(200);     
});

test("Get tree Categories - tree - by categoryId", async ({ request }) => {
    const response = await request.get('https://api-v1.practicesoftwaretesting.com/categories/tree/1');
    const json = await response.json();
    console.log(json);
    expect(json).toHaveProperty('id');
    expect(response.status()).toBe(200);     
});

test("Add a new Category", async ({ request }) => {
    const newCategory = {
        "name": "new category HS",
        "slug": "new-category HS"
    };
    const response = await request.post('https://api-v1.practicesoftwaretesting.com/categories', {
        data: newCategory
    });
    expect(response.status()).toBe(201);
    const json = await response.json();
    console.log(json);
    expect(json).toHaveProperty('id');
});

test("Put an existing Category", async ({ request }) => {
    const editCategory = {
        "name": "updated2 category HS",
        "slug": "updated2-category HS"
    };
    const response = await request.put('https://api-v1.practicesoftwaretesting.com/categories/13', {
        data: editCategory
    });
    const json = await response.json();
    console.log(json);
    expect(response.status()).toBe(200);
    expect(json).toHaveProperty('success', true);
});

test("Delete a Category", async ({ request }) => {
    const response = await request.delete('https://api-v1.practicesoftwaretesting.com/categories/13');
    expect(response.status()).toBe(204);
});