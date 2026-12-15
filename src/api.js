const TOKEN_KEY = 'ironfit-auth-token';

export function getStoredToken() {
  return localStorage.getItem(TOKEN_KEY);
}

export function setStoredToken(token) {
  if (token) {
    localStorage.setItem(TOKEN_KEY, token);
  } else {
    localStorage.removeItem(TOKEN_KEY);
  }
}

async function requestJson(path, { method = 'GET', data, token } = {}) {
  const headers = {};
  if (data !== undefined) {
    headers['Content-Type'] = 'application/json';
  }
  const authToken = token ?? getStoredToken();
  if (authToken) {
    headers.Authorization = `Bearer ${authToken}`;
  }

  let response;
  try {
    response = await fetch(path, {
      method,
      headers,
      body: data !== undefined ? JSON.stringify(data) : undefined,
    });
  } catch {
    throw new Error('Cannot reach backend server. Make sure `npm run dev:api` is running.');
  }

  const text = await response.text();
  let result = {};
  try {
    result = text ? JSON.parse(text) : {};
  } catch {
    result = {};
  }

  if (!response.ok) {
    throw new Error(result.error || `Request failed with status ${response.status}.`);
  }

  return result;
}

export function submitContact(data) {
  return requestJson('/api/contact', { method: 'POST', data });
}

export function submitMembership(data) {
  return requestJson('/api/memberships', { method: 'POST', data });
}

export function registerAccount(data) {
  return requestJson('/api/auth/register', { method: 'POST', data });
}

export function loginAccount(data) {
  return requestJson('/api/auth/login', { method: 'POST', data });
}

export function fetchCurrentUser(token) {
  return requestJson('/api/auth/me', { method: 'GET', token });
}

export function updateFitnessProfile(fitnessProfile) {
  return requestJson('/api/auth/profile', {
    method: 'PUT',
    data: { fitnessProfile },
  });
}

export function checkApiHealth() {
  return requestJson('/api/health', { method: 'GET' });
}
