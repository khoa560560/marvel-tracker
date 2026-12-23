// J.A.R.V.I.S. production entry — keep auth and CORS in the shared handler.
import { handleJarvisRequest } from "./handler.ts";
Deno.serve((req: Request) => handleJarvisRequest(req));
