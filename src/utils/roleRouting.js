export const getRoleHomePath = (user) => {
  const role = user?.role;
  if (role === 'superadmin') return '/super-admin';
  if (role === 'admin') return '/admin';
  if (role === 'guide') return '/guide';
  if (role === 'user') return '/traveler';
  return '/';
};

export const getRoleProfilePath = (user) => {
  const role = user?.role;
  if (role === 'superadmin') return '/super-admin/profile';
  if (role === 'admin') return '/admin/profile';
  if (role === 'guide') return '/guide/profile';
  return '/traveler/profile';
};

export const isRole = (user, ...roles) => {
  return Boolean(user && roles.includes(user.role));
};
