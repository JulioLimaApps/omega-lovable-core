import test from "node:test";
import assert from "node:assert/strict";
import { validateConfig } from "../dist/config.js";
import { ConfigurationError } from "../dist/errors.js";

test("accepts safe empty development configuration", () => {
  assert.equal(validateConfig({ planUsageEnabled: false }).planUsageEnabled, false);
});

test("rejects plan usage without official client settings", () => {
  assert.throws(
    () => validateConfig({ planUsageEnabled: true }),
    ConfigurationError,
  );
});

test("rejects non-HTTPS redirect outside localhost", () => {
  assert.throws(
    () => validateConfig({ redirectUri: "http://example.com/callback", planUsageEnabled: false }),
    ConfigurationError,
  );
});
