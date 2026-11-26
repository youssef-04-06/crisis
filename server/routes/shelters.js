const express = require("express");
const { v4: uuid } = require("uuid");
const { db, shelterFromRow } = require("../utils/db");
const { requireAuth } = require("../middleware/auth");

const router = express.Router();

// Public: list all shelters
router.get("/", (req, res) => {
  const rows = db.prepare("SELECT * FROM shelters ORDER BY name").all();
  res.json(rows.map(shelterFromRow));
});

// Public: single shelter
router.get("/:id", (req, res) => {
  const row = db.prepare("SELECT * FROM shelters WHERE id = ?").get(req.params.id);
  if (!row) return res.status(404).json({ error: "Shelter not found." });
  res.json(shelterFromRow(row));
});

// Admin: create a shelter
router.post("/", requireAuth, (req, res) => {
  const { name, location, capacity, occupied, contact, services, notes } = req.body;

  if (!name || !location || capacity === undefined) {
    return res.status(400).json({ error: "Name, location, and capacity are required." });
  }

  const newShelter = {
    id: `shl-${uuid().slice(0, 8)}`,
    name,
    location,
    capacity: Number(capacity),
    occupied: Number(occupied) || 0,
    contact: contact || "",
    services: Array.isArray(services) ? services : [],
    notes: notes || "",
  };

  db.prepare(
    `INSERT INTO shelters (id, name, location, capacity, occupied, contact, services, notes)
     VALUES (@id, @name, @location, @capacity, @occupied, @contact, @services, @notes)`
  ).run({ ...newShelter, services: JSON.stringify(newShelter.services) });

  res.status(201).json(newShelter);
});

// Admin: update a shelter (e.g. adjust occupied/capacity)
router.put("/:id", requireAuth, (req, res) => {
  const existingRow = db.prepare("SELECT * FROM shelters WHERE id = ?").get(req.params.id);
  if (!existingRow) return res.status(404).json({ error: "Shelter not found." });

  const existing = shelterFromRow(existingRow);
  const updated = { ...existing, ...req.body, id: existing.id };

  db.prepare(
    `UPDATE shelters SET name=@name, location=@location, capacity=@capacity,
     occupied=@occupied, contact=@contact, services=@services, notes=@notes
     WHERE id=@id`
  ).run({ ...updated, services: JSON.stringify(updated.services || []) });

  res.json(updated);
});

// Admin: delete a shelter
router.delete("/:id", requireAuth, (req, res) => {
  const result = db.prepare("DELETE FROM shelters WHERE id = ?").run(req.params.id);
  if (result.changes === 0) return res.status(404).json({ error: "Shelter not found." });
  res.json({ success: true });
});

module.exports = router;