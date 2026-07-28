import { Router } from "express";
import { UrlController } from "../controller/url.controller";

const router=Router();

const controller=new UrlController();

router.post("/shorten",controller.shorten);

router.get("/urls",controller.getUrls);

router.get("/:code",controller.redirect);

export default router;