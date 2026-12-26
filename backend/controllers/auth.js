import { randomBytes } from "node:crypto";
import Session from "../models/session.js";
import User from "../models/user.js";
import {
  clearSessionCookie,
  getSessionToken,
  hashPassword,
  hashSessionToken,
  setSessionCookie,
  SESSION_DURATION_SECONDS,
  verifyPassword,
} from "../utils/auth.js";

const publicUser = (user) => ({
  id: user._id,
  name: user.name,
  email: user.email,
});

const createSession = async (userId, res) => {
  const token = randomBytes(32).toString("base64url");
  const expiresAt = new Date(Date.now() + SESSION_DURATION_SECONDS * 1000);
  await Session.create({ userId, tokenHash: hashSessionToken(token), expiresAt });
  setSessionCookie(res, token);
};

export const register = async (req, res) => {
  const body = req.body && typeof req.body === "object" ? req.body : {};
  const name = typeof body.name === "string" ? body.name.trim() : "";
  const email =
    typeof body.email === "string" ? body.email.trim().toLowerCase() : "";
  const password = typeof body.password === "string" ? body.password : "";

  if (!name || name.length > 80) {
    return res.status(400).json({ message: "Enter a name of 1 to 80 characters." });
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 254) {
    return res.status(400).json({ message: "Enter a valid email address." });
  }
  if (password.length < 8 || password.length > 128) {
    return res.status(400).json({ message: "Password must be 8 to 128 characters." });
  }

  try {
    const user = await User.create({
      name,
      email,
      passwordHash: await hashPassword(password),
    });
    await createSession(user._id, res);
    return res.status(201).json({ user: publicUser(user) });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({ message: "An account with that email already exists." });
    }
    console.error("Unable to register customer:", error);
    return res.status(500).json({ message: "Unable to create your account." });
  }
};

export const login = async (req, res) => {
  const body = req.body && typeof req.body === "object" ? req.body : {};
  const email =
    typeof body.email === "string" ? body.email.trim().toLowerCase() : "";
  const password = typeof body.password === "string" ? body.password : "";

  if (!email || email.length > 254 || !password || password.length > 128) {
    return res.status(400).json({ message: "Email and password are required." });
  }

  try {
    const user = await User.findOne({ email }).select("+passwordHash");
    const passwordMatches =
      user && (await verifyPassword(password, user.passwordHash));

    if (!user || !passwordMatches) {
      return res.status(401).json({ message: "Email or password is incorrect." });
    }

    await createSession(user._id, res);
    return res.status(200).json({ user: publicUser(user) });
  } catch (error) {
    console.error("Unable to sign in customer:", error);
    return res.status(500).json({ message: "Unable to sign in right now." });
  }
};

export const getCurrentUser = (req, res) =>
  res.status(200).json({ user: publicUser(req.user) });

export const logout = async (req, res) => {
  const token = getSessionToken(req);

  try {
    if (token) {
      await Session.deleteOne({ tokenHash: hashSessionToken(token) });
    }
    clearSessionCookie(res);
    return res.status(200).json({ message: "Signed out." });
  } catch (error) {
    console.error("Unable to sign out customer:", error);
    return res.status(500).json({ message: "Unable to sign out right now." });
  }
};
