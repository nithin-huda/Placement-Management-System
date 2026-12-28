import { useEffect, useState } from "react";

function RecruiterForm({ onSave, editingRecruiter }) {
  const [companyName, setCompanyName] = useState("");
  const [hrName, setHrName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [industry, setIndustry] = useState("");
  const [website, setWebsite] = useState("");
  const [address, setAddress] = useState("");

  const clearForm = () => {
    setCompanyName("");
    setHrName("");
    setEmail("");
    setPhone("");
    setIndustry("");
    setWebsite("");
    setAddress("");
  };

  useEffect(() => {
    // Queue microtask defers setState execution so it doesn't trigger synchronously inside useEffect
    queueMicrotask(() => {
      if (editingRecruiter) {
        setCompanyName(editingRecruiter.companyName ?? "");
        setHrName(editingRecruiter.hrName ?? "");
        setEmail(editingRecruiter.email ?? "");
        setPhone(editingRecruiter.phone ?? "");
        setIndustry(editingRecruiter.industry ?? "");
        setWebsite(editingRecruiter.website ?? "");
        setAddress(editingRecruiter.address ?? "");
      } else {
        clearForm();
      }
    });
  }, [editingRecruiter]);

  const handleSubmit = (e) => {
    e.preventDefault();

    const recruiter = {
      ...(editingRecruiter?.id ? { id: editingRecruiter.id } : {}),
      companyName,
      hrName,
      email,
      phone,
      industry,
      website,
      address,
    };

    onSave(recruiter);
    clearForm();
  };

  return (
    <form className="recruiter-form" onSubmit={handleSubmit}>
      <h2>{editingRecruiter ? "Update Recruiter" : "Add Recruiter"}</h2>

      <input
        type="text"
        placeholder="Company Name"
        value={companyName}
        onChange={(e) => setCompanyName(e.target.value)}
        required
      />

      <input
        type="text"
        placeholder="HR Name"
        value={hrName}
        onChange={(e) => setHrName(e.target.value)}
        required
      />

      <input
        type="email"
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        required
      />

      <input
        type="text"
        placeholder="Phone Number"
        value={phone}
        onChange={(e) => setPhone(e.target.value)}
        required
      />

      <input
        type="text"
        placeholder="Industry"
        value={industry}
        onChange={(e) => setIndustry(e.target.value)}
        required
      />

      <input
        type="text"
        placeholder="Website"
        value={website}
        onChange={(e) => setWebsite(e.target.value)}
      />

      <textarea
        placeholder="Address"
        value={address}
        onChange={(e) => setAddress(e.target.value)}
        rows="3"
      />

      <div style={{ display: "flex", gap: "10px", marginTop: "10px" }}>
        <button type="submit">
          {editingRecruiter ? "Update Recruiter" : "Save Recruiter"}
        </button>

        <button type="button" onClick={clearForm}>
          Clear
        </button>
      </div>
    </form>
  );
}

export default RecruiterForm;