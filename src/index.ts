import { Hono } from "hono";
import createApp from "./config/create-app.js";
import env from "./env.js";

const app = createApp();

app.get("/", (c) => {
  return c.text(`Hello Hono! ${env.NODE_ENV}`);
});

export default app;
