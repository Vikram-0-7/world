import { Router, type IRouter } from "express";
import { countriesData, getCountryByCode } from "../data/countries.js";

const router: IRouter = Router();

router.get("/countries", (_req, res) => {
  res.json(countriesData);
});

router.get("/countries/:code", (req, res) => {
  const country = getCountryByCode(req.params.code);
  if (!country) {
    res.status(404).json({ error: "Country not found" });
    return;
  }
  res.json(country);
});

export default router;
