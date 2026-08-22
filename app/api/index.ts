import "dotenv/config";

import express from "express";
import cors from "cors";
import bcrypt from "bcrypt"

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

app.use(cors());
app.use(express.json());

app.get("/", (_req, res) => {
  res.json({
    message: "API is running",
  });
});

app.post("/post", async (req, res) => {
  try {
    
    const { name, username, email, password } = req.body;
   let hashPassword = await bcrypt.hash(password,11)
    const registration = await prisma.registration.create({
      data: {
        name,
        username,
        email,
        password : hashPassword,
      },
    });

    res.status(201).json({
      message: "Registration successful",
      data: registration,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Registration failed",
    });
  }
});

app.listen(3000, () => {
  console.log("Server running..!");
});