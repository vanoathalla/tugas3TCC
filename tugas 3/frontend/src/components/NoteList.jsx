import React from 'react';
import NoteCard from './NoteCard';
import styles from './NoteList.module.css';

export default function NoteList({ notes, onEdit, onDelete }) {
  if (notes.length === 0) {
    return (
      <div className={styles.empty}>
        <span className={styles.emptyIcon}>🗒️</span>
        <p>Belum ada catatan. Tambahkan catatan pertamamu!</p>
      </div>
    );
  }

  return (
    <div className={styles.list}>
      <p className={styles.count}>{notes.length} catatan</p>
      {notes.map((note) => (
        <NoteCard
          key={note.id}
          note={note}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
}
