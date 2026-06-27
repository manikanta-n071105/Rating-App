export const isLoggedIn = () => !!localStorage.getItem("token");

export const logout = () => {
  localStorage.clear();
  window.location.href = "/";
};
