import express, { type Request, type Response } from "express";
import { registerRoutes } from "../server/routes";
import { createServer } from "http";

const app = express();
const httpServer = createServer(app);

// 1. Enable Global CORS & Preflight handling
app.use((req, res, next) => {
  res.header("Access-Control-Allow-Origin", "*");
  res.header("Access-Control-Allow-Methods", "GET, POST, PATCH, DELETE, OPTIONS");
  res.header("Access-Control-Allow-Headers", "Content-Type, Authorization, X-Requested-With");
  if (req.method === "OPTIONS") {
    return res.status(200).end();
  }
  next();
});

// 2. Request Parsers
app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ extended: false, limit: "10mb" }));

// 3. Robust URL Normalization for Vercel Serverless Function Routing
app.use((req, _res, next) => {
  // Scenario A: Path passed via query string rewrite: /api?path=admin/metrics
  if (req.query && req.query.path) {
    const rawPath = String(req.query.path);
    delete req.query.path;
    
    // Reconstruct remaining query parameters (e.g. ?status=all&search=)
    const q = new URLSearchParams();
    for (const [k, v] of Object.entries(req.query)) {
      if (v !== undefined) {
        if (Array.isArray(v)) {
          v.forEach(val => q.append(k, String(val)));
        } else {
          q.append(k, String(v));
        }
      }
    }
    const qs = q.toString();
    const cleanSubpath = rawPath.replace(/^\/+/, "");
    req.url = `/api/${cleanSubpath}${qs ? `?${qs}` : ""}`;
  }
  // Scenario B: Path passed via Vercel dynamic slug: req.query.slug = ['jobs'] or ['admin', 'metrics']
  else if (req.query && req.query.slug) {
    const slugArr = Array.isArray(req.query.slug) ? req.query.slug : [req.query.slug];
    delete req.query.slug;
    
    const q = new URLSearchParams();
    for (const [k, v] of Object.entries(req.query)) {
      if (v !== undefined) {
        if (Array.isArray(v)) {
          v.forEach(val => q.append(k, String(val)));
        } else {
          q.append(k, String(v));
        }
      }
    }
    const qs = q.toString();
    const subpath = slugArr.map(s => String(s)).join("/");
    req.url = `/api/${subpath}${qs ? `?${qs}` : ""}`;
  }
  // Scenario C: Path passed via x-matched-path header by Vercel Edge
  else if (req.headers["x-matched-path"]) {
    const matched = String(req.headers["x-matched-path"]);
    if (matched.startsWith("/api/")) {
      const qs = req.url.includes("?") ? `?${req.url.split("?")[1]}` : "";
      req.url = `${matched}${qs}`;
    }
  }
  // Scenario D: Path does not start with /api (e.g. /jobs)
  else if (!req.url.startsWith("/api")) {
    req.url = `/api${req.url.startsWith("/") ? "" : "/"}${req.url}`;
  }

  next();
});

// 4. Root API Health Check
app.get("/api", (_req: Request, res: Response) => {
  res.json({
    status: "healthy",
    service: "International IT Consultant Enterprise API",
    version: "2.0.0",
    endpoints: [
      "/api/jobs",
      "/api/employer-inquiries",
      "/api/candidates",
      "/api/admin/metrics"
    ]
  });
});

// 5. Register All Application Routes
registerRoutes(httpServer, app);

// 6. Final Catch-All 404 (Guarantees response is ALWAYS ended, preventing Vercel function timeout)
app.use((req: Request, res: Response) => {
  res.status(404).json({
    message: `API route not found: ${req.method} ${req.url}`,
    path: req.url
  });
});

// 7. Global Serverless Error Handler
app.use((err: any, _req: Request, res: Response, _next: any) => {
  console.error("Vercel Serverless Error:", err);
  res.status(err.status || 500).json({
    message: err.message || "Internal Server Error",
    error: process.env.NODE_ENV === "production" ? undefined : String(err)
  });
});

export default app;
