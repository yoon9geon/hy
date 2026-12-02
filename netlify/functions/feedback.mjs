import { handleFeedback } from "../../server/feedback.mjs";
export default async (request) => handleFeedback(request, process.env);
export const config = { path: "/api/feedback" };
