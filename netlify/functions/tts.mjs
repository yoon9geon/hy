import { handleTts } from "../../server/tts.mjs";
export default async (request) => handleTts(request, process.env);
export const config = { path: "/api/tts" };
