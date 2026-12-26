import Session from "../models/session.js";
import {
  clearSessionCookie,
  getSessionToken,
  hashSessionToken,
} from "../utils/auth.js";

const requireAuth = async (req, res, next) => {
  const token = getSessionToken(req);
  if (!token) {
    return res.status(401).json({ message: "Sign in to continue." });
  }

  try {
    const session = await Session.findOne({
      tokenHash: hashSessionToken(token),
      expiresAt: { $gt: new Date() },
    }).populate("userId", "name email");

    if (!session?.userId) {
      clearSessionCookie(res);
      return res.status(401).json({ message: "Your session has expired." });
    }

    req.user = session.userId;
    return next();
  } catch (error) {
    console.error("Unable to verify the customer session:", error);
    return res.status(500).json({ message: "Unable to verify your session." });
  }
};

export default requireAuth;
