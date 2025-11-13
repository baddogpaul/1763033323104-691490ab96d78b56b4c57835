export const addTenantHook = ({ req, data }) => {
  if (req.user && req.user.school && !data.school) {
    data.school = typeof req.user.school === "object" ? req.user.school.id : req.user.school;
  }
  return data;
};
