import express from "express";
import cors from "cors";
import type { Request, Response, NextFunction } from "express";
import { env } from "./config/env.js";
import { healthRouter } from "./routes/health.routes.js";

const app = express();

app.use(cors({ origin: env.frontendOrigin }));
app.use(express.json());

app.use("/api", healthRouter);

app.use((err: unknown, req: Request, res: Response, next: NextFunction) => {
  console.error(err);
  res.status(500).json({ status: "error", message: "Internal server error" });
});

app.listen(env.port, () => {
  console.log(`Backend listening on http://localhost:${env.port}`);
});
