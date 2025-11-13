export const checkPlanLimits = async ({ req, operation }: any) => {
  if (operation !== "create") {
    return;
  }

  const payload = req.payload;
  const schoolId = req.data?.school || req.user?.school;

  if (!schoolId) {
    return;
  }

  const billing = await payload.find({
    collection: "billing",
    where: { school: { equals: schoolId } },
    limit: 1,
  });

  if (!billing.docs[0]) {
    return;
  }

  const { limits, usage } = billing.docs[0];

  const resourceType = req.collection.slug;

  if (resourceType === "pages" && limits.maxPages !== -1) {
    if (usage.currentPages >= limits.maxPages) {
      throw new Error(`Page limit reached (${limits.maxPages}). Please upgrade your plan.`);
    }
  }

  if (resourceType === "media" && limits.maxMedia !== -1) {
    if (usage.currentMedia >= limits.maxMedia) {
      throw new Error(`Media storage limit reached (${limits.maxMedia}MB). Please upgrade your plan.`);
    }
  }

  if (resourceType === "users" && limits.maxUsers !== -1) {
    if (usage.currentUsers >= limits.maxUsers) {
      throw new Error(`User limit reached (${limits.maxUsers}). Please upgrade your plan.`);
    }
  }
};
