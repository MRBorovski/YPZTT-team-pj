const { test, expect } = require('@playwright/test');

const BASE_URL = 'https://petstore.swagger.io/v2';

test.describe('Petstore API — /pet endpoints', () => {
  test('Повний цикл CRUD улюбленця (POST -> GET -> PUT -> DELETE -> GET 404)', async ({ request }) => {
    const petId = Date.now() + Math.floor(Math.random() * 1000);
    console.log('Generated petId:', petId);

    const newPet = {
      id: petId,
      category: { id: 1, name: 'Dogs' },
      name: 'Jack',
      photoUrls: ['https://example.com/jack.jpg'],
      tags: [{ id: 1, name: 'qa-autotest' }],
      status: 'available',
    };

    // CREATE
    const createRes = await request.post(`${BASE_URL}/pet`, { data: newPet });
    expect(createRes.status()).toBe(200);
    const createdBody = await createRes.json();
    expect(createdBody.id).toBe(petId);
    expect(createdBody.name).toBe('Jack');

    // READ (GET /pet/{petId})
    await expect.poll(async () => {
      const res = await request.get(`${BASE_URL}/pet/${petId}`);
      return res.status();
    }, { timeout: 10000, intervals: [500, 1000] }).toBe(200);

    const getRes = await request.get(`${BASE_URL}/pet/${petId}`);
    const getBody = await getRes.json();
    expect(getBody.name).toBe('Jack');
    expect(getBody.status).toBe('available');

    // UPDATE
    const updatedPet = {
      ...newPet,
      name: 'Rex',
      status: 'sold',
    };
    const updateRes = await request.put(`${BASE_URL}/pet`, { data: updatedPet });
    expect(updateRes.status()).toBe(200);
    const updatedBody = await updateRes.json();
    expect(updatedBody.name).toBe('Rex');
    expect(updatedBody.status).toBe('sold');

    // DELETE (DELETE /pet/{petId})
    const deleteRes = await request.delete(`${BASE_URL}/pet/${petId}`);
    expect(deleteRes.status()).toBe(200);

    // VERIFY DELETE
    await expect.poll(async () => {
      const res = await request.get(`${BASE_URL}/pet/${petId}`);
      return res.status();
     }, { timeout: 10000, intervals: [500, 1000] }).toBe(404);
  });

  test('Пошук за статусом GET /pet/findByStatus та негативна перевірка 404', async ({ request }) => {
    // Позитивна перевірка: пошук доступних улюбленців
    const searchRes = await request.get(`${BASE_URL}/pet/findByStatus`, {
      params: { status: 'available' },
    });
    expect(searchRes.status()).toBe(200);

    const pets = await searchRes.json();
    expect(Array.isArray(pets)).toBeTruthy();
    expect(pets.length).toBeGreaterThan(0);
    expect(pets[0].status).toBe('available');

    // Негативна перевірка: запит неіснуючого ID
    const nonExistentId = 999999888777;
    const notFoundRes = await request.get(`${BASE_URL}/pet/${nonExistentId}`);
    expect(notFoundRes.status()).toBe(404);

    const errorBody = await notFoundRes.json();
    expect(errorBody.message).toBe('Pet not found');
  });
});