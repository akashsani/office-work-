import React, { useState } from "react";
import data from "./mockData";
import "./CompanyCertificateViewer.css";

const CompanyCertificateViewer = () => {
  const [selectedCompany, setSelectedCompany] = useState(null);
  const [certificates, setCertificates] = useState([]);
  const [selectedCerts, setSelectedCerts] = useState({});

  // Sync certificates when company changes
  React.useEffect(() => {
    if (selectedCompany !== null) { 
      setCertificates(data[selectedCompany].Certificates);
      setSelectedCerts({});
    }
  }, [selectedCompany]);

  const handleCheckboxChange = (index) => {
    setSelectedCerts((prev) => ({
      ...prev,  
      [index]: !prev[index],
    }));
  };

  const handleAdd = () => {
    const newCert = {
      "Certificate No.": `NEW-${Math.floor(Math.random() * 1000)}`,
      "Insp. Date": new Date().toISOString().split("T")[0],
    };
    setCertificates((prev) => [...prev, newCert]);
  };

  const handleDelete = () => {
    const filtered = certificates.filter((_, idx) => !selectedCerts[idx]);
    setCertificates(filtered);
    setSelectedCerts({});
  };

  return (
    <div className="viewer-container">
      {/* Left Panel */}
      <div className="company-list">
        <h3 className="section-title">Companies</h3>
        <ul>
          {data.map((company, index) => (
            <li
              key={index}
              className={`company-item ${selectedCompany === index ? "selected" : ""}`}
              onClick={() => setSelectedCompany(index)}
            >
              {company.Company}
            </li>
          ))}
        </ul>
      </div>

      {/* Right Panel */}
      <div className="certificate-list">
        {selectedCompany !== null ? (
          <>
            <h3 className="section-title">
  Certificates – {data[selectedCompany].Company}
</h3>

<div className="cert-header cert-bar">
  <div className="cert-bar-left">
    <input type="checkbox" disabled />
    <span>Sl. No.</span>
    <span>Report No.</span>
    <span>Equipment</span>
    <span>Insp. Date</span>
  </div>
  <div className="cert-bar-actions">
    <span>Actions</span>
  </div>
</div>

<ul className="cert-bar-list">
  {certificates.map((cert, idx) => (
    <li key={idx} className="cert-bar">
      <div className="cert-bar-left">
        <input
          type="checkbox"
          checked={!!selectedCerts[idx]}
          onChange={() => handleCheckboxChange(idx)}
          className="cert-checkbox"
        />
        <span>{idx + 1}</span> 
        <span>{cert["Certificate No."]}</span>
        <span>{cert["Description for machine"] || "–"}</span>
        <span>{cert["Insp. Date"]}</span>
      </div>
      <div className="cert-bar-actions">
        <button className="btn btn-add" onClick={() => alert(`Add new certificate`)}>Add</button>
        <button className="btn btn-modify" onClick={() => alert(`Modify ${cert["Certificate No."]}`)}>Modify</button>
        <button className="btn btn-delete" onClick={() => alert(`Delete ${cert["Certificate No."]}`)}>Delete</button>
        <button className="btn btn-print" onClick={() => alert(`Print ${cert["Certificate No."]}`)}>Print</button>
      </div>
    </li>
  ))}
</ul>

          </>
        ) : (
          <p className="placeholder-text">Please select a company to view its certificates.</p>
        )}
      </div>
    </div>
  );
};

export default CompanyCertificateViewer;
