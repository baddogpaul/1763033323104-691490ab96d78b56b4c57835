import express from "express";
import payload from "payload";

const router = express.Router();

router.post("/analytics/collect", async (req, res) => {
  try {
    const { schoolId, eventType, path, pageId, value, sessionId, referrer } = req.body;

    if (!schoolId || !eventType || !sessionId) {
      return res.status(400).json({ error: "Missing required fields" });
    }

    const school = await payload.findByID({
      collection: "schools",
      id: schoolId,
    });

    if (!school) {
      return res.status(404).json({ error: "School not found" });
    }

    if (eventType === "pageview") {
      await payload.create({
        collection: "analytics_pageviews",
        data: {
          school: schoolId,
          pageId: pageId || null,
          path: path || "/",
          sessionId,
          referrer: referrer || null,
          timestamp: new Date(),
        },
      });

      let session = await payload.find({
        collection: "analytics_sessions",
        where: {
          sessionId: {
            equals: sessionId,
          },
        },
      });

      if (!session.docs || session.docs.length === 0) {
        const device = detectDevice(req.headers["user-agent"] || "");
        const browser = detectBrowser(req.headers["user-agent"] || "");

        await payload.create({
          collection: "analytics_sessions",
          data: {
            school: schoolId,
            sessionId,
            device,
            browser,
            referrer: referrer || null,
            startedAt: new Date(),
          },
        });
      }

      if (school.gaId) {
        await forwardToGA4(school.gaId, {
          eventType: "page_view",
          path,
          sessionId,
        });
      }
    } else {
      await payload.create({
        collection: "analytics_events",
        data: {
          school: schoolId,
          pageId: pageId || null,
          type: eventType,
          value: value || null,
          sessionId,
          timestamp: new Date(),
        },
      });

      if (school.gaId) {
        await forwardToGA4(school.gaId, {
          eventType,
          value,
          sessionId,
        });
      }
    }

    return res.status(200).json({ success: true });
  } catch (error) {
    console.error("Analytics collection error:", error);
    return res.status(500).json({ error: "Internal server error" });
  }
});

router.get("/analytics/summary/:schoolId", async (req, res) => {
  try {
    const { schoolId } = req.params;
    const { startDate, endDate } = req.query;

    const where: any = {
      school: {
        equals: schoolId,
      },
    };

    if (startDate && endDate) {
      where.date = {
        greater_than_equal: startDate,
        less_than_equal: endDate,
      };
    }

    const summaries = await payload.find({
      collection: "analytics_daily_summaries",
      where,
      sort: "-date",
      limit: 30,
    });

    return res.status(200).json(summaries);
  } catch (error) {
    console.error("Analytics summary error:", error);
    return res.status(500).json({ error: "Internal server error" });
  }
});

router.get("/analytics/pageviews/:schoolId", async (req, res) => {
  try {
    const { schoolId } = req.params;
    const { startDate, endDate, limit } = req.query;

    const where: any = {
      school: {
        equals: schoolId,
      },
    };

    if (startDate && endDate) {
      where.timestamp = {
        greater_than_equal: startDate,
        less_than_equal: endDate,
      };
    }

    const pageviews = await payload.find({
      collection: "analytics_pageviews",
      where,
      sort: "-timestamp",
      limit: parseInt(limit as string) || 100,
    });

    return res.status(200).json(pageviews);
  } catch (error) {
    console.error("Analytics pageviews error:", error);
    return res.status(500).json({ error: "Internal server error" });
  }
});

router.get("/analytics/events/:schoolId", async (req, res) => {
  try {
    const { schoolId } = req.params;
    const { type, startDate, endDate, limit } = req.query;

    const where: any = {
      school: {
        equals: schoolId,
      },
    };

    if (type) {
      where.type = {
        equals: type,
      };
    }

    if (startDate && endDate) {
      where.timestamp = {
        greater_than_equal: startDate,
        less_than_equal: endDate,
      };
    }

    const events = await payload.find({
      collection: "analytics_events",
      where,
      sort: "-timestamp",
      limit: parseInt(limit as string) || 100,
    });

    return res.status(200).json(events);
  } catch (error) {
    console.error("Analytics events error:", error);
    return res.status(500).json({ error: "Internal server error" });
  }
});

function detectDevice(userAgent: string): string {
  if (/mobile/i.test(userAgent)) return "mobile";
  if (/tablet|ipad/i.test(userAgent)) return "tablet";
  return "desktop";
}

function detectBrowser(userAgent: string): string {
  if (/chrome/i.test(userAgent)) return "Chrome";
  if (/firefox/i.test(userAgent)) return "Firefox";
  if (/safari/i.test(userAgent)) return "Safari";
  if (/edge/i.test(userAgent)) return "Edge";
  return "Other";
}

async function forwardToGA4(gaId: string, data: any) {
  try {
    console.log(`Forwarding to GA4 (${gaId}):`, data);
  } catch (error) {
    console.error("GA4 forwarding error:", error);
  }
}

export default router;
