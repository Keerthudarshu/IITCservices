import express, { type Request, type Response } from "express";
import { registerRoutes } from "./routes";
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

// 3. Safe URL Normalization for Vercel Serverless Function Routing
// Never mutate req.query directly as @vercel/node makes req.query a read-only getter
app.use((req, _res, next) => {
  try {
    const rawUrl = req.url || "/";
    const urlObj = new URL(rawUrl, "http://localhost");
    const rawPathFromQuery = req.query?.path ?? urlObj.searchParams.get("path");
    const pathParam = Array.isArray(rawPathFromQuery)
      ? String(rawPathFromQuery[0])
      : typeof rawPathFromQuery === "string"
        ? rawPathFromQuery
        : undefined;

    if (pathParam) {
      const cleanSubpath = pathParam.replace(/^\/+/, "");
      urlObj.searchParams.delete("path");
      const qs = urlObj.searchParams.toString();
      req.url = `/api/${cleanSubpath}${qs ? `?${qs}` : ""}`;
    } else if (!urlObj.pathname.startsWith("/api")) {
      const cleanPath = urlObj.pathname.replace(/^\/+/, "");
      const qs = urlObj.searchParams.toString();
      req.url = `/api${cleanPath ? `/${cleanPath}` : ""}${qs ? `?${qs}` : ""}`;
    }
  } catch (err) {
    console.error("URL Normalization Error:", err);
  }
  next();
});

// 4. Root API Health Check
app.get(["/api", "/api/"], (_req: Request, res: Response) => {
  res.json({
    status: "healthy",
    service: "International IT Consultant Enterprise API",
    version: "2.0.0",
    endpoints: [
      "/api/jobs",
      "/api/employer-inquiries",
      "/api/candidates",
      "/api/admin/metrics",
    ],
  });
});

// 5. Register All Application Routes
registerRoutes(httpServer, app);

// 6. Final Catch-All 404 (Guarantees response is ALWAYS ended)
app.use((req: Request, res: Response) => {
  res.status(404).json({
    message: `API route not found: ${req.method} ${req.url}`,
    path: req.url,
  });
});

// 7. Global Serverless Error Handler
app.use((err: any, _req: Request, res: Response, _next: any) => {
  console.error("Vercel Serverless Error:", err);
  res.status(err.status || 500).json({
    message: err.message || "Internal Server Error",
    error: process.env.NODE_ENV === "production" ? undefined : String(err),
  });
});

export default app;
