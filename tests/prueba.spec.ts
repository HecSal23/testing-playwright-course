import { test, expect } from '@playwright/test';


const sliderMinValue = 150;
const sliderMaxValue = 500;
const targetMinValue = 300;
const targetMaxValue = 449;

test('Price range slider is visible', {
  tag: ['@priceFilterExercise'],
}, async ({ page }) => {
  await page.goto('https://practice.automationtesting.in/shop/');

  const widget = page.getByRole('heading', { name: 'Filter by price' }).locator('..'); //.locator('..') selects the parent element
  await expect(widget.locator('.price_slider')).toBeVisible();
});

test('Selected range is displayed', {
  tag: ['@priceFilterExercise'],
}, async ({ page }) => {
  await page.goto('https://practice.automationtesting.in/shop/');

  const slider = page.locator('.price_slider');
  const sliderBox = await slider.boundingBox();

  // FILTER BY MAX PRICE
  const rightHandle = page.locator('.ui-slider-handle').nth(1);
  const rightHandleBoundingBox = await rightHandle.boundingBox();

  //OPTION 1: using mouse events
  if (rightHandleBoundingBox && sliderBox) {
    const offset = getSliderPercent(sliderMinValue, sliderMaxValue, targetMaxValue);
    const targetX = rightHandleBoundingBox.x // is the x-position (left edge) of the right slider handle.
        + rightHandleBoundingBox.width / 2 // moves the cursor to the center of the handle.
        - ( (1-offset) * sliderBox.width); //shifts the cursor some pixels to the left from the center.
    const targetY = rightHandleBoundingBox.y + rightHandleBoundingBox.height / 2;

    await rightHandle.hover();
    await page.mouse.down();
    await page.mouse.move(targetX, targetY);
    await page.mouse.up();
  }

  const toElement = page.locator('.price_label .to');
  await expect(toElement).toHaveText(`₹${targetMaxValue}`);


  // FILTER BY MIN PRICE
  const leftHandle = page.locator('.ui-slider-handle').nth(0);

  //OPTION 2: using dragTo()
  if (sliderBox) {
    const offset = getSliderPercent(sliderMinValue, sliderMaxValue, targetMinValue);
    const targetX = sliderBox.x + offset * sliderBox.width;
    const targetY = sliderBox.y + sliderBox.height / 2;

    // Create a temporary target element at the desired position
    await page.evaluate(({ x, y }) => {
      const temp = document.createElement('div');
      temp.id = 'drag-target';
      temp.style.position = 'absolute';
      temp.style.left = `${x}px`;
      temp.style.top = `${y}px`;
      temp.style.width = '1px';
      temp.style.height = '1px';
      temp.style.zIndex = '9999';
      document.body.appendChild(temp);
    }, { x: targetX, y: targetY });
    const dragTarget = page.locator('#drag-target');
    await leftHandle.dragTo(dragTarget);

    // Remove the temporary element
    await page.evaluate(() => {
      const temp = document.getElementById('drag-target');
      if (temp) temp.remove();
    });
  }

  const fromElement = page.locator('.price_label .from');
  await expect(fromElement).toHaveText(`₹${targetMinValue}`);
});

test('Default range reflect all possible products', {
  tag: ['@priceFilterExercise'],
}, async ({ page }) => {
  await page.goto('https://practice.automationtesting.in/shop/');

  const productPrices = page.locator('.price ins .amount, .price .amount:not(del .amount)');
  const count = await productPrices.count();

  const prices: number[] = [];

  for (let i = 0; i < count; i++) {
    const productPrice = productPrices.nth(i);
    const priceText = await productPrice.innerText();
    const priceValue = parseFloat(priceText.replace('₹', '').replace(',', ''));
    prices.push(priceValue);
  }

  const minPrice = Math.min(...prices);
  const maxPrice = Math.max(...prices);

  const minDefaultValue = page.locator('.price_label .from');
  const maxDefaultValue = page.locator('.price_label .to');
  await expect(minDefaultValue).toHaveText(`₹${minPrice}`);
  await expect(maxDefaultValue).toHaveText(`₹${maxPrice}`);
});


function getSliderPercent(min: number, max: number, target: number): number {
  const percent = (target - min) / (max - min);
  return percent;
}

test('Results are filtered by price ', {
  tag: ['@priceFilterExercise'],
}, async ({ page }) => {
  await page.goto('https://practice.automationtesting.in/shop/');

  const slider = page.locator('.price_slider');
  const sliderBox = await slider.boundingBox();

  // FILTER BY MAX PRICE
  const rightHandle = page.locator('.ui-slider-handle').nth(1);
  const rightHandleBoundingBox = await rightHandle.boundingBox();

  //OPTION 1: using mouse events
  if (rightHandleBoundingBox && sliderBox) {
    const offset = getSliderPercent(sliderMinValue, sliderMaxValue, targetMaxValue);
    const targetX = rightHandleBoundingBox.x // is the x-position (left edge) of the right slider handle.
        + rightHandleBoundingBox.width / 2 // moves the cursor to the center of the handle.
        - ( (1-offset) * sliderBox.width); //shifts the cursor some pixels to the left from the center.
    const targetY = rightHandleBoundingBox.y + rightHandleBoundingBox.height / 2;

    await rightHandle.hover();
    await page.mouse.down();
    await page.mouse.move(targetX, targetY);
    await page.mouse.up();
  }

  const toElement = page.locator('.price_label .to');

  // FILTER BY MIN PRICE
  const leftHandle = page.locator('.ui-slider-handle').nth(0);

  //OPTION 2: using dragTo()
  if (sliderBox) {
    const offset = getSliderPercent(sliderMinValue, sliderMaxValue, targetMinValue);
    const targetX = sliderBox.x + offset * sliderBox.width;
    const targetY = sliderBox.y + sliderBox.height / 2;

    // Create a temporary target element at the desired position
    await page.evaluate(({ x, y }) => {
      const temp = document.createElement('div');
      temp.id = 'drag-target';
      temp.style.position = 'absolute';
      temp.style.left = `${x}px`;
      temp.style.top = `${y}px`;
      temp.style.width = '1px';
      temp.style.height = '1px';
      temp.style.zIndex = '9999';
      document.body.appendChild(temp);
    }, { x: targetX, y: targetY });
    const dragTarget = page.locator('#drag-target');
    await leftHandle.dragTo(dragTarget);

    // Remove the temporary element
    await page.evaluate(() => {
      const temp = document.getElementById('drag-target');
      if (temp) temp.remove();
    });
  }

  const fromElement = page.locator('.price_label .from');

  // CLICK FILTER BUTTON and Wait for page reloads to see updated results.
  // await page.waitForNavigation(); // It works but deprecated
  await Promise.all([ //Promise used to start waiting for the navigation before the click happens, so it doesn’t miss the navigation event triggered by the click.
    page.waitForURL(`https://practice.automationtesting.in/shop/?min_price=${targetMinValue}&max_price=${targetMaxValue}`),
    page.getByRole('button', { name: 'Filter' }).click(),
  ]);


  // VALIDATE RESULTS PRICES ARE BETWEEN SELECTED RANGE  
  // OPTION 1
  /*const productPrices = page.locator('.price');
  const count = await productPrices.count();

  for (let i = 0; i < count; i++) {
    let priceText: string;
    let priceValue: number;
   
    const productPrice = productPrices.nth(i);
    const hasDiscount = await productPrice.locator('ins .amount').count() > 0;

    if (hasDiscount) {
      priceText = await productPrice.locator('ins .amount').innerText();
    } else {
      priceText = await productPrice.locator('.amount').innerText();
    }

    priceValue = parseFloat(priceText.replace('₹', '').replace(',', ''));
    expect(priceValue).toBeGreaterThanOrEqual(targetMinValue);
    expect(priceValue).toBeLessThanOrEqual(targetMaxValue);
  }*/

  // OPTION 2
  const productPrices = page.locator('.price ins .amount, .price .amount:not(del .amount)');
  const count = await productPrices.count();

  for (let i = 0; i < count; i++) {
    const productPrice = productPrices.nth(i);
    const priceText = await productPrice.innerText();
    const priceValue = parseFloat(priceText.replace('₹', '').replace(',', ''));
    expect(priceValue).toBeGreaterThanOrEqual(targetMinValue);
    expect(priceValue).toBeLessThanOrEqual(targetMaxValue);
  }
});