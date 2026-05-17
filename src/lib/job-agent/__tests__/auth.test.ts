import assert from "node:assert/strict";
import test from "node:test";
import {
  authConfigurationError,
  createSessionCookieValue,
  verifyPassword,
  verifySessionCookieValue,
} from "../auth";

test("signs and verifies the single-user session cookie", () => {
  const originalPassword = process.env.JOB_AGENT_PASSWORD;
  const originalSecret = process.env.SESSION_SECRET;

  process.env.JOB_AGENT_PASSWORD = "test-password";
  process.env.SESSION_SECRET = "test-secret";

  try {
    const cookie = createSessionCookieValue();
    assert.equal(authConfigurationError(), null);
    assert.equal(verifySessionCookieValue(cookie), true);
    assert.equal(verifySessionCookieValue(`${cookie}x`), false);
    assert.equal(verifyPassword("test-password"), true);
    assert.equal(verifyPassword("wrong"), false);
  } finally {
    if (originalPassword === undefined) delete process.env.JOB_AGENT_PASSWORD;
    else process.env.JOB_AGENT_PASSWORD = originalPassword;

    if (originalSecret === undefined) delete process.env.SESSION_SECRET;
    else process.env.SESSION_SECRET = originalSecret;
  }
});
