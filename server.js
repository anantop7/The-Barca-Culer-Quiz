import express from "express";
import crypto from "node:crypto";

const app = express();
const PORT = process.env.PORT || 3000;
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || "change-this-password";
const appData = { visits: [], attempts: [] };

app.use(express.json());
app.use(express.static("public"));

function getClientIp(req) {
  // Use the platform's trusted proxy header when deployed behind a proxy.
  const forwarded = req.headers["x-forwarded-for"];
  return (typeof forwarded === "string" ? forwarded.split(",")[0].trim() : req.socket.remoteAddress) || "";
}
function adminOnly(req, res, next) {
  const supplied = req.headers.authorization?.replace(/^Bearer\s+/i, "");
  if (!supplied || supplied !== ADMIN_PASSWORD) return res.status(401).json({ error: "Unauthorized" });
  next();
}
async function approximateCity(ip) {
  if (!ip || ip === "::1" || ip.startsWith("127.") || ip.startsWith("10.") || ip.startsWith("192.168.") || ip.startsWith("::ffff:127.")) {
    return { city: "Unknown / local network", region: "", country: "" };
  }
  try {
    const response = await fetch(`https://ipwho.is/${encodeURIComponent(ip)}`);
    const data = await response.json();
    if (!data.success) return { city: "Unknown", region: "", country: "" };
    return { city: data.city || "Unknown", region: data.region || "", country: data.country || "" };
  } catch {
    return { city: "Unknown", region: "", country: "" };
  }
}
app.post("/api/visit", async (req, res) => {
  const ip = getClientIp(req);
  const place = await approximateCity(ip);
  appData.visits.unshift({
    id: crypto.randomUUID(),
    ...place,
    time: new Date().toISOString(),
    page: "quiz"
  });
  appData.visits = appData.visits.slice(0, 500);
  res.json({ ok: true });
});
app.post("/api/attempt", (req, res) => {
  const nickname = String(req.body.nickname || "Anonymous").trim().slice(0, 24);
  const score = Math.max(0, Math.min(20, Number(req.body.score) || 0));
  appData.attempts.unshift({ nickname, score, time: new Date().toISOString() });
  appData.attempts = appData.attempts.slice(0, 500);
  res.json({ ok: true });
});
app.get("/api/admin", adminOnly, (req, res) => {
  res.json({ visits: appData.visits, attempts: appData.attempts });
});
app.listen(PORT, () => console.log(`The Barca Culer Quiz running on ${PORT}`));
