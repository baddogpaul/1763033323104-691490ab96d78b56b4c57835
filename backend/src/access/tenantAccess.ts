import { Access } from "payload/types";

/**
 * Tenant-scoped access control
 * 
 * Platform admins can access all resources.
 * All other users can only access resources from their assigned school.
 * 
 * This is the primary access control mechanism for multi-tenant isolation.
 * 
 * @returns Access control query or boolean
 */
export const tenantAccess: Access = ({ req }) => {
  const user = req.user;

  // Not authenticated - deny access
  if (!user) return false;

  // Platform admin - full access
  if (user.role === "admin") return true;

  // All other users - filter by their school
  const schoolId = user.school?.id || user.school;

  // If user doesn't have a school assigned, deny access
  if (!schoolId) return false;

  return {
    school: {
      equals: schoolId,
    },
  };
};

