import { carry, type NotesEnv } from "../../server/notes.ts";

export const onRequest = ({ request, env }: { request: Request; env: NotesEnv }) => carry(request, env);
