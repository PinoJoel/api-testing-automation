const { expect } = require('@playwright/test');

/**
 * Validates the JSON contract of a Post object.
 * @param {Record<string, any>} post
 */
function assertPostContract(post) {
  expect(post).toEqual(
    expect.objectContaining({
      userId: expect.any(Number),
      id: expect.any(Number),
      title: expect.any(String),
      body: expect.any(String)
    })
  );
}

module.exports = { assertPostContract };
