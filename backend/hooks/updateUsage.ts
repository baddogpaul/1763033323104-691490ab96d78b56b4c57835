export const updateUsage = async ({ doc, req, operation }: any) => {
  const payload = req.payload;
  const schoolId = doc.school || req.user?.school;

  if (!schoolId) {
    return doc;
  }

  const billing = await payload.find({
    collection: "billing",
    where: { school: { equals: schoolId } },
    limit: 1,
  });

  if (!billing.docs[0]) {
    return doc;
  }

  const resourceType = req.collection.slug;

  if (resourceType === "pages") {
    const pageCount = await payload.find({
      collection: "pages",
      where: { school: { equals: schoolId } },
      limit: 0,
    });

    await payload.update({
      collection: "billing",
      id: billing.docs[0].id,
      data: {
        usage: {
          ...billing.docs[0].usage,
          currentPages: pageCount.totalDocs,
        },
      },
    });
  }

  if (resourceType === "users") {
    const userCount = await payload.find({
      collection: "users",
      where: { school: { equals: schoolId } },
      limit: 0,
    });

    await payload.update({
      collection: "billing",
      id: billing.docs[0].id,
      data: {
        usage: {
          ...billing.docs[0].usage,
          currentUsers: userCount.totalDocs,
        },
      },
    });
  }

  return doc;
};
