const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || '/api';

const apiRequest = async (endpoint: string, options: RequestInit = {}) => {
  const token = localStorage.getItem('photo_platform_token');
  const headers: HeadersInit = {
    'Content-Type': 'application/json',
    ...(token && { Authorization: `Bearer ${token}` }),
    ...options.headers,
  };

  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    ...options,
    headers,
  });

  if (!response.ok) {
    let errorMessage = `HTTP ${response.status}: ${response.statusText}`;
    try {
      const errorData = await response.json();
      errorMessage = errorData.error || errorMessage;
    } catch (e) {
      // If response is not JSON (e.g., HTML error page), use status text
      console.warn('Failed to parse error response as JSON:', e);
    }
    throw new Error(errorMessage);
  }

  return response.json();
};

export { apiRequest, API_BASE_URL };
