import React, { useState } from "react";
import "./App.css";
import FileUpload from "./components/FileUpload";
import PDFViewer from "./components/PDFViewer";
import { mockSignPDF } from "./api/mockServer";

const App = () => {
  const [signedPdfUrl, setSignedPdfUrl] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleUpload = async (file) => {
    setLoading(true);
    try {
      const signedFile = await mockSignPDF(file);
      const signedUrl = URL.createObjectURL(signedFile);
      setSignedPdfUrl(signedUrl);
    } catch (err) {
      alert("Error signing PDF: " + err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app-container">
      <h1 className="title">Mobile PDF Signer</h1>

      {!signedPdfUrl ? (
        <FileUpload onUpload={handleUpload} loading={loading} />
      ) : (
        <PDFViewer fileUrl={signedPdfUrl} onReset={() => setSignedPdfUrl(null)} />
      )}
    </div>
  );
};

export default App;
