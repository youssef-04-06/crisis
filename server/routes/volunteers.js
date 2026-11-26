const express = require("express");
const { v4: uuid } = require("uuid");
const { db, volunteerFromRow } = require("../utils/db");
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
  if (status === "housed") return "مكتمل";
  return "قيد المراجعة";
}

function availabilityLabelAr(value) {
  if (value === "Full Time") return "دوام كامل";
  if (value === "Part Time") return "دوام جزئي";
  if (value === "Weekends") return "نهاية الأسبوع";
  if (value === "On Call") return "عند الطلب";
  return value || "حسب التوفر";
}

function buildVolunteerWhatsAppMessage(volunteer, status, adminPhone) {
  const skillsText = Array.isArray(volunteer.skills) && volunteer.skills.length > 0
    ? volunteer.skills.join(", ")
    : "General support";
  const availability = volunteer.availability || "As available";

  const english = [
    `Hello ${volunteer.fullName},`,
    `This is Haven volunteer coordination (${adminPhone}).`,
    `Your volunteer status is now: ${status}.`,
    `Based on your skills (${skillsText}) and availability (${availability}), you have been assigned to a suitable support task.`,
    "We will share location and timing details shortly.",
    "Please reply on WhatsApp to confirm.",
  ].join("\n");

  const arabic = [
    `مرحبا ${volunteer.fullName}،`,
    `معك فريق تنسيق المتطوعين في Haven (${adminPhone}).`,
    `حالة التطوع الخاصة بك الآن: ${statusLabelAr(status)}.`,
    `بناء على مهاراتك (${skillsText}) ووقت التوفر (${availabilityLabelAr(availability)}), تم تعيينك لمهمة مناسبة.`,
    "سنرسل لك تفاصيل الموقع والتوقيت قريبا.",
    "يرجى الرد على واتساب للتأكيد.",
  ].join("\n");

  return `${english}\n\n---\n\n${arabic}`;
}

router.post("/", (req, res) => {
  const {
    fullName,
    email,
    phone,
    dob,
    address,
    city,
    homeAddress,
    skills,
    availability,
    emergencyContactName,
    emergencyRelationship,
    emergencyPhone,
    additionalInfo,
  } = req.body;

  if (!fullName || !email || !phone) {
    return res.status(400).json({ error: "Full name, email, and phone number are required." });
  }

  const volunteer = {
    id: `vol-${uuid().slice(0, 8)}`,
    fullName,
    email,
    phone,
    dob: dob || "",
    address: address || "",
    city: city || "",
    homeAddress: homeAddress || "",
    skills: Array.isArray(skills) ? skills : [],
    availability: availability || "",
    emergencyContactName: emergencyContactName || "",
    emergencyRelationship: emergencyRelationship || "",
    emergencyPhone: emergencyPhone || "",
    additionalInfo: additionalInfo || "",
    status: "pending",
    submittedAt: new Date().toISOString(),
  };

  db.prepare(
    `INSERT INTO volunteers
     (id, fullName, email, phone, dob, address, city, homeAddress, skills, availability,
      emergencyContactName, emergencyRelationship, emergencyPhone, additionalInfo, status, submittedAt)
     VALUES (@id, @fullName, @email, @phone, @dob, @address, @city, @homeAddress, @skills, @availability,
      @emergencyContactName, @emergencyRelationship, @emergencyPhone, @additionalInfo, @status, @submittedAt)`
  ).run({ ...volunteer, skills: JSON.stringify(volunteer.skills) });

  res.status(201).json(volunteer);
});

router.get("/", requireAuth, (req, res) => {
  const rows = db.prepare("SELECT * FROM volunteers ORDER BY submittedAt DESC").all();
  res.json(rows.map(volunteerFromRow));
});

router.put("/:id", requireAuth, (req, res) => {
  const existingRow = db.prepare("SELECT * FROM volunteers WHERE id = ?").get(req.params.id);
  if (!existingRow) return res.status(404).json({ error: "Volunteer not found." });

  const existing = volunteerFromRow(existingRow);
  const updated = {
    ...existing,
    ...req.body,
    id: existing.id,
    status: req.body.status || existing.status,
  };

  db.prepare(
    `UPDATE volunteers
     SET fullName=@fullName, email=@email, phone=@phone, dob=@dob, address=@address,
         city=@city, homeAddress=@homeAddress, skills=@skills, availability=@availability,
         emergencyContactName=@emergencyContactName, emergencyRelationship=@emergencyRelationship,
         emergencyPhone=@emergencyPhone, additionalInfo=@additionalInfo, status=@status,
         submittedAt=@submittedAt
     WHERE id=@id`
  ).run({ ...updated, skills: JSON.stringify(updated.skills || []) });

  res.json(updated);
});

router.post("/:id/notify-assignment", requireAuth, (req, res) => {
  const existingRow = db.prepare("SELECT * FROM volunteers WHERE id = ?").get(req.params.id);
  if (!existingRow) return res.status(404).json({ error: "Volunteer not found." });

  const existing = volunteerFromRow(existingRow);
  const nextStatus = req.body?.status || existing.status || "assigned";
  const adminPhone = req.body?.adminPhone || "+96181754630";

  if (nextStatus !== existing.status) {
    db.prepare("UPDATE volunteers SET status = ? WHERE id = ?").run(nextStatus, existing.id);
  }

  const targetPhone = normalizePhoneForWhatsApp(existing.phone);
  if (!targetPhone) {
    return res.status(400).json({ error: "Volunteer phone number is missing or invalid." });
  }

  const latest = { ...existing, status: nextStatus };
  const message = buildVolunteerWhatsAppMessage(latest, nextStatus, adminPhone);
  const whatsappUrl = `https://wa.me/${targetPhone}?text=${encodeURIComponent(message)}`;

  res.json({
    volunteerId: existing.id,
    status: nextStatus,
    whatsappUrl,
    message,
  });
});

module.exports = router;
