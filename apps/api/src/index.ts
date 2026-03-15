import { Hono } from "hono";

const app = new Hono();

app.get("/", (c) => {
  return c.json({
    name: "managely-api",
    ok: true,
  });
});

app.get("/health", (c) => {
  return c.json({ ok: true });
});

export default app;
