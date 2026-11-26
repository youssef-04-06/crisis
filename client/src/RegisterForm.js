import { useState } from "react";

const NEED_OPTIONS = ["Food", "Water", "Medical", "Clothing", "Shelter", "Other"];

function RegisterForm() {
  const [form, setForm] = useState({
    fullName: "",
    phone: "",
    currentLocation: "",
    familySize: 1,
    needs: [],
    notes: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  function update(field, value) {
    setForm((f) => ({ ...f, [field]: value }));
  }

  function toggleNeed(need) {
    setForm((f) => ({
      ...f,
      needs: f.needs.includes(need)
        ? f.needs.filter((n) => n !== need)
        : [...f.needs, need],
    }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");

    if (!form.fullName || !form.phone || !form.currentLocation) {
      setError("Please fill in your name, phone, and location.");
      return;
    }

    const res = await fetch("/api/registrations", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });

    if (res.ok) {
      setSubmitted(true);
    } else {
      setError("Something went wrong submitting your request.");
    }
  }

  if (submitted) {
    return <h2>Thank you — your request has been received.</h2>;
  }

  return (
    <form onSubmit={handleSubmit} style={{ maxWidth: 400 }}>
      <h2>Register for Help</h2>
      {error && <p style={{ color: "red" }}>{error}</p>}

      <input
        placeholder="Full name"
        value={form.fullName}
        onChange={(e) => update("fullName", e.target.value)}
      /><br />

      <input
        placeholder="Phone number"
        value={form.phone}
        onChange={(e) => update("phone", e.target.value)}
      /><br />

      <input
        placeholder="Current location"
        value={form.currentLocation}
        onChange={(e) => update("currentLocation", e.target.value)}
      /><br />

      <label>What kind of help do you need?</label><br />
      {NEED_OPTIONS.map((need) => (
        <label key={need} style={{ marginRight: "1rem" }}>
          <input
            type="checkbox"
            checked={form.needs.includes(need)}
            onChange={() => toggleNeed(need)}
          />
          {need}
        </label>
      ))}
      <br /><br />

      <button type="submit">Submit</button>
    </form>
  );
}

export default RegisterForm;