import payload from "payload";

export async function runNightlyBackup() {
  console.log("Starting nightly backup job...");

  try {
    const schools = await payload.find({
      collection: "schools",
    });

    for (const school of schools.docs) {
      console.log(`Creating backup for school: ${school.name}`);

      const pages = await payload.find({
        collection: "pages",
        where: { school: { equals: school.id } },
        limit: 1000,
      });

      const navigation = await payload.find({
        collection: "navigation",
        where: { school: { equals: school.id } },
        limit: 1000,
      });

      const themes = await payload.find({
        collection: "themes",
        where: { school: { equals: school.id } },
        limit: 100,
      });

      const staff = await payload.find({
        collection: "staff",
        where: { school: { equals: school.id } },
        limit: 1000,
      });

      const news = await payload.find({
        collection: "news",
        where: { school: { equals: school.id } },
        limit: 1000,
      });

      const events = await payload.find({
        collection: "events",
        where: { school: { equals: school.id } },
        limit: 1000,
      });

      const backupData = {
        school: school.id,
        date: new Date().toISOString(),
        type: "nightly",
        status: "completed",
        data: {
          pages: pages.docs,
          navigation: navigation.docs,
          themes: themes.docs,
          staff: staff.docs,
          news: news.docs,
          events: events.docs,
        },
        metadata: {
          totalPages: pages.totalDocs,
          totalNavigation: navigation.totalDocs,
          totalStaff: staff.totalDocs,
          totalNews: news.totalDocs,
          totalEvents: events.totalDocs,
        },
      };

      await payload.create({
        collection: "backup_snapshots",
        data: backupData,
      });

      console.log(`Backup created successfully for school: ${school.name}`);
    }

    const cleanupDate = new Date();
    cleanupDate.setDate(cleanupDate.getDate() - 30);

    await payload.delete({
      collection: "backup_snapshots",
      where: {
        type: { equals: "nightly" },
        date: { less_than: cleanupDate.toISOString() },
      },
    });

    console.log("Nightly backup job completed successfully");
  } catch (error) {
    console.error("Nightly backup job error:", error);
  }
}
