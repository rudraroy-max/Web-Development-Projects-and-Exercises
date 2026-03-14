import React, { useState } from "react";


function App() {
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const toBase64 = (file) =>
    new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => resolve(reader.result.split(",")[1]); // remove "data:image/...;base64,"
      reader.onerror = (error) => reject(error);
    });

  const handleFileUpload = async (event) => {
    const file = event.target.files[0];
    if (!file) return;

    setLoading(true);

    // Convert file to base64
    const base64Image = await toBase64(file);

    // Clarifai API request
    const response = await fetch(
      "https://api.clarifai.com/v2/models/aaa03c23b3724a16a56b629203edc62c/outputs", // example general model
      {
        method: "POST",
        headers: {
          Authorization: "0353b648d16742b3b1d1c378ec43db45", // 🔑 replace with your PAT
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          inputs: [
            {
              data: {
                image: { base64: base64Image },
              },
            },
          ],
        }),
      }
    );

    const data = await response.json();
    setResult(data);
    setLoading(false);
  };


  return (
    <>
      <div className="p-6">
        <h1 className="text-xl font-bold">🌱 Soil Analyzer (Clarifai)</h1>
        <input type="file" accept="image/*" onChange={handleFileUpload} />

        {loading && <p>Analyzing soil...</p>}

        {result && (
          <pre className="bg-gray-100 p-4 rounded mt-4 overflow-auto max-h-[400px]">
            {JSON.stringify(result, null, 2)}
          </pre>
        )}
      </div>
    </>
  )
}

export default App
