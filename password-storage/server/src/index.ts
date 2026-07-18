import express from "express";
import { initializeDatabase } from "./db/database";
import authRoutes from "./routes/auth.route";
import cors from "cors";

const PORT = process.env.PORT || 3000;

async function startServer() {
  const app = express();

  app.use(express.json());
  app.use(cors());

  try {
      await  initializeDatabase()
  }
  catch(err:any) {
    throw err
  }

  app.use("/api/auth", authRoutes);
 


  app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
  });
}

startServer();
