import React, { useRef } from "react";

const FileUpload = ({ onUpload, loading }) => {
  const fileInput = useRef();

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file && file.type === "application/pdf") {
      onUpload(file);
    } else {
      alert("Please upload a valid PDF file.");
    }
  };

  return (
    <div className="upload-container">
      <input
        type="file"
        accept="application/pdf"
        ref={fileInput}
        onChange={handleFileChange}
        hidden
      />

      <button
        className="upload-button"
        onClick={() => fileInput.current.click()}
        disabled={loading}
      >
        {loading ? "Signing PDF..." : "Upload PDF"}
      </button>

      <p className="upload-hint">Upload a PDF to simulate signing.</p>
    </div>
  );
};

export default FileUpload;
