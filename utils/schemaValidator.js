const Ajv = require('ajv');

const ajv = new Ajv({ allErrors: true });

function validateJsonSchema(schema, data) {
  const validate = ajv.compile(schema);
  const isValid = validate(data);
  if (!isValid) {
    const formattedErrors = ajv.errorsText(validate.errors, { separator: '\n' });
    throw new Error(`JSON Schema validation failed:\n${formattedErrors}`);
  }
  return true;
}

module.exports = { validateJsonSchema };