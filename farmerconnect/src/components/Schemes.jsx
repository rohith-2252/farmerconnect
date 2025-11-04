import React, { useState } from "react";
import "./Schemes.css";

const schemesData = [
  {
    name: "Pradhan Mantri Kisan Samman Nidhi (PM-KISAN)",
    details:
      "Provides income support of ₹6,000 per year to small and marginal farmers, paid in three equal installments directly to their bank accounts."
  },
  {
    name: "Soil Health Card Scheme",
    details:
      "Helps farmers know the nutrient status of their soil and provides crop-specific recommendations to improve productivity."
  },
  {
    name: "Pradhan Mantri Fasal Bima Yojana (PMFBY)",
    details:
      "Provides insurance coverage and financial support to farmers in the event of crop failure due to natural calamities, pests, or diseases."
  },
  {
    name: "Paramparagat Krishi Vikas Yojana (PKVY)",
    details:
      "Encourages organic farming through cluster approaches and promotes eco-friendly agricultural practices."
  },
  {
    name: "National Mission for Sustainable Agriculture (NMSA)",
    details:
      "Focuses on climate-resilient farming practices to enhance agricultural productivity sustainably."
  },
  {
    name: "Rashtriya Krishi Vikas Yojana (RKVY)",
    details:
      "Aims to strengthen the agricultural and allied sectors by providing states with flexible funding for local needs."
  }
];

const Schemes = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const handleToggle = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="schemes-container">
      <h2 className="schemes-title">🌾 Government Agricultural Schemes</h2>

      <div className="schemes-list">
        {schemesData.map((scheme, index) => (
          <div
            key={index}
            className={`scheme-card ${openIndex === index ? "active" : ""}`}
            onClick={() => handleToggle(index)}
          >
            <h3 className="scheme-name">{scheme.name}</h3>
            {openIndex === index && <p className="scheme-details">{scheme.details}</p>}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Schemes;
