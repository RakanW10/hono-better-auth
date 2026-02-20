import type { AppBinding, AppOpenAPI } from "./types.js";
import { OpenAPIHono } from "@hono/zod-openapi";
import { requestId } from "hono/request-id";

import { pinoLogger } from "../middlewares/pino-logger.js";

export function createRouter(): AppOpenAPI {
  return new OpenAPIHono<AppBinding>({
    strict: false,
  });
}

export default function createApp(): AppOpenAPI {
  const app = createRouter();
  app.use(requestId());
  app.use(pinoLogger());
  return app;
}
