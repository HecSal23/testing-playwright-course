import { test, expect } from '@playwright/test';

test.describe('Price filtering with range slider', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('https://practice.automationtesting.in/shop/');
  });

  test('Filter products between $300 and $450 using the price range slider', async ({ page }) => {
    
    // Opción 1: Establecer valores directamente en los inputs
    await page.fill('#min_price', '300');
    await page.fill('#max_price', '450');

    // Opción 2: Simular movimiento del mouse sobre los mangos del slider
    // Los mangos del slider tienen la clase .ui-slider-handle
    // El primero es el mínimo, el segundo el máximo
    const handles = await page.$$('.ui-slider-handle');
    if (handles.length === 2) {
      const minHandle = handles[0];
      const maxHandle = handles[1];
      const minBox = await minHandle.boundingBox();
      const maxBox = await maxHandle.boundingBox();
      if (minBox && maxBox) {
        // Simular movimiento del mango mínimo
        await page.mouse.move(minBox.x + minBox.width / 2, minBox.y + minBox.height / 2);
        await page.mouse.down();
        await page.mouse.move(minBox.x + 60, minBox.y + minBox.height / 2); // Ajusta el desplazamiento según el rango
        await page.mouse.up();
        // Simular movimiento del mango máximo
        await page.mouse.move(maxBox.x + maxBox.width / 2, maxBox.y + maxBox.height / 2);
        await page.mouse.down();
        await page.mouse.move(maxBox.x - 60, maxBox.y + maxBox.height / 2); // Ajusta el desplazamiento según el rango
        await page.mouse.up();
      } else {
        console.warn('No se pudo obtener el bounding box de los mangos del slider.');
      }
    }

    // Click en el botón de filtro
    await page.click('.price_slider_amount .button');

    // Verificar que los productos visibles cumplen el rango
    const products = await page.$$('.products .product');
    for (const product of products) {
      // Extraer el precio efectivo (oferta si existe)
      const priceText = await product.$eval('.price', el => el.textContent);
      let effectivePrice: number | null = null;
      const matches = priceText.match(/(\d+\.\d+)/g);
      if (matches) {
        if (priceText.includes('Sale')) {
          effectivePrice = parseFloat(matches[1]); // oferta
        } else {
          effectivePrice = parseFloat(matches[0]); // normal
        }
      }
      expect(effectivePrice).not.toBeNull();
      expect(effectivePrice!).toBeGreaterThanOrEqual(300);
      expect(effectivePrice!).toBeLessThanOrEqual(450);
    }
  });
});
