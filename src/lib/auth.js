// Auth utility functions
export const getToken = () => {
  return localStorage.getItem('token');
};

export const setToken = (token) => {
  localStorage.setItem('token', token);
};

export const removeToken = () => {
  localStorage.removeItem('token');
  localStorage.removeItem('user');
};

export const getUser = () => {
  const userStr = localStorage.getItem('user');
  return userStr ? JSON.parse(userStr) : null;
};

export const setUser = (user) => {
  localStorage.setItem('user', JSON.stringify(user));
};

export const isAuthenticated = () => {
  const token = getToken();
  const user = getUser();
  return !!(token && user);
};

export const hasSubscription = (requiredPlan) => {
  const user = getUser();
  if (!user) return false;
  
  const planHierarchy = { free: 0, pro: 1, enterprise: 2 };
  const userPlanLevel = planHierarchy[user.subscription?.plan] || 0;
  const requiredPlanLevel = planHierarchy[requiredPlan] || 0;
  
  return userPlanLevel >= requiredPlanLevel;
};

export const logout = () => {
  removeToken();
  window.location.href = '/login';
};

