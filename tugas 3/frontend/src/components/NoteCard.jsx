import React from 'react';
import styles from './NoteCard.module.css';

function formatDate(dateStr) {
  const date = new Date(dateStr);
  return date.toLocaleDateString('id-ID', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

export default function NoteCard({ note, onEdit, onDelete }) {
  return (
    <div className={styles.card}>
      <div className={styles.body}>
        <h3 className={styles.judul}>{note.judul}</h3>
        <p className={styles.isi}>{note.isi}</p>
        <span className={styles.tanggal}>
          {formatDate(note.tanggal_dibuat)}
        </span>
      </div>
      <div className={styles.actions}>
        <button
          className={styles.btnEdit}
          onClick={() => onEdit(note)}
          aria-label="Edit catatan"
        >
          Edit
        </button>
        <button
          className={styles.btnDelete}
          onClick={() => onDelete(note.id)}
          aria-label="Hapus catatan"
        >
          Hapus
        </button>
      </div>
    </div>
  );
}
