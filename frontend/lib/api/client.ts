const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "";
const IS_MOCK_MODE = !API_BASE_URL;

export async function fetchApi<T>(endpoint: string, options?: RequestInit): Promise<T> {
  if (IS_MOCK_MODE) {
    throw new Error(`API endpoint ${endpoint} called in mock mode without backend connection.`);
  }

  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    headers: {
      "Content-Type": "application/json",
      ...options?.headers,
    },
    ...options,
  });

  if (!response.ok) {
    throw new Error(`API error: ${response.status} ${response.statusText}`);
  }

  return response.json();
}

export function isMockMode(): boolean {
  return IS_MOCK_MODE;
}
