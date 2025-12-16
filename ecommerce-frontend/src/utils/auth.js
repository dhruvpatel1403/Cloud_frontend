export const getToken = () => {
  return localStorage.getItem("idToken");
};

export const getUserRole = () => {
  const token = localStorage.getItem("idToken");
  if (!token) return null;

  const payload = JSON.parse(atob(token.split(".")[1]));
  return payload["custom:role"];
};
