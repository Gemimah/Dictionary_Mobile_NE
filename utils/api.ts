const BASE_URL = 'https://jsonplaceholder.typicode.com';

export interface ApiError {
  message: string;
  status?: number;
}

export async function apiGet<T>(endpoint: string): Promise<T> {
  const response = await fetch(`${BASE_URL}${endpoint}`);

  if (!response.ok) {
    throw { message: `Request failed: ${response.status}`, status: response.status } as ApiError;
  }

  return response.json();
}

export async function apiPost<T>(endpoint: string, body: object): Promise<T> {
  const response = await fetch(`${BASE_URL}${endpoint}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });

  if (!response.ok) {
    throw { message: `Request failed: ${response.status}`, status: response.status } as ApiError;
  }

  return response.json();
}
