import { Request, Response } from "express";
import GNewsService from "../services/gnews.service";

const validatePageParams = (req: Request) => {
  const page = Math.max(1, Number(req.query.page || 1));
  const pageSize = Math.min(50, Math.max(1, Number(req.query.pageSize || 10)));
  return { page, pageSize };
};

export function createNewsController(service: GNewsService) {
  return {
    async topHeadlines(req: Request, res: Response) {
      try {
        const { page, pageSize } = validatePageParams(req);
        const items = await service.topHeadlines(page, pageSize);
        res.json({ items });
      } catch (err: any) {
        console.error(err);
        res.status(502).json({ error: "Erro ao buscar notícias." });
      }
    },

    async search(req: Request, res: Response) {
      try {
        const q = String(req.query.q || "").trim();
        if (q.length < 3) return res.status(400).json({ error: "Termo de busca deve ter ao menos 3 caracteres." });
        const { page, pageSize } = validatePageParams(req);
        const items = await service.search(q, page, pageSize);
        res.json({ items });
      } catch (err: any) {
        console.error(err);
        res.status(502).json({ error: "Erro ao buscar notícias." });
      }
    },

    async byCategory(req: Request, res: Response) {
      try {
        const category = String(req.params.category || "").toLowerCase();
        const allowed = ["general","world","business","technology","entertainment","sports","science","health"];
        if (!allowed.includes(category)) return res.status(400).json({ error: "Categoria inválida." });
        const { page, pageSize } = validatePageParams(req);
        const items = await service.byCategory(category, page, pageSize);
        res.json({ items });
      } catch (err: any) {
        console.error(err);
        res.status(502).json({ error: "Erro ao buscar notícias." });
      }
    }
  };
}
