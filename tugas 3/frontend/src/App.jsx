import React, { useState, useEffect } from 'react';
import { getNotes, createNote, updateNote, deleteNote } from './api';
import NoteForm from './components/NoteForm';
import NoteList from './components/NoteList';
import styles from './App.module.css';

export default function App() {
  const [notes, setNotes] = useState([]);
  const [editingNote, setEditingNote] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchNotes = async () => {
    try {
      setLoading(true);
      setError('');
      const data = await getNotes();
      setNotes(data);
    } catch (err) {
      setError('Gagal memuat catatan. Pastikan backend berjalan.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchNotes();
  }, []);

  const handleSubmit = async (judul, isi) => {
    try {
      if (editingNote) {
        await updateNote(editingNote.id, judul, isi);
        setEditingNote(null);
      } else {
        await createNote(judul, isi);
      }
      fetchNotes();
    } catch (err) {
      setError(err.message);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Hapus catatan ini?')) return;
    try {
      await deleteNote(id);
      fetchNotes();
    } catch (err) {
      setError(err.message);
    }
  };

  const handleEdit = (note) => {
    setEditingNote(note);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCancelEdit = () => {
    setEditingNote(null);
  };

  return (
    <div className={styles.page}>
      <div className={styles.container}>
        <header className={styles.header}>
          <h1 className={styles.title}>📝 Notes</h1>
          <p className={styles.subtitle}>Simpan ide dan catatanmu di sini</p>
        </header>

        <NoteForm
          editingNote={editingNote}
          onSubmit={handleSubmit}
          onCancel={handleCancelEdit}
        />

        {error && <div className={styles.error}>{error}</div>}

        {loading ? (
          <div className={styles.loading}>Memuat catatan...</div>
        ) : (
          <NoteList
            notes={notes}
            onEdit={handleEdit}
            onDelete={handleDelete}
          />
        )}
      </div>
    </div>
  );
}
