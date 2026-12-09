import "dotenv/config";

import app from "./src/app.js";
import { connectDatabase } from "./src/config/database.js";

const port = Number(process.env.PORT ?? 3000);

async function startServer() {
  try {
    await connectDatabase();

    app.listen(port, () => {
      console.log(`Server is running at http://localhost:${port}`);
    });
  } catch (error) {
    console.error("Failed to start server:", error);
    process.exitCode = 1;
  }
}

startServer();
