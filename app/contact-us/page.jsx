"use client";

import { useState } from "react";
import "./Contact.css";

export default function ContactPage() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form submitted:", form);
    // Integrate EmailJS or API route here
  };

  return (
    <main className="flex">
      
      <div className="contact-hero">
        <h1>Contact Us</h1>
        <p>We’re here to help you plan your perfect journey.</p>
      </div>

    <section className="contact-page">

      <div className="contact-container">
        {/* Left: Contact Info */}
        <div className="contact-info">
          <h2>Get in Touch</h2>
          <p>
            Whether you're planning Umrah, Hajj, or an international tour, our
            team is ready to assist you with care and professionalism.
          </p>

          <div className="info-box">
            <h4>📍 Office Address</h4>
            <p>House 12, Road 5, Mirpur DOHS, Dhaka, Bangladesh</p>
          </div>

          <div className="info-box">
            <h4>📞 Phone</h4>
            <p>+880 1700 000 000</p>
          </div>

          <div className="info-box">
            <h4>📧 Email</h4>
            <p>support@sdtours.com</p>
          </div>

          <div className="info-box">
            <h4>🕒 Office Hours</h4>
            <p>Saturday – Thursday: 10 AM – 8 PM</p>
          </div>
        </div>

        {/* Right: Contact Form */}
        <form className="contact-form flex" onSubmit={handleSubmit}>
          <h2>Send Us a Message</h2>

          <input
            type="text"
            name="name"
            placeholder="Your Name"
            value={form.name}
            onChange={handleChange}
            required
          />

          <input
            type="email"
            name="email"
            placeholder="Your Email"
            value={form.email}
            onChange={handleChange}
            required
          />

          <input
            type="text"
            name="phone"
            placeholder="Phone Number"
            value={form.phone}
            onChange={handleChange}
          />

          <textarea
            name="message"
            placeholder="Your Message"
            rows="5"
            value={form.message}
            onChange={handleChange}
            required
          ></textarea>

          <button type="submit">Send Message</button>
        </form>
      </div>
    </section>
    </main>
  );
}