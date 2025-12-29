"use client";

import "./style.css";

export default function VisaServices() {
  const visaCountries = [
    { name: "Saudi Arabia", type: "Tourist / Umrah Visa" },
    { name: "United Arab Emirates (Dubai)", type: "Tourist Visa" },
    { name: "Malaysia", type: "Tourist Visa" },
    { name: "Singapore", type: "Tourist Visa" },
    { name: "Turkey", type: "Tourist Visa" },
    { name: "Qatar", type: "Tourist Visa" },
    { name: "Thailand", type: "Tourist Visa" },
    { name: "Indonesia", type: "Tourist Visa" },
    { name: "Schengen Countries", type: "Tourist / Business Visa" },
    { name: "United Kingdom", type: "Tourist / Business Visa" },
    { name: "United States", type: "Tourist / Business Visa" },
    { name: "Canada", type: "Tourist / Business Visa" },
    { name: "Australia", type: "Tourist Visa" },
    { name: "Japan", type: "Tourist Visa" },
  ];

  return (
    <main className="flex">
        
      {/* Hero Section */}
      <div className="visa-hero">
        <h1>Visa Services</h1>
        <p>We help you get visas for the world’s most popular destinations.</p>
      </div>
      
    <section className="visa-page">

      {/* Visa List */}
      <div className="visa-container">
        <h2>Countries We Offer Visa Services For</h2>
        <p className="visa-subtitle">
          Fast processing, professional documentation, and reliable support.
        </p>

        <div className="visa-grid">
          {visaCountries.map((country, index) => (
            <div key={index} className="visa-card">
              <h3>{country.name}</h3>
              <p>{country.type}</p>
            </div>
          ))}
        </div>
      </div>

      {/* CTA Section */}
      <div className="visa-cta">
        <h2>Need Help With Your Visa?</h2>
        <p>Our expert team is ready to guide you through every step.</p>
        <a href="/contact-us" className="cta-button">
          Contact Us
        </a>
      </div>
    </section>
    </main>
  );
}