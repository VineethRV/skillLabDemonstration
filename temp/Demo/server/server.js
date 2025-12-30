const express = require('express');
const bodyParser = require('body-parser');
const mysql2 = require('mysql2');
const cors = require('cors');

const app = express();
const port = 3001;

app.use(cors());
app.use(bodyParser.json());

let db;
let dbConnected = false;

// Try to connect to MySQL
function connectDB() {
  db = mysql2.createConnection({
    host: 'localhost',
    user: 'root',
    password: '1234',
    database: 'react_mysql'
  });

  db.connect(err => {
    if (err) {
      console.error('MySQL connection failed:', err.message);
      console.log('Server will run without database. Please start MySQL and restart this server.');
      dbConnected = false;
    } else {
      console.log('MySQL connected successfully!');
      dbConnected = true;
    }
  });

  db.on('error', (err) => {
    console.error('Database error:', err);
    if (err.code === 'PROTOCOL_CONNECTION_LOST') {
      dbConnected = false;
      console.log('Attempting to reconnect...');
      setTimeout(connectDB, 2000);
    }
  });
}

connectDB();

app.post('/api/users', (req, res) => {
  if (!dbConnected) {
    return res.status(503).json({ 
      error: 'Database not connected. Please ensure MySQL is running and the database is set up.' 
    });
  }
  
  const { name, email, usn } = req.body;
  const sql = 'INSERT INTO users (name, email, usn) VALUES (?, ?, ?)';
  db.query(sql, [name, email, usn], (err, result) => {
    if (err) {
      console.error('Error inserting user:', err);
      return res.status(500).json({ error: 'Database error', details: err.message });
    }
    res.json({ success: true, result });
  });
});

app.get('/api/users', (req, res) => {
  if (!dbConnected) {
    return res.status(503).json({ 
      error: 'Database not connected. Please ensure MySQL is running and the database is set up.',
      users: []
    });
  }
  
  const sql = 'SELECT * FROM users';
  db.query(sql, (err, results) => {
    if (err) {
      console.error('Error fetching users:', err);
      return res.status(500).json({ error: 'Database error', details: err.message });
    }
    res.json(results);
  });
});

app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});
