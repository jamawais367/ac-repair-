import { type Request, type Response, type NextFunction } from "express";

export function basicAuth(req: Request, res: Response, next: NextFunction) {
  const authHeader = req.headers["authorization"];

  if (!authHeader || !authHeader.startsWith("Basic ")) {
    res.setHeader("WWW-Authenticate", 'Basic realm="API"');
    res.status(401).json({ error: "Authentication required" });
    return;
  }

  const base64Credentials = authHeader.slice("Basic ".length);
  const credentials = Buffer.from(base64Credentials, "base64").toString("utf-8");
  const [username, ...passwordParts] = credentials.split(":");
  const password = passwordParts.join(":");

  const expectedUsername = process.env["API_USERNAME"];
  const expectedPassword = process.env["API_PASSWORD"];

  if (!expectedUsername || !expectedPassword) {
    res.status(500).json({ error: "Server authentication not configured" });
    return;
  }

  if (username !== expectedUsername || password !== expectedPassword) {
    res.setHeader("WWW-Authenticate", 'Basic realm="API"');
    res.status(401).json({ error: "Invalid credentials" });
    return;
  }

  next();
}
