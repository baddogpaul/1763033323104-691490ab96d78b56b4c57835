import payload from "payload";

export async function generateDailySummaries() {
  console.log("Starting daily analytics summary generation...");

  try {
    const schools = await payload.find({
      collection: "schools",
    });

    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);
    yesterday.setHours(0, 0, 0, 0);

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    for (const school of schools.docs) {
      const pageviews = await payload.find({
        collection: "analytics_pageviews",
        where: {
          school: {
            equals: school.id,
          },
          timestamp: {
            greater_than_equal: yesterday.toISOString(),
            less_than: today.toISOString(),
          },
        },
        limit: 10000,
      });

      const sessions = await payload.find({
        collection: "analytics_sessions",
        where: {
          school: {
            equals: school.id,
          },
          startedAt: {
            greater_than_equal: yesterday.toISOString(),
            less_than: today.toISOString(),
          },
        },
        limit: 10000,
      });

      const pathCounts: { [key: string]: number } = {};
      const referrerCounts: { [key: string]: number } = {};

      pageviews.docs.forEach((pv: any) => {
        pathCounts[pv.path] = (pathCounts[pv.path] || 0) + 1;
        if (pv.referrer) {
          referrerCounts[pv.referrer] = (referrerCounts[pv.referrer] || 0) + 1;
        }
      });

      const topPages = Object.entries(pathCounts)
        .sort((a, b) => b[1] - a[1])
        .slice(0, 10)
        .map(([path, views]) => ({ path, views }));

      const topReferrers = Object.entries(referrerCounts)
        .sort((a, b) => b[1] - a[1])
        .slice(0, 10)
        .map(([referrer, count]) => ({ referrer, count }));

      const deviceBreakdown = {
        desktop: 0,
        mobile: 0,
        tablet: 0,
      };

      sessions.docs.forEach((session: any) => {
        if (session.device) {
          deviceBreakdown[session.device as keyof typeof deviceBreakdown]++;
        }
      });

      const existingSummary = await payload.find({
        collection: "analytics_daily_summaries",
        where: {
          school: {
            equals: school.id,
          },
          date: {
            equals: yesterday.toISOString().split("T")[0],
          },
        },
      });

      const summaryData = {
        school: school.id,
        date: yesterday.toISOString().split("T")[0],
        pageviews: pageviews.totalDocs,
        uniqueVisitors: sessions.totalDocs,
        topPages,
        topReferrers,
        deviceBreakdown,
      };

      if (existingSummary.docs && existingSummary.docs.length > 0) {
        await payload.update({
          collection: "analytics_daily_summaries",
          id: existingSummary.docs[0].id,
          data: summaryData,
        });
      } else {
        await payload.create({
          collection: "analytics_daily_summaries",
          data: summaryData,
        });
      }

      console.log(`Summary generated for school: ${school.name}`);
    }

    console.log("Daily analytics summary generation completed");
  } catch (error) {
    console.error("Daily summary generation error:", error);
  }
}
