import { handle } from "../../../server/app.ts";
import type { Env } from "../../../server/env.ts";

export const onRequest = ({ request, env }: { request: Request; env: Env }) => handle(request, env);
