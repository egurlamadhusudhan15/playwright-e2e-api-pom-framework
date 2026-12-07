const { test, expect } = require('../../fixtures/testFixtures');

test.describe('Automation Exercise REST API Suite', () => {
  test('GET /api/productsList returns catalog and POST returns 405', async ({ request }) => {
    const getRes = await request.get('/api/productsList');
    expect(getRes.status()).toBe(200);
    const getBody = await getRes.json();
    expect(getBody.responseCode).toBe(200);
    expect(Array.isArray(getBody.products)).toBeTruthy();
    expect(getBody.products.length).toBeGreaterThan(0);

    const postRes = await request.post('/api/productsList');
    const postBody = await postRes.json();
    expect(postBody.responseCode).toBe(405);
    expect(postBody.message).toBe('This request method is not supported.');
  });

  test('GET /api/brandsList returns brands and PUT returns 405', async ({ request }) => {
    const getRes = await request.get('/api/brandsList');
    const getBody = await getRes.json();
    expect(getBody.responseCode).toBe(200);
    expect(getBody.brands.length).toBeGreaterThan(0);

    const putRes = await request.put('/api/brandsList');
    const putBody = await putRes.json();
    expect(putBody.responseCode).toBe(405);
    expect(putBody.message).toBe('This request method is not supported.');
  });

  test('POST /api/searchProduct handles valid search and missing parameter (400)', async ({
    request,
  }) => {
    const validRes = await request.post('/api/searchProduct', {
      form: { search_product: 'top' },
    });
    const validBody = await validRes.json();
    expect(validBody.responseCode).toBe(200);
    expect(validBody.products.length).toBeGreaterThan(0);

    const badRes = await request.post('/api/searchProduct');
    const badBody = await badRes.json();
    expect(badBody.responseCode).toBe(400);
    expect(badBody.message).toContain('search_product parameter is missing');
  });

  test('POST /api/verifyLogin validates negative auth and unsupported DELETE (405)', async ({
    request,
  }) => {
    const notFoundRes = await request.post('/api/verifyLogin', {
      form: { email: 'nonexistent.qa@example.com', password: 'InvalidPassword!' },
    });
    const notFoundBody = await notFoundRes.json();
    expect(notFoundBody.responseCode).toBe(404);
    expect(notFoundBody.message).toBe('User not found!');

    const missingParamRes = await request.post('/api/verifyLogin', {
      form: { password: 'OnlyPasswordProvided' },
    });
    const missingParamBody = await missingParamRes.json();
    expect(missingParamBody.responseCode).toBe(400);
    expect(missingParamBody.message).toContain('email or password parameter is missing');

    const deleteRes = await request.delete('/api/verifyLogin');
    const deleteBody = await deleteRes.json();
    expect(deleteBody.responseCode).toBe(405);
    expect(deleteBody.message).toBe('This request method is not supported.');
  });

  test('Full User Account API Lifecycle: Create -> Read -> Verify -> Update -> Delete', async ({
    apiHelper,
  }) => {
    const user = apiHelper.buildUniqueUserPayload();
    let accountActive = false;

    try {
      // 1. Create account (201)
      const created = await apiHelper.createUserAccount(user);
      expect(created.body.responseCode).toBe(201);
      expect(created.body.message).toBe('User created!');
      accountActive = true;

      // 2. Read user details by email (200)
      const fetched = await apiHelper.getUserDetailByEmail(user.email);
      expect(fetched.body.responseCode).toBe(200);
      expect(fetched.body.user.email).toBe(user.email);

      // 3. Verify login credentials (200)
      const verified = await apiHelper.verifyLogin(user.email, user.password);
      expect(verified.body.responseCode).toBe(200);
      expect(verified.body.message).toBe('User exists!');

      // 4. Update user details (200)
      const updatedPayload = { ...user, city: 'Bengaluru', company: 'Updated QA Corp' };
      const updated = await apiHelper.updateUserAccount(updatedPayload);
      expect(updated.body.responseCode).toBe(200);
      expect(updated.body.message).toBe('User updated!');

      // 5. Delete account (200)
      const deleted = await apiHelper.deleteUserAccount(user.email, user.password);
      expect(deleted.body.responseCode).toBe(200);
      expect(deleted.body.message).toBe('Account deleted!');
      accountActive = false;
    } finally {
      if (accountActive) {
        await apiHelper.deleteUserAccount(user.email, user.password);
      }
    }
  });
});