import { door, type DoorEnv } from "../server/qa-door.ts";

export const onRequest = ({ request, env, next }: { request: Request; env: DoorEnv; next: () => Promise<Response> }) => door(request, env, next);
