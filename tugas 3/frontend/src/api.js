const BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8080';

export async function getNotes() {
  const res = await fetch(`${BASE_URL}/notes`);
  if (!res.ok) throw new Error('Gagal mengambil catatan');
  return res.json();
}

export async function createNote(judul, isi) {
  const res = await fetch(`${BASE_URL}/notes`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ judul, isi }),
  });
  if (!res.ok) throw new Error('Gagal menambah catatan');
  return res.json();
}

export async function updateNote(id, judul, isi) {
  const res = await fetch(`${BASE_URL}/notes/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ judul, isi }),
  });
  if (!res.ok) throw new Error('Gagal memperbarui catatan');
  return res.json();
}

export async function deleteNote(id) {
  const res = await fetch(`${BASE_URL}/notes/${id}`, {
    method: 'DELETE',
  });
  if (!res.ok) throw new Error('Gagal menghapus catatan');
  return res.json();
}
