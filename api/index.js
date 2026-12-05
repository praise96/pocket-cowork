import handler from '../serve_chat.js';

// All application routes are handled by the same zero-dependency Node server.
// Vercel invokes this function per request; no persistent server is started.
export default handler;