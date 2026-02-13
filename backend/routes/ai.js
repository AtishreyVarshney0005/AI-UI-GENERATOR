import express from "express";
import { plannerPrompt } from "../agents/planner.js";
import { generatorPrompt } from "../agents/generator.js";
import { explainerPrompt } from "../agents/explainer.js";
import { saveVersion, getVersions } from "../store/versionStore.js";

const router = express.Router();

router.post("/generate", async (req, res) => {
  const { message, currentUI } = req.body;

  const plan = plannerPrompt(message, currentUI);
  const code = generatorPrompt(plan);
  const explanation = explainerPrompt(plan, code);

  const result = { plan, code, explanation };

  saveVersion(result);

  res.json(result);
});

router.get("/versions", (req, res) => {
  res.json(getVersions());
});

export default router;