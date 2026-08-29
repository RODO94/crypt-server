const test = require("node:test");
const assert = require("node:assert");
const jwt = require("jsonwebtoken");

process.env.JWT_KEY = process.env.JWT_KEY || "test-secret";

const { verifyToken } = require("../utils/Auth");

test("verifyToken returns the decoded payload for a valid token", () => {
  const token = jwt.sign({ id: "abc", email: "a@b.com" }, process.env.JWT_KEY);
  const decoded = verifyToken(token);

  assert.strictEqual(decoded.id, "abc");
  assert.strictEqual(decoded.email, "a@b.com");
});

test("verifyToken throws when the token is signed with the wrong key", () => {
  const token = jwt.sign({ id: "abc" }, "a-different-secret");
  assert.throws(() => verifyToken(token));
});
