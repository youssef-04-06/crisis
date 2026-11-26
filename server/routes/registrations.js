const express = require("express");
const { v4: uuid } = require("uuid");
const { db, registrationFromRow } = require("../utils/db");
const { requireAuth } = require("../middleware/auth");

const router = express.Router();

function normalizePhoneForWhatsApp(phone) {
  if (!phone) return "";
  const trimmed = String(phone).trim();
  const digits = trimmed.replace(/\D/g, "");
  if (!digits) return "";
  if (trimmed.startsWith("+")) return digits;
  if (digits.startsWith("961")) return digits;
  if (digits.startsWith("0")) return `961${digits.slice(1)}`;
  return digits;
}

function statusLabelAr(status) {
  if (status === "assigned") return "تم التعيين";
  if (status === "housed") return "تمت الاستضافة";
  return "قيد المراجعة";
}

function buildRegistrationWhatsAppMessage(registration, status, adminPhone) {
  const needsText = Array.isArray(registration.needs) && registration.needs.length > 0
    ? registration.needs.join(", ")
    : "General support";

  const english = [
    `Hello ${registration.fullName},`,
    `This is Haven assistance coordination (${adminPhone}).`,
    `Your request status is now: ${status}.`,
    `Based on your reported needs (${needsText}) and location (${registration.currentLocation}), you have been matched to suitable support.`,
    "Our team will contact you with the next details shortly.",
    "Please reply on WhatsApp to confirm you received this update.",
  ].join("\n");

  const arabic = [
    `مرحبا ${registration.fullName}،`,
    `معك فريق تنسيق المساعدات في Haven (${adminPhone}).`,
    `حالة طلبك الآن: ${statusLabelAr(status)}.`,
    `بناء على احتياجاتك (${needsText}) وموقعك (${registration.currentLocation}) تم توجيهك إلى دعم مناسب.`,
    "سيتواصل معك فريقنا قريبا لتفاصيل الخطوة التالية.",
    "يرجى الرد على واتساب لتأكيد استلام هذا التحديث.",
  ].join("\n");

  return `${english}\n\n---\n\n${arabic}`;
}

// Public: a displaced person submits their info and needs
router.post("/", (req, res) => {
  const {
    fullName,
    age,
    gender,
    familySize,
    phone,
    currentLocation,
    preferredShelterId,
    needs,
    notes,
  } = req.body;

  if (!fullName || !phone || !currentLocation) {
    return res.status(400).json({ error: "Full name, phone, and current location are required." });
  }

  const newRegistration = {
    id: `reg-${uuid().slice(0, 8)}`,
    fullName,
    age: age || null,
    gender: gender || "",
    familySize: Number(familySize) || 1,
    phone,
    currentLocation,
    preferredShelterId: preferredShelterId || null,
    needs: Array.isArray(needs) ? needs : [],
    notes: notes || "",
    status: "pending",
    submittedAt: new Date().toISOString(),
  };

  db.prepare(
    `INSERT INTO registrations
     (id, fullName, age, gender, familySize, phone, currentLocation, preferredShelterId, needs, notes, status, submittedAt)
     VALUES (@id, @fullName, @age, @gender, @familySize, @phone, @currentLocation, @preferredShelterId, @needs, @notes, @status, @submittedAt)`
  ).run({ ...newRegistration, needs: JSON.stringify(newRegistration.needs) });

  res.status(201).json(newRegistration);
});

// Admin: view all registrations
router.get("/", requireAuth, (req, res) => {
  const rows = db.prepare("SELECT * FROM registrations ORDER BY submittedAt DESC").all();
  res.json(rows.map(registrationFromRow));
});

// Admin: update registration status (e.g. "assigned", "housed", "pending")
router.put("/:id", requireAuth, (req, res) => {
  const existingRow = db.prepare("SELECT * FROM registrations WHERE id = ?").get(req.params.id);
  if (!existingRow) return res.status(404).json({ error: "Registration not found." });

  const existing = registrationFromRow(existingRow);
  const updated = { ...existing, ...req.body, id: existing.id };

  db.prepare(
    `UPDATE registrations SET fullName=@fullName, age=@age, gender=@gender, familySize=@familySize,
     phone=@phone, currentLocation=@currentLocation, preferredShelterId=@preferredShelterId,
     needs=@needs, notes=@notes, status=@status, submittedAt=@submittedAt
     WHERE id=@id`
  ).run({ ...updated, needs: JSON.stringify(updated.needs || []) });

  res.json(updated);
});

router.post("/:id/notify-assignment", requireAuth, (req, res) => {
  const existingRow = db.prepare("SELECT * FROM registrations WHERE id = ?").get(req.params.id);
  if (!existingRow) return res.status(404).json({ error: "Registration not found." });

  const existing = registrationFromRow(existingRow);
  const nextStatus = req.body?.status || existing.status || "assigned";
  const adminPhone = req.body?.adminPhone || "+96181754630";

  if (nextStatus !== "assigned") {
    return res.status(400).json({ error: "Notifications are sent only when status is assigned." });
  }

  if (nextStatus !== existing.status) {
    db.prepare("UPDATE registrations SET status = ? WHERE id = ?").run(nextStatus, existing.id);
  }

  const targetPhone = normalizePhoneForWhatsApp(existing.phone);
  if (!targetPhone) {
    return res.status(400).json({ error: "Registration phone number is missing or invalid." });
  }

  const latest = { ...existing, status: nextStatus };
  const message = buildRegistrationWhatsAppMessage(latest, nextStatus, adminPhone);
  const whatsappUrl = `https://wa.me/${targetPhone}?text=${encodeURIComponent(message)}`;

  res.json({
    registrationId: existing.id,
    status: nextStatus,
    whatsappUrl,
    message,
  });
});

module.exports = router;