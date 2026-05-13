import { createServer } from "node:http";
import { createTask } from "./tasks.js";

const server = createServer(async (req, res) => {
  if (req.method === "GET" && req.url === "/health") return json(res, 200, { ok: true });
  if (req.method === "POST" && req.url === "/tasks") {
    try {
      const body = await readJson(req);
      return json(res, 201, createTask(body));
    } catch (error) {
      return json(res, 400, { error: error.message });
    }
  }
  return json(res, 404, { error: "not found" });
});

function json(res, status, body) { res.writeHead(status, { "content-type": "application/json" }); res.end(JSON.stringify(body)); }
function readJson(req) { return new Promise((resolve, reject) => { let raw = ""; req.on("data", c => raw += c); req.on("end", () => { try { resolve(raw ? JSON.parse(raw) : {}); } catch { reject(new Error("invalid json")); } }); }); }

if (process.env.NODE_ENV !== "test") server.listen(process.env.PORT || 3000);
export { server };
