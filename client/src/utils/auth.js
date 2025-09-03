const TOKEN_KEY = "charisma_token";

export function getToken() {
  return localStorage.getItem(TOKEN_KEY);
}

export function loggedIn() {
  const token = getToken();
  if (!token) return false;

  try {
    const payload = JSON.parse(atob(token.split(".")[1]));
    const exp = payload.exp;
    return exp > Date.now() / 1000;
  } catch (err) {
    return false;
  }
}

export function login(token) {
  localStorage.setItem(TOKEN_KEY, token);
}

export function logout() {
  localStorage.removeItem(TOKEN_KEY);
}
