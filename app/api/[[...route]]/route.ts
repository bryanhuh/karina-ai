import { Hono } from "hono";
import { handle } from "hono/vercel";
import db from "@/lib/db";

export const runtime = "nodejs";

const app = new Hono().basePath("/api");

app.get("/photos", (c) => {
  const category = c.req.query("category");
  const photos =
    category && category !== "All"
      ? db.prepare("SELECT * FROM photos WHERE category = ? ORDER BY date DESC").all(category)
      : db.prepare("SELECT * FROM photos ORDER BY date DESC").all();
  return c.json(photos);
});

app.get("/videos", (c) => {
  const category = c.req.query("category");
  const videos =
    category && category !== "All"
      ? db.prepare("SELECT * FROM videos WHERE category = ? ORDER BY date DESC").all(category)
      : db.prepare("SELECT * FROM videos ORDER BY date DESC").all();
  return c.json(videos);
});

app.get("/events", (c) => {
  const events = db.prepare("SELECT * FROM events ORDER BY date ASC").all();
  return c.json(events);
});

app.get("/random", (c) => {
  const photo = db.prepare("SELECT * FROM photos ORDER BY RANDOM() LIMIT 1").get();
  const video = db.prepare("SELECT * FROM videos ORDER BY RANDOM() LIMIT 1").get();
  return c.json({ photo, video });
});

app.get("/idol", (c) => {
  const idol = db.prepare('SELECT * FROM idols WHERE name = "Karina" LIMIT 1').get();
  return c.json(idol);
});

export const GET = handle(app);
export const POST = handle(app);
