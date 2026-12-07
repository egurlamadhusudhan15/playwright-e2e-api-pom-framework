const productsListSchema = {
  type: 'object',
  required: ['responseCode', 'products'],
  properties: {
    responseCode: { type: 'number', const: 200 },
    products: {
      type: 'array',
      minItems: 1,
      items: {
        type: 'object',
        required: ['id', 'name', 'price', 'brand', 'category'],
        properties: {
          id: { type: 'number' },
          name: { type: 'string', minLength: 1 },
          price: { type: 'string', pattern: '^Rs\\.\\s?\\d+' },
          brand: { type: 'string', minLength: 1 },
          category: {
            type: 'object',
            required: ['usertype', 'category'],
            properties: {
              usertype: {
                type: 'object',
                required: ['usertype'],
                properties: {
                  usertype: { type: 'string' },
                },
              },
              category: { type: 'string' },
            },
          },
        },
      },
    },
  },
};

const userDetailSchema = {
  type: 'object',
  required: ['responseCode', 'user'],
  properties: {
    responseCode: { type: 'number', const: 200 },
    user: {
      type: 'object',
      required: ['id', 'name', 'email', 'country', 'city'],
      properties: {
        id: { type: 'number' },
        name: { type: 'string' },
        email: { type: 'string' },
        country: { type: 'string' },
        city: { type: 'string' },
      },
    },
  },
};

module.exports = {
  productsListSchema,
  userDetailSchema,
};