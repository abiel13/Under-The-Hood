import { Request, Response } from "express";
import { UrlService } from "../service/url.service";

interface ShortenRequestBody {
  original_url: string;
}

interface RedirectParams {
  code: string;
}

export class UrlController {
  service = new UrlService();

  shorten = async (
    req: Request<RedirectParams, unknown, ShortenRequestBody>,
    res: Response,
  ) => {
    const { original_url } = req.body;

    const result = await this.service.shorten(original_url);

    res.json(result);
  };

  redirect = async (req: Request<RedirectParams>, res: Response) => {
    const url = await this.service.redirect(req.params.code);

    res.redirect(url);
  };

  getUrls = async (_req: Request, res: Response) => {
    res.json(await this.service.getUrls());
  };
}
