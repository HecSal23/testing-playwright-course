import { test, expect } from '../fixture/api.Auths';

test.only('should return at least one product when searching "pliers"', async ({ api }) => {
    // 1️⃣ Endpoint correcto
    const response = await api.get('products/search?q=pliers');

    // 2️⃣ Validamos el status
    expect(response.status()).toBe(200);

    // 3️⃣ Obtenemos el body
    const data = await response.json();

    // 4️⃣ Validamos que haya al menos un producto
    expect(data).toHaveProperty('data');
    expect(Array.isArray(data.data)).toBeTruthy();
    expect(data.data.length).toBeGreaterThan(0);

    // 5️⃣ Validamos que todos los productos tengan "pliers" en el nombre
    const allContainPliers = data.data.every((product: any) =>
        product.name.toLowerCase().includes('pliers')
    );
    expect(allContainPliers).toBeTruthy();
});

