import express from "express";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const app = express();
const port = Number(process.env.PORT) || 8080;
const dist = path.join(__dirname, "dist");

app.use(express.static(dist, { extensions: ["html"] }));

app.use((_req, res) => {
  res.status(404).sendFile(path.join(dist, "404.html"));
});

app.listen(port, "0.0.0.0", () => {
  console.log(`estastriste.com listening on ${port}`);
});
