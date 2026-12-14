import { get } from "@vercel/blob";
import {
  createHash,
  scrypt as scryptCallback,
  timingSafeEqual,
} from "node:crypto";
import { promisify } from "node:util";

const scrypt = promisify(scryptCallback);
const allowedOrigins = new Set([
  "http://localhost:5173",
  "https://carepoint-medical-appointment-booking-ai1zudq22.vercel.app",
]);

function setCors(req, res) {
  const origin = req.headers.origin;

  if (origin && allowedOrigins.has(origin)) {
    res.setHeader("Access-Control-Allow-Origin", origin);
  }

  res.setHeader("Vary", "Origin");
  res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type, Accept");
  res.setHeader("Access-Control-Max-Age", "86400");
}

function send(res, status, payload) {
  res.status(status).setHeader("Content-Type", "application/json");
  res.setHeader("Cache-Control", "no-store");
  return res.end(JSON.stringify(payload));
}

export default async function handler(req, res) {
  setCors(req, res);

  if (req.method === "OPTIONS") {
    return res.status(204).end();
  }

  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return send(res, 405, { error: "Method not allowed. Use POST." });
  }

  if (!process.env.BLOB_READ_WRITE_TOKEN) {
    return send(res, 503, { error: "Login storage is not configured." });
  }

  try {
    const { email, password } = req.body || {};
    const cleanEmail =
      typeof email === "string" ? email.trim().toLowerCase() : "";

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      return send(res, 400, { error: "Please provide a valid email address." });
    }
    if (typeof password !== "string" || password.length < 8 || password.length > 200) {
      return send(res, 400, { error: "Please provide a valid password." });
    }

    const emailKey = createHash("sha256").update(cleanEmail).digest("hex");
    const blob = await get(`registrations/${emailKey}.json`, {
      access: "private",
      useCache: false,
    });

    if (!blob || blob.statusCode !== 200) {
      return send(res, 401, { error: "Invalid email or password." });
    }

    const recordText = await new Response(blob.stream).text();
    const userRecord = JSON.parse(recordText);
    const [saltHex, storedHashHex] = String(userRecord.passwordHash || "").split(":");

    if (!saltHex || !storedHashHex || !/^[a-f0-9]+$/i.test(saltHex) || !/^[a-f0-9]+$/i.test(storedHashHex)) {
      console.error("Stored registration record has an invalid password hash.");
      return send(res, 500, { error: "Unable to log in right now." });
    }

    const salt = Buffer.from(saltHex, "hex");
    const storedHash = Buffer.from(storedHashHex, "hex");
    const suppliedHash = Buffer.from(await scrypt(password, salt, storedHash.length));

    if (
      storedHash.length !== suppliedHash.length ||
      !timingSafeEqual(storedHash, suppliedHash)
    ) {
      return send(res, 401, { error: "Invalid email or password." });
    }

    return send(res, 200, {
      message: "Login successful.",
      user: {
        role: userRecord.role,
        name: userRecord.name,
        email: userRecord.email,
        phone: userRecord.phone,
      },
    });
  } catch (error) {
    console.error("Login request failed:", error?.message || "Unknown error");
    return send(res, 500, { error: "Unable to log in right now." });
  }
}
