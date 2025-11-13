export const isSchoolAdmin = ({ req }) => {
  const user = req.user;
  if (!user) return false;
  return user.role === "admin" || user.role === "school_admin";
};
