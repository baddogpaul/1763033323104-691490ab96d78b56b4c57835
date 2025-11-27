import { Access } from "payload/types";

/**
 * Access control helper - Publishing Permission
 * 
 * Determines if a user has permission to publish content.
 * Only platform admins and school admins can publish.
 * Teachers/editors can only create drafts.
 * 
 * @returns true if user can publish, false otherwise
 */
export const canPublish: Access = ({ req }) => {
    const userRole = req.user?.role;
    return userRole === "admin" || userRole === "school_admin";
};
