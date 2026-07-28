import express from "express";
import { initializeDatabase } from "./db/database";
import cors from "cors";
import urlRoutes from "./routes/url.routes";

const PORT =  3000;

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

 app.use("/api",urlRoutes);
 

  app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
  });
}

startServer();
