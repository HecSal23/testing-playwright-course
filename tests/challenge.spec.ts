import{test, expect}from'@playwright/test';

test("Challenge Class Q&A", async ({ page }) => {
  // Navega a la página de la tienda
  await page.goto('https://practice.automationtesting.in/shop/');

  // Busca el widget del filtro de precio y verifica que el slider sea visible
  const widget = page.getByRole('heading', { name: 'Filter by price' }).locator('..');
  await expect(widget.locator('.price_slider')).toBeVisible();

  //Version con URL
  await page.goto('https://practice.automationtesting.in/shop/?min_price=300&max_price=450');

  // Manipula el slider usando jQuery UI para que el label se actualice correctamente
  await page.evaluate(() => {
    // @ts-ignore
    if (window.jQuery) {
      // Busca el slider y setea los valores
      // @ts-ignore
      window.jQuery('.price_slider').slider('values', 0, 300);
      // @ts-ignore
      window.jQuery('.price_slider').slider('values', 1, 450);
      // Dispara el evento slide para actualizar el label
      // @ts-ignore
      window.jQuery('.price_slider').slider('option', 'slide').call(
        window.jQuery('.price_slider'),
        null,
        { values: [300, 450] }
      );
    }
  });

    // Verifica los valores mostrados en pantalla antes de hacer click
    const minValueText = await page.locator('.price_label span').first().textContent();
    const maxValueText = await page.locator('.price_label span').nth(1).textContent();
    console.log('Valores mostrados:', minValueText, maxValueText);    

    // Hace click en el botón "Filter" para aplicar el filtro de precios
    await page.getByRole('button', { name: 'Filter' }).click();
    //console.log('Filtro aplicado, label de precio:', await page.locator('.price_label').textContent());
    // Verifica que los productos filtrados tengan el precio final dentro del rango seleccionado

    // Espera a que se actualicen los productos
    await page.waitForTimeout(1000);

    // Selecciona todos los productos visibles
    const products = await page.$$('.products .product');
    for (const product of products) {
      // Busca el precio final (no tachado)
      // El precio final suele estar en un span con la clase 'amount' que no está dentro de 'del' (tachado)
      const priceElement = await product.$('.price .amount:not(del .amount)');
      console.log('Elemento de precio encontrado:', priceElement?.textContent);
      let priceText = '';
      if (priceElement) {
        const text = await priceElement.textContent();
        priceText = text ? text : '';
        console.log('Precio con descuento encontrado:', priceText);
      } else {
        // Si no hay precio con descuento, toma el único precio
        const fallbackPrice = await product.$('.price .amount');
        const text = fallbackPrice ? await fallbackPrice.textContent() : '';
        priceText = text ? text : '';
        console.log('Precio sin descuento encontrado:', priceText);
      }
      // Extrae el número del texto (ejemplo: '₹350.00')
      const priceMatch = priceText.match(/([0-9]+(?:\.[0-9]+)?)/);
      const priceValue = priceMatch ? parseFloat(priceMatch[1]) : null;
      // Verifica que el precio final esté dentro del rango
      expect(priceValue, `El producto tiene precio fuera de rango: ${priceText}`).toBeGreaterThanOrEqual(300);
      expect(priceValue, `El producto tiene precio fuera de rango: ${priceText}`).toBeLessThanOrEqual(450);
    }
});

test.only("Challenge Class Q&A CON URL", async ({ page }) => {
  // Navega a la página de la tienda
  await page.goto('https://practice.automationtesting.in/shop/');

  // Busca el widget del filtro de precio y verifica que el slider sea visible
  const widget = page.getByRole('heading', { name: 'Filter by price' }).locator('..');
  await expect(widget.locator('.price_slider')).toBeVisible();

    await page.goto('https://practice.automationtesting.in/shop/?min_price=300&max_price=450');

      // Selecciona todos los productos visibles
    const products = await page.$$('.products .product');
    for (const product of products) {
      // Busca el precio final (no tachado)
      // El precio final suele estar en un span con la clase 'amount' que no está dentro de 'del' (tachado)
      const priceElement = await product.$('.price .amount:not(del .amount)');
      console.log('Elemento de precio encontrado:', priceElement?.textContent);
      let priceText = '';
      if (priceElement) {
        const text = await priceElement.textContent();
        priceText = text ? text : '';
        console.log('Precio con descuento encontrado:', priceText);
      } else {
        // Si no hay precio con descuento, toma el único precio
        const fallbackPrice = await product.$('.price .amount');
        const text = fallbackPrice ? await fallbackPrice.textContent() : '';
        priceText = text ? text : '';
        console.log('Precio sin descuento encontrado:', priceText);
      }
      // Extrae el número del texto (ejemplo: '₹350.00')
      const priceMatch = priceText.match(/([0-9]+(?:\.[0-9]+)?)/);
      const priceValue = priceMatch ? parseFloat(priceMatch[1]) : null;
      // Verifica que el precio final esté dentro del rango
      expect(priceValue, `El producto tiene precio fuera de rango: ${priceText}`).toBeGreaterThanOrEqual(300);
      expect(priceValue, `El producto tiene precio fuera de rango: ${priceText}`).toBeLessThanOrEqual(450);
    }
});


