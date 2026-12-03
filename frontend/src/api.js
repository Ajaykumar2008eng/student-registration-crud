const API = import.meta.env.VITE_API_URL;

async function request(url, options = {}) {
  const res = await fetch(url, {
    headers: { 'Content-Type': 'application/json' },
    ...options,
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    const err = new Error(data.error || 'Request failed');
    err.fieldErrors = data.errors || null;
    throw err;
  }
  return data;
}

export const getStudents = () => request(API);
export const createStudent = (s) => request(API, { method: 'POST', body: JSON.stringify(s) });
export const updateStudent = (id, s) => request(`${API}?id=${id}`, { method: 'PUT', body: JSON.stringify(s) });
export const deleteStudent = (id) => request(`${API}?id=${id}`, { method: 'DELETE' });
