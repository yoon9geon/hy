import { handleApi } from "../../server/assessment.mjs";
export default async (request) => handleApi(request, process.env);
export const config = { path: "/api/assess" };
