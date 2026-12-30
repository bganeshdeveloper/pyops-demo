const test = require("node:test");
const assert = require("node:assert/strict");
const { validateLeadNumbers } = require("../src/lead-numbers");

const valid = { type: "quote", phone: "0123456789", budget: "10000" };
const invalidField = (data, field) => validateLeadNumbers(data).some(issue => issue.field === field);

test("accept valid phone strings and positive whole INR budgets", () => {
  assert.deepEqual(validateLeadNumbers(valid), []);
  assert.deepEqual(validateLeadNumbers({ ...valid, phone: "9876543210", budget: "1" }), []);
  assert.deepEqual(validateLeadNumbers({ ...valid, phone: "1234567890", budget: "999999999999" }), []);
});

test("reject short/long phone numbers, punctuation, spaces and nonnumeric values", () => {
  for (const phone of ["", "123", "123456789", "12345678901", "919876543210", "1234567890123456", "+919876543210", "12345 67890", "12345-67890", "123456789a", " 1234567890", 1234567890, null]) {
    assert.ok(invalidField({ ...valid, phone }, "phone"), String(phone));
  }
});

test("reject empty, zero, decimal, scientific, negative, signed and text budgets", () => {
  for (const budget of ["", "0", "000", "01", "100.50", "1e4", "-5", "+500", "INR 500", "1,000", "10000-20000", " 1000", "1000 ", "1000000000000", 1000, null]) {
    assert.ok(invalidField({ ...valid, budget }, "budget"), String(budget));
  }
});

test("service enquiries require phone and budget, general contacts require only phone", () => {
  const service = { ...valid, type: "contact", source: "service" };
  assert.deepEqual(validateLeadNumbers(service), []);
  assert.deepEqual(validateLeadNumbers({ ...service, phone: "", budget: "" }).map(issue => issue.field), ["phone", "budget"]);
  assert.deepEqual(validateLeadNumbers({ type: "contact", phone: "0123456789", budget: "" }), []);
  assert.ok(invalidField({ type: "contact", phone: "0123456789", budget: "abc" }, "budget"));
  assert.ok(invalidField({ type: "contact", phone: "", budget: "" }, "phone"));
});
