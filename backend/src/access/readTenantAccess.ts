import { Access } from "payload/types";

/**
 * Access control helper - Read Access with Public Published Content
 * 
 * Allows reading of:
 * - Published content (public)
 * - Draft content (only for users from the same school)
 * - All content (for platform admins)
 * 
 * This is useful for collections where published content should be publicly visible
 * but drafts should be tenant-scoped.
 * 
 * @returns Access control query or boolean
 */
export const readTenantAccess: Access = ({ req }) => {
    const user = req.user;

    // Not logged in - only see published content
    if (!user) {
        return {
            status: {
                equals: "published",
            },
        };
    }

    // Platform admin - see everything
    if (user.role === "admin") {
        return true;
    }

    // Logged in user - see published content OR content from their school
    const schoolId = user.school?.id || user.school;

    return {
        or: [
            {
                status: {
                    equals: "published",
                },
            },
            {
                school: {
                    equals: schoolId,
                },
            },
        ],
    };
};
