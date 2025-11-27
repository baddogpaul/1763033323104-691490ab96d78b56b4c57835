import { Access } from "payload/types";

/**
 * Access control helper - School Administrator or Higher
 * 
 * Checks if the current user is either a platform admin or school admin.
 * School admins have full control over their assigned school's resources.
 * 
 * @returns true if user is admin or school_admin, false otherwise
 */
export const isSchoolAdmin: Access = ({ req }) => {
    const userRole = req.user?.role;
    return userRole === "admin" || userRole === "school_admin";
};
