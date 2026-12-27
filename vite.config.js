import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";

function localApiChatPlugin() {
  return {
    name: "local-api-chat",
    configureServer(server) {
      server.middlewares.use("/api/chat", async (req, res) => {
        const env = loadEnv(server.config.mode, process.cwd(), "");
        if (env.GEMINI_API_KEY && !process.env.GEMINI_API_KEY) {
          process.env.GEMINI_API_KEY = env.GEMINI_API_KEY;
        }

        let rawBody = "";
        req.on("data", (chunk) => {
          rawBody += chunk;
        });

        req.on("end", async () => {
          try {
            req.body = rawBody ? JSON.parse(rawBody) : {};
          } catch {
            res.statusCode = 400;
            res.setHeader("Content-Type", "application/json");
            res.end(JSON.stringify({ error: "Invalid JSON payload." }));
            return;
          }

          const wrappedRes = {
            setHeader: (k, v) => res.setHeader(k, v),
            status: (code) => {
              res.statusCode = code;
              return wrappedRes;
            },
            json: (data) => {
              res.setHeader("Content-Type", "application/json");
              res.end(JSON.stringify(data));
            },
          };

          try {
            const { default: handler } = await import("./api/chat.js");
            await handler(req, wrappedRes);
          } catch (err) {
            res.statusCode = 500;
            res.setHeader("Content-Type", "application/json");
            res.end(JSON.stringify({ error: "Local API handler failed." }));
          }
        });
      });
    },
  };
}

export default defineConfig({
  plugins: [react(), localApiChatPlugin()],
  build: {
    outDir: "dist",
    sourcemap: false,
  },
});
