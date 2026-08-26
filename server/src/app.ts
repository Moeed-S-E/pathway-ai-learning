import cors from "cors";
import dotenv from "dotenv";
import express from "express";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { errorHandler, notFoundHandler } from "./middleware/error.middleware.js";
import { apiRouter } from "./routes/index.js";

dotenv.config();
dotenv.config({ path: path.resolve(process.cwd(), "..", ".env") });

export function createApp() {
  const app = express();
  app.use(cors());
  app.use(express.json({ limit: "1mb" }));
  app.use("/api", apiRouter);
  return app;
}

export async function attachClient(app: express.Express) {
  const here = path.dirname(fileURLToPath(import.meta.url));
  const clientDirectory = path.resolve(here, "../../client");
  if (process.env.NODE_ENV !== "production") {
    const { createServer } = await import("vite");
    const vite = await createServer({
      root: clientDirectory,
      server: { middlewareMode: true, allowedHosts: true, hmr: { port: 24678 } },
      appType: "custom"
    });
    app.use(vite.middlewares);
    app.use("*", async (request, response, next) => {
      if (request.originalUrl.startsWith("/api/")) return next();
      try {
        const template = await readFile(path.join(clientDirectory, "index.html"), "utf8");
        const html = await vite.transformIndexHtml(request.originalUrl, template);
        return response.status(200).type("html").send(html);
      } catch (error) { return next(error); }
    });
    return;
  }
  const distDirectory = path.join(clientDirectory, "dist");
  app.use(express.static(distDirectory));
  app.get("*", (_request, response) => response.sendFile(path.join(distDirectory, "index.html")));
}

export function attachApiErrors(app: express.Express) { app.use("/api", notFoundHandler); app.use(errorHandler); }
