const express = require("express");
const { Client } = require("pg");

const app = express();

const PORT_NO = 5000;

async function connectDB() {
    let client;
  while (true) {

    try {

      client = new Client({
        host: "db",
        user: "postgres",
        password: "postgres",
        database: "myapp",
        port: 5432,
      });

      await client.connect();

      console.log("Connected to PostgreSQL");

      break;

    } catch (err) {

      console.log("DB not ready, retrying in 5 seconds...");
      console.error(err.message);

      await new Promise(res => setTimeout(res, 5000));
    }
  }
  return client;
}

async function startServer() {

  const client = await connectDB();

  app.get("/", async (req, res) => {

    try {

      const result = await client.query("SELECT NOW()");

      res.json(result.rows[0]);

    } catch (err) {

      res.status(500).json({
        error: err.message
      });
    }
  });

  app.listen(PORT_NO, () => {
    console.log(`Backend running on PORT : ${PORT_NO}`);
  });
}

startServer();