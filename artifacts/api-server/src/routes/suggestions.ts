import { Router, type IRouter } from "express";
import { db, suggestionCache } from "@workspace/db";
import { eq } from "drizzle-orm";
import { openai } from "@workspace/integrations-openai-ai-server";
import { getCountryByCode } from "../data/countries.js";

const router: IRouter = Router();

// TTL: 24 hours
const CACHE_TTL_MS = 24 * 60 * 60 * 1000;

// GET /api/countries/:code/suggestions
router.get("/countries/:code/suggestions", async (req, res) => {
  const code = req.params.code.toUpperCase();
  const country = getCountryByCode(code);

  if (!country) {
    res.status(404).json({ error: "Country not found" });
    return;
  }

  // Check cache
  try {
    const [cached] = await db
      .select()
      .from(suggestionCache)
      .where(eq(suggestionCache.countryCode, code));

    if (cached && new Date(cached.expiresAt) > new Date()) {
      res.json({
        countryCode: code,
        suggestions: JSON.parse(cached.suggestions) as string[],
        cached: true,
      });
      return;
    }

    // Generate fresh suggestions with AI
    const prompt = `You are an AI agent representing ${country.name} (${country.flag}).
Your personality: ${country.personality}
Your tone: ${country.agentTone}

Generate exactly 5 interesting, varied questions that a traveler or curious person would love to ask a local from ${country.name}.
The questions should cover different topics: culture, food, daily life, history, and one surprising or unique aspect.
Each question should feel personal and invite a rich, story-like answer.

Return ONLY a JSON array of 5 strings. No explanation, no markdown, just the JSON array.`;

    const completion = await openai.chat.completions.create({
      model: "gpt-5.2",
      max_completion_tokens: 512,
      messages: [{ role: "user", content: prompt }],
      stream: false,
    });

    const raw = completion.choices[0]?.message?.content ?? "[]";
    let suggestions: string[] = [];

    // Parse the JSON array from the response
    try {
      const match = raw.match(/\[[\s\S]*\]/);
      if (match) {
        suggestions = JSON.parse(match[0]) as string[];
      }
    } catch {
      // Fallback
      suggestions = [
        `What's a typical day like in ${country.capital}?`,
        `Tell me about ${country.tradition}.`,
        `What's the most important thing to understand about ${country.name}'s culture?`,
        `What's your absolute favorite local food?`,
        `What do most visitors misunderstand about ${country.name}?`,
      ];
    }

    // Ensure exactly 5 suggestions
    suggestions = suggestions.slice(0, 5);
    while (suggestions.length < 5) {
      suggestions.push(`What would you recommend a first-time visitor to ${country.name}?`);
    }

    const expiresAt = new Date(Date.now() + CACHE_TTL_MS);

    // Upsert cache
    await db
      .insert(suggestionCache)
      .values({
        countryCode: code,
        suggestions: JSON.stringify(suggestions),
        expiresAt,
      })
      .onConflictDoUpdate({
        target: suggestionCache.countryCode,
        set: {
          suggestions: JSON.stringify(suggestions),
          generatedAt: new Date(),
          expiresAt,
        },
      });

    res.json({ countryCode: code, suggestions, cached: false });
  } catch (err) {
    // Return generic fallback on error
    res.json({
      countryCode: code,
      suggestions: [
        `What's a typical day like in ${country.capital}?`,
        `Tell me about ${country.tradition}.`,
        `What's the most important thing to understand about ${country.name}'s culture?`,
        `What's your absolute favorite local food?`,
        `What do most visitors misunderstand about ${country.name}?`,
      ],
      cached: false,
    });
  }
});

export default router;
