import jwtDecode from 'jwt-decode';

const TOKEN_KEY = 'ai_interview_token';

export function saveToken(token) {
  localStorage.setItem(TOKEN_KEY, token);
}

export function getToken() {
  return localStorage.getItem(TOKEN_KEY);
}

export function removeToken() {
  localStorage.removeItem(TOKEN_KEY);
}

export function getUser FromToken() {
  const token = getToken();
  if (!token) return null;
  try {
    const decoded = jwtDecode(token);
    return { id: decoded.id };
  } catch {
    return null;
  }
}