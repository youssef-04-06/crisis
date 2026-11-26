const path = require("path");
const { DatabaseSync } = require("node:sqlite");

const DB_PATH = path.join(__dirname, "..", "data", "beacon.db");
const db = new DatabaseSync(DB_PATH);

db.exec("PRAGMA journal_mode = WAL;");
db.exec("PRAGMA foreign_keys = ON;");

db.exec(`
  CREATE TABLE IF NOT EXISTS shelters (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    location TEXT NOT NULL,
    capacity INTEGER NOT NULL DEFAULT 0,
    occupied INTEGER NOT NULL DEFAULT 0,
    contact TEXT,
    services TEXT NOT NULL DEFAULT '[]',
    notes TEXT
  );

  CREATE TABLE IF NOT EXISTS registrations (
    id TEXT PRIMARY KEY,
    fullName TEXT NOT NULL,
    age INTEGER,
    gender TEXT,
    familySize INTEGER NOT NULL DEFAULT 1,
    phone TEXT NOT NULL,
    currentLocation TEXT NOT NULL,
    preferredShelterId TEXT,
    needs TEXT NOT NULL DEFAULT '[]',
    notes TEXT,
    status TEXT NOT NULL DEFAULT 'pending',
    submittedAt TEXT NOT NULL,
    FOREIGN KEY (preferredShelterId) REFERENCES shelters(id) ON DELETE SET NULL
  );

  CREATE TABLE IF NOT EXISTS users (
    id TEXT PRIMARY KEY,
    username TEXT NOT NULL UNIQUE,
    passwordHash TEXT NOT NULL,
    role TEXT NOT NULL DEFAULT 'admin'
  );

  CREATE TABLE IF NOT EXISTS volunteers (
    id TEXT PRIMARY KEY,
    fullName TEXT NOT NULL,
    email TEXT NOT NULL,
    phone TEXT NOT NULL,
    dob TEXT,
    address TEXT,
    city TEXT,
    homeAddress TEXT,
    skills TEXT NOT NULL DEFAULT '[]',
    availability TEXT,
    emergencyContactName TEXT,
    emergencyRelationship TEXT,
    emergencyPhone TEXT,
    additionalInfo TEXT,
    status TEXT NOT NULL DEFAULT 'pending',
    submittedAt TEXT NOT NULL
  );
`);

function shelterFromRow(row) {
  if (!row) return row;
  return { ...row, services: JSON.parse(row.services || "[]") };
}

function registrationFromRow(row) {
  if (!row) return row;
  return { ...row, needs: JSON.parse(row.needs || "[]") };
}

function volunteerFromRow(row) {
  if (!row) return row;
  return { ...row, skills: JSON.parse(row.skills || "[]") };
}

module.exports = { db, shelterFromRow, registrationFromRow, volunteerFromRow };