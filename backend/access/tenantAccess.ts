export const tenantAccess = ({ req }) => {
  const user = req.user;

  if (!user) return false;

  if (user.role === "admin") return true;

  return {
    school: {
      equals: user.school?.id || user.school,
    },
  };
};
