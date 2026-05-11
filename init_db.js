import sqlite3 from 'sqlite3';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const sqlite = sqlite3.verbose();
const dbPath = path.resolve(__dirname, 'crm_database.db');
const db = new sqlite.Database(dbPath);

console.log('SQLite adatbázis inicializálása...');

db.serialize(() => {
  db.run(`CREATE TABLE IF NOT EXISTS customers (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    company TEXT,
    email TEXT UNIQUE,
    status TEXT,
    last_contact DATE
  )`);

  const stmt = db.prepare("INSERT OR IGNORE INTO customers (name, company, email, status, last_contact) VALUES (?, ?, ?, ?, ?)");
  
  const sampleData = [
    ["Kovács János", "TechNova Kft.", "janos@technova.hu", "Aktív", "2023-10-15"],
    ["Nagy Anna", "BuildSmart Zrt.", "anna@buildsmart.hu", "Inaktív", "2023-08-20"],
    ["Szabó Péter", "Kreatív Studio", "peter@kreativ.hu", "Aktív", "2023-11-01"],
    ["Tóth Bence", "Logisys Kft.", "bence@logisys.hu", "Aktív", "2023-11-10"],
    ["Kiss Kitti", "Marketing Pro", "kitti@marketingpro.hu", "Inaktív", "2023-05-12"]
  ];

  sampleData.forEach(customer => stmt.run(customer));
  stmt.finalize();
});

db.close(() => {
  console.log(`✅ Adatbázis sikeresen létrehozva: ${dbPath}`);
});