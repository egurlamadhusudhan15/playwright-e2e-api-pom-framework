const { test, expect } = require('../../fixtures/testFixtures');
const { productsListSchema, userDetailSchema } = require('../../schemas/apiSchemas');
const { validateJsonSchema } = require('../../utils/schemaValidator');
const searchQueries = require('../../test-data/apiSearchQueries.json');

test.describe('API Contract Validation, Data-Driven & Boundary Suite', () => {
  test('GET /api/productsList matches JSON Schema and meets SLA threshold', async ({
    request,
  }) => {
    const startTime = Date.now();
    const response = await request.get('/api/productsList');
    const durationMs = Date.now() - startTime;

    expect(response.status()).toBe(200);
    expect(durationMs).toBeLessThan(5000);

    const body = await response.json();
    expect(() => validateJsonSchema(productsListSchema, body)).not.toThrow();
  });

  test('GET /api/getUserDetailByEmail matches User JSON Schema for active account', async ({
    apiHelper,
    registeredUser,
  }) => {
    const fetched = await apiHelper.getUserDetailByEmail(registeredUser.email);
    expect(fetched.httpStatus).toBe(200);
    expect(() => validateJsonSchema(userDetailSchema, fetched.body)).not.toThrow();
    expect(fetched.body.user.email).toBe(registeredUser.email);
  });

  for (const scenario of searchQueries) {
    test(`POST /api/searchProduct data-driven check for keyword: "${scenario.keyword}"`, async ({
      request,
    }) => {
      const response = await request.post('/api/searchProduct', {
        form: { search_product: scenario.keyword },
      });
      expect(response.status()).toBe(200);

      const body = await response.json();
      expect(body.responseCode).toBe(200);
      expect(Array.isArray(body.products)).toBeTruthy();

      if (scenario.expectNonEmpty) {
        expect(body.products.length).toBeGreaterThan(0);
      } else {
        expect(body.products.length).toBe(0);
      }
    });
  }

  test('POST /api/createAccount rejects duplicate email registration with 400', async ({
    apiHelper,
    registeredUser,
  }) => {
    const duplicateAttempt = await apiHelper.createUserAccount(registeredUser);
    expect(duplicateAttempt.body.responseCode).toBe(400);
    expect(duplicateAttempt.body.message).toBe('Email already exists!');
  });

  test('PUT /api/updateAccount returns 404 for non-existent user email', async ({
    apiHelper,
  }) => {
    const ghostPayload = apiHelper.buildUniqueUserPayload();
    const updateRes = await apiHelper.updateUserAccount(ghostPayload);
    expect(updateRes.body.responseCode).toBe(404);
    expect(updateRes.body.message).toBe('Account not found!');
  });
});