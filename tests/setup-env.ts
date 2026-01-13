import * as dotenv from "dotenv";
import { webcrypto } from "crypto";
console.log("Using Test DB");

// Load test environment variables BEFORE anything else
dotenv.config({ path: ".env.test" });

// Force NODE_ENV to "test"
process.env.NODE_ENV = "test";
if (!global.crypto) {
  // @ts-ignore
  global.crypto = webcrypto;
}
