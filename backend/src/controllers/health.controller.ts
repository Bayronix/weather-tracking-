import type { Request, Response, NextFunction } from "express";
import { pool } from "../db/pool.js";

export async function getHealth(req: Request, res: Response, next: NextFunction) {
  try {
    await pool.query("SELECT 1");
    res.json({ status: "ok", db: "connected" });
  } catch (error) {
    next(error);
  }
}
