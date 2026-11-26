require("dotenv").config();
const express = require("express");
const cors = require("cors");
const bcrypt = require("bcryptjs");
const { v4: uuid } = require("uuid");
const { db } = require("./utils/db");

const authRoutes = require("./routes/auth");
const shelterRoutes = require("./routes/shelters");
const registrationRoutes = require("./routes/registrations");
const volunteerRoutes = require("./routes/volunteers");

const app = express();
app.use(cors());
app.use(express.json());

function seedDatabase() {
  const userCount = db.prepare("SELECT COUNT(*) AS c FROM users").get().c;
  if (userCount === 0) {
    const passwordHash = bcrypt.hashSync("admin123", 10);
    db.prepare(
      "INSERT INTO users (id, username, passwordHash, role) VALUES (?, ?, ?, ?)"
    ).run("usr-001", "admin", passwordHash, "admin");
    console.log("Seeded default admin account -> username: admin | password: admin123");
    console.log("Please change this password before using this in production.");
  }

  const shelterCount = db.prepare("SELECT COUNT(*) AS c FROM shelters").get().c;
  if (shelterCount === 0) {
    const seed = [
      {
        name: "Sibline Shelter",
        location: "Sibline, Lebanon",
        capacity: 120,
        occupied: 78,
        contact: "+961 3 000 001",
        services: ["Food", "Medical", "Water"],
        notes: "Family accommodation and basic supplies available.",
      },
      {
        name: "IUL (Islamic University of Lebanon)",
        location: "Beirut, Lebanon",
        capacity: 150,
        occupied: 81,
        contact: "+961 3 000 002",
        services: ["Food", "Water", "Shelter"],
        notes: "Campus shelter with dormitory-style spaces.",
      },
      {
        name: "Rafic Hariri High School",
        location: "Beirut, Lebanon",
        capacity: 180,
        occupied: 92,
        contact: "+961 3 000 003",
        services: ["Food", "Medical", "Clothing", "Shelter"],
        notes: "School hall converted for emergency housing.",
      },
    ];

    const insert = db.prepare(
      `INSERT INTO shelters (id, name, location, capacity, occupied, contact, services, notes)
       VALUES (@id, @name, @location, @capacity, @occupied, @contact, @services, @notes)`
    );

    for (const s of seed) {
      insert.run({
        id: `shl-${uuid().slice(0, 8)}`,
        ...s,
        services: JSON.stringify(s.services),
      });
    }
    console.log(`Seeded ${seed.length} sample shelters.`);
  }
}
seedDatabase();

app.use("/api/auth", authRoutes);
app.use("/api/shelters", shelterRoutes);
app.use("/api/registrations", registrationRoutes);
app.use("/api/volunteers", volunteerRoutes);

app.get("/api/health", (req, res) => res.json({ status: "ok" }));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Beacon API running on http://localhost:${PORT} (SQLite database)`);
});