import "dotenv/config";

import express from "express";
import { PrismaClient } from "../../generated/prisma/client.ts";
import { PrismaPg } from "@prisma/adapter-pg";
import { Pool } from "pg";

const app = express();

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

const adapter = new PrismaPg(pool);

const prisma = new PrismaClient({
  adapter,
});

app.use(express.json());

app.get("/", (_req, res) => {
  res.json({
    message: "API is running",
  });
});

app.post("/post", (req, res) => {
  res.json({
    message: "POST request successful",
    data: req.body,
  });
});

app.listen(3000, () => {
  console.log("Server running..!");
});