import { randomBytes, scrypt, timingSafeEqual } from "node:crypto";
import { promisify } from "node:util";

const derive = promisify(scrypt);

/** @param {string} password */
export async function hashPassword(password) {
  const salt = randomBytes(16).toString("hex");
  const hash = Buffer.from(await derive(password, salt, 64));
  return `${salt}:${hash.toString("hex")}`;
}

/** @param {string} password
 * @param {string | undefined} stored
 */
export async function verifyPassword(password, stored) {
  const [salt, expected] = (stored ?? "").split(":");
  const valid = /^[0-9a-f]{32}$/.test(salt) && /^[0-9a-f]{128}$/.test(expected ?? "");
  const hash = Buffer.from(await derive(password, valid ? salt : "0".repeat(32), 64));
  return valid && timingSafeEqual(hash, Buffer.from(expected, "hex"));
}
