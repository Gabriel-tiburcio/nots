import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import rateLimit from "express-rate-limit";
import newsRouter from "./routes/news";

dotenv.config();

const PORT = Number(process.env.PORT || 4000);
const GNEWS_API_KEY = process.env.GNEWS_API_KEY;

if (!GNEWS_API_KEY) {
  console.error("Missing GNEWS_API_KEY. Configure .env or environment variables.");
  // Em ambientes de produção/dev precisamos garantir que a chave esteja presente.
  process.exit(1);
}

const app = express();
app.use(express.json());
app.use(cors());

const limiter = rateLimit({ windowMs: 60 * 1000, max: 60 });
app.use(limiter);

app.use("/api/news", newsRouter(GNEWS_API_KEY || ""));

app.get("/health", (_req, res) => res.json({ status: "ok" }));

app.listen(PORT, () => {
  console.log(`GNews backend running on port ${PORT}`);
});
