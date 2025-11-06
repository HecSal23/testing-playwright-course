import{test, expect}from'@playwright/test';

test('Test Class 3-Assertions', 
  async ({ page }) => {
  //Open the website
  await page.goto('https://practicesoftwaretesting.com/');
  await page.locator('[data-test="nav-sign-in"]').click();

  //Check that the link to create a new account is visible.
  await expect(page.locator('text=Register your account')).toBeVisible();
  await page.locator('[data-test="register-link"]').click();

  //Check not to be on the login page
  await expect(page).not.toHaveURL('https://www.practicesoftwaretesting.com/auth/login');

  //check soft assertions in buttons to validate multiple fields
  await expect.soft(page.locator('[data-test="first-name"]')).toBeVisible();
  await expect.soft(page.locator('[data-test="last-name"]')).toBeVisible();
  await expect.soft(page.locator('[data-test="dob"]')).toBeVisible();
  
  //check the register button is visible
  await expect(page.locator('button[type="submit"]')).toBeVisible();
});

test('Open google and search for Endava',{
    tag: ['@endava','@google']
},async({page})=>{
    await page.goto('https://www.google.com/');
    await page.locator('[name="q"]').fill('Endava');
    await page.locator('[name="q"]').press('Enter');
    await expect(page).toHaveTitle(/Endava/);
});

test('Search for pliers on page',{
   tag: ['@tools'] 
},async({page})=>{
  await page.goto('https://www.practicesoftwaretesting.com/');
  await page.locator('[data-test="search-query"]').fill('pliers');
  //await page.locator('[data-test="search-query"]').press('Enter');
  await page.locator('[data-test="search-submit"]').click();
  await page.waitForTimeout(3000);
  const container = page.locator('.container');
  const cards = container.locator('.card');
  const cardCount = await cards.count();
  console.log('Cantidad de cards en el contenedor:', cardCount);
  for (let i = 0; i < cardCount; i++) {
    const card = cards.nth(i);
    const name= await card.textContent();    
    console.log(`Nombre de la card ${i + 1}:`, name?.trim());
    expect(name?.toLowerCase()).toContain('pliers');
  }
});

test('Search for product not found',{
   tag: ['@tools'] 
},async({page})=>{
  await page.goto('https://www.practicesoftwaretesting.com/');
  await page.locator('[data-test="search-query"]').fill('foco');
  await page.locator('[data-test="search-query"]').press('Enter');
  await expect(page.locator('[data-test="no-results"]')).toContainText('There are no products found.');
});

test("Tarea para resolver - Original", async ({page})=>{
    await page.goto('https://practicesoftwaretesting.com/');
    await page.locator('[data-test="search-query"]').fill('pliers');
    await page.locator('[data-test="search-submit"]').click();
    let result = page.locator('[data-test="search_completed"] a');
    await expect(result).toHaveCount(4);
    for(let i=0; i< await result.count(); i++){
        expect(result.nth(i)).toHaveText(/pliers/i);
    }
});

test("Tarea para resolver - Original FIXED", async ({page})=>{
    await page.goto('https://practicesoftwaretesting.com/');
    await page.locator('[data-test="search-query"]').fill('pliers');
    await page.locator('[data-test="search-submit"]').click();

    await page.waitForResponse(
        response => response.url().includes('/products/search?q=plier') && response.status() === 200
    );

    // Wait for the search results container to appear and have content
    const result = page.locator('[data-test="search_completed"] a');
    expect(await result.count()).toBeGreaterThan(1);

    console.log('Total results:', await result.count());
    for(let i=0; i< await result.count(); i++){
        console.log(await result.nth(i).textContent());
        await expect(result.nth(i)).toHaveText(/pliers/i); // Added await here
    }
})

test.only('Class 4 Locators',{
   tag: ['@tools'] 
},async({page})=>{
  //Navigate to https://practicesoftwaretesting.com/
  await page.goto('https://www.practicesoftwaretesting.com/');

  //Validate the left search box and search button are visible and enabled to use.
   await expect(page.locator('[data-test="search-query"]')).toBeVisible();
   await expect(page.locator('[data-test="search-query"]')).toBeEnabled();
   await expect(page.locator('[data-test="search-submit"]')).toBeVisible();
   await expect(page.locator('[data-test="search-submit"]')).toBeEnabled();
  
   //Automate the steps to fill left search box with an exist category (e.g., tape) and click the search button. 
  //Search for hammer
  await page.locator('[data-test="search-query"]').fill('hammer');
  //click on search button
  await page.locator('[data-test="search-submit"]').click();

  //Validate the Tool Shop logo and Banner Image are visible.
  await expect(page.getByTitle('Practice Software Testing - Toolshop')).toBeVisible();
  await expect(page.getByAltText('Banner')).toBeVisible();

  //Validate the Searched for: header contain the category name used to filter
  await expect(page.locator('[data-test="search-term"]')).toHaveText('hammer');
  await expect(page.locator('[data-test="search-term"]')).toBeVisible();

  //Validate the Product prices are visible
 await page.waitForTimeout(2000);
  const result = await page.locator('[data-test="search_completed"] a');
  expect(await result.count()).toBeGreaterThan(1);
  console.log('Total results:', await result.count());

  for(let i=0; i< await result.count(); i++){
        console.log(await result.nth(i).locator('[data-test="product-price"]').textContent());
        await expect(result.nth(i).locator('[data-test="product-price"]')).toBeVisible();
    } 
    
  test("Challenge Class Q&A", async ({page})=>{
    await page.goto('https://practicesoftwaretesting.com/');
    await page.locator('[data-test="search-query"]').fill('pliers');
    await page.locator('[data-test="search-submit"]').click();
    let result = page.locator('[data-test="search_completed"] a');
    await expect(result).toHaveCount(4);
    for(let i=0; i< await result.count(); i++){
        expect(result.nth(i)).toHaveText(/pliers/i);
    }
});

});