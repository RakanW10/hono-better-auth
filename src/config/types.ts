import type { OpenAPIHono, RouteConfig, RouteHandler } from "@hono/zod-openapi";
import type pino from "pino";

export interface AppBinding {
  Variables: {
    logger: pino.Logger;
  };
}

export type AppOpenAPI = OpenAPIHono<AppBinding>;

export type AppRouteHandler<R extends RouteConfig> = RouteHandler<
  R,
  AppBinding
>;
