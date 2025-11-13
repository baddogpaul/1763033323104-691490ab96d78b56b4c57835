export const createPageVersion = async ({ req, data, operation }: any) => {
  if (operation === "update" || operation === "create") {
    try {
      const payload = req.payload;

      const existingVersions = await payload.find({
        collection: "page_versions",
        where: {
          page: { equals: data.id || req.id },
        },
        sort: "-versionNumber",
        limit: 1,
      });

      const nextVersionNumber =
        existingVersions.totalDocs > 0
          ? existingVersions.docs[0].versionNumber + 1
          : 1;

      await payload.create({
        collection: "page_versions",
        data: {
          page: data.id || req.id,
          school: data.school,
          snapshot: data,
          versionNumber: nextVersionNumber,
          changeDescription: `${operation === "create" ? "Created" : "Updated"} page`,
          createdBy: req.user?.id,
        },
      });

      console.log(
        `Page version ${nextVersionNumber} created for page ${data.id || req.id}`
      );
    } catch (error) {
      console.error("Failed to create page version:", error);
    }
  }

  return data;
};
