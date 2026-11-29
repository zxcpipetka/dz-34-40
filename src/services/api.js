const API_BASE_URL = 'https://connections-api.goit.global';

export const toRequestError = error => ({
  message:
    error instanceof Error ? error.message : 'Сталася невідома помилка запиту.',
  status: Number.isInteger(error?.status) ? error.status : null,
});

export const apiRequest = async (
  path,
  { method = 'GET', body, token } = {}
) => {
  const headers = {};

  if (body !== undefined) {
    headers['Content-Type'] = 'application/json';
  }
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  const response = await fetch(`${API_BASE_URL}${path}`, {
    method,
    headers,
    ...(body !== undefined && { body: JSON.stringify(body) }),
  });
  const responseText = await response.text();
  let data = null;

  if (responseText) {
    try {
      data = JSON.parse(responseText);
    } catch {
      if (response.ok) {
        throw new Error('Сервер повернув відповідь у невідомому форматі.');
      }
      data = { message: responseText };
    }
  }

  if (!response.ok) {
    const error = new Error(
      data?.message || data?.error || `Помилка запиту (${response.status}).`
    );
    error.status = response.status;
    throw error;
  }

  return data;
};
