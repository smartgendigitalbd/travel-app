"use client";

import { useState } from "react";
import "./ConsultationBooking.css";

export default function ConsultationBooking() {
  const [activeTab, setActiveTab] = useState("tours");

  const [form, setForm] = useState({
    name: "",
    phone: "",
    address: "",
    whereToGo: "",
    hajjPersons: "",
    visaCountry: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Submitted:", { activeTab, ...form });
  };

  return (
    <div className="consultation-box">
      {/* Tabs */}
      <div className="tabs">
        <button
          className={activeTab === "tours" ? "active" : ""}
          onClick={() => setActiveTab("tours")}
        >
          Tours
        </button>

        <button
          className={activeTab === "hajj" ? "active" : ""}
          onClick={() => setActiveTab("hajj")}
        >
          Hajj
        </button>

        <button
          className={activeTab === "visa" ? "active" : ""}
          onClick={() => setActiveTab("visa")}
        >
          Visa
        </button>
      </div>

      {/* Form */}
      <form className="consultation-form flex" onSubmit={handleSubmit}>
        <h2>Book a Consultation</h2>

        <input
          type="text"
          name="name"
          placeholder="Your Name"
          value={form.name}
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="phone"
          placeholder="Phone Number"
          value={form.phone}
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="address"
          placeholder="Your Address"
          value={form.address}
          onChange={handleChange}
          required
        />

        {/* Dynamic Fields */}
        {activeTab === "tours" && (
          <input
            type="text"
            name="whereToGo"
            placeholder="Where do you want to go?"
            value={form.whereToGo}
            onChange={handleChange}
            required
          />
        )}

        {activeTab === "hajj" && (
          <input
            type="number"
            name="hajjPersons"
            placeholder="How many persons?"
            value={form.hajjPersons}
            onChange={handleChange}
            required
          />
        )}

        {activeTab === "visa" && (
          <input
            type="text"
            name="visaCountry"
            placeholder="Which country do you want a visa for?"
            value={form.visaCountry}
            onChange={handleChange}
            required
          />
        )}

        <button type="submit">Submit</button>
      </form>
    </div>
  );
}