import React, { useState, useEffect } from 'react';
import styles from './NoteForm.module.css';

export default function NoteForm({ editingNote, onSubmit, onCancel }) {
  const [judul, setJudul] = useState('');
  const [isi, setIsi] = useState('');

  useEffect(() => {
    if (editingNote) {
      setJudul(editingNote.judul);
      setIsi(editingNote.isi);
    } else {
      setJudul('');
      setIsi('');
    }
  }, [editingNote]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!judul.trim() || !isi.trim()) {
      alert('Judul dan isi catatan wajib diisi!');
      return;
    }
    onSubmit(judul.trim(), isi.trim());
    setJudul('');
    setIsi('');
  };

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <h2 className={styles.formTitle}>
        {editingNote ? '✏️ Edit Catatan' : '➕ Catatan Baru'}
      </h2>

      <input
        className={styles.input}
        type="text"
        placeholder="Judul catatan..."
        value={judul}
        onChange={(e) => setJudul(e.target.value)}
      />

      <textarea
        className={styles.textarea}
        placeholder="Tulis isi catatan di sini..."
        value={isi}
        onChange={(e) => setIsi(e.target.value)}
        rows={4}
      />

      <div className={styles.actions}>
        <button type="submit" className={styles.btnPrimary}>
          {editingNote ? 'Perbarui Catatan' : 'Simpan Catatan'}
        </button>
        {editingNote && (
          <button type="button" className={styles.btnSecondary} onClick={onCancel}>
            Batal
          </button>
        )}
      </div>
    </form>
  );
}
