import React from "react";

const PDFViewer = ({ fileUrl, onReset }) => {
  return (
    <div className="viewer-container">
      <iframe
        src={fileUrl}
        title="Signed PDF"
        className="pdf-viewer"
        //frameBorder="0"
      ></iframe>
      <button className="back-button" onClick={onReset}>
        Upload Another PDF
      </button>
    </div>
  );
};

export default PDFViewer;
