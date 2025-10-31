export const mockSignPDF = (file) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      // Simulate "signing" — in reality, just return same file blob
      const signedBlob = new Blob([file], { type: "application/pdf" });
      resolve(signedBlob);
    }, 2000); // Simulated delay
  });
};
