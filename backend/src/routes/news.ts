import { Router } from "express";
import GNewsService from "../services/gnews.service";
import { createNewsController } from "../controllers/news.controller";

export default function newsRouter(apiKey: string) {
  const router = Router();
  const svc = new GNewsService(apiKey);
  const ctrl = createNewsController(svc);

  router.get("/top-headlines", ctrl.topHeadlines);
  router.get("/search", ctrl.search);
  router.get("/category/:category", ctrl.byCategory);

  return router;
}
