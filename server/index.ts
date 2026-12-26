// Minimal server for the hosted web app: serves dist/ behind Sign in with publik.
import { randomUUID } from "node:crypto";
import { createServer, type IncomingMessage, type ServerResponse } from "node:http";
import { existsSync } from "node:fs";
import { readFile } from "node:fs/promises";
import { dirname, extname, join, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";
import {
  USES_AI,
  ensureUser,
  gatePage,
  planFor,
  trackActive,
  useStore,
} from "./publik.server.ts";
import { fileStore } from "./store.ts";

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const DIST = join(ROOT, "dist");
const COOKIE = "youriq_uid";
const USER_ID = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

const DATA_FILE = process.env.PUBLIK_DATA_FILE || join(ROOT, ".publik-data", "users.json");
useStore(fileStore(DATA_FILE));

function parseCookies(header: string | undefined): Record<string, string> {
  const out: Record<string, string> = {};
  for (const part of (header ?? "").split(";")) {
    const i = part.indexOf("=");
    if (i === -1) continue;
    out[part.slice(0, i).trim()] = decodeURIComponent(part.slice(i + 1).trim());
  }
  return out;
}

function userIdOf(req: IncomingMessage): string | null {
  const id = parseCookies(req.headers.cookie)[COOKIE];
  return id && USER_ID.test(id) ? id : null;
}

function setUserCookie(req: IncomingMessage, res: ServerResponse, id: string): void {
  const secure = req.headers["x-forwarded-proto"] === "https" || (req.socket as { encrypted?: boolean }).encrypted;
  res.setHeader(
    "set-cookie",
    `${COOKIE}=${id}; Path=/; Max-Age=31536000; HttpOnly; SameSite=Lax${secure ? "; Secure" : ""}`,
  );
}

function ensureUserId(req: IncomingMessage, res: ServerResponse): string {
  const existing = userIdOf(req);
  if (existing) return existing;
  const id = randomUUID();
  setUserCookie(req, res, id);
  return id;
}

const MIME: Record<string, string> = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".mjs": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".gif": "image/gif",
  ".ico": "image/x-icon",
  ".woff2": "font/woff2",
  ".txt": "text/plain; charset=utf-8",
  ".map": "application/json; charset=utf-8",
};

function isAsset(pathname: string): boolean {
  if (pathname.startsWith("/assets/")) return true;
  return extname(pathname) !== "" && !pathname.toLowerCase().endsWith(".html");
}

function sendJson(res: ServerResponse, status: number, value: unknown): void {
  const body = JSON.stringify(value);
  res.writeHead(status, {
    "content-type": "application/json; charset=utf-8",
    "cache-control": "no-store",
    "x-content-type-options": "nosniff",
  });
  res.end(body);
}

function sendHtml(res: ServerResponse, status: number, html: string): void {
  res.writeHead(status, {
    "content-type": "text/html; charset=utf-8",
    "cache-control": "no-store",
    "x-content-type-options": "nosniff",
  });
  res.end(html);
}

async function serveFile(res: ServerResponse, file: string, head = false): Promise<void> {
  const body = await readFile(file);
  res.writeHead(200, {
    "content-type": MIME[extname(file).toLowerCase()] ?? "application/octet-stream",
    "content-length": body.length,
    "cache-control": file.endsWith("index.html") ? "no-store" : "public, max-age=3600",
    "x-content-type-options": "nosniff",
  });
  res.end(head ? undefined : body);
}

function distPath(pathname: string): string | null {
  let decoded: string;
  try {
    decoded = decodeURIComponent(pathname);
  } catch {
    return null;
  }
  const candidate = resolve(DIST, `.${decoded === "/" ? "/index.html" : decoded}`);
  return candidate === DIST || candidate.startsWith(DIST + sep) ? candidate : null;
}

const server = createServer(async (req, res) => {
  try {
    if (req.method !== "GET" && req.method !== "HEAD") {
      res.setHeader("allow", "GET, HEAD");
      sendJson(res, 405, { error: "method_not_allowed" });
      return;
    }
    const url = new URL(req.url ?? "/", "http://localhost");
    const pathname = url.pathname;
    const head = req.method === "HEAD";

    if (pathname === "/publik/status") {
      const userId = userIdOf(req);
      if (!userId) {
        sendJson(res, 200, { state: "signed_out" });
        return;
      }
      const state = await ensureUser(userId);
      sendJson(res, 200, { state: state.state });
      return;
    }

    if (pathname === "/publik/plan") {
      const userId = userIdOf(req);
      const plan = userId ? await planFor(userId) : { insideUrl: null, url: null };
      sendJson(res, 200, plan);
      return;
    }

    if (isAsset(pathname)) {
      const file = distPath(pathname);
      if (file && existsSync(file)) {
        await serveFile(res, file, head);
        return;
      }
      res.writeHead(404, { "content-type": "text/plain; charset=utf-8" });
      res.end("Not found");
      return;
    }

    const userId = ensureUserId(req, res);
    const state = await ensureUser(userId);
    if (state.state !== "claimed") {
      sendHtml(res, state.state === "sign_in" ? 200 : 503, gatePage(state, "/publik/status"));
      return;
    }
    void trackActive(userId);
    const index = join(DIST, "index.html");
    if (!existsSync(index)) {
      res.writeHead(503, { "content-type": "text/plain; charset=utf-8" });
      res.end("Build the app first: pnpm run build");
      return;
    }
    await serveFile(res, index, head);
  } catch (err) {
    const message = err instanceof Error ? err.message : String(err);
    console.error(`server error: ${message}`);
    if (!res.headersSent) {
      res.writeHead(500, { "content-type": "text/plain; charset=utf-8" });
    }
    res.end("Server error");
  }
});

const PORT = Number(process.env.PORT || 4173);
const HOST = process.env.HOST || "0.0.0.0";
server.listen(PORT, HOST, () => {
  console.log(`yourIq server: http://localhost:${PORT} (publik API: ${USES_AI ? "on" : "off"})`);
});
