import { Router, type IRouter } from "express";
import { db, countryClicks, conversations, messages } from "@workspace/db";
import { eq, sql, count, desc } from "drizzle-orm";
import { getCountryByCode } from "../data/countries.js";

const router: IRouter = Router();

// POST /api/analytics/click
router.post("/analytics/click", async (req, res) => {
  try {
    const { countryCode } = req.body as { countryCode?: string };
    if (!countryCode) {
      res.status(400).json({ error: "countryCode is required" });
      return;
    }
    await db.insert(countryClicks).values({ countryCode: countryCode.toUpperCase() });
    res.json({ ok: true });
  } catch {
    res.status(500).json({ error: "Failed to track click" });
  }
});

// GET /api/analytics
router.get("/analytics", async (_req, res) => {
  try {
    // Aggregate clicks per country
    const clickRows = await db
      .select({
        countryCode: countryClicks.countryCode,
        clicks: count(countryClicks.id),
      })
      .from(countryClicks)
      .groupBy(countryClicks.countryCode)
      .orderBy(desc(count(countryClicks.id)))
      .limit(10);

    const popularCountries = clickRows.map((row) => {
      const country = getCountryByCode(row.countryCode);
      return {
        countryCode: row.countryCode,
        countryName: country?.name ?? row.countryCode,
        flag: country?.flag ?? "",
        clicks: Number(row.clicks),
      };
    });

    // Total conversations and messages
    const [{ total: totalConversations }] = await db
      .select({ total: count(conversations.id) })
      .from(conversations);

    const [{ total: totalMessages }] = await db
      .select({ total: count(messages.id) })
      .from(messages);

    res.json({
      popularCountries,
      totalConversations: Number(totalConversations),
      totalMessages: Number(totalMessages),
    });
  } catch {
    res.status(500).json({ error: "Failed to fetch analytics" });
  }
});

export default router;
