import type { VercelRequest, VercelResponse } from "@vercel/node";
import { kv } from "@vercel/kv";
import { DEFAULT_SITE_CONTENT } from "../shared/site-content";

const CONTENT_KEY = "site-content:v1";

function isAuthorized(req: VercelRequest) {
  const expectedPassword = process.env.ADMIN_PASSWORD;
  if (!expectedPassword) {
    return false;
  }

  const providedPassword = req.headers["x-admin-password"];
  return providedPassword === expectedPassword;
}

async function getStoredContent() {
  const content = await kv.get(CONTENT_KEY);
  return content ?? DEFAULT_SITE_CONTENT;
}

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method === "GET") {
    try {
      const content = await getStoredContent();
      return res.status(200).json({ content });
    } catch {
      return res.status(200).json({ content: DEFAULT_SITE_CONTENT });
    }
  }

  if (req.method === "PUT") {
    if (!isAuthorized(req)) {
      return res.status(401).json({ message: "Unauthorized. Set ADMIN_PASSWORD and use it in admin panel." });
    }

    const content = req.body?.content;
    if (!content || typeof content !== "object") {
      return res.status(400).json({ message: "Invalid payload. Expected { content: {...} }" });
    }

    try {
      await kv.set(CONTENT_KEY, content);
      return res.status(200).json({ message: "Content saved", content });
    } catch {
      return res.status(500).json({
        message: "Failed to save content. Make sure Vercel KV is connected and environment variables are available.",
      });
    }
  }

  return res.status(405).json({ message: "Method not allowed" });
}
