const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 8080;

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

const db = mysql.createConnection({
  host: process.env.DB_HOST || '34.172.113.167',
  user: process.env.DB_USER || 'admin',
  password: process.env.DB_PASSWORD || 'mypassword',
  database: process.env.DB_NAME || 'notes_123230150',
});

db.connect((err) => {
  if (err) {
    console.error('Koneksi MySQL Gagal:', err.message);
    process.exit(1);
  }
  console.log('Database MySQL Terkoneksi!');

  const createTable = `
    CREATE TABLE IF NOT EXISTS notes (
      id INT AUTO_INCREMENT PRIMARY KEY,
      judul VARCHAR(255) NOT NULL,
      isi TEXT NOT NULL,
      tanggal_dibuat TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      tanggal_diperbarui TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
    )
  `;
  db.query(createTable, (err) => {
    if (err) {
      console.error('Gagal membuat tabel:', err.message);
    } else {
      console.log('Tabel notes siap.');
    }
  });
});

app.get('/', (req, res) => {
  res.json({ status: 'ok', message: 'Notes API is running' });
});

app.get('/notes', (req, res) => {
  db.query('SELECT * FROM notes ORDER BY tanggal_dibuat DESC', (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(results);
  });
});

app.get('/notes/:id', (req, res) => {
  db.query('SELECT * FROM notes WHERE id = ?', [req.params.id], (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    if (results.length === 0) return res.status(404).json({ error: 'Catatan tidak ditemukan' });
    res.json(results[0]);
  });
});

app.post('/notes', (req, res) => {
  const { judul, isi } = req.body;
  if (!judul || !isi) {
    return res.status(400).json({ error: 'Judul dan isi wajib diisi' });
  }
  db.query(
    'INSERT INTO notes (judul, isi) VALUES (?, ?)',
    [judul, isi],
    (err, result) => {
      if (err) return res.status(500).json({ error: err.message });
      res.status(201).json({ message: 'Catatan berhasil ditambahkan', id: result.insertId });
    }
  );
});

app.put('/notes/:id', (req, res) => {
  const { judul, isi } = req.body;
  if (!judul || !isi) {
    return res.status(400).json({ error: 'Judul dan isi wajib diisi' });
  }
  db.query(
    'UPDATE notes SET judul = ?, isi = ? WHERE id = ?',
    [judul, isi, req.params.id],
    (err, result) => {
      if (err) return res.status(500).json({ error: err.message });
      if (result.affectedRows === 0) return res.status(404).json({ error: 'Catatan tidak ditemukan' });
      res.json({ message: 'Catatan berhasil diperbarui' });
    }
  );
});

app.delete('/notes/:id', (req, res) => {
  db.query('DELETE FROM notes WHERE id = ?', [req.params.id], (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    if (result.affectedRows === 0) return res.status(404).json({ error: 'Catatan tidak ditemukan' });
    res.json({ message: 'Catatan berhasil dihapus' });
  });
});

app.listen(PORT, () => {
  console.log(`Server berjalan di port ${PORT}`);
});
