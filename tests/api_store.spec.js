
const { test, expect } = require('@playwright/test');

// Тест №1. Полный жизненный цикл заказа
test('Store API: create, retrieve and delete order', async ({ request }) => {

    // Генерируем уникальный ID заказа
    const orderId = Date.now() % 2147483647;

    // 1. POST — создаём заказ
    const createResponse = await request.post('https://petstore.swagger.io/v2/store/order', {
        data: {
            id: orderId,
            petId: 1,
            quantity: 1,
            shipDate: new Date().toISOString(),
            status: 'placed',
            complete: true
        }
    });

    expect(createResponse.status()).toBe(200);

    const createdOrder = await createResponse.json();

    // Проверяем, что сервер вернул правильный ID
    expect(createdOrder.id).toBe(orderId);

    // 2. GET — получаем созданный заказ
    const getResponse = await request.get(`https://petstore.swagger.io/v2/store/order/${orderId}`);

    expect(getResponse.status()).toBe(200);

    const receivedOrder = await getResponse.json();

    expect(receivedOrder.id).toBe(orderId);
    expect(receivedOrder.status).toBe('placed');

    // 3. DELETE — удаляем заказ
    const deleteResponse = await request.delete(`https://petstore.swagger.io/v2/store/order/${orderId}`);

    expect(deleteResponse.status()).toBe(200);

    // 4. GET — проверяем, что заказ больше не существует
    const finalResponse = await request.get(`https://petstore.swagger.io/v2/store/order/${orderId}`);

    expect(finalResponse.status()).toBe(404);
});


// Тест №2. Проверка остатков товаров
test('Store API: retrieve inventory', async ({ request }) => {

    // GET — запрашиваем информацию об инвентаре
    const response = await request.get(`https://petstore.swagger.io/v2/store/inventory`);

    // Проверяем успешность запроса
    expect(response.status()).toBe(200);

    // Получаем JSON
    const inventory = await response.json();

    // Проверяем, что сервер вернул объект
    expect(inventory).not.toBeNull();
    expect(typeof inventory).toBe('object');
    expect(Array.isArray(inventory)).toBe(false);

    // Проверяем, что объект содержит хотя бы один показатель
    expect(Object.keys(inventory).length).toBeGreaterThan(0);

    // Проверяем корректность значений остатков
    for (const quantity of Object.values(inventory)) {
        expect(typeof quantity).toBe('number');
        expect(quantity).toBeGreaterThanOrEqual(0);
    }
});
