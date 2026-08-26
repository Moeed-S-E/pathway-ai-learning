import type { NextFunction, Request, Response } from "express";

export function notFoundHandler(_request: Request, response: Response) { response.status(404).json({ error: "API route was not found." }); }

// eslint-disable-next-line @typescript-eslint/no-unused-vars
export function errorHandler(error: unknown, _request: Request, response: Response, _next: NextFunction) {
  const message = error instanceof Error ? error.message : "Unexpected server error.";
  response.status(500).json({ error: message });
}
