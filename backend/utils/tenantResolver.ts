import payload from "payload";

export async function resolveTenantByDomain(domain: string) {
  try {
    const schools = await payload.find({
      collection: "schools",
      where: {
        domain: {
          equals: domain,
        },
      },
      depth: 1,
    });

    if (schools.docs.length === 0) {
      return null;
    }

    return schools.docs[0];
  } catch (error) {
    console.error("Tenant resolution error:", error);
    return null;
  }
}
