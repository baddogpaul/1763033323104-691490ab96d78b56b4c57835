import { Access } from "payload/types";

/**
 * Access control helper - Platform Administrator
 * 
 * Checks if the current user has platform admin role.
 * Platform admins have full access to all resources across all tenants.
 * 
 * @returns true if user is a platform admin, false otherwise
 */
export const isAdmin: Access = ({ req }) => {
    return req.user?.role === "admin";
};
