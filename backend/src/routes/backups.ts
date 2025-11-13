import express from "express";
import payload from "payload";

const router = express.Router();

router.post("/backups/create/:schoolId", async (req, res) => {
  try {
    const { schoolId } = req.params;
    const { type } = req.body;

    const school = await payload.findByID({
      collection: "schools",
      id: schoolId,
    });

    if (!school) {
      return res.status(404).json({ error: "School not found" });
    }

    const pages = await payload.find({
      collection: "pages",
      where: { school: { equals: schoolId } },
      limit: 1000,
    });

    const navigation = await payload.find({
      collection: "navigation",
      where: { school: { equals: schoolId } },
      limit: 1000,
    });

    const themes = await payload.find({
      collection: "themes",
      where: { school: { equals: schoolId } },
      limit: 100,
    });

    const staff = await payload.find({
      collection: "staff",
      where: { school: { equals: schoolId } },
      limit: 1000,
    });

    const news = await payload.find({
      collection: "news",
      where: { school: { equals: schoolId } },
      limit: 1000,
    });

    const events = await payload.find({
      collection: "events",
      where: { school: { equals: schoolId } },
      limit: 1000,
    });

    const backupData = {
      school: schoolId,
      date: new Date().toISOString(),
      type: type || "manual",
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

    const backup = await payload.create({
      collection: "backup_snapshots",
      data: backupData,
    });

    return res.status(200).json({
      success: true,
      backup,
    });
  } catch (error) {
    console.error("Backup creation error:", error);
    return res.status(500).json({ error: "Internal server error" });
  }
});

router.post("/backups/restore/page/:versionId", async (req, res) => {
  try {
    const { versionId } = req.params;

    const version = await payload.findByID({
      collection: "page_versions",
      id: versionId,
    });

    if (!version) {
      return res.status(404).json({ error: "Version not found" });
    }

    const currentPage = await payload.findByID({
      collection: "pages",
      id: version.page,
    });

    await payload.create({
      collection: "page_versions",
      data: {
        page: currentPage.id,
        school: currentPage.school,
        snapshot: currentPage,
        versionNumber: version.versionNumber + 1,
        changeDescription: "Pre-restore backup",
        createdBy: req.user?.id,
      },
    });

    const restoredPage = await payload.update({
      collection: "pages",
      id: version.page,
      data: version.snapshot,
    });

    return res.status(200).json({
      success: true,
      page: restoredPage,
    });
  } catch (error) {
    console.error("Page restore error:", error);
    return res.status(500).json({ error: "Internal server error" });
  }
});

router.post("/backups/restore/site/:backupId", async (req, res) => {
  try {
    const { backupId } = req.params;

    const backup = await payload.findByID({
      collection: "backup_snapshots",
      id: backupId,
    });

    if (!backup) {
      return res.status(404).json({ error: "Backup not found" });
    }

    const preRestoreBackup = await payload.create({
      collection: "backup_snapshots",
      data: {
        school: backup.school,
        date: new Date().toISOString(),
        type: "pre_restore",
        status: "completed",
        data: {},
      },
    });

    const { pages, navigation, staff, news, events } = backup.data;

    for (const page of pages || []) {
      await payload.update({
        collection: "pages",
        id: page.id,
        data: page,
      });
    }

    for (const nav of navigation || []) {
      await payload.update({
        collection: "navigation",
        id: nav.id,
        data: nav,
      });
    }

    for (const staffMember of staff || []) {
      await payload.update({
        collection: "staff",
        id: staffMember.id,
        data: staffMember,
      });
    }

    for (const newsItem of news || []) {
      await payload.update({
        collection: "news",
        id: newsItem.id,
        data: newsItem,
      });
    }

    for (const event of events || []) {
      await payload.update({
        collection: "events",
        id: event.id,
        data: event,
      });
    }

    return res.status(200).json({
      success: true,
      preRestoreBackup: preRestoreBackup.id,
      message: "Site restored successfully",
    });
  } catch (error) {
    console.error("Site restore error:", error);
    return res.status(500).json({ error: "Internal server error" });
  }
});

router.get("/backups/:schoolId", async (req, res) => {
  try {
    const { schoolId } = req.params;

    const backups = await payload.find({
      collection: "backup_snapshots",
      where: {
        school: { equals: schoolId },
      },
      sort: "-date",
      limit: 100,
    });

    return res.status(200).json(backups);
  } catch (error) {
    console.error("Backups retrieval error:", error);
    return res.status(500).json({ error: "Internal server error" });
  }
});

router.get("/versions/page/:pageId", async (req, res) => {
  try {
    const { pageId } = req.params;

    const versions = await payload.find({
      collection: "page_versions",
      where: {
        page: { equals: pageId },
      },
      sort: "-versionNumber",
      limit: 100,
    });

    return res.status(200).json(versions);
  } catch (error) {
    console.error("Versions retrieval error:", error);
    return res.status(500).json({ error: "Internal server error" });
  }
});

router.get("/versions/compare/:versionId1/:versionId2", async (req, res) => {
  try {
    const { versionId1, versionId2 } = req.params;

    const version1 = await payload.findByID({
      collection: "page_versions",
      id: versionId1,
    });

    const version2 = await payload.findByID({
      collection: "page_versions",
      id: versionId2,
    });

    if (!version1 || !version2) {
      return res.status(404).json({ error: "Version not found" });
    }

    const diff = compareVersions(version1.snapshot, version2.snapshot);

    return res.status(200).json({
      version1: {
        id: version1.id,
        versionNumber: version1.versionNumber,
        createdAt: version1.createdAt,
      },
      version2: {
        id: version2.id,
        versionNumber: version2.versionNumber,
        createdAt: version2.createdAt,
      },
      diff,
    });
  } catch (error) {
    console.error("Version comparison error:", error);
    return res.status(500).json({ error: "Internal server error" });
  }
});

function compareVersions(snapshot1: any, snapshot2: any) {
  const changes: any = {
    title: snapshot1.title !== snapshot2.title,
    slug: snapshot1.slug !== snapshot2.slug,
    status: snapshot1.status !== snapshot2.status,
    blocks: {
      added: [],
      removed: [],
      modified: [],
    },
  };

  const blocks1 = snapshot1.blocks || [];
  const blocks2 = snapshot2.blocks || [];

  const blocks1Ids = blocks1.map((b: any) => b.id || JSON.stringify(b));
  const blocks2Ids = blocks2.map((b: any) => b.id || JSON.stringify(b));

  blocks2.forEach((block: any) => {
    const blockId = block.id || JSON.stringify(block);
    if (!blocks1Ids.includes(blockId)) {
      changes.blocks.added.push(block);
    }
  });

  blocks1.forEach((block: any) => {
    const blockId = block.id || JSON.stringify(block);
    if (!blocks2Ids.includes(blockId)) {
      changes.blocks.removed.push(block);
    }
  });

  return changes;
}

export default router;
