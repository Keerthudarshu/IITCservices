import express, { type Request, type Response } from "express";
import { registerRoutes } from "../server/routes";
import { createServer } from "http";

const app = express();
const httpServer = createServer(app);

app.use(express.json());
app.use(express.urlencoded({ extended: false }));

// Normalize URL path for Vercel Serverless Function routing
app.use((req, _res, next) => {
  // If Vercel passed the path via query parameter (e.g. ?path=jobs):
  if (req.query && req.query.path) {
    const subpath = Array.isArray(req.query.path) 
      ? req.query.path.join("/") 
      : req.query.path;
    delete req.query.path;
    
    const queryParams = new URLSearchParams();
    for (const [key, value] of Object.entries(req.query)) {
      if (Array.isArray(value)) {
        value.forEach(v => queryParams.append(key, String(v)));
      } else if (value !== undefined) {
        queryParams.append(key, String(value));
      }
    }
    const qs = queryParams.toString();
    req.url = `/api/${subpath}${qs ? `?${qs}` : ""}`;
  } else if (!req.url.startsWith("/api")) {
    req.url = `/api${req.url.startsWith("/") ? "" : "/"}${req.url}`;
  }
  next();
});

let initialized = false;
let initPromise: Promise<void> | null = null;

async function init() {
  if (!initialized) {
    if (!initPromise) {
      initPromise = (async () => {
        await registerRoutes(httpServer, app);
        initialized = true;
      })();
    }
    await initPromise;
  }
}

export default async function handler(req: Request, res: Response) {
  await init();
  return app(req, res);
}
