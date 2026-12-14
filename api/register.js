import { put } from "@vercel/blob";
import {
  createHash,
  randomBytes,
  scrypt as scryptCallback,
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
  return res.end(JSON.stringify(payload));
}
export default async function handler(req, res) {
  setCors(req, res);

  if (req.method === "OPTIONS") {
    return res.status(204).end();
  }

if (req.method !== "POST") {
  res.setHeader("Allow", "POST");    return send(res, 405, { error: "Method not allowed. Use POST." });
  }

  if (!process.env.BLOB_READ_WRITE_TOKEN) {
    return send(res, 503, { error: "Registration storage is not configured." });
  }

  try {
    const { role, name, email, phone, password } = req.body || {};

    const cleanRole = typeof role === "string" ? role.trim() : "";
    const cleanName = typeof name === "string" ? name.trim() : "";
    const cleanEmail = typeof email === "string" ? email.trim().toLowerCase() : "";
    const cleanPhone = typeof phone === "string" ? phone.trim() : "";

    if (!["Patient", "Doctor"].includes(cleanRole)) {
      return send(res, 400, { error: "Role must be Patient or Doctor." });
    }
    if (cleanName.length < 2 || cleanName.length > 100) {
      return send(res, 400, { error: "Name must be between 2 and 100 characters." });
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      return send(res, 400, { error: "Please provide a valid email address." });
    }
    if (cleanPhone.length < 7 || cleanPhone.length > 25) {
      return send(res, 400, { error: "Please provide a valid phone number." });
    }
    if (typeof password !== "string" || password.length < 8 || password.length > 200) {
      return send(res, 400, { error: "Password must be between 8 and 200 characters." });
    }

    const emailKey = createHash("sha256").update(cleanEmail).digest("hex");
    const salt = randomBytes(16);
    const derivedKey = await scrypt(password, salt, 64);

    const userRecord = {
      role: cleanRole,
      name: cleanName,
      email: cleanEmail,
      phone: cleanPhone,
      passwordHash: `${salt.toString("hex")}:${Buffer.from(derivedKey).toString("hex")}`,
      createdAt: new Date().toISOString(),
    };

    await put(`registrations/${emailKey}.json`, JSON.stringify(userRecord), {
      access: "private",
      contentType: "application/json",
      addRandomSuffix: false,
    });

    return send(res, 201, {
      message: "User registered successfully.",
      user: {
        role: userRecord.role,
        name: userRecord.name,
        email: userRecord.email,
        phone: userRecord.phone,
        createdAt: userRecord.createdAt,
      },
    });
  } catch (error) {
    const message = String(error?.message || "");
    if (/already exists|blob.*exist|conflict/i.test(message)) {
      return send(res, 409, { error: "An account with this email already exists." });
    }

    console.error("Registration request failed:", error?.message || "Unknown error");
    return send(res, 500, { error: "Unable to register user right now." });
  }
}
