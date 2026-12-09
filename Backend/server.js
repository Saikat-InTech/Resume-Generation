import "dotenv/config";

import app from "./src/app.js";
import { connectDatabase } from "./src/config/database.js";
// import { invokeAi } from "./src/services/ai.service.js";

const port = Number(process.env.PORT ?? 3000);

if (!Number.isInteger(port) || port < 1 || port > 65535) {
  throw new Error("PORT must be an integer between 1 and 65535.");
}

async function startServer() {
  try {
    // 1. Connect MongoDB
    await connectDatabase();

    // 2. Test Gemini API
    // await invokeAi();

    // 3. Start Express server
    app.listen(port, () => {
      console.log(`Server is running at http://localhost:${port}`);
    });
  } catch (error) {
    console.error("Failed to start server:", error);
    process.exitCode = 1;
  }
}

startServer();
